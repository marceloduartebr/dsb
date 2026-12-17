import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handle } from '../src/index.js';
import { createD1 } from './d1-sqlite.mjs';
import { staleGuard, GUARD_ACTOR } from '../src/stale-guard.js';

const TOKENS = { INTERNAL_TOKEN: 'internal-000000000000000000000000', TOKEN_CLAUDE: 'claude-0000000000000000000000000000' };
const COVER = 'https://covers.duarte.top/covers/20261120-test.jpg';
// Monday 16 Nov 2026, 07:00 BRT (before the 08:30 blog round)
const NOW = '2026-11-16T10:00:00Z';
const now = Date.parse(NOW);

function setup() {
  const env = { DB: createD1(), ...TOKENS };
  const call = async (method, path, body, { internal = false } = {}) => {
    const headers = { 'content-type': 'application/json' };
    if (internal) Object.assign(headers, { 'x-internal-token': TOKENS.INTERNAL_TOKEN, 'x-actor': 'marcelo@app' });
    else headers.Authorization = `Bearer ${TOKENS.TOKEN_CLAUDE}`;
    const res = await handle(new Request(`https://dsb-api${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined }), env);
    return { status: res.status, body: await res.json() };
  };
  let n = 0;
  const post = async (type, addedAt) => {
    n++;
    const r = await call('POST', '/posts', {
      topic: `${type} ${n}`, type, country: 'BR', source_name: 'S', source_url: `https://e.com/${type}/${n}`, slug: `s-${n}`,
      briefing_md: '# b', post_text: 't', image_source: 'generated', image_url: COVER
    });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    const id = r.body.post.id;
    await env.DB.prepare('UPDATE posts SET added_at = ?1 WHERE id = ?2').bind(addedAt, id).run();
    await call('POST', `/posts/${id}/status`, { to: 'approved' }, { internal: true });
    return id;
  };
  const many = async (k, type, at) => {
    const out = [];
    for (let i = 0; i < k; i++) out.push(await post(type, at));
    return out;
  };
  const openGuardIssues = async () =>
    (await env.DB.prepare("SELECT * FROM issues WHERE check_name = 'stale_guard' AND status = 'open' ORDER BY post_id").all()).results;
  return { env, call, post, many, openGuardIssues };
}

test('burst advice: nothing at risk when the normal rounds pick every post in time', async () => {
  const { call, post } = setup();
  await post('vulnerability', '2026-11-12T12:00:00Z'); // Thu → stale on Tue 17 (limit 3)
  const r = (await call('GET', `/plan/burst-advice?at=${NOW}`)).body;
  assert.deepEqual(r.at_risk, []);
  assert.equal(r.fix, null);
  assert.equal(r.auto_burst_max_days, 7);
});

