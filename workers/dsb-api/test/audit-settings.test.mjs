import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handle } from '../src/index.js';
import { createD1 } from './d1-sqlite.mjs';
import { businessDaysSince } from '../src/plan.js';

const TOKENS = { INTERNAL_TOKEN: 'internal-000000000000000000000000', TOKEN_CLAUDE: 'claude-0000000000000000000000000000' };

function setup() {
  const env = { DB: createD1(), ...TOKENS };
  const call = async (method, path, body, { internal = false } = {}) => {
    const headers = { 'content-type': 'application/json' };
    if (internal) {
      headers['x-internal-token'] = TOKENS.INTERNAL_TOKEN;
      headers['x-actor'] = 'marcelo@app';
    } else headers.Authorization = `Bearer ${TOKENS.TOKEN_CLAUDE}`;
    const res = await handle(new Request(`https://dsb-api${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined }), env);
    return { status: res.status, body: await res.json() };
  };
  return { env, call, sql: (q, ...p) => env.DB._db.prepare(q).run(...p) };
}

let n = 0;
async function post(call, extra = {}) {
  n++;
  const r = await call('POST', '/posts', {
    topic: `Topic ${n}`, type: 'incident', country: 'BR', source_name: 'S', source_url: `https://example.com.br/a/${n}`,
    slug: `topic-${n}`, briefing_md: '# b', post_text: 't', ...extra
  });
  assert.equal(r.status, 201, JSON.stringify(r.body));
  return r.body.post.id;
}
const ago = (min) => new Date(Date.now() - min * 60000).toISOString();
const issueOf = async (call, stage, id) => (await call('GET', `/issues?stage=${stage}&post_id=${id}`)).body.items[0];

test('audit settings: defaults, bounds, warn <= error, internal only, who changed', async () => {
  const { call } = setup();
  const g = await call('GET', '/audit/settings');
  assert.deepEqual(g.body.settings, { cover_grace_min: 30, linkedin_warn_bdays: 1, linkedin_error_bdays: 3, x_warn_bdays: 2, x_error_bdays: 4, stale_auto_burst_days: 7 });
  assert.equal((await call('PATCH', '/audit/settings', { settings: { stale_auto_burst_days: 15 } }, { internal: true })).status, 422, 'auto burst at most 14 days');
  assert.equal(g.body.meta.cover_grace_min.max, 720);
  assert.equal((await call('PATCH', '/audit/settings', { settings: { cover_grace_min: 60 } })).status, 403, 'agents cannot change it');
  assert.equal((await call('PATCH', '/audit/settings', { settings: { cover_grace_min: 4 } }, { internal: true })).status, 422);
  assert.equal((await call('PATCH', '/audit/settings', { settings: { cover_grace_min: 1.5 } }, { internal: true })).status, 422);
  assert.equal((await call('PATCH', '/audit/settings', { settings: { nope: 1 } }, { internal: true })).status, 422);
  const bad = await call('PATCH', '/audit/settings', { settings: { linkedin_warn_bdays: 4 } }, { internal: true });
  assert.equal(bad.status, 422, 'warning above the error limit');
  const ok = await call('PATCH', '/audit/settings', { settings: { cover_grace_min: '60', linkedin_warn_bdays: 2, linkedin_error_bdays: 5 } }, { internal: true });
  assert.equal(ok.status, 200, JSON.stringify(ok.body));
  assert.deepEqual(ok.body.changed_keys.sort(), ['cover_grace_min', 'linkedin_error_bdays', 'linkedin_warn_bdays']);
  assert.equal(ok.body.settings.cover_grace_min, 60);
  assert.equal(ok.body.changed.updated_by, 'marcelo@app');
});

test('missing cover: only approved posts; warning in the grace period, error after; the limit is the setting', async () => {
  const { call, sql } = setup();
  const fresh = await post(call);
  const old = await post(call);
  const isNew = await post(call);
  await call('POST', `/posts/${fresh}/status`, { to: 'approved' });
  await call('POST', `/posts/${old}/status`, { to: 'approved' });
  sql('UPDATE posts SET approved_at = ? WHERE id = ?', ago(10), fresh);
  sql('UPDATE posts SET approved_at = ? WHERE id = ?', ago(45), old);
  await call('POST', '/sweep', {});
  assert.equal(await issueOf(call, 'cover', isNew), undefined, 'a new post may have no cover');
  const f = await issueOf(call, 'cover', fresh);
  assert.equal(f.severity, 'warning');
  assert.match(f.summary, /^No cover, approved 10 min ago: Topic/);
  const o = await issueOf(call, 'cover', old);
  assert.equal(o.severity, 'error');
  assert.match(o.summary, /approved 45 min ago/);

  await call('PATCH', '/audit/settings', { settings: { cover_grace_min: 60 } }, { internal: true });
  await call('POST', '/sweep', {});
  assert.equal((await issueOf(call, 'cover', old)).severity, 'warning', 'a longer grace period lowers it again');
  sql('UPDATE posts SET approved_at = ? WHERE id = ?', ago(61), old);
  await call('POST', '/sweep', {});
  const esc = await issueOf(call, 'cover', old);
  assert.equal(esc.severity, 'error');
  assert.equal(esc.occurrences, 3, 'same issue, escalated in place');
});

test('LinkedIn and X lag: business days since the blog, warning then error, says how far behind', async () => {
  const { call, sql } = setup();
  const now = Date.now();
  // Pick a blog day 4 calendar days back, then compute the expected business days with the plan's rule.
  const pubAt = new Date(now - 4 * 86400000).toISOString();
  const bd = businessDaysSince(pubAt, now);
  const id = await post(call);
  sql(`INSERT INTO publications (post_id, channel, lang, status, url, published_at) VALUES (?, 'blog', 'pt', 'published', 'https://dsb.duarte.top/x', ?)`, id, pubAt);
  await call('POST', '/sweep', {});
  const li = await issueOf(call, 'linkedin', id);
  if (bd >= 1) {
    assert.ok(li, 'LinkedIn warning from 1 business day');
    assert.equal(li.severity, bd >= 3 ? 'error' : 'warning');
    const d = new Date(Date.parse(pubAt) - 3 * 3600000);
    const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getUTCDay()];
    const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getUTCMonth()];
    assert.equal(li.summary, `LinkedIn ${bd} business day${bd === 1 ? '' : 's'} behind (on the blog since ${day} ${d.getUTCDate()} ${mon}): Topic ${n}`);
  }
  const x = await issueOf(call, 'x', id);
  assert.equal(!!x, bd >= 2, 'X warns from 2 business days');

  // Raise the LinkedIn warning above the lag: the issue closes on the next sweep.
  await call('PATCH', '/audit/settings', { settings: { linkedin_warn_bdays: 10, linkedin_error_bdays: 10 } }, { internal: true });
  await call('POST', '/sweep', {});
  assert.equal(await issueOf(call, 'linkedin', id), undefined);
});

