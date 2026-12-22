import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handle } from '../src/index.js';
import { createD1 } from './d1-sqlite.mjs';
import { signWeir, snowflakeTime, toItem, outageSource } from '../src/xinbox.js';

// Weir's status page (src/weirstatus.js): tests answer it from here, never from the network.
const row = (name, state, note = '') =>
  `<li class="flex"><span aria-hidden="true" class="size-2"></span><div class="min-w-[160px] flex-1"><p class="text-ink">${name}</p><p class="text-muted">About ${name}.</p>${note ? `<p class="mt-0.5">${note}</p>` : ''}</div><span class="text-[13px] font-medium whitespace-nowrap">${state}</span></li>`;
const page = (rows, head = 'We are having an outage') =>
  `<html><body><nav><ul><li><a href="/pricing">Pricing</a></li></ul></nav><div class="rounded-card mt-8 border"><p class="font-semibold">${head}</p></div><div class="rounded-card border"><ul>${rows.join('')}</ul></div>` +
  `<ul><li><span class="text-ink font-medium">X<!-- -->:</span> <!-- -->54.65% of X calls answered</li></ul></body></html>`;
let weirPage = page([row('API', 'Operational'), row('X', 'Degraded', 'Busy: 42% of requests were turned away'), row('Monitors', 'Degraded<!-- --> (last 3 hours)'), row('Webhooks', 'No recent data')]);
let statusReads = 0;
const realFetch = globalThis.fetch;
globalThis.fetch = async (url, init) => {
  if (String(url).startsWith('https://weirapp.io/status')) {
    statusReads++;
    return weirPage == null ? new Response('down', { status: 503 }) : new Response(weirPage, { status: 200, headers: { 'content-type': 'text/html' } });
  }
  return realFetch(url, init);
};

const SECRET = 'whsec_test_000000000000000000000000';
const CLAUDE = 'claude-0000000000000000000000000000';
const CLAUDE_X = 'claudex-000000000000000000000000000';

function setup() {
  const env = { DB: createD1(), INTERNAL_TOKEN: 'internal-000000000000000000000000', TOKEN_CLAUDE: CLAUDE, TOKEN_CLAUDE_X: CLAUDE_X, WEIR_WEBHOOK_SECRET: SECRET };
  const hook = async (event, { ts = Math.floor(Date.now() / 1000), id = event.id, sig, secret = SECRET } = {}) => {
    const raw = JSON.stringify(event);
    const headers = { 'content-type': 'application/json', 'weir-timestamp': String(ts), 'weir-event-id': id, 'weir-signature': sig || (await signWeir(secret, ts, id, raw)) };
    const res = await handle(new Request('https://dsb-api/webhooks/weir', { method: 'POST', headers, body: raw }), env);
    return { status: res.status, body: await res.json() };
  };
  const call = async (method, path, body, token = CLAUDE) => {
    const res = await handle(
      new Request(`https://dsb-api${path}`, { method, headers: { 'content-type': 'application/json', Authorization: `Bearer ${token}` }, body: body ? JSON.stringify(body) : undefined }),
      env
    );
    return { status: res.status, body: await res.json() };
  };
  return { env, hook, call };
}

const post = (id, text, extra = {}) => ({ id, text, url: `https://x.com/SecurityWeek/status/${id}`, createdAt: snowflakeTime(id), author: { username: 'SecurityWeek' }, entities: { urls: [] }, ...extra });
const event = (id, results, extra = {}) => ({ id, type: 'monitor.result.created', createdAt: new Date().toISOString(), data: { monitorId: 'mon-1', runId: 'run-1', kind: 'search', itemType: 'post', newResults: results.length, results, ...extra } });

test('snowflake time and both result shapes', () => {
  assert.equal(snowflakeTime('2126734751381823585'), '2026-11-28T17:47:32.207Z');
  const a = toItem(post('2126734751381823585', 'Breach https://t.co/abc', { entities: { urls: ['https://www.securityweek.com/a/', 'https://x.com/foo/status/1'] } }));
  assert.deepEqual(a.links, ['https://www.securityweek.com/a/']);
  const b = toItem({ externalId: '2126700948793724963', body: 'RAT https://t.co/i548UBP6qC', authorHandle: 'BleepinComputer', url: 'https://x.com/BleepinComputer/status/2126700948793724963' });
  assert.equal(b.author, 'BleepinComputer');
  assert.equal(b.postedAt, snowflakeTime('2126700948793724963'));
  assert.deepEqual(b.links, []);
  assert.equal(b.tco, true);
});

