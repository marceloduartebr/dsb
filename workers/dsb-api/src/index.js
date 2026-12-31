import { checkScope } from './scope.js';
import { ApiError, json, readBody } from './http.js';
import { authenticate } from './auth.js';
import { getPost, listPosts, checkDedup, createPost, addKeys, editPost, changeStatus, reorder, channelQueue } from './posts.js';
import { claim, complete } from './publications.js';
import { list, summary, update, record, recordRejection, markNotified, sweep, foldRadarFailure } from './issues.js';
import { createRequest, listRequests, claimRequest, finishRequest } from './intake.js';
import { metrics } from './metrics.js';
import { startJob, finishJob } from './jobs.js';
import { listCompetitors } from './competitors.js';
import { getPlan, savePlan, planRound, planUpcoming, staleList, readPlan, publishNow } from './plan.js';
import { listSchedule, saveSlot, runNow, claimRun, tick, linkJob, closeFireOfJob } from './schedule.js';
import { getAuditSettings, saveAuditSettings } from './audit-settings.js';
import { burstAdvice, staleGuard } from './stale-guard.js';
import { flush, goingStalePush, getPushSettings, savePushSettings } from './push.js';
import { weirWebhook, listInbox } from './xinbox.js';
import { requestUpdate, listUpdates, claimUpdate, finishUpdate } from './updates.js';
import { actOnX, followUp, ownHandle } from './xself.js';

/**
 * Routes (all require authentication except /health; see auth.js):
 *  GET   /health
 *  GET   /dedup?url=…&cve=CVE-…&related=…&story_key=…  read-only dedup check (match exact | story_recent; warnings)
 *  GET   /competitors[?text=…]             BigID competitor list and editorial rule
 *  GET   /posts?status=&type=&since=&limit=
 *  POST  /posts                            creates a new post (dedup by key; follow_up_of, related_urls, story_key)
 *  GET   /posts/:id
 *  PATCH /posts/:id                        edits allowed fields
 *  POST  /posts/:id/status                 {to, notes, reason, star}; to=removed only via the internal token
 *  POST  /posts/:id/keys                   {cves, url, urls, story_key} → {id, keys} (append-only)
 *  POST  /posts/reorder                    {status, ids}
 *  GET   /queue/:channel                   blog | linkedin | x | translations | removals (pending takedowns)
 *  POST  /publications                     claim {post_id, channel, lang}
 *  POST  /publications/:id/result          {status: published|failed|skipped, url, error, external_id, body, published_at}
 *                                          on a removal_pending row: {status: removed|removal_failed, error}
 *  POST  /publications/:id/action          DSB Admin only, X failed/pending: {action: live, url} | {action: retry} |
 *                                          {action: skip, reason}; closes the post's X issues (src/xself.js)
 *  GET   /metrics?weeks=8                 read-only weekly throughput for the admin Metrics tab
 *  GET   /plan                             publishing plan (caps per type and round, burst, stale days) + change log
 *  PATCH /plan                             {plan, note} DSB Admin only (internal token)
 *  GET   /plan/round?round=blog_morning    the posts this round publishes, in order, plus held and stale ones
 *  GET   /plan/upcoming                    the next run of every round, in time order, each without the posts earlier ones take
 *  GET   /plan/stale                       approved posts past the plan's business-day limit
 *  GET   /plan/burst-advice                posts that go stale before a round picks them, and the burst that saves them
 *  POST  /plan/publish-now                 {post_id} DSB Admin only: marks the post high priority
 *  POST  /intake/requests                  {url, note} ad hoc link for the next intake run (X-23); Muse may use only this and /dedup
 *  GET   /intake/requests?status=open,claimed
 *  POST  /intake/requests/:id/claim        → claimed (a claim older than 2 h is taken over)
 *  POST  /intake/requests/:id/result       {status: done, post_id} | {status: refused, reason}
 *  GET   /issues?status=&severity=&stage=&source=&kind=&post_id=&limit=
 *  GET   /issues/summary
 *  POST  /issues                           agent report {fingerprint, kind, severity, stage, summary, …}
 *  PATCH /issues/:id                       {status, resolution}
 *  POST  /issues/:id/update-post           {instructions?} DSB Admin only: asks the next blog round to update the post
 *  GET   /updates                          post updates waiting for a blog round, with what the issue said
 *  POST  /updates/:id/claim                → claimed (a claim older than 2 h is taken over)
 *  POST  /updates/:id/result               {claim, status: done, summary, briefing_md, post_text, external_id, blog: {pt, es, en}} |
 *                                          {claim, status: refused | failed, reason}; done resolves the issue (src/updates.js)
 *  POST  /issues/notified                  {ids}
 *  POST  /sweep                            runs the health checks, then the X self-check follow-up (src/xself.js)
 *  POST  /jobs                             {job} → id
 *  PATCH /jobs/:id                         {status: ok|error|skipped, notes, items_read, items_written} (+ sweep)
 *  POST  /jobs/:id/finish                  same as PATCH /jobs/:id
 *  GET   /push/settings                    push settings: per job all|success|failed|off, other events on|off
 *  PATCH /push/settings                    {settings: {key: value}} DSB Admin only
 *  GET   /audit/settings                   audit thresholds (cover grace, LinkedIn/X lag in business days) with bounds
 *  PATCH /audit/settings                   {settings: {key: number}} DSB Admin only (internal token)
 *  GET   /schedule                         slots, last fires, change log, mode (log | live)
 *  PATCH /schedule/:slot                   {time, days, mode} DSB Admin only
 *  POST  /schedule/run                     {slot} DSB Admin only: Run now
 *  POST  /schedule/claim                   {job, run_key?} the run's first call → {slot, round, run_key}; 409 = stop
 *  POST  /schedule/tick                    one timer pass (STG has no cron; DSB Admin and Claude only)
 *  POST  /jobs also takes run_key: the job run is linked to its fire and closes it.
 *  POST  /webhooks/weir                    Weir monitor webhook (HMAC with WEIR_WEBHOOK_SECRET, no Bearer) → x_inbox;
 *                                          @DSBriefing's own tweets → x_own and the X self-check (src/xself.js)
 *  GET   /x/inbox?since=&until=&limit=&all=1  X radar inbox by post time; default = candidates only (src/xinbox.js)
 *
 * Every rejected write becomes an issue (source = api) and the response carries its id in "issue".
 */