test('LinkedIn lag in SQL matches the plan business-day rule for every offset from 1 to 9 days (crosses a weekend)', async () => {
  const { call, sql } = setup();
  await call('PATCH', '/audit/settings', { settings: { linkedin_warn_bdays: 1, linkedin_error_bdays: 20 } }, { internal: true });
  const now = Date.now();
  const want = {};
  for (let k = 1; k <= 9; k++) {
    const pubAt = new Date(now - k * 86400000).toISOString();
    const id = await post(call);
    sql(`INSERT INTO publications (post_id, channel, lang, status, url, published_at) VALUES (?, 'blog', 'pt', 'published', 'https://dsb.duarte.top/x', ?)`, id, pubAt);
    want[id] = businessDaysSince(pubAt, now);
  }
  await call('POST', '/sweep', {});
  for (const [id, bd] of Object.entries(want)) {
    const li = await issueOf(call, 'linkedin', id);
    if (bd === 0) assert.equal(li, undefined);
    else assert.match(li.summary, new RegExp(`^LinkedIn ${bd} business days? behind`), `post ${id}`);
  }
});

test('a health issue pushes once when it turns red (new error or escalated warning), not on later sweeps', async () => {
  const { call, sql, env } = setup();
  const pushes = () => env.DB._db.prepare("SELECT dedup_key, title, body FROM push_outbox WHERE kind = 'issue'").all();
  const a = await post(call);
  await call('POST', `/posts/${a}/status`, { to: 'approved' });
  sql('UPDATE posts SET approved_at = ? WHERE id = ?', ago(10), a);
  await call('POST', '/sweep', {});
  assert.equal(pushes().length, 0, 'a warning does not push');
  sql('UPDATE posts SET approved_at = ? WHERE id = ?', ago(40), a);
  await call('POST', '/sweep', {});
  const p1 = pushes();
  assert.equal(p1.length, 1, 'the escalation to error pushes');
  assert.match(p1[0].title, /^Problem #\d+ \(cover\)$/);
  assert.match(p1[0].body, /^No cover, approved 40 min ago/);
  await call('POST', '/sweep', {});
  assert.equal(pushes().length, 1, 'no repeat while it stays red');
  await call('PATCH', '/push/settings', { settings: { issues: 'off' } }, { internal: true });
  const b = await post(call);
  await call('POST', `/posts/${b}/status`, { to: 'approved' });
  sql('UPDATE posts SET approved_at = ? WHERE id = ?', ago(90), b);
  await call('POST', '/sweep', {});
  assert.equal(pushes().length, 1, 'issues push setting off: no push');
});

test('an agent-reported issue that escalates from warning to error pushes once', async () => {
  const { call, env } = setup();
  const pushes = () => env.DB._db.prepare("SELECT dedup_key FROM push_outbox WHERE kind = 'issue'").all();
  const rep = (severity) => call('POST', '/issues', { fingerprint: 'agent:test:1', kind: 'probe', severity, stage: 'linkedin', summary: `probe ${severity}` });
  assert.equal((await rep('warning')).status, 201);
  assert.equal(pushes().length, 0);
  await rep('error');
  assert.equal(pushes().length, 1, 'escalation pushes');
  await rep('error');
  assert.equal(pushes().length, 1, 'no repeat');
});

test('no push for issues already red before the sweep (deploy backlog); a flapping condition pushes once a day', async () => {
  const { call, sql, env } = setup();
  const pushes = () => env.DB._db.prepare("SELECT dedup_key FROM push_outbox WHERE kind = 'issue'").all();
  const a = await post(call);
  await call('POST', `/posts/${a}/status`, { to: 'approved' });
  sql('UPDATE posts SET approved_at = ? WHERE id = ?', ago(90), a);
  await call('POST', '/sweep', {});
  assert.equal(pushes().length, 1);
  env.DB._db.prepare('DELETE FROM push_outbox').run(); // as if it was red before push-on-red existed
  await call('POST', '/sweep', {});
  assert.equal(pushes().length, 0, 'already red before this sweep: no push');
  // Flap: the cover appears (auto-resolved), then goes away again the same day (a new issue id).
  sql("UPDATE posts SET image_source = 'og', image_url = 'https://covers.duarte.top/covers/a.jpg' WHERE id = ?", a);
  await call('POST', '/sweep', {});
  sql("UPDATE posts SET image_source = 'none', image_url = NULL WHERE id = ?", a);
  await call('POST', '/sweep', {});
  assert.equal(pushes().length, 1, 'turned red again: pushes');
  sql("UPDATE posts SET image_source = 'og', image_url = 'https://covers.duarte.top/covers/a.jpg' WHERE id = ?", a);
  await call('POST', '/sweep', {});
  sql("UPDATE posts SET image_source = 'none', image_url = NULL WHERE id = ?", a);
  await call('POST', '/sweep', {});
  assert.equal(pushes().length, 1, 'same fingerprint, same day: no second push');
});