test('webhook: signature, timestamp and secret are enforced', async () => {
  const { hook, env } = setup();
  const ev = event('evt_1', [post('2126734751381823585', 'x https://t.co/a')]);
  assert.equal((await hook(ev, { sig: 'ab'.repeat(32) })).status, 401);
  assert.equal((await hook(ev, { secret: 'whsec_other_0000000000000000000000' })).status, 401);
  assert.equal((await hook(ev, { ts: Math.floor(Date.now() / 1000) - 600 })).body.error, 'stale_timestamp');
  delete env.WEIR_WEBHOOK_SECRET;
  assert.equal((await hook(ev)).status, 503);
});

test('webhook: stores posts once, redelivery is a no-op, inbox filters candidates', async () => {
  const { hook, call } = setup();
  const created = await call('POST', '/posts', {
    topic: 'SAP', type: 'incident', country: 'Global', source_name: 'SecurityWeek', source_url: 'https://www.securityweek.com/sap-confirms/',
    slug: 'sap', briefing_md: '# b', post_text: 'p'
  });
  assert.equal(created.status, 201, JSON.stringify(created.body));
  const results = [
    post('2126734751381823585', 'College Board breach', { entities: { urls: ['https://www.bleepingcomputer.com/news/college-board/'] } }),
    post('2126639743358369841', 'SAP confirms', { entities: { urls: ['https://securityweek.com/sap-confirms?utm_source=x'] } }),
    post('2126666227162472794', 'Black Friday deal, no link')
  ];
  const r1 = await hook(event('evt_2', results));
  assert.equal(r1.status, 200, JSON.stringify(r1.body));
  assert.equal(r1.body.inserted, 3);
  const r2 = await hook(event('evt_2', results));
  assert.equal(r2.body.duplicate, true);
  const r3 = await hook(event('evt_3', results.slice(0, 1)));
  assert.equal(r3.body.inserted, 0, 'the same post from another list is stored once');

  const since = '2026-11-28T00:00:00Z';
  const c = await call('GET', `/x/inbox?since=${since}`);
  assert.equal(c.status, 200, JSON.stringify(c.body));
  assert.deepEqual(c.body.items.map((x) => x.x_id), ['2126734751381823585']);
  assert.equal(c.body.counts.dedup, 1);
  assert.equal(c.body.counts.no_link, 1);
  const all = await call('GET', `/x/inbox?since=${since}&all=1`);
  assert.equal(all.body.items.length, 3);
  assert.equal(all.body.items.find((x) => x.x_id === '2126639743358369841').dedup_post_id, created.body.post.id);
  assert.equal((await call('GET', '/x/inbox?since=2026-11-28T18:00:00Z&all=1')).body.items.length, 0, 'window is by post time');
  assert.equal((await call('GET', '/x/inbox')).status, 422);
});

test('webhook: run failure becomes an issue; the X token can read the inbox', async () => {
  const { hook, call } = setup();
  const r = await hook({ id: 'evt_4', type: 'monitor.run.failed', data: { monitorId: 'mon-9', runId: 'run-9', errorSummary: 'X returned 503' } });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  const iss = await call('GET', '/issues?kind=weir_monitor_failed');
  assert.equal(iss.body.items.length, 1);
  assert.equal((await call('GET', '/x/inbox?since=2026-11-28T00:00:00Z', null, CLAUDE_X)).status, 200);
  assert.equal((await hook({ id: 'evt_5', type: 'webhook.test', data: {} })).status, 200);
});

test('webhook: a Weir source outage is one issue for all monitors, and a delivery closes it and the monitor\'s own failure', async () => {
  const { hook, call } = setup();
  const fail = (id, mon, err) => hook({ id, type: 'monitor.run.failed', data: { monitorId: mon, runId: id, errorSummary: err } });
  await fail('evt_o1', 'mon-1', 'no source could be reached: x');
  await fail('evt_o2', 'mon-2', 'no source could be reached: x');
  await fail('evt_o3', 'mon-1', 'no source could be reached: x');
  await fail('evt_o4', 'mon-1', 'query rejected');
  const open = (await call('GET', '/issues?stage=curation')).body.items;
  const down = open.filter((i) => i.kind === 'weir_outage');
  assert.equal(down.length, 1);
  assert.equal(down[0].occurrences, 3);
  assert.equal(JSON.parse(down[0].detail).signals.length, 3);
  assert.equal(open.filter((i) => i.kind === 'weir_monitor_failed').length, 1);
  // mon-2 delivers: the outage closes; mon-1's own failure stays until mon-1 delivers.
  await hook(event('evt_o5', [post('2126734751381823585', 'x https://t.co/a')], { monitorId: 'mon-2' }));
  let left = (await call('GET', '/issues?stage=curation')).body.items.map((i) => i.kind);
  assert.deepEqual(left, ['weir_monitor_failed']);
  await hook(event('evt_o6', [post('2126639743358369841', 'y https://t.co/b')], { monitorId: 'mon-1' }));
  left = (await call('GET', '/issues?stage=curation')).body.items;
  assert.equal(left.length, 0);
});

