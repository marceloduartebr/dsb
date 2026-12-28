import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handle } from '../src/index.js';
import { createD1 } from './d1-sqlite.mjs';

const INTERNAL = 'internal-000000000000000000000000';
const CLAUDE = 'claude-0000000000000000000000000000';
const CLAUDE_X = 'claude-x-000000000000000000000000000';
const COVER = 'https://covers.duarte.top/covers/20261116-test.jpg';

function setup() {
  const env = { DB: createD1(), INTERNAL_TOKEN: INTERNAL, TOKEN_CLAUDE: CLAUDE, TOKEN_CLAUDE_X: CLAUDE_X };
  const call = async (method, path, body, as = 'claude') => {
    const headers = { 'content-type': 'application/json' };
    if (as === 'marcelo') Object.assign(headers, { 'x-internal-token': INTERNAL, 'x-actor': 'panel:marcelo@app' });
    else headers.Authorization = `Bearer ${as === 'x' ? CLAUDE_X : CLAUDE}`;
    const res = await handle(new Request(`https://dsb-api${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined }), env);
    return { status: res.status, body: await res.json() };
  };
  // Claims the update and answers with a function that records its result.
  const take = async (u) => {
    const c = await call('POST', `/updates/${u}/claim`);
    assert.equal(c.status, 200, JSON.stringify(c.body));
    return (body) => call('POST', `/updates/${u}/result`, { claim: c.body.update.claimed_at, ...body });
  };
  return { env, call, take };
}

/** An approved post (published on the blog in the given languages) with a stale_text issue on it. */
async function seed(call, langs = ['pt', 'es', 'en'], slug = 'blackboard') {
  const p = (await call('POST', '/posts', { topic: slug, type: 'incident', country: 'Global', source_name: 'S', source_url: `https://example.com/${slug}`, slug, briefing_md: '# old', post_text: 'old text', image_source: 'generated', image_url: COVER })).body.post;
  assert.equal((await call('POST', `/posts/${p.id}/status`, { to: 'approved' }, 'marcelo')).status, 200);
  for (const lang of langs) {
    const c = await call('POST', '/publications', { post_id: p.id, channel: 'blog', lang });
    const r = await call('POST', `/publications/${c.body.publication.id}/result`, { status: 'published', url: `https://dsb.duarte.top/${lang}/${slug}`, external_id: 'sha-old', body: `old ${lang}` });
    assert.equal(r.status, 200, JSON.stringify(r.body));
  }
  const issue = (await call('POST', '/issues', { fingerprint: `stale:${p.id}`, kind: 'stale_text', severity: 'warning', stage: 'blog', summary: 'text predates the restoration', detail: 'LMS restored on 28 Dec', post_id: p.id })).body.issue;
  return { id: p.id, issue: issue.id };
}
const issueOf = async (call, id) => (await call('GET', '/issues?status=open,in_progress,resolved,ignored')).body.items.find((i) => i.id === id);

test('update the post: request → claim → done saves the text everywhere and resolves the issue', async () => {
  const { call, take } = setup();
  const { id, issue } = await seed(call);
  assert.equal((await call('POST', `/issues/${issue}/update-post`, {})).body.error, 'update_admin_only', 'an agent cannot ask for it');
  const req = await call('POST', `/issues/${issue}/update-post`, { instructions: ' say it is back ' }, 'marcelo');
  assert.equal(req.status, 201, JSON.stringify(req.body));
  assert.equal((await call('POST', `/issues/${issue}/update-post`, {}, 'marcelo')).body.update.id, req.body.update.id, 'a second click is the same request');
  let i = await issueOf(call, issue);
  assert.deepEqual([i.status, i.update_status], ['in_progress', 'open']);

  const list = (await call('GET', '/updates')).body.items;
  assert.equal(list.length, 1);
  assert.deepEqual([list[0].post_id, list[0].instructions, list[0].issue_detail, list[0].blog_url], [id, 'say it is back', 'LMS restored on 28 Dec', 'https://dsb.duarte.top/pt/blackboard']);
  const u = list[0].id;
  assert.equal((await call('POST', `/updates/${u}/result`, { status: 'done', summary: 's', briefing_md: 'x' })).body.error, 'update_not_claimed');
  const finish = await take(u);
  assert.equal((await call('POST', `/updates/${u}/claim`)).body.error, 'update_not_available', 'one run only');
  assert.equal((await call('GET', '/updates')).body.items.length, 0);

  const half = await finish({ post_text_unchanged: true, status: 'done', summary: 's', briefing_md: '# new', blog: { pt: 'new pt' } });
  assert.match(half.body.message, /live in es, en/);
  const quiet = await finish({ status: 'done', summary: 's', briefing_md: '# new', blog: { pt: 'a', es: 'b', en: 'c' } });
  assert.match(quiet.body.message, /send post_text/, 'LinkedIn and X would post the old text');
  assert.match((await finish({ status: 'done', summary: 's', briefing_md: 'x', post_text: 'x', blog: { pt: 'x'.repeat(60001) } })).body.message, /longer than/);
  const done = await finish({ status: 'done', summary: 'Service restored on 28 Dec', briefing_md: '# new', post_text: 'new text', external_id: 'sha-new', blog: { pt: 'new pt', es: 'new es', en: 'new en' } });
  assert.equal(done.status, 200, JSON.stringify(done.body));
  const p = (await call('GET', `/posts/${id}`)).body.post;
  assert.deepEqual([p.status, p.briefing_md, p.post_text], ['published', '# new', 'new text']);
  assert.deepEqual(p.publications.map((b) => [b.lang, b.body, b.external_id]).sort(), [['en', 'new en', 'sha-new'], ['es', 'new es', 'sha-new'], ['pt', 'new pt', 'sha-new']]);
  i = await issueOf(call, issue);
  assert.deepEqual([i.status, i.resolution, i.update_status], ['resolved', 'Post updated: Service restored on 28 Dec', 'done']);
});

test('update the post: LinkedIn, X and the blog hold the post until the update is made', async () => {
  const { call, take } = setup();
  const a = await seed(call);
  const b = await seed(call, [], 'waiting');
  const ids = async (round) => {
    const r = (await call('GET', `/plan/round?round=${round}`)).body;
    return { items: r.items.map((p) => p.id), held: r.held.filter((p) => p.reason === 'update_pending').map((p) => p.id) };
  };
  await call('POST', '/plan/publish-now', { post_id: b.id }, 'marcelo');
  assert.deepEqual(await ids('linkedin_morning'), { items: [a.id], held: [] });
  assert.deepEqual(await ids('blog_morning'), { items: [b.id], held: [] });
  for (const s of [a, b]) await call('POST', `/issues/${s.issue}/update-post`, {}, 'marcelo');
  for (const round of ['linkedin_morning', 'x_morning']) assert.deepEqual(await ids(round), { items: [], held: [a.id] }, round);
  assert.deepEqual(await ids('blog_morning'), { items: [], held: [b.id] });
  // Not on the blog yet: the text alone is enough.
  const u = (await call('GET', '/updates')).body.items.find((x) => x.post_id === b.id);
  for (const [post_id, channel] of [[a.id, 'linkedin'], [a.id, 'x'], [b.id, 'blog']]) {
    const c = await call('POST', '/publications', { post_id, channel });
    assert.deepEqual([c.body.error, c.body.issue], ['update_pending', null], channel);
    assert.equal((await call('GET', `/queue/${channel}`)).body.items.length, 0, channel);
  }
  // The forecast holds the posts until the next blog round, which updates them first.
  const { rounds } = (await call('GET', '/plan/upcoming?at=2026-12-28T11:45:00Z')).body; // Mon 08:45 BRT, before LinkedIn 09:00
  const li = rounds.find((r) => r.round === 'linkedin_morning');
  assert.deepEqual([li.items.length, li.held.map((p) => p.reason)], [0, ['update_pending']]);
  assert.ok(rounds.find((r) => r.round === 'linkedin_afternoon').items.some((p) => p.id === a.id));
  assert.equal((await (await take(u.id))({ status: 'done', summary: 's', briefing_md: '# new', post_text_unchanged: true })).status, 200);
  assert.deepEqual(await ids('blog_morning'), { items: [b.id], held: [] });
});

test('update the post: failed waits for the next round; refused reopens the issue with the reason', async () => {
  const { env, call, take } = setup();
  const { issue } = await seed(call);
  const u = (await call('POST', `/issues/${issue}/update-post`, {}, 'marcelo')).body.update.id;
  const first = await take(u);
  const f = (await first({ status: 'failed', reason: 'build failed' })).body.update;
  assert.deepEqual([f.status, f.attempts, f.result], ['open', 1, 'build failed']);
  assert.equal((await issueOf(call, issue)).status, 'in_progress');
  await env.DB.exec("UPDATE post_updates SET claimed_at = '2026-01-01T00:00:00.000Z'");
  const second = await take(u);
  assert.equal((await first({ status: 'failed', reason: 'late' })).body.error, 'update_not_claimed', 'the run that lost its claim');
  assert.equal((await second({ status: 'refused', reason: 'the source says nothing new' })).status, 200);
  const i = await issueOf(call, issue);
  assert.deepEqual([i.status, i.suggested_action, i.update_status], ['open', 'Post not updated: the source says nothing new', 'refused']);
  assert.equal((await call('POST', `/issues/${issue}/update-post`, {}, 'marcelo')).status, 201, 'it can be asked again');
});

test('update the post: closing the issue by hand cancels a waiting request; a removed post and the X token are refused', async () => {
  const { call, take } = setup();
  const { id, issue } = await seed(call);
  await call('POST', `/issues/${issue}/update-post`, {}, 'marcelo');
  assert.equal((await call('GET', '/updates', null, 'x')).body.error, 'scope_x');
  await call('PATCH', `/issues/${issue}`, { status: 'resolved', resolution: 'edited by hand' }, 'marcelo');
  assert.equal((await call('GET', '/updates')).body.items.length, 0);
  assert.equal((await issueOf(call, issue)).update_status, 'cancelled');
  assert.equal((await call('POST', `/issues/${issue}/update-post`, {}, 'marcelo')).body.error, 'issue_closed');
  const second = (await call('POST', '/issues', { fingerprint: 'again', kind: 'stale_text', severity: 'warning', stage: 'blog', summary: 's', post_id: id })).body.issue.id;
  // Closed while a run works on it: its failure brings nothing back.
  const u = (await call('POST', `/issues/${second}/update-post`, {}, 'marcelo')).body.update.id;
  const finish = await take(u);
  await call('PATCH', `/issues/${second}`, { status: 'ignored', resolution: 'no' }, 'marcelo');
  assert.equal((await finish({ status: 'failed', reason: 'x' })).body.update.status, 'cancelled');
  // An edit already live is still recorded; the issue stays as Marcelo closed it.
  assert.equal((await finish({ status: 'done', summary: 's', post_text: 'new' })).body.update.status, 'done');
  assert.equal((await issueOf(call, second)).status, 'ignored');

  const third = (await call('POST', '/issues', { fingerprint: 'third', kind: 'stale_text', severity: 'warning', stage: 'blog', summary: 's', post_id: id })).body.issue.id;
  await call('POST', `/issues/${third}/update-post`, {}, 'marcelo');
  await call('POST', `/posts/${id}/status`, { to: 'removed', reason: 'r' }, 'marcelo');
  const t = await issueOf(call, third);
  assert.deepEqual([t.status, t.update_status], ['open', 'cancelled']);
  assert.equal((await call('POST', `/issues/${third}/update-post`, {}, 'marcelo')).body.error, 'post_not_live');
});

test('update the post: a request older than 24 h opens an issue in the sweep', async () => {
  const { env, call } = setup();
  const { id, issue } = await seed(call);
  await call('POST', `/issues/${issue}/update-post`, {}, 'marcelo');
  await env.DB.exec(`UPDATE post_updates SET created_at = strftime('%Y-%m-%dT%H:%M:%fZ','now','-25 hours')`);
  await call('POST', '/sweep', {});
  const i = (await call('GET', '/issues?kind=post_update_waiting')).body.items;
  assert.deepEqual(i.map((x) => [x.post_id, x.severity, x.stage]), [[id, 'warning', 'blog']]);
});

test('update the post: a fact reported during the update reopens the issue; an unsettled language blocks done', async () => {
  const { call, take } = setup();
  const { id, issue } = await seed(call, ['pt', 'es']);
  const en = (await call('POST', '/publications', { post_id: id, channel: 'blog', lang: 'en' })).body.publication.id;
  const u = (await call('POST', `/issues/${issue}/update-post`, {}, 'marcelo')).body.update.id;
  const finish = await take(u);
  await new Promise((r) => setTimeout(r, 5));
  await call('POST', '/issues', { fingerprint: `stale:${id}`, kind: 'stale_text', severity: 'warning', stage: 'blog', summary: 'a second fact', post_id: id });
  const body = { status: 'done', summary: 'first fact', briefing_md: '# new', post_text_unchanged: true, blog: { pt: 'p', es: 'e', en: 'n' } };
  assert.equal((await finish(body)).body.error, 'blog_unsettled');
  await call('POST', `/publications/${en}/result`, { status: 'published', url: 'https://dsb.duarte.top/en/blackboard', body: 'old en' });
  assert.equal((await finish(body)).status, 200);
  const i = await issueOf(call, issue);
  assert.deepEqual([i.status, i.summary, i.update_status], ['open', 'a second fact', 'done']);
  assert.match(i.suggested_action, /reported again meanwhile/);
});