test('burst advice: the shortest burst that keeps every post from going stale; the guard turns it on once', async () => {
  const { env, call, many } = setup();
  const v = await many(6, 'vulnerability', '2026-11-12T12:00:00Z');
  // Normal plan on Monday: morning picks 1, afternoon 1 (5 waiting, reserve 2) → 4 go stale on Tuesday.
  const r = (await call('GET', `/plan/burst-advice?at=${NOW}`)).body;
  assert.equal(r.at_risk.length, 4);
  assert.ok(r.at_risk.every((p) => p.stale_at.startsWith('2026-11-17')), JSON.stringify(r.at_risk));
  assert.deepEqual(r.fix, { until: '2026-11-16', days: 1, types: ['vulnerability'], factor: 2, freshest_first: false, extends: false });
  assert.match(r.summary, /Burst until Mon 16 Nov \(1 day, vulnerability, x2\) is enough/);

  const g = await staleGuard(env.DB, now);
  assert.equal(g.applied, true);
  const plan = (await call('GET', '/plan')).body;
  assert.equal(plan.plan.burst.on, true);
  assert.equal(plan.plan.burst.until, '2026-11-16');
  assert.deepEqual(plan.plan.burst.types, ['vulnerability']);
  assert.equal(plan.updated_by, GUARD_ACTOR);
  assert.match(plan.log[0].note, /Burst until 2026-11-16 .* so #\d+, #\d+, #\d+, #\d+ do not go stale/);
  assert.equal(plan.plan.burst.freshest_first, false, 'an auto burst picks oldest first');
  const push = await env.DB.prepare("SELECT * FROM push_outbox WHERE dedup_key LIKE 'autoburst:%'").first();
  assert.equal(push.kind, 'auto_burst');
  assert.equal(push.title, 'Burst on until Mon 16 Nov');
  // With burst on, the rounds now pick all six on Monday; the next pass changes nothing.
  const up = (await call('GET', `/plan/burst-advice?at=${NOW}`)).body;
  assert.deepEqual(up.at_risk, []);
  assert.equal((await staleGuard(env.DB, now)).applied, false);
  assert.equal((await call('GET', '/plan')).body.log.length, 2);
  assert.equal(v.length, 6);
});

test('stale guard: above the auto limit it warns with the burst that would work; raising the limit applies it and closes the warning', async () => {
  const { env, call, many, openGuardIssues } = setup();
  await call('PATCH', '/audit/settings', { settings: { stale_auto_burst_days: 0 } }, { internal: true });
  await many(6, 'vulnerability', '2026-11-12T12:00:00Z');
  const g = await staleGuard(env.DB, now);
  assert.equal(g.applied, false);
  assert.equal(g.warnings, 4);
  const open = await openGuardIssues();
  assert.equal(open.length, 4);
  assert.equal(open[0].kind, 'stale_risk');
  assert.equal(open[0].severity, 'warning');
  assert.match(open[0].summary, /^Goes stale Tue 17 Nov before any blog round picks it \(vulnerability, limit 3 business days\)/);
  assert.match(open[0].suggested_action, /Burst until Mon 16 Nov \(1 day, vulnerability, x2\) is enough, above the auto limit of 0 days/);
  assert.equal((await call('GET', '/plan')).body.plan.burst.on, false, 'plan untouched');

  await call('PATCH', '/audit/settings', { settings: { stale_auto_burst_days: 3 } }, { internal: true });
  const g2 = await staleGuard(env.DB, now);
  assert.equal(g2.applied, true);
  assert.equal(g2.closed, 4);
  assert.equal((await openGuardIssues()).length, 0);
  const res = await env.DB.prepare("SELECT resolution, resolved_by FROM issues WHERE check_name = 'stale_guard'").first();
  assert.equal(res.resolved_by, 'auto');
  assert.match(res.resolution, /Burst until 2026-11-16 keeps it from going stale/);
});

test('stale guard: when no burst is enough it says so; extends a running burst rather than shortening it', async () => {
  const { env, call, many, openGuardIssues } = setup();
  await many(20, 'vulnerability', '2026-11-12T12:00:00Z');
  const r = (await call('GET', `/plan/burst-advice?at=${NOW}`)).body;
  assert.equal(r.fix, null);
  assert.match(r.summary, /Burst for up to 14 days is not enough/);
  const g = await staleGuard(env.DB, now);
  assert.equal(g.warnings, 5, 'at most 5 warnings');
  assert.match((await openGuardIssues())[0].suggested_action, /not enough: in Flow, Publish now or Discard/);

  // A running incident burst that ends today: the fix keeps incident, adds news, and ends no earlier.
  const { env: env2, call: call2, many: many2 } = setup();
  const plan = (await call2('GET', '/plan')).body.plan;
  plan.burst = { on: true, until: '2026-11-17', types: ['incident'], factor: 2, freshest_first: true };
  // savePlan validates against the real clock, so write it directly.
  await env2.DB.prepare('UPDATE publish_plan SET plan = ?1 WHERE id = 1').bind(JSON.stringify(plan)).run();
  await many2(12, 'news', '2026-11-09T12:00:00Z'); // Mon 9 → 7 business days on Wed 18 (limit 7)
  const r2 = (await call2('GET', `/plan/burst-advice?at=${NOW}`)).body;
  assert.ok(r2.at_risk.length > 0, JSON.stringify(r2));
  assert.ok(r2.fix, r2.summary);
  assert.deepEqual(r2.fix.types, ['incident', 'news']);
  assert.ok(r2.fix.until >= '2026-11-17');
  assert.equal(r2.fix.extends, true);
  assert.equal(env2 !== env, true);
});

test('stale guard: runs every 30 minutes in the day, never while a blog round may still be publishing', async () => {
  const { env } = setup();
  assert.equal(await staleGuard(env.DB, Date.parse('2026-11-16T10:10:00Z')), null, '07:10 is not a guard slot');
  assert.equal(await staleGuard(env.DB, Date.parse('2026-11-16T04:00:00Z')), null, '01:00 is night');
  assert.deepEqual(await staleGuard(env.DB, Date.parse('2026-11-16T12:30:00Z')), { skipped: 'blog_round_in_flight' }, '09:30 follows the 08:30 round');
  assert.ok(await staleGuard(env.DB, Date.parse('2026-11-16T13:30:00Z')), '10:30 runs');
});

test('stale guard: a burst turned off by hand in the last 12 h is not turned back on; the plan saved meanwhile wins', async () => {
  const { env, call, many, openGuardIssues } = setup();
  await many(6, 'vulnerability', '2026-11-12T12:00:00Z');
  const p = (await call('GET', '/plan')).body.plan;
  const on = { ...p, burst: { on: true, until: '2026-11-16', types: ['incident'], factor: 2, freshest_first: true } };
  const off = { ...p, burst: { ...on.burst, on: false } };
  const log = (plan, by, at) => env.DB.prepare('INSERT INTO publish_plan_log (plan, changed_by, changed_at) VALUES (?1, ?2, ?3)').bind(JSON.stringify(plan), by, at).run();
  await log(on, 'marcelo@app', '2026-11-16T08:00:00.000Z');
  await log(off, 'marcelo@app', '2026-11-16T09:00:00.000Z');
  await log({ ...off, stale_business_days: { ...off.stale_business_days, news: 6 } }, 'marcelo@app', '2026-11-16T09:10:00.000Z'); // a later edit
  await env.DB.prepare('UPDATE publish_plan SET plan = ?1 WHERE id = 1').bind(JSON.stringify(off)).run();
  const g = await staleGuard(env.DB, now);
  assert.equal(g.applied, false);
  assert.equal(g.held, 'burst changed by hand in the last 12 h');
  assert.match((await openGuardIssues())[0].suggested_action, /is enough; not changed by itself because the burst was set by hand/);
  // 13 h later the guard may act again.
  assert.equal((await staleGuard(env.DB, Date.parse('2026-11-16T22:00:00Z'))).held, undefined);

  // A plan saved between the guard's read and its write is not overwritten.
  const { env: e2, many: m2 } = setup();
  await m2(6, 'vulnerability', '2026-11-12T12:00:00Z');
  const real = e2.DB.prepare.bind(e2.DB);
  e2.DB.prepare = (sql) => {
    if (/UPDATE publish_plan SET plan/.test(sql)) real("UPDATE publish_plan SET updated_at = '2099-01-01T00:00:00.000Z' WHERE id = 1").run();
    return real(sql);
  };
  const g2 = await staleGuard(e2.DB, now);
  assert.equal(g2.skipped, 'plan_changed_meanwhile');
  e2.DB.prepare = real;
  assert.equal(JSON.parse((await e2.DB.prepare('SELECT plan FROM publish_plan WHERE id = 1').first()).plan).burst.on, false);
});

test('stale guard: no auto-burst push when the going-stale push is off', async () => {
  const { env, call, many } = setup();
  assert.equal((await call('PATCH', '/push/settings', { settings: { going_stale: 'off' } }, { internal: true })).status, 200);
  await many(6, 'vulnerability', '2026-11-12T12:00:00Z');
  assert.equal((await staleGuard(env.DB, now)).applied, true);
  assert.equal(await env.DB.prepare("SELECT id FROM push_outbox WHERE kind = 'auto_burst'").first(), null);
});

test('stale guard: an expired burst saved as off by an Admin edit is not a hand burst-off; an order-only fix is applied', async () => {
  const { env, call, many } = setup();
  await many(6, 'vulnerability', '2026-11-12T12:00:00Z');
  const p = (await call('GET', '/plan')).body.plan;
  const expired = { ...p, burst: { on: true, until: '2026-11-13', types: ['incident'], factor: 2, freshest_first: true } };
  const log = (plan, by, at) => env.DB.prepare('INSERT INTO publish_plan_log (plan, changed_by, changed_at) VALUES (?1, ?2, ?3)').bind(JSON.stringify(plan), by, at).run();
  await log(expired, 'marcelo@app', '2026-11-12T08:00:00.000Z');
  await log({ ...expired, burst: { ...expired.burst, on: false } }, 'marcelo@app', '2026-11-16T09:00:00.000Z');
  const g = await staleGuard(env.DB, now);
  assert.equal(g.held, undefined);
  assert.equal(g.applied, true);
});

test('stale guard: a burst narrowed by hand while on is not widened again within 12 h', async () => {
  const { env, call, many } = setup();
  await many(6, 'vulnerability', '2026-11-12T12:00:00Z');
  const p = (await call('GET', '/plan')).body.plan;
  const wide = { ...p, burst: { on: true, until: '2026-11-17', types: ['incident', 'vulnerability'], factor: 2, freshest_first: false } };
  const narrow = { ...p, burst: { ...wide.burst, types: ['incident'] } };
  const log = (plan, by, at) => env.DB.prepare('INSERT INTO publish_plan_log (plan, changed_by, changed_at) VALUES (?1, ?2, ?3)').bind(JSON.stringify(plan), by, at).run();
  await log(wide, GUARD_ACTOR, '2026-11-16T08:00:00.000Z');
  await log(narrow, 'marcelo@app', '2026-11-16T09:00:00.000Z');
  await env.DB.prepare('UPDATE publish_plan SET plan = ?1 WHERE id = 1').bind(JSON.stringify(narrow)).run();
  const g = await staleGuard(env.DB, now);
  assert.equal(g.held, 'burst changed by hand in the last 12 h');
  assert.deepEqual(JSON.parse((await env.DB.prepare('SELECT plan FROM publish_plan WHERE id = 1').first()).plan).burst.types, ['incident']);
});

test('PATCH /plan with if_updated_at: 409 when the plan changed since it was loaded; the guard waits for an open blog run', async () => {
  const { env, call } = setup();
  const g = (await call('GET', '/plan')).body;
  await env.DB.prepare("UPDATE publish_plan SET updated_at = '2099-01-01T00:00:00.000Z' WHERE id = 1").run();
  const r = await call('PATCH', '/plan', { plan: g.plan, if_updated_at: g.updated_at }, { internal: true });
  assert.equal(r.status, 409);
  assert.equal(r.body.error, 'plan_changed');
  assert.equal((await call('PATCH', '/plan', { plan: g.plan }, { internal: true })).status, 200, 'without it, as before');

  await env.DB.prepare("INSERT INTO schedule_fires (slot, job, provider, round, run_date, run_key, status) VALUES ('blog_morning','blog','claude','blog_morning','2026-11-16','k1','claimed')").run();
  assert.deepEqual(await staleGuard(env.DB, Date.parse('2026-11-16T13:30:00Z')), { skipped: 'blog_round_in_flight' });
});