test('webhook: a delivery made before the last outage failure does not close it; a newer one closes it', async () => {
  const { hook, call } = setup();
  await hook({ id: 'evt_q1', type: 'monitor.run.failed', data: { monitorId: 'mon-1', runId: 'r1', errorSummary: 'no source could be reached: x' } });
  await hook({ id: 'evt_q2', type: 'monitor.run.failed', data: { runId: 'r2', errorSummary: 'query rejected' } });
  const old = event('evt_q3', [post('2126734751381823585', 'x https://t.co/a')], { monitorId: undefined });
  old.createdAt = new Date(Date.now() - 3600e3).toISOString();
  await hook(old);
  const open = (await call('GET', '/issues?stage=curation')).body.items;
  assert.deepEqual(open.map((i) => i.kind).sort(), ['weir_monitor_failed', 'weir_outage']);
  assert.match(open.find((i) => i.kind === 'weir_outage').fingerprint, /^weir:outage:/);
  await hook(event('evt_q4', [post('2126639743358369841', 'y https://t.co/b')], { monitorId: undefined }));
  assert.equal((await call('GET', '/issues?stage=curation')).body.items.length, 0, 'a fresh delivery closes the outage and the failure with no monitor');
  assert.equal(outageSource('no source could be reached: reddit'), 'reddit');
  assert.equal(outageSource('no source could be reached: twitter'), 'x');
  assert.equal(outageSource('query rejected'), null);
});

test('webhook: production relays each verified delivery, unchanged, to WEIR_FORWARD_URL; a bad signature is not relayed', async () => {
  const { hook, env } = setup();
  env.WEIR_FORWARD_URL = 'https://dsb-api-stg.example/webhooks/weir';
  const sent = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => { sent.push({ url: String(url), init }); return new Response('{}', { status: 200 }); };
  const waits = [];
  const ctx = { waitUntil: (p) => waits.push(p) };
  try {
    const ev = event('evt_fwd', [post('2126734751381823585', 'x https://t.co/a')]);
    const raw = JSON.stringify(ev);
    const ts = Math.floor(Date.now() / 1000);
    const headers = { 'content-type': 'application/json', 'weir-timestamp': String(ts), 'weir-event-id': ev.id, 'weir-signature': await signWeir(SECRET, ts, ev.id, raw) };
    const res = await handle(new Request('https://dsb-api/webhooks/weir', { method: 'POST', headers, body: raw }), env, ctx);
    assert.equal(res.status, 200);
    await Promise.all(waits);
    assert.equal(sent.length, 1);
    assert.equal(sent[0].url, env.WEIR_FORWARD_URL);
    assert.equal(sent[0].init.body, raw);
    assert.equal(sent[0].init.headers['weir-signature'], headers['weir-signature']);
    assert.equal(sent[0].init.headers['weir-event-id'], 'evt_fwd');
    assert.equal((await hook(ev, { sig: 'ab'.repeat(32) })).status, 401);
    assert.equal(sent.length, 1, 'unsigned deliveries are not relayed');
  } finally {
    globalThis.fetch = realFetch;
  }
});

