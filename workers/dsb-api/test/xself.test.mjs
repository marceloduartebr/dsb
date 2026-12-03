import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handle } from '../src/index.js';
import { createD1 } from './d1-sqlite.mjs';
import { signWeir } from '../src/xinbox.js';
import { blogKey } from '../src/xself.js';

const SECRET = 'whsec_test_000000000000000000000000';
const T = { INTERNAL_TOKEN: 'internal-000000000000000000000000', TOKEN_CLAUDE: 'claude-0000000000000000000000000000', TOKEN_CLAUDE_X: 'claudex-000000000000000000000000000' };
const COVER = 'https://covers.duarte.top/covers/20261202-test.jpg';

// No network in tests: t.co answers a redirect only for the links listed here.
const TCO = {};
globalThis.fetch = async (url) => new Response(null, TCO[String(url)] ? { status: 301, headers: { location: TCO[String(url)] } } : { status: 404 });

function setup() {
  const env = { DB: createD1(), ...T, WEIR_WEBHOOK_SECRET: SECRET };
  const call = async (method, path, body, { token = T.TOKEN_CLAUDE, internal = false } = {}) => {
    const headers = { 'content-type': 'application/json' };
    if (internal) {
      headers['x-internal-token'] = T.INTERNAL_TOKEN;
      headers['x-actor'] = 'marcelo@app';
    } else headers.Authorization = `Bearer ${token}`;
    const res = await handle(new Request(`https://dsb-api${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined }), env);
    return { status: res.status, body: await res.json() };
  };
  let n = 0;
  const hook = async (results) => {
    const ev = { id: `evt_own_${++n}`, type: 'monitor.result.created', data: { monitorId: 'mon-own', runId: `run-${n}`, results } };
    const raw = JSON.stringify(ev);
    const ts = Math.floor(Date.now() / 1000);
    const headers = { 'content-type': 'application/json', 'weir-timestamp': String(ts), 'weir-event-id': ev.id, 'weir-signature': await signWeir(SECRET, ts, ev.id, raw) };
    const res = await handle(new Request('https://dsb-api/webhooks/weir', { method: 'POST', headers, body: raw }), env);
    return { status: res.status, body: await res.json() };
  };
  const sql = (q, ...b) => env.DB.prepare(q).bind(...b).run();
  const one = (q, ...b) => env.DB.prepare(q).bind(...b).first();
  return { env, call, hook, sql, one };
}

/** A tweet id whose snowflake time is `ms`. */
const idAt = (ms) => String((BigInt(ms) - 1288834974657n) << 22n);
const tweet = (id, links, author = 'DSBriefing') => ({
  id,
  text: `Resumo do caso.\n\nBriefing completo: https://t.co/abc${id.slice(-3)}`,
  url: `https://x.com/${author}/status/${id}`,
  author: { username: author },
  entities: { urls: links }
});

/** A post published on the blog at https://dsb.duarte.top/briefings/<key>, with an X publication in `x` state. */
async function blogPost(ctx, key, x = null) {
  const { call } = ctx;
  const p = await call('POST', '/posts', { topic: `T ${key}`, type: 'incident', country: 'BR', source_name: 'S', source_url: `https://example.com/${key}`, slug: key, briefing_md: '# b', post_text: 'p' });
  assert.equal(p.status, 201, JSON.stringify(p.body));
  const id = p.body.post.id;
  await call('POST', `/posts/${id}/status`, { to: 'approved', notes: 'ok' }, { internal: true });
  await call('PATCH', `/posts/${id}`, { image_source: 'generated', image_url: COVER });
  const b = await call('POST', '/publications', { post_id: id, channel: 'blog' });
  await call('POST', `/publications/${b.body.publication.id}/result`, { status: 'published', url: `https://dsb.duarte.top/briefings/${key}` });
  let pub = null;
  if (x) {
    pub = (await call('POST', '/publications', { post_id: id, channel: 'x' }, { token: T.TOKEN_CLAUDE_X })).body.publication;
    if (x !== 'pending') {
      const r = await call('POST', `/publications/${pub.id}/result`, x, { token: T.TOKEN_CLAUDE_X });
      assert.equal(r.status, 200, JSON.stringify(r.body));
      pub = r.body.publication;
    }
  }
  return { id, pub };
}

const UNCERTAIN = { status: 'failed', error: 'UNCERTAIN: Post clicked, tweet not visible; check @DSBriefing before any retry' };
const ago = (min) => new Date(Date.now() - min * 60000).toISOString();

test('blogKey reads the blog file id from PT, ES and EN links only', () => {
  assert.equal(blogKey('https://dsb.duarte.top/briefings/2026-12-02-canada-nexcol-invasao'), '2026-12-02-canada-nexcol-invasao');
  assert.equal(blogKey('https://dsb.duarte.top/es/briefings/2026-12-02-a/'), '2026-12-02-a');
  assert.equal(blogKey('https://example.com/briefings/2026-12-02-a'), null);
  assert.equal(blogKey('https://dsb.duarte.top/briefings/a%25b'), null);
});

test('an UNCERTAIN publication whose tweet shows up is recorded published and its issues close', async () => {
  const ctx = setup();
  const { call, hook, sql, one } = ctx;
  const { id, pub } = await blogPost(ctx, '2026-12-02-cisa-agentic-offensive-frameworks-federal-agencies', UNCERTAIN);
  await call('POST', '/issues', { fingerprint: `x:uncertain:post:${id}`, kind: 'x_uncertain', severity: 'critical', stage: 'x', summary: 'may be live', post_id: id }, { token: T.TOKEN_CLAUDE_X });
  const job = (await call('POST', '/jobs', { job: 'x-publish' }, { token: T.TOKEN_CLAUDE_X })).body.job;
  const fin = await call('POST', `/jobs/${job.id}/finish`, { status: 'error', notes: '#232 UNCERTAIN' }, { token: T.TOKEN_CLAUDE_X });
  assert.equal(fin.status, 200, 'POST /jobs/:id/finish is an alias the X token may use');
  assert.equal((await one(`SELECT status FROM issues WHERE fingerprint = ?1`, `job_failed:${job.id}`)).status, 'open');

  const tid = idAt(Date.now() - 20 * 60000);
  const r = await hook([tweet(tid, [`https://dsb.duarte.top/briefings/2026-12-02-cisa-agentic-offensive-frameworks-federal-agencies/`])]);
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.body.own, 1);
  assert.equal(r.body.inserted, 0, 'own tweets do not go to the radar inbox');
  assert.equal(r.body.self.reconcile.recorded, 1);

  const p = await one('SELECT * FROM publications WHERE id = ?1', pub.id);
  assert.equal(p.status, 'published');
  assert.equal(p.external_id, tid);
  assert.equal(p.url, `https://x.com/DSBriefing/status/${tid}`);
  assert.ok(p.body.startsWith('Resumo'));
  assert.equal(p.last_error, null);
  const open = (await call('GET', `/issues?post_id=${id}`, null, { internal: true })).body.items;
  assert.deepEqual(open.map((i) => i.kind), [], 'x_uncertain and publication_failed closed');
  assert.equal((await one(`SELECT resolved_by FROM issues WHERE fingerprint = ?1`, `job_failed:${job.id}`)).resolved_by, 'system');
  await call('POST', '/sweep', null, { internal: true });
  assert.equal((await one(`SELECT COUNT(*) AS n FROM issues WHERE fingerprint = ?1 AND status = 'open'`, `job_failed:${job.id}`)).n, 0, 'the sweep does not reopen it');
  void sql;
});

test('a later delivery without the tweet releases the UNCERTAIN publication; an unlinked own tweet blocks it', async () => {
  const ctx = setup();
  const { hook, sql, one, call } = ctx;
  const a = await blogPost(ctx, '2026-12-02-a', UNCERTAIN);
  const b = await blogPost(ctx, '2026-12-02-b', null);
  await sql(`UPDATE publications SET updated_at = ?2 WHERE id = ?1`, a.pub.id, ago(60));

  // Too soon after the failure: no release yet.
  await sql(`UPDATE publications SET updated_at = ?2 WHERE id = ?1`, a.pub.id, ago(5));
  await hook([tweet(idAt(Date.now() - 60000), ['https://dsb.duarte.top/briefings/2026-12-02-b'])]);
  assert.ok((await one('SELECT last_error FROM publications WHERE id = ?1', a.pub.id)).last_error.startsWith('UNCERTAIN'));
  const bx = await one(`SELECT status, agent FROM publications WHERE post_id = ?1 AND channel = 'x'`, b.id);
  assert.deepEqual({ ...bx }, { status: 'published', agent: 'weir' }, 'a tweet for a post with no X row records it');

  // An own tweet without a blog link near the failure: never release.
  await sql(`UPDATE publications SET updated_at = ?2 WHERE id = ?1`, a.pub.id, ago(60));
  await sql(`UPDATE x_own SET received_at = ?1`, ago(1));
  await hook([tweet(idAt(Date.now() - 50 * 60000), [])]);
  await call('POST', '/sweep', null, { internal: true });
  assert.ok((await one('SELECT last_error FROM publications WHERE id = ?1', a.pub.id)).last_error.startsWith('UNCERTAIN'));

  await sql(`DELETE FROM x_own WHERE post_id IS NULL`);
  const s = await call('POST', '/sweep', null, { internal: true });
  assert.equal(s.body.x_self.release.released, 1, JSON.stringify(s.body.x_self));
  const p = await one('SELECT status, last_error FROM publications WHERE id = ?1', a.pub.id);
  assert.equal(p.status, 'failed');
  assert.ok(p.last_error.startsWith('RELEASED (auto)'));
  // The X round can claim it again.
  const again = await call('POST', '/publications', { post_id: a.id, channel: 'x' }, { token: T.TOKEN_CLAUDE_X });
  assert.equal(again.body.publication.retry, true);
});

test('a second tweet for a published post raises x_duplicate; a missing body is filled', async () => {
  const ctx = setup();
  const { hook, one } = ctx;
  const t1 = idAt(Date.now() - 30 * 60000);
  const a = await blogPost(ctx, '2026-12-02-dup', { status: 'published', url: `https://x.com/DSBriefing/status/${t1}`, external_id: t1 });
  assert.equal(a.pub.body, null);
  await hook([tweet(t1, ['https://dsb.duarte.top/briefings/2026-12-02-dup'])]);
  assert.ok((await one('SELECT body FROM publications WHERE id = ?1', a.pub.id)).body.startsWith('Resumo'), 'body filled');
  const t2 = idAt(Date.now() - 10 * 60000);
  await hook([tweet(t2, ['https://dsb.duarte.top/briefings/2026-12-02-dup'])]);
  const dup = await one(`SELECT severity, summary FROM issues WHERE kind = 'x_duplicate'`);
  assert.equal(dup.severity, 'critical');
  assert.ok(dup.summary.includes(t2));
});

test('a pending publication is left to its run for 30 min', async () => {
  const ctx = setup();
  const { hook, sql, one, call } = ctx;
  const a = await blogPost(ctx, '2026-12-02-p', 'pending');
  await hook([tweet(idAt(Date.now() - 60000), ['https://dsb.duarte.top/briefings/2026-12-02-p'])]);
  assert.equal((await one('SELECT status FROM publications WHERE id = ?1', a.pub.id)).status, 'pending');
  await sql(`UPDATE publications SET updated_at = ?2 WHERE id = ?1`, a.pub.id, ago(45));
  await call('POST', '/sweep', null, { internal: true });
  assert.equal((await one('SELECT status FROM publications WHERE id = ?1', a.pub.id)).status, 'published');
});

test('Admin actions: live, retry and skip; agents cannot use them', async () => {
  const ctx = setup();
  const { call, one } = ctx;
  const a = await blogPost(ctx, '2026-12-02-l', UNCERTAIN);
  const b = await blogPost(ctx, '2026-12-02-r', UNCERTAIN);
  const c = await blogPost(ctx, '2026-12-02-s', { status: 'failed', error: 'X said: rate limit' });
  await call('POST', '/issues', { fingerprint: `x:uncertain:post:${a.id}`, kind: 'x_uncertain', severity: 'critical', stage: 'x', summary: 'may be live', post_id: a.id });
  await call('POST', '/sweep', null, { internal: true });

  assert.equal((await call('POST', `/publications/${a.pub.id}/action`, { action: 'retry' })).status, 403);
  assert.equal((await call('POST', `/publications/${a.pub.id}/action`, { action: 'retry' }, { token: T.TOKEN_CLAUDE_X })).status, 403);
  assert.equal((await call('POST', `/publications/${a.pub.id}/action`, { action: 'live', url: 'https://x.com/someone/status/1' }, { internal: true })).body.error, 'invalid_url');

  const tid = '2128460908150091951';
  const live = await call('POST', `/publications/${a.pub.id}/action`, { action: 'live', url: `https://twitter.com/DSBriefing/status/${tid}?s=20` }, { internal: true });
  assert.equal(live.status, 200, JSON.stringify(live.body));
  assert.equal(live.body.publication.status, 'published');
  assert.equal(live.body.publication.url, `https://x.com/DSBriefing/status/${tid}`);
  assert.equal(live.body.publication.published_at, '2026-12-03T12:06:40.051Z');
  // The rejections above are issues of their own (source api); the X ones must be closed.
  const left = (await call('GET', `/issues?post_id=${a.id}&stage=x`, null, { internal: true })).body.items;
  assert.equal(left.length, 0, JSON.stringify(left.map((i) => [i.kind, i.fingerprint, i.summary])));

  const retry = await call('POST', `/publications/${b.pub.id}/action`, { action: 'retry' }, { internal: true });
  assert.ok(retry.body.publication.last_error.startsWith('RELEASED by marcelo@app'));
  assert.equal(retry.body.publication.status, 'failed');

  assert.equal((await call('POST', `/publications/${c.pub.id}/action`, { action: 'skip' }, { internal: true })).body.error, 'field_required');
  const skip = await call('POST', `/publications/${c.pub.id}/action`, { action: 'skip', reason: 'old news' }, { internal: true });
  assert.equal(skip.body.publication.status, 'skipped');
  assert.equal((await call('POST', `/publications/${c.pub.id}/action`, { action: 'retry' }, { internal: true })).body.error, 'publication_settled');
  assert.equal((await one(`SELECT COUNT(*) AS n FROM issues WHERE fingerprint = ?1 AND status = 'open'`, `publication_failed:${c.pub.id}`)).n, 0);
});

test('replies and retweets from @DSBriefing are ignored; a t.co-only tweet is expanded to its blog link', async () => {
  const ctx = setup();
  const { hook, one } = ctx;
  const a = await blogPost(ctx, '2026-12-02-t', UNCERTAIN);
  const reply = { ...tweet(idAt(Date.now() - 120000), ['https://dsb.duarte.top/briefings/2026-12-02-t']), inReplyToId: '1' };
  const rt = { ...tweet(idAt(Date.now() - 110000), []), retweetedPost: { entities: { urls: ['https://dsb.duarte.top/briefings/2026-12-02-t'] } } };
  const r1 = await hook([reply, rt]);
  assert.equal(r1.body.own, 0);
  assert.equal((await one('SELECT status FROM publications WHERE id = ?1', a.pub.id)).status, 'failed');
  const id = idAt(Date.now() - 100000);
  TCO[`https://t.co/abc${id.slice(-3)}`] = 'https://dsb.duarte.top/briefings/2026-12-02-t';
  const shape = { externalId: id, body: `Resumo.\n\nBriefing completo: https://t.co/abc${id.slice(-3)}`, authorHandle: 'DSBriefing', url: `https://x.com/DSBriefing/status/${id}` };
  await hook([shape]);
  assert.equal((await one('SELECT status, external_id FROM publications WHERE id = ?1', a.pub.id)).external_id, id);
});

test('a published row with only a url: a different tweet is a duplicate, not a fill', async () => {
  const ctx = setup();
  const { hook, one } = ctx;
  const a = await blogPost(ctx, '2026-12-02-u', { status: 'published', url: 'https://x.com/DSBriefing/status/2128460318921863266' });
  await hook([tweet(idAt(Date.now() - 60000), ['https://dsb.duarte.top/briefings/2026-12-02-u'])]);
  assert.equal((await one(`SELECT COUNT(*) AS n FROM issues WHERE kind = 'x_duplicate'`)).n, 1);
  assert.equal((await one('SELECT external_id FROM publications WHERE id = ?1', a.pub.id)).external_id, null);
});

test('job_failed settles only for runs that failed on X publications', async () => {
  const ctx = setup();
  const { call, hook, one } = ctx;
  const X = { token: T.TOKEN_CLAUDE_X };
  // Run 1: signed out, no publication touched → stays open.
  const j1 = (await call('POST', '/jobs', { job: 'x-publish' }, X)).body.job;
  await call('POST', '/issues', { fingerprint: 'x:signed-out', kind: 'x_signed_out', severity: 'critical', stage: 'x', summary: 'signed out' }, X);
  await call('PATCH', `/jobs/${j1.id}`, { status: 'error', notes: 'not signed in' }, X);
  // Run 2: one UNCERTAIN publication, later found live.
  const j2 = (await call('POST', '/jobs', { job: 'x-publish' }, X)).body.job;
  const a = await blogPost(ctx, '2026-12-02-j', UNCERTAIN);
  await call('POST', '/issues', { fingerprint: `x:uncertain:post:${a.id}`, kind: 'x_uncertain', severity: 'critical', stage: 'x', summary: 'maybe', post_id: a.id }, X);
  await call('PATCH', `/jobs/${j2.id}`, { status: 'error', notes: 'UNCERTAIN' }, X);
  // Run 1's issue window overlaps run 2's issues only if they ran together; here run 1 closed first.
  await hook([tweet(idAt(Date.now() - 30000), ['https://dsb.duarte.top/briefings/2026-12-02-j'])]);
  assert.equal((await one(`SELECT status FROM issues WHERE fingerprint = ?1`, `job_failed:${j2.id}`)).status, 'resolved');
  assert.equal((await one(`SELECT status FROM issues WHERE fingerprint = ?1`, `job_failed:${j1.id}`)).status, 'open');
});

test('Admin retry is refused on a publication a run claimed minutes ago', async () => {
  const ctx = setup();
  const a = await blogPost(ctx, '2026-12-02-q', 'pending');
  const r = await ctx.call('POST', `/publications/${a.pub.id}/action`, { action: 'retry' }, { internal: true });
  assert.equal(r.body.error, 'publication_in_progress');
});

test('a blog URL stored with a trailing slash or capitals still matches the tweet link', async () => {
  const ctx = setup();
  const { hook, sql, one } = ctx;
  const a = await blogPost(ctx, '2026-12-03-estapar-vazamento-cartoes-vaga-inteligente', UNCERTAIN);
  await sql(`UPDATE publications SET url = url || '/' WHERE post_id = ?1 AND channel = 'blog'`, a.id);
  await sql(`UPDATE publications SET url = replace(url, 'estapar', 'Estapar') WHERE post_id = ?1 AND channel = 'blog'`, a.id);
  await hook([tweet(idAt(Date.now() - 60000), ['https://dsb.duarte.top/briefings/2026-12-03-estapar-vazamento-cartoes-vaga-inteligente'])]);
  assert.equal((await one('SELECT status FROM publications WHERE id = ?1', a.pub.id)).status, 'published');
});
