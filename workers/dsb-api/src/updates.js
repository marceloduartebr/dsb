import { ApiError, nowIso, nz, constraintError } from './http.js';
import { getPost } from './posts.js';
import { EDITABLE, LANGS } from './rules.js';

/**
 * "Update the post": the Audit panel outcome for an issue that says a post no longer matches the facts
 * (Marcelo, 2026-12-28). His pick is the approval: the next blog round claims the request, edits the article and
 * records the new text here, which resolves the issue. Table post_updates (migration 0019).
 */
const LIVE_POST = ['new', 'approved', 'published'];
const STALE_CLAIM_DAYS = 2 / 24; // a claim older than 2 h can be taken again (the run died)
const BODY_MAX = 60000; // as briefing_md; longer is refused, never cut

const text = (v, max) => (typeof v === 'string' && v.trim() ? v.trim().slice(0, max) : null);

/** POST /issues/:id/update-post {instructions?} — DSB Admin only. The issue stays in progress until the update is live. */
export async function requestUpdate(db, issueId, body, session) {
  if (session.via !== 'internal') throw new ApiError(403, 'update_admin_only', 'Only DSB Admin asks for a post update; report the post as an issue instead');
  const issue = await db.prepare('SELECT * FROM issues WHERE id = ?1').bind(issueId).first();
  if (!issue) throw new ApiError(404, 'not_found', 'Issue not found');
  if (!['open', 'in_progress'].includes(issue.status)) throw new ApiError(409, 'issue_closed', `Issue is already ${issue.status}`);
  if (issue.post_id == null) throw new ApiError(422, 'no_post', 'This issue is not about a post');
  const post = await getPost(db, issue.post_id, { full: false });
  if (!LIVE_POST.includes(post.status)) throw new ApiError(409, 'post_not_live', `Post #${post.id} is ${post.status}; there is nothing to update`);
  const live = await db.prepare(`SELECT * FROM post_updates WHERE post_id = ?1 AND status IN ('open','claimed')`).bind(post.id).first();
  if (live) {
    // A second click on the same issue answers with the request as it is.
    if (live.issue_id === issue.id) return live;
    throw new ApiError(409, 'update_pending', `Post #${post.id} already has an update waiting (issue #${live.issue_id})`);
  }
  try {
    const [ins] = await db.batch([
      db
        .prepare(`INSERT INTO post_updates (post_id, issue_id, instructions, requested_by)
                  SELECT ?1, ?2, ?3, ?4 WHERE (SELECT status FROM issues WHERE id = ?2) IN ('open','in_progress')
                    AND (SELECT status FROM posts WHERE id = ?1) IN ('new','approved','published') RETURNING *`)
        .bind(post.id, issue.id, text(body.instructions, 1000), session.actor),
      db.prepare(`UPDATE issues SET status = 'in_progress' WHERE id = ?1 AND status = 'open'
                    AND EXISTS (SELECT 1 FROM post_updates WHERE issue_id = ?1 AND status = 'open')`).bind(issue.id)
    ]);
    if (!ins.results.length) throw new ApiError(409, 'conflict', 'The issue or the post changed meanwhile; read it again');
    return ins.results[0];
  } catch (e) {
    if (e instanceof ApiError) throw e;
    if (/UNIQUE constraint failed: post_updates/.test(String(e && e.message))) throw new ApiError(409, 'update_pending', `Post #${post.id} already has an update waiting`);
    throw constraintError(e) || e;
  }
}

/** GET /updates: the requests a blog round should take now, oldest first, with what the issue said. */
export async function listUpdates(db) {
  const r = await db
    .prepare(
      `SELECT u.*, p.topic, p.status AS post_status, p.slug, p.source_url,
              i.kind AS issue_kind, i.summary AS issue_summary, i.detail AS issue_detail, i.suggested_action AS issue_action,
              (SELECT b.url FROM publications b WHERE b.post_id = p.id AND b.channel = 'blog' AND b.lang = 'pt' AND b.status = 'published') AS blog_url
       FROM post_updates u JOIN posts p ON p.id = u.post_id LEFT JOIN issues i ON i.id = u.issue_id
       WHERE p.status IN ('new','approved','published')
         AND (u.status = 'open' OR (u.status = 'claimed' AND julianday('now') - julianday(u.claimed_at) > ${STALE_CLAIM_DAYS}))
       ORDER BY u.id LIMIT 20`
    )
    .all();
  return r.results || [];
}