test('a Weir outage is one issue: agent reports, the webhook and the failed radar run fold together; a delivery closes it', async () => {
  const { hook, call } = setup();
  const rep = (fingerprint, kind, summary) => call('POST', '/issues', { fingerprint, kind, severity: 'warning', stage: 'curation', summary, detail: 'MCP server Weir connection timed out' });
  assert.equal((await rep('weir-inbox-stale:x_radar', 'weir_inbox_stale', 'Weir inbox last delivery over 5 h old')).status, 201);
  assert.equal((await rep('weir-unavailable:x_radar', 'weir_unavailable', 'Weir MCP did not connect (CONNECT_TIMEOUT)')).status, 201);
  await hook({ id: 'evt_w1', type: 'monitor.run.failed', data: { monitorId: 'mon-1', runId: 'r1', errorSummary: 'no source could be reached: x' } });
  let open = (await call('GET', '/issues')).body.items;
  assert.equal(open.length, 1, JSON.stringify(open.map((i) => i.kind)));
  assert.equal(open[0].kind, 'weir_outage');
  assert.equal(open[0].severity, 'warning');
  assert.equal(open[0].occurrences, 3);

  // The radar run fails because of Weir: the outage turns red, and no job_failed issue of its own (sweep included).
  const job = await call('POST', '/jobs', { job: 'x-radar' });
  assert.equal(job.status, 201, JSON.stringify(job.body));
  const id = job.body.job.id;
  const fin = await call('PATCH', `/jobs/${id}`, { status: 'error', notes: 'Weir unavailable (MCP CONNECT_TIMEOUT). Posts created: 0.' });
  assert.equal(fin.status, 200, JSON.stringify(fin.body));
  await call('POST', '/sweep', {});
  open = (await call('GET', '/issues')).body.items;
  assert.deepEqual(open.map((i) => i.kind), ['weir_outage']);
  assert.equal(open[0].severity, 'error');
  const d = JSON.parse(open[0].detail);
  assert.deepEqual(d.signals.map((x) => x.kind), ['weir_inbox_stale', 'weir_unavailable', 'weir_source_down', 'weir_outage']);
  assert.equal(d.signals[3].job_run_id, id);
  // A warning after that does not lower it.
  await rep('weir-unavailable:x_radar', 'weir_unavailable', 'Still down at 17:00');
  assert.equal((await call('GET', '/issues')).body.items[0].severity, 'error');

  // Weir delivers again: the outage closes, and the folded run still does not come back as job_failed.
  await hook(event('evt_w2', [post('2126734751381823585', 'x https://t.co/a')]));
  await call('POST', '/sweep', {});
  assert.equal((await call('GET', '/issues')).body.items.length, 0);

  // A radar error that is not about Weir stays a job_failed issue.
  const j2 = await call('POST', '/jobs', { job: 'x-radar' });
  await call('PATCH', `/jobs/${j2.body.job.id}`, { status: 'error', notes: 'inbox write returned 500 (Weir data looked fine)' });
  assert.deepEqual((await call('GET', '/issues')).body.items.map((i) => i.kind), ['job_failed']);
});

test('a radar run that fails on Weir with no earlier report opens the outage itself; a new outage after the close is a new issue', async () => {
  const { hook, call } = setup();
  const j = await call('POST', '/jobs', { job: 'x-radar' });
  await call('PATCH', `/jobs/${j.body.job.id}`, { status: 'error', notes: 'Weir MCP CONNECT_TIMEOUT' });
  let open = (await call('GET', '/issues')).body.items;
  assert.deepEqual(open.map((i) => [i.kind, i.severity]), [['weir_outage', 'error']]);
  const first = open[0].fingerprint;
  await hook(event('evt_n1', [post('2126734751381823585', 'x https://t.co/a')]));
  assert.equal((await call('GET', '/issues')).body.items.length, 1, 'only the radar knows its own failure is over');
  await new Promise((r) => setTimeout(r, 5));
  const ok = await call('POST', '/jobs', { job: 'x-radar' });
  await call('PATCH', `/jobs/${ok.body.job.id}`, { status: 'ok', notes: 'read 20 posts' });
  assert.equal((await call('GET', '/issues')).body.items.length, 0);
  await call('POST', '/issues', { fingerprint: 'weir-down', kind: 'weir_unavailable', severity: 'warning', stage: 'curation', summary: 'down again' });
  open = (await call('GET', '/issues')).body.items;
  assert.equal(open.length, 1);
  assert.notEqual(open[0].fingerprint, first);
  assert.equal(open[0].severity, 'warning');
});

test('an ignored outage keeps covering the radar runs it breaks for 6 h; x_radar spelling folds too', async () => {
  const { call, env } = setup();
  await call('POST', '/issues', { fingerprint: 'w', kind: 'weir_unavailable', severity: 'warning', stage: 'curation', summary: 'down', detail: { failed_at: 'not a date' } });
  const o = (await call('GET', '/issues')).body.items[0];
  assert.ok(Number.isFinite(Date.parse(JSON.parse(o.detail).failed_at)));
  const res = await handle(
    new Request(`https://dsb-api/issues/${o.id}`, { method: 'PATCH', headers: { 'content-type': 'application/json', 'x-internal-token': env.INTERNAL_TOKEN }, body: JSON.stringify({ status: 'ignored', resolution: 'known Weir outage' }) }),
    env
  );
  const ig = await res.json();
  assert.equal(ig.issue && ig.issue.status, 'ignored', JSON.stringify(ig));
  const j = await call('POST', '/jobs', { job: 'x_radar' });
  await call('PATCH', `/jobs/${j.body.job.id}`, { status: 'error', notes: 'Weir MCP did not connect' });
  await call('POST', '/sweep', {});
  assert.equal((await call('GET', '/issues')).body.items.length, 0);
});

