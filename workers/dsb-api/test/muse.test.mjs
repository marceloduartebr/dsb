import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handle } from '../src/index.js';
import { createD1 } from './d1-sqlite.mjs';

const CLAUDE = 'claude-0000000000000000000000000000';
const MUSE = 'muse-000000000000000000000000000000';
const INTERNAL = 'internal-000000000000000000000000';

function setup(extra = {}) {
  const env = { DB: createD1(), INTERNAL_TOKEN: INTERNAL, TOKEN_CLAUDE: CLAUDE, TOKEN_MUSE: MUSE, ...extra };
  const call = async (method, path, body, who = 'claude') => {
    const headers = { 'content-type': 'application/json' };
    if (who === 'marcelo') Object.assign(headers, { 'x-internal-token': INTERNAL, 'x-actor': 'marcelo@app' });
    else headers.Authorization = `Bearer ${who === 'muse' ? MUSE : CLAUDE}`;
    const res = await handle(new Request(`https://dsb-api${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined }), env);
    return { status: res.status, body: await res.json() };
  };
  const rows = async (sql) => (await env.DB.prepare(sql).all()).results;
  /** Sends a link as `who` and has a Claude run turn it into a post. */
  const written = async (url, who) => {
    const { id } = (await call('POST', '/intake/requests', { url }, who)).body.request;
    await call('POST', `/intake/requests/${id}/claim`);
    const post = (await call('POST', '/posts', { topic: `T ${url}`, type: 'news', source_url: url })).body.post;
    assert.equal((await call('POST', `/intake/requests/${id}/result`, { status: 'done', post_id: post.id })).status, 200);
    return post.id;
  };
  return { env, call, rows, written };
}

test('Muse: checks for duplicates and sends a link, recorded as muse', async () => {
  const { call } = setup();
  const d = await call('GET', '/dedup?url=https://example.com/a', null, 'muse');
  assert.equal(d.status, 200);
  assert.equal(d.body.free, true);
  const r = await call('POST', '/intake/requests', { url: 'https://example.com/a', note: 'New breach' }, 'muse');
  assert.equal(r.status, 201);
  assert.equal(r.body.request.requested_by, 'muse');
});

test('Muse: every other route is refused with scope_muse', async () => {
  const { call } = setup();
  for (const [m, p, b] of [
    ['GET', '/posts'], ['GET', '/posts/1'], ['POST', '/posts', { topic: 'x' }], ['PATCH', '/posts/1', { topic: 'x' }],
    ['POST', '/posts/1/status', { to: 'approved' }], ['POST', '/posts/1/keys', {}], ['GET', '/queue/blog'],
    ['POST', '/publications', { post_id: 1, channel: 'x' }], ['GET', '/intake/requests'], ['POST', '/intake/requests/1/claim'],
    ['POST', '/intake/requests/1/result', { status: 'refused', reason: 'x' }], ['GET', '/issues'], ['POST', '/issues', {}],
    ['POST', '/jobs', { job: 'x-publish' }], ['POST', '/schedule/claim', { job: 'x_publish' }], ['POST', '/schedule/tick'],
    ['POST', '/sweep'], ['PATCH', '/schedule/blog', {}], ['GET', '/metrics'], ['GET', '/x/inbox']
  ]) {
    const r = await call(m, p, b, 'muse');
    assert.equal(r.status, 403, `${m} ${p}`);
    assert.equal(r.body.error, 'scope_muse', `${m} ${p}`);
  }
});

test('Muse: a duplicate link is an answer, not an issue', async () => {
  const { call, rows } = setup();
  await call('POST', '/posts', { topic: 'T', type: 'news', source_url: 'https://example.com/covered' });
  assert.equal((await call('POST', '/intake/requests', { url: 'https://example.com/covered' }, 'muse')).body.error, 'subject_already_covered');
  await call('POST', '/intake/requests', { url: 'https://example.com/b' }, 'muse');
  assert.equal((await call('POST', '/intake/requests', { url: 'https://example.com/b' }, 'muse')).body.error, 'intake_already_open');
  assert.deepEqual(await rows('SELECT * FROM issues'), []);
});

test('Muse: the answer to its link pushes nothing to Marcelo; his own still does', async () => {
  const { rows, written } = setup();
  await written('https://example.com/m', 'muse');
  assert.deepEqual(await rows(`SELECT * FROM push_outbox WHERE kind = 'link_answer'`), []);
  await written('https://example.com/u', 'marcelo');
  assert.equal((await rows(`SELECT * FROM push_outbox WHERE kind = 'link_answer'`)).length, 1);
});

test('Muse: posts from its links are labelled link_from muse; others are null', async () => {
  const { call, written } = setup();
  const m = await written('https://example.com/m', 'muse');
  const u = await written('https://example.com/u', 'marcelo');
  const by = Object.fromEntries((await call('GET', '/posts')).body.items.map((p) => [p.id, p.link_from]));
  assert.deepEqual(by, { [m]: 'muse', [u]: null });
  assert.equal((await call('GET', `/posts/${m}`)).body.post.link_from, 'muse');
  assert.equal((await call('GET', `/posts/${u}`)).body.post.link_from, null);
});

test('Muse: the weekly metrics count its posts as muse, not as Marcelo', async () => {
  const { call, written } = setup();
  await written('https://example.com/m', 'muse');
  await written('https://example.com/u', 'marcelo');
  const { curated } = (await call('GET', '/metrics?weeks=1')).body.weeks[0];
  assert.equal(curated.muse, 1);
  assert.equal(curated.user, 1);
  assert.equal(curated.total, 2);
});

test('Muse: a refused link is not queued again; it gets the reason, and Marcelo can still send it', async () => {
  const { call, rows } = setup();
  const url = 'https://example.com/weak';
  const { id } = (await call('POST', '/intake/requests', { url }, 'muse')).body.request;
  await call('POST', `/intake/requests/${id}/claim`);
  await call('POST', `/intake/requests/${id}/result`, { status: 'refused', reason: 'sem fato verificável' });
  const again = await call('POST', '/intake/requests', { url }, 'muse');
  assert.equal(again.status, 409);
  assert.equal(again.body.error, 'intake_refused');
  assert.match(again.body.message, /sem fato verificável/);
  assert.deepEqual(await rows('SELECT * FROM issues'), []);
  assert.equal((await call('POST', '/intake/requests', { url }, 'marcelo')).status, 201);
});

test('Muse: a refused generic page (the KEV catalog) can come back for another CVE', async () => {
  const { call } = setup();
  const url = 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog';
  assert.equal((await call('GET', `/dedup?url=${encodeURIComponent(url)}`, null, 'muse')).body.generic_url, true);
  const { id } = (await call('POST', '/intake/requests', { url, note: 'CVE-2026-0001' }, 'muse')).body.request;
  await call('POST', `/intake/requests/${id}/claim`);
  await call('POST', `/intake/requests/${id}/result`, { status: 'refused', reason: 'fraco' });
  assert.equal((await call('POST', '/intake/requests', { url, note: 'CVE-2026-0002' }, 'muse')).status, 201);
});

test('Muse: when Marcelo sends a link Muse already queued, the request becomes his, without Muse\'s note', async () => {
  const { call, rows } = setup();
  const url = 'https://example.com/both';
  const { id } = (await call('POST', '/intake/requests', { url, note: 'Muse tip' }, 'muse')).body.request;
  const his = await call('POST', '/intake/requests', { url, note: 'check the date' }, 'marcelo');
  assert.equal(his.status, 201);
  assert.deepEqual([his.body.request.id, his.body.request.requested_by, his.body.request.note], [id, 'marcelo@app', 'check the date']);
  await call('POST', `/intake/requests/${id}/claim`);
  await call('POST', `/intake/requests/${id}/result`, { status: 'refused', reason: 'fraco' });
  assert.equal((await rows(`SELECT * FROM push_outbox WHERE kind = 'link_answer'`)).length, 1);
  // his own live link is still a plain 409
  await call('POST', '/intake/requests', { url: 'https://example.com/his' }, 'marcelo');
  assert.equal((await call('POST', '/intake/requests', { url: 'https://example.com/his' }, 'marcelo')).body.error, 'intake_already_open');
});

test('Muse: Marcelo does not take over a request already being reviewed, nor one for a generic page', async () => {
  const { call } = setup();
  const url = 'https://example.com/claimed';
  const { id } = (await call('POST', '/intake/requests', { url }, 'muse')).body.request;
  await call('POST', `/intake/requests/${id}/claim`);
  assert.equal((await call('POST', '/intake/requests', { url }, 'marcelo')).body.error, 'intake_already_open');
  const kev = 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog';
  await call('POST', '/intake/requests', { url: kev, note: 'CVE-2026-0001' }, 'muse');
  assert.equal((await call('POST', '/intake/requests', { url: kev, note: 'CVE-2026-0002' }, 'marcelo')).body.error, 'intake_already_open');
});