/** POST /updates/:id/claim → the request, now this run's. Its claimed_at is the claim token /result asks for. */
export async function claimUpdate(db, id, session) {
  const r = await db
    .prepare(
      `UPDATE post_updates SET status = 'claimed', claimed_by = ?2, claimed_at = ?3
       WHERE id = ?1 AND (status = 'open' OR (status = 'claimed' AND julianday('now') - julianday(claimed_at) > ${STALE_CLAIM_DAYS}))
         AND (SELECT status FROM posts WHERE id = post_id) IN ('new','approved','published')
       RETURNING *`
    )
    .bind(id, session.actor, nowIso())
    .first();
  if (r) return r;
  const cur = await db.prepare('SELECT status FROM post_updates WHERE id = ?1').bind(id).first();
  if (!cur) throw new ApiError(404, 'not_found', 'Update request not found');
  throw new ApiError(409, 'update_not_available', `Update request is ${cur.status}, or its post is no longer live`);
}

/**
 * POST /updates/:id/result
 *  Every body carries claim = the claimed_at of this run's claim, so a run that lost its claim changes nothing.
 *  {status: done, summary, briefing_md?, post_text? | post_text_unchanged: true, external_id?, blog: {pt, es, en}}: saves the new text on the post and
 *    on each live blog row, and resolves the issue with the summary. Every language already on the blog is required.
 *  {status: refused, reason}: nothing to update; the issue goes back to open with the reason.
 *  {status: failed, reason}: the try failed; the request waits for the next round.
 */