export async function handle(request, env, ctx) {
  const url = new URL(request.url);
  const method = request.method;
  const parts = url.pathname.replace(/\/+$/, '').split('/').filter(Boolean);
  const route = `${method} /${parts.map((p) => (/^\d+$/.test(p) ? ':id' : p)).join('/')}`;

  if (route === 'GET /health') return json({ ok: true, service: 'dsb-api' });
  if (route === 'POST /webhooks/weir') return weirWebhook(request, env, ctx);

  const session = await authenticate(request, env);
  if (!session.ok) return json({ ok: false, error: session.error }, session.status);

  const db = env.DB;
  if (!db) return json({ ok: false, error: 'no_database' }, 503);

  let body = null;
  const postId = parts[0] === 'posts' && /^\d+$/.test(parts[1] || '') ? Number(parts[1]) : null;
  try {
    if (method === 'POST' || method === 'PATCH') body = await readBody(request);
    const id = parts[1] && /^\d+$/.test(parts[1]) ? Number(parts[1]) : null;
    await checkScope(session, { route, body, id, db });
    const result = await dispatch({ route, db, url, body, id, session, env, parts });
    // Pushes queued by this write (new issue, new post, link answer) go out now when due.
    if (method !== 'GET' && ctx && typeof ctx.waitUntil === 'function') ctx.waitUntil(flush(env).catch(() => null));
    return json({ ok: true, ...result.body }, result.status || 200);
  } catch (e) {
    if (e instanceof ApiError) {
      let issue = null;
      // Expected answers, not problems to report: update_pending (the post waits for its new text) and a link from
      // Muse that is already covered or waiting.
      const expected = e.code === 'update_pending' || (session.scope === 'muse' && e.status === 409);
      if (method !== 'GET' && e.status !== 404 && !expected) {
        const pid = postId ?? (await postOfRequest(db, parts, body));
        issue = await recordRejection(db, { error: e, route, session, body, postId: pid });
      }
      return json({ ok: false, error: e.code, message: e.message, ...e.extra, issue }, e.status);
    }
    const msg = String((e && e.message) || e).slice(0, 300);
    const issue = await recordRejection(db, { error: new ApiError(500, 'internal_error', msg), route, session, body, postId: postId ?? (await postOfRequest(db, parts, body)) });
    console.log(JSON.stringify({ event: 'internal_error', route, msg }));
    return json({ ok: false, error: 'internal_error', message: msg, issue }, 500);
  }
}