test('an MCP-only outage is not closed by a delivery; the next radar run that ends ok closes it', async () => {
  const { hook, call } = setup();
  await call('POST', '/issues', { fingerprint: 'w', kind: 'weir_unavailable', severity: 'warning', stage: 'curation', summary: 'MCP CONNECT_TIMEOUT' });
  await hook(event('evt_m1', [post('2126734751381823585', 'x https://t.co/a')]));
  assert.equal((await call('GET', '/issues')).body.items.length, 1, 'webhooks working says nothing about the MCP');
  await new Promise((r) => setTimeout(r, 5));
  const deg = await call('POST', '/jobs', { job: 'x-radar' });
  await call('PATCH', `/jobs/${deg.body.job.id}`, { status: 'ok', notes: 'Weir MCP did not connect; inbox stale, 0 posts' });
  assert.equal((await call('GET', '/issues')).body.items.length, 1, 'an ok run that still says Weir was down closes nothing');
  const bad = await call('POST', '/jobs', { job: 'x-radar' });
  await call('PATCH', `/jobs/${bad.body.job.id}`, { status: 'error', notes: 'Weir returned 20 posts but the inbox write failed (D1 error)' });
  assert.deepEqual((await call('GET', '/issues')).body.items.map((i) => i.kind).sort(), ['job_failed', 'weir_outage'], 'not a Weir outage word');
  const j = await call('POST', '/jobs', { job: 'x-radar' });
  await call('PATCH', `/jobs/${j.body.job.id}`, { status: 'ok', notes: 'read 20 posts' });
  assert.deepEqual((await call('GET', '/issues')).body.items.map((i) => i.kind), ['job_failed']);
});

test('the outage issue carries what Weir\'s status page says, and says to check our side when Weir is operational', async () => {
  const { call, env } = setup();
  const keep = weirPage;
  statusReads = 0;
  await call('POST', '/issues', { fingerprint: 'w1', kind: 'weir_unavailable', severity: 'warning', stage: 'curation', summary: 'MCP CONNECT_TIMEOUT' });
  await call('POST', '/issues', { fingerprint: 'w2', kind: 'weir_inbox_stale', severity: 'warning', stage: 'curation', summary: 'inbox 5 h old' });
  let o = (await call('GET', '/issues')).body.items[0];
  assert.equal(statusReads, 1, 'read once per 10 min');
  assert.equal(o.summary, 'Weir outage: inbox 5 h old (2 reports). Weir status: X Degraded, Monitors Degraded (last 3 hours)');
  const d = JSON.parse(o.detail);
  assert.equal(d.weir_status.weir_side, true);
  assert.equal(d.weir_status.headline, 'We are having an outage');
  assert.equal(d.weir_status.components.find((c) => c.name === 'X').note, 'Busy: 42% of requests were turned away');
  assert.equal(d.weir_status.components.length, 4, 'the 7-day list and the nav are not components');
  assert.match(o.suggested_action, /^An outage on Weir's side/);

  // Weir's page turns green while we still get nothing: the sweep's refresh (15 min later) points at our side.
  weirPage = page([row('API', 'Operational'), row('X', 'Operational'), row('Monitors', 'Operational'), row('Webhooks', 'Operational')], 'All systems operational');
  const { refreshWeirOutageStatus } = await import('../src/issues.js');
  assert.equal(await refreshWeirOutageStatus(env.DB), null, 'fresh status is not read again');
  const r = await refreshWeirOutageStatus(env.DB, new Date(Date.now() + 16 * 60000).toISOString());
  assert.equal(r.weir_side, false);
  o = (await call('GET', '/issues')).body.items[0];
  assert.equal(o.summary, 'Weir outage: inbox 5 h old (2 reports). Weir status: all operational, so check our side');
  assert.match(o.suggested_action, /more likely on our side/);

  // An unreadable page never blocks the report.
  weirPage = null;
  const r2 = await refreshWeirOutageStatus(env.DB, new Date(Date.now() + 40 * 60000).toISOString());
  assert.equal(r2.weir_side, null);
  assert.match((await call('GET', '/issues')).body.items[0].summary, /Weir status page answered 503$/);
  weirPage = keep;
});