export async function finishUpdate(db, id, body, session) {
  const status = body.status;
  if (!['done', 'refused', 'failed'].includes(status)) throw new ApiError(422, 'invalid_value', 'status must be done, refused or failed');
  const u = await db.prepare('SELECT * FROM post_updates WHERE id = ?1').bind(id).first();
  if (!u) throw new ApiError(404, 'not_found', 'Update request not found');
  if (!u.claimed_at || !['claimed', 'cancelled'].includes(u.status)) throw new ApiError(409, 'update_not_claimed', `Update request is ${u.status}; claim it first`);
  if (body.claim !== u.claimed_at) throw new ApiError(409, 'update_not_claimed', 'claim must be the claimed_at of this run\'s claim; another run may have taken the request over');
  // Cancelled while this run worked (the issue was closed by hand): an edit already live is still recorded, the rest is moot.
  if (u.status === 'cancelled' && status !== 'done') return u;
  const now = nowIso();
  const mine = `(SELECT status || IFNULL(finished_at, '') FROM post_updates WHERE id = ?1) = `;

  if (status !== 'done') {
    const reason = text(body.reason, 1000);
    if (!reason) throw new ApiError(422, 'field_required', `${status} requires reason`);
    const stmts = [
      status === 'failed'
        ? db.prepare(`UPDATE post_updates SET status = 'open', attempts = attempts + 1, result = ?2 WHERE id = ?1 AND status = 'claimed' AND claimed_at = ?3 RETURNING *`).bind(id, reason, u.claimed_at)
        : db.prepare(`UPDATE post_updates SET status = 'refused', result = ?2, finished_at = ?3 WHERE id = ?1 AND status = 'claimed' AND claimed_at = ?4 RETURNING *`).bind(id, reason, now, u.claimed_at)
    ];
    if (status === 'refused') {
      stmts.push(
        db
          .prepare(`UPDATE issues SET status = 'open', suggested_action = ?3 WHERE id = ?4 AND status = 'in_progress' AND ${mine}'refused' || ?2`)
          .bind(id, now, `Post not updated: ${reason}`, u.issue_id)
      );
    }
    const [r] = await db.batch(stmts);
    if (!r.results.length) throw new ApiError(409, 'conflict', 'The request changed while it was being recorded; read it again');
    return r.results[0];
  }

  const summary = text(body.summary, 1000);
  if (!summary) throw new ApiError(422, 'field_required', 'done requires summary (what changed)');
  const post = await getPost(db, u.post_id);
  if (!LIVE_POST.includes(post.status)) throw new ApiError(409, 'post_not_live', `Post #${post.id} is ${post.status}`);
  const fields = [];
  for (const f of ['briefing_md', 'post_text']) {
    if (!(f in body)) continue;
    const v = EDITABLE[f](body[f]);
    if (!v) throw new ApiError(422, 'invalid_value', `${f} cannot be empty`);
    fields.push([f, v]);
  }
  if (!fields.length) throw new ApiError(422, 'nothing_to_change', 'done requires briefing_md or post_text');
  const blog = body.blog && typeof body.blog === 'object' ? body.blog : {};
  const rows = post.publications.filter((p) => p.channel === 'blog' && p.status === 'published');
  for (const l of LANGS) if (typeof blog[l] === 'string' && blog[l].trim().length > BODY_MAX) throw new ApiError(422, 'invalid_value', `blog.${l} is longer than ${BODY_MAX} characters`);
  // LinkedIn and X publish post_text: while one of them still can, the run must say what that text is now.
  const posted = (ch) => post.publications.some((p) => p.channel === ch && ['published', 'skipped'].includes(p.status));
  if (!('post_text' in body) && body.post_text_unchanged !== true && !(posted('linkedin') && posted('x'))) {
    throw new ApiError(422, 'field_required', 'LinkedIn or X has not posted this yet: send post_text, or post_text_unchanged: true if it is still right');
  }
  // A language claimed or failed may be live with the old text: it is settled first, so the update covers it.
  const unsettled = post.publications.filter((p) => p.channel === 'blog' && ['pending', 'failed'].includes(p.status));
  if (rows.length && unsettled.length && fields.some(([f]) => f === 'briefing_md')) {
    throw new ApiError(409, 'blog_unsettled', `Record the result of blog/${unsettled.map((p) => p.lang).join(', blog/')} first (${unsettled.map((p) => p.status).join(', ')}), then send this again with its text`);
  }
  const missing = LANGS.filter((l) => rows.some((p) => p.lang === l) && !text(blog[l], BODY_MAX));
  // Only post_text changed (the article was right): no blog bodies needed.
  if (missing.length && (fields.some(([f]) => f === 'briefing_md') || Object.keys(blog).length)) {
    throw new ApiError(422, 'field_required', `The article is live in ${missing.join(', ')}: send blog.${missing[0]} with its new text`);
  }
  if (Object.keys(blog).length && !fields.some(([f]) => f === 'briefing_md')) throw new ApiError(422, 'field_required', 'A changed article needs briefing_md too');
  const sha = text(body.external_id, 200);
  const done = `${mine}'done' || ?2`;
  const stmts = [
    db
      .prepare(`UPDATE post_updates SET status = 'done', result = ?3, external_id = ?4, finished_at = ?2 WHERE id = ?1 AND status IN ('claimed','cancelled') AND claimed_at = ?5 RETURNING *`)
      .bind(id, now, summary, nz(sha), u.claimed_at),
    ...fields.map(([f, v]) => db.prepare(`UPDATE posts SET ${f} = ?3 WHERE id = ?4 AND ${done}`).bind(id, now, v, post.id)),
    ...rows
      .filter((p) => text(blog[p.lang], BODY_MAX))
      .map((p) => db.prepare(`UPDATE publications SET body = ?3, external_id = COALESCE(?4, external_id) WHERE id = ?5 AND status = 'published' AND ${done}`).bind(id, now, text(blog[p.lang], BODY_MAX), nz(sha), p.id)),
    db
      .prepare(`INSERT INTO post_events (post_id, from_status, to_status, actor, notes) SELECT ?3, ?4, ?4, ?5, ?6 WHERE ${done}`)
      .bind(id, now, post.id, post.status, session.actor, `update: ${summary}`.slice(0, 500)),
    db
      .prepare(`UPDATE issues SET status = 'resolved', resolved_at = ?2, resolved_by = ?3, resolution = ?4 WHERE id = ?5 AND status IN ('open','in_progress') AND last_seen_at <= ?6 AND ${done}`)
      .bind(id, now, session.actor, `Post updated: ${summary}`.slice(0, 1000), u.issue_id, u.claimed_at),
    // Reported again after this run's claim: that newer fact is not in the update, so the issue opens again.
    db
      .prepare(`UPDATE issues SET status = 'open', suggested_action = ?3 WHERE id = ?4 AND status = 'in_progress' AND last_seen_at > ?5 AND ${done}`)
      .bind(id, now, `Post updated (${summary}), but this was reported again meanwhile: check what is new`.slice(0, 1000), u.issue_id, u.claimed_at)
  ];
  let res;
  try {
    res = await db.batch(stmts);
  } catch (e) {
    throw constraintError(e) || e;
  }
  if (!res[0].results.length) throw new ApiError(409, 'conflict', 'The request changed while it was being recorded; read it again');
  return res[0].results[0];
}

/** Statement: calls off the waiting updates of an issue (closed by hand) or of a post (removed, discarded). */
export const cancelUpdates = (db, column, id) =>
  db.prepare(`UPDATE post_updates SET status = 'cancelled', finished_at = ?2 WHERE ${column === 'issue_id' ? 'issue_id' : 'post_id'} = ?1 AND status IN ('open','claimed')`).bind(id, nowIso());

/** The post left the queue or the blog: its waiting update is off and the issue that asked for it is open again. */
export async function dropPostUpdates(db, postId) {
  await db.batch([
    db.prepare(`UPDATE issues SET status = 'open' WHERE status = 'in_progress' AND id IN (SELECT issue_id FROM post_updates WHERE post_id = ?1 AND status IN ('open','claimed'))`).bind(postId),
    cancelUpdates(db, 'post_id', postId)
  ]);
}

/** Posts with an update waiting: LinkedIn, X and the blog do not take them until it is made. */
export async function pendingUpdatePosts(db) {
  const r = await db.prepare(`SELECT post_id FROM post_updates WHERE status IN ('open','claimed')`).all();
  return new Set((r.results || []).map((x) => x.post_id));
}
