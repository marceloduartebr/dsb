import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handle } from '../src/index.js';
import { createD1 } from './d1-sqlite.mjs';
import { signWeir, snowflakeTime, toItem, outageSource } from '../src/xinbox.js';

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
  const down = open.filter((i) => i.kind === 'weir_source_down');
  assert.equal(down.length, 1);
  assert.equal(down[0].occurrences, 3);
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
  assert.deepEqual(open.map((i) => i.kind).sort(), ['weir_monitor_failed', 'weir_source_down']);
  assert.equal(open.find((i) => i.kind === 'weir_source_down').fingerprint, 'weir:source_down:x');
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