/** The post a rejected write was about, so its issue groups per post (X-11): /posts/:id from the URL, a claim's
 *  body.post_id, or the post of /publications/:id. Never throws. */
async function postOfRequest(db, parts, body) {
  try {
    const n = body && Number(body.post_id);
    if (Number.isInteger(n) && n > 0) return n;
    if (parts[0] === 'publications' && /^\d+$/.test(parts[1] || '')) {
      const r = await db.prepare('SELECT post_id FROM publications WHERE id = ?1').bind(Number(parts[1])).first();
      return r ? r.post_id : null;
    }
    if (parts[0] === 'updates' && /^\d+$/.test(parts[1] || '')) {
      const r = await db.prepare('SELECT post_id FROM post_updates WHERE id = ?1').bind(Number(parts[1])).first();
      return r ? r.post_id : null;
    }
  } catch {
    /* fall through */
  }
  return null;
}

async function dispatch({ route, db, url, body, id, session, env, parts }) {
  const q = url.searchParams;
  if (route.startsWith('PATCH /schedule/') && parts.length === 2) return { body: await saveSlot(db, parts[1], body || {}, session) };
  switch (route) {
    case 'GET /dedup':
      return { body: await checkDedup(db, { sourceUrl: q.get('url'), cves: q.getAll('cve'), related: q.getAll('related'), storyKey: q.get('story_key') }) };
    case 'GET /x/inbox':
      return { body: await listInbox(db, q) };
    case 'GET /competitors':
      return { body: await listCompetitors(db, q) };
    case 'GET /posts':
      return { body: { items: await listPosts(db, q) } };
    case 'POST /posts':
      return { body: { post: await createPost(db, body, session) }, status: 201 };
    case 'POST /posts/reorder':
      return { body: await reorder(db, body, session) };
    case 'GET /posts/:id':
      return { body: { post: await getPost(db, id) } };
    case 'PATCH /posts/:id':
      return { body: { post: await editPost(db, id, body, session) } };
    case 'POST /posts/:id/status':
      return { body: { post: await changeStatus(db, id, body, session) } };
    case 'POST /posts/:id/keys':
      return { body: { post: await addKeys(db, id, body) } };
    case 'GET /queue/blog':
    case 'GET /queue/linkedin':
    case 'GET /queue/x':
    case 'GET /queue/translations':
    case 'GET /queue/removals':
      return { body: { items: await channelQueue(db, route.split('/').pop(), q.get('limit')) } };
    case 'POST /publications':
      return { body: { publication: await claim(db, body, session) }, status: 201 };
    case 'POST /publications/:id/result':
      return { body: await complete(db, id, body, session) };
    case 'GET /plan':
      return { body: await getPlan(db) };
    case 'PATCH /plan':
      return { body: await savePlan(db, body, session) };
    case 'GET /plan/round': {
      const at = q.get('at') ? Date.parse(q.get('at')) : Date.now();
      return { body: await planRound(db, q.get('round'), Number.isFinite(at) ? at : Date.now()) };
    }
    case 'GET /plan/upcoming': {
      const at = q.get('at') ? Date.parse(q.get('at')) : Date.now();
      return { body: await planUpcoming(db, Number.isFinite(at) ? at : Date.now()) };
    }
    case 'GET /plan/burst-advice': {
      const at = q.get('at') ? Date.parse(q.get('at')) : Date.now();
      return { body: await burstAdvice(db, Number.isFinite(at) ? at : Date.now()) };
    }
    case 'GET /plan/stale':
      return { body: { items: await staleList(db, (await readPlan(db)).plan) } };
    case 'POST /plan/publish-now':
      return { body: await publishNow(db, body, session) };
    case 'GET /metrics':
      return { body: await metrics(db, q) };
    case 'POST /intake/requests':
      return { body: { request: await createRequest(db, body, session) }, status: 201 };
    case 'GET /intake/requests':
      return { body: { items: await listRequests(db, q) } };
    case 'POST /intake/requests/:id/claim':
      return { body: { request: await claimRequest(db, Number(url.pathname.split('/')[3]), session) } };
    case 'POST /intake/requests/:id/result':
      return { body: { request: await finishRequest(db, Number(url.pathname.split('/')[3]), body, session) } };
    case 'GET /issues':
      return { body: { items: await list(db, q) } };
    case 'GET /issues/summary':
      return { body: { summary: await summary(db) } };
    case 'POST /issues':
      return {
        body: {
          issue: await record(db, {
            ...body,
            source: 'agent',
            check_name: null,
            agent: session.actor,
            fingerprint: body && body.fingerprint ? `agent:${body.fingerprint}` : null
          })
        },
        status: 201
      };
    case 'PATCH /issues/:id':
      return { body: { issue: await update(db, id, body, session) } };
    case 'POST /issues/:id/update-post':
      return { body: { update: await requestUpdate(db, id, body || {}, session) }, status: 201 };
    case 'GET /updates':
      return { body: { items: await listUpdates(db) } };
    case 'POST /updates/:id/claim':
      return { body: { update: await claimUpdate(db, id, session) } };
    case 'POST /updates/:id/result':
      return { body: { update: await finishUpdate(db, id, body || {}, session) } };
    case 'POST /issues/notified':
      return { body: { marked: await markNotified(db, body.ids) } };
    case 'POST /sweep': {
      const s = await sweep(db);
      return { body: { sweep: s, x_self: await followUp(db, Date.now(), ownHandle(env)) } };
    }
    case 'POST /publications/:id/action':
      return { body: await actOnX(db, id, body || {}, session, env) };
    case 'POST /jobs': {
      const job = await startJob(db, body, session);
      await linkJob(db, body && body.run_key, job.id, job.job);
      return { body: { job }, status: 201 };
    }
    case 'GET /push/settings':
      return { body: await getPushSettings(db) };
    case 'PATCH /push/settings':
      return { body: await savePushSettings(db, body, session) };
    case 'GET /audit/settings':
      return { body: await getAuditSettings(db) };
    case 'PATCH /audit/settings':
      return { body: await saveAuditSettings(db, body, session) };
    case 'GET /schedule':
      return { body: await listSchedule(db, env) };
    case 'POST /schedule/run':
      return { body: await runNow(env, db, body, session) };
    case 'POST /schedule/claim':
      return { body: await claimRun(db, body, session) };
    case 'POST /schedule/tick': {
      if (session.via !== 'internal' && session.agent !== 'claude') throw new ApiError(403, 'forbidden', 'Only DSB Admin or Claude runs the timer by hand');
      return { body: await timerPass(env) };
    }
    case 'PATCH /jobs/:id':
    case 'POST /jobs/:id/finish': {
      // POST /jobs/:id/finish is an alias agents reach for; same body and rules as PATCH /jobs/:id.
      const job = await finishJob(db, id, body);
      await closeFireOfJob(db, job, env);
      await foldRadarFailure(db, job).catch((e) => console.log(JSON.stringify({ event: 'weir_fold_failed', msg: String((e && e.message) || e).slice(0, 200) })));
      const s = await sweep(db).catch((e) => ({ error: String(e.message || e).slice(0, 200) }));
      const x = /^x-/.test(job.job) ? await followUp(db, Date.now(), ownHandle(env)) : undefined;
      return { body: { job, sweep: s, ...(x ? { x_self: x } : {}) } };
    }
    default:
      throw new ApiError(404, 'not_found', `Unknown route: ${route}`);
  }
}

/** One timer pass: start due slots, the daily going-stale push, send due pushes, then the stale guard (auto burst). Never throws. */
export async function timerPass(env, now = Date.now(), fetchFn = fetch) {
  const out = {};
  for (const [k, f] of [
    ['schedule', () => tick(env, now, fetchFn)],
    ['going_stale', () => goingStalePush(env.DB, now, { readPlan, staleList })],
    ['push', () => flush(env, now)],
    ['stale_guard', () => staleGuard(env.DB, now)] // last: its look-ahead is the CPU-heavy step; its push goes next pass
  ]) {
    try {
      out[k] = await f();
    } catch (e) {
      out[k] = { error: String((e && e.message) || e).slice(0, 300) };
    }
  }
  console.log(JSON.stringify({ event: 'timer', ...out }));
  return out;
}

export default {
  fetch(request, env, ctx) {
    return handle(request, env, ctx);
  },
  scheduled(controller, env, ctx) {
    ctx.waitUntil(timerPass(env, controller.scheduledTime || Date.now()));
  }
};
