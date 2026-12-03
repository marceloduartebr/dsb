import { ApiError, nowIso } from './http.js';
import { record } from './issues.js';
import { snowflakeTime } from './xinbox.js';

/**
 * @DSBriefing's own tweets (migration 0015). A Weir monitor `from:DSBriefing within_time:1d` delivers them on the
 * radar's webhook; each one is stored in x_own and matched to its post by the blog link it carries. Then:
 *  - reconcile: an X publication that is failed (UNCERTAIN or not), pending for more than 30 min, or missing gets
 *    recorded published with the tweet's URL, id and text; a published one missing its id or body gets them filled;
 *    a second tweet for an already published post raises x_duplicate (critical).
 *  - release: a publication failed with UNCERTAIN whose tweet never showed up, although a later delivery of the same
 *    monitor proves it ran afterwards, is released for retry (last_error starts with RELEASED, which the X publish
 *    skill retries). Never when an own tweet without a blog link showed up near that time.
 *  - settle: job_failed issues of x-publish close once no X publication is pending or failed without a release.
 * POST /publications/:id/action (DSB Admin only) does the same by hand: live (with the tweet URL), retry or skip.
 */
export const OWN_HANDLE = 'DSBriefing';
const OPEN = `('open','in_progress')`;
const PENDING_GRACE_MIN = 30; // a run that just claimed the publication records the result itself
const RELEASE_AFTER_MIN = 15; // the delivery must come from a monitor run that started after the failure
const UNLINKED_WINDOW_MIN = 120; // an own tweet without a blog link this close to the failure blocks the release

const minutesAgo = (iso, now) => (now - Date.parse(iso)) / 60000;

export function ownHandle(env) {
  return String((env && env.X_HANDLE) || OWN_HANDLE).replace(/^@/, '');
}

/** Blog file id from a link to the blog (https://dsb.duarte.top/briefings/<id>/, also /es/ and /en/). */
export function blogKey(link) {
  try {
    const u = new URL(String(link));
    if (!/(^|\.)dsb\.duarte\.top$/i.test(u.hostname)) return null;
    const m = /^\/(?:(?:es|en)\/)?briefings\/([a-z0-9][a-z0-9-]{0,150})\/?$/i.exec(u.pathname);
    return m ? m[1].toLowerCase() : null;
  } catch {
    return null;
  }
}

async function postOfLinks(db, links) {
  for (const l of links || []) {
    const key = blogKey(l);
    if (!key) continue;
    const r = await db
      .prepare(
        `SELECT post_id FROM publications WHERE channel = 'blog' AND lang = 'pt'
           AND (url LIKE '%/briefings/' || ?1 OR url LIKE '%/briefings/' || ?1 || '/') LIMIT 1`
      )
      .bind(key)
      .first();
    if (r) return r.post_id;
  }
  return null;
}

/** Stores one own tweet (an item from toItem). Returns true when it is new. */
export async function storeOwn(db, it, eventId) {
  const postId = await postOfLinks(db, it.links);
  const r = await db
    .prepare(
      `INSERT OR IGNORE INTO x_own (x_id, event_id, url, text, links, post_id, posted_at, outcome)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)`
    )
    .bind(it.xId, eventId ? String(eventId).slice(0, 120) : null, it.url.slice(0, 500), it.text, JSON.stringify(it.links), postId,
      it.postedAt || snowflakeTime(it.xId) || nowIso(), postId == null ? 'no_post' : null)
    .run();
  return !!(r.meta && r.meta.changes);
}

async function resolveIssues(db, { postId, kinds, pubId, by, resolution }) {
  const at = nowIso();
  const marks = kinds.map((_, i) => `?${i + 5}`).join(',');
  await db
    .prepare(
      `UPDATE issues SET status = 'resolved', resolved_at = ?2, resolved_by = ?3, resolution = ?4
       WHERE post_id = ?1 AND stage = 'x' AND kind IN (${marks}) AND status IN ${OPEN}`
    )
    .bind(postId, at, by, resolution, ...kinds)
    .run();
  if (pubId != null) {
    // The health check would close it on the next sweep; close it now so Admin shows one outcome.
    await db
      .prepare(
        `UPDATE issues SET status = 'resolved', resolved_at = ?2, resolved_by = 'auto', resolution = ?3
         WHERE fingerprint = ?1 AND status IN ${OPEN}`
      )
      .bind(`publication_failed:${pubId}`, at, resolution)
      .run();
  }
}

const xPub = (db, postId) =>
  db.prepare(`SELECT * FROM publications WHERE post_id = ?1 AND channel = 'x' AND lang = 'pt'`).bind(postId).first();

/** Matches stored own tweets that have no outcome yet. */
export async function reconcile(db, now = Date.now()) {
  const rows = (await db.prepare(`SELECT * FROM x_own WHERE outcome IS NULL AND post_id IS NOT NULL ORDER BY posted_at LIMIT 50`).all()).results || [];
  const out = { recorded: 0, filled: 0, duplicate: 0, waiting: 0 };
  for (const o of rows) {
    const pub = await xPub(db, o.post_id);
    let outcome = null;
    if (!pub) {
      const r = await db
        .prepare(
          `INSERT OR IGNORE INTO publications (post_id, channel, lang, status, url, external_id, body, published_at, agent)
           VALUES (?1, 'x', 'pt', 'published', ?2, ?3, ?4, ?5, 'weir')`
        )
        .bind(o.post_id, o.url, o.x_id, o.text, o.posted_at)
        .run();
      outcome = r.meta && r.meta.changes ? 'recorded' : null; // lost a race with a claim: try again next time
    } else if (pub.status === 'failed' || (pub.status === 'pending' && minutesAgo(pub.updated_at, now) > PENDING_GRACE_MIN)) {
      const r = await db
        .prepare(
          `UPDATE publications SET status = 'published', url = ?2, external_id = ?3, body = COALESCE(body, ?4),
             published_at = ?5, last_error = NULL, agent = 'weir'
           WHERE id = ?1 AND status = ?6 AND updated_at = ?7`
        )
        .bind(pub.id, o.url, o.x_id, o.text, o.posted_at, pub.status, pub.updated_at)
        .run();
      if (r.meta && r.meta.changes) {
        outcome = 'recorded';
        await resolveIssues(db, {
          postId: o.post_id,
          kinds: ['x_uncertain', 'x_failed', 'x_post_failed'],
          pubId: pub.id,
          by: 'weir',
          resolution: `The tweet is live (${o.url}), seen by the Weir @${OWN_HANDLE} monitor; recorded published`
        });
      }
    } else if (pub.status === 'pending') {
      out.waiting++;
    } else if (pub.status === 'published') {
      if (pub.external_id && pub.external_id !== o.x_id) {
        outcome = 'duplicate';
        await record(db, {
          fingerprint: `weir:x_duplicate:${o.x_id}`,
          source: 'api',
          check_name: null,
          kind: 'x_duplicate',
          severity: 'critical',
          stage: 'x',
          post_id: o.post_id,
          publication_id: pub.id,
          agent: 'weir',
          summary: `Post #${o.post_id} is on X twice: ${pub.url || pub.external_id} (recorded) and ${o.url}`,
          detail: { recorded: pub.external_id, extra: o.x_id, extra_url: o.url },
          suggested_action: `Delete the extra tweet ${o.url} on @${OWN_HANDLE} in the MINIPC browser, then mark this issue resolved.`
        });
      } else {
        const r = await db
          .prepare(
            `UPDATE publications SET external_id = COALESCE(external_id, ?2), url = COALESCE(url, ?3), body = COALESCE(body, ?4)
             WHERE id = ?1 AND (external_id IS NULL OR url IS NULL OR body IS NULL OR body = '')`
          )
          .bind(pub.id, o.x_id, o.url, o.text)
          .run();
        // An empty body ('') is not NULL: fill it too.
        await db.prepare(`UPDATE publications SET body = ?2 WHERE id = ?1 AND body = ''`).bind(pub.id, o.text).run();
        outcome = r.meta && r.meta.changes ? 'filled' : 'already';
        if (outcome === 'filled') {
          await resolveIssues(db, { postId: o.post_id, kinds: ['data_gap'], pubId: null, by: 'weir', resolution: `Filled from the live tweet ${o.url}` });
        }
      }
    } else if (pub.status === 'skipped') {
      outcome = 'skipped_post';
      await record(db, {
        fingerprint: `weir:x_skipped_live:${o.x_id}`,
        source: 'api',
        check_name: null,
        kind: 'x_live_but_skipped',
        severity: 'warning',
        stage: 'x',
        post_id: o.post_id,
        publication_id: pub.id,
        agent: 'weir',
        summary: `Post #${o.post_id} is marked skipped on X but a tweet links to it: ${o.url}`,
        suggested_action: 'Keep it (use "It\'s live" with this URL) or delete the tweet in the MINIPC browser.'
      });
    } else {
      outcome = 'already'; // removal_pending / removed: the takedown flow owns it
    }
    if (outcome) {
      await db.prepare(`UPDATE x_own SET outcome = ?2 WHERE x_id = ?1`).bind(o.x_id, outcome).run();
      if (outcome in out) out[outcome]++;
    }
  }
  return out;
}

/** Releases UNCERTAIN publications whose tweet never showed up although the monitor ran after the failure. */
export async function release(db, now = Date.now()) {
  const pubs = (await db.prepare(`SELECT * FROM publications WHERE channel = 'x' AND status = 'failed' AND last_error LIKE 'UNCERTAIN%'`).all()).results || [];
  let released = 0;
  for (const p of pubs) {
    if (minutesAgo(p.updated_at, now) < RELEASE_AFTER_MIN) continue;
    const after = new Date(Date.parse(p.updated_at) + RELEASE_AFTER_MIN * 60000).toISOString();
    const near = new Date(Date.parse(p.updated_at) - UNLINKED_WINDOW_MIN * 60000).toISOString();
    const seen = await db
      .prepare(
        `SELECT
           (SELECT COUNT(*) FROM x_own WHERE post_id = ?1) AS matched,
           (SELECT MIN(received_at) FROM x_own WHERE received_at > ?2) AS proof,
           (SELECT COUNT(*) FROM x_own WHERE post_id IS NULL AND posted_at >= ?3) AS unlinked`
      )
      .bind(p.post_id, after, near)
      .first();
    if (seen.matched || !seen.proof || seen.unlinked) continue;
    const note = `RELEASED (auto): no @${OWN_HANDLE} tweet links to post #${p.post_id} in the Weir deliveries up to ${seen.proof}; retry allowed. Earlier: `;
    const r = await db
      .prepare(`UPDATE publications SET last_error = substr(?2 || last_error, 1, 2000) WHERE id = ?1 AND status = 'failed' AND updated_at = ?3`)
      .bind(p.id, note, p.updated_at)
      .run();
    if (r.meta && r.meta.changes) {
      released++;
      await resolveIssues(db, {
        postId: p.post_id,
        kinds: ['x_uncertain'],
        pubId: null,
        by: 'weir',
        resolution: `Not live: the Weir @${OWN_HANDLE} monitor ran after the failure and saw no tweet for this post; released for retry`
      });
    }
  }
  return { released };
}

/** Closes x-publish job_failed issues once nothing on X is pending or failed without a release. */
export async function settleJobs(db) {
  const r = await db
    .prepare(
      `UPDATE issues SET status = 'resolved', resolved_at = ?1, resolved_by = 'system',
              resolution = 'Every X publication of the run is settled (published, skipped or released for retry)'
       WHERE kind = 'job_failed' AND status IN ${OPEN}
         AND fingerprint IN (SELECT 'job_failed:' || id FROM job_runs WHERE job = 'x-publish')
         AND NOT EXISTS (SELECT 1 FROM publications WHERE channel = 'x'
                         AND (status = 'pending' OR (status = 'failed' AND IFNULL(last_error, '') NOT LIKE 'RELEASED%')))`
    )
    .bind(nowIso())
    .run();
  return { settled: (r.meta && r.meta.changes) || 0 };
}

/** reconcile + release + settle; never throws (runs after deliveries and sweeps). */
export async function followUp(db, now = Date.now()) {
  const out = {};
  for (const [k, f] of [['reconcile', () => reconcile(db, now)], ['release', () => release(db, now)], ['settle', () => settleJobs(db)]]) {
    try {
      out[k] = await f();
    } catch (e) {
      out[k] = { error: String((e && e.message) || e).slice(0, 200) };
    }
  }
  return out;
}

const STATUS_URL = /^https:\/\/(?:www\.)?(?:x|twitter)\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d{1,19})(?:[/?#].*)?$/;

/**
 * POST /publications/:id/action (DSB Admin only) on an X publication that is failed or pending:
 *  {action: 'live', url}  the tweet is on @DSBriefing → published with its id and post time;
 *  {action: 'retry'}      it is not live → failed with last_error RELEASED, so the next X round posts it;
 *  {action: 'skip', reason} → skipped, never posted.
 * Closes the post's X issues and settles the x-publish job issues.
 */
export async function actOnX(db, id, body, session, env) {
  if (!session || session.via !== 'internal') throw new ApiError(403, 'forbidden', 'Only DSB Admin acts on a publication');
  const pub = await db.prepare('SELECT * FROM publications WHERE id = ?1').bind(id).first();
  if (!pub) throw new ApiError(404, 'not_found', 'Publication not found');
  if (pub.channel !== 'x') throw new ApiError(422, 'invalid_value', 'Only X publications have these actions');
  if (!['failed', 'pending'].includes(pub.status)) throw new ApiError(409, 'publication_settled', `Publication is ${pub.status}`);
  const action = body && body.action;
  const who = session.actor;
  let sql;
  let binds;
  let resolution;
  if (action === 'live') {
    const m = STATUS_URL.exec(String((body && body.url) || '').trim());
    if (!m) throw new ApiError(422, 'invalid_url', 'url must be the tweet link, https://x.com/<handle>/status/<id>');
    if (m[1].toLowerCase() !== ownHandle(env).toLowerCase()) throw new ApiError(422, 'invalid_url', `The tweet must be on @${ownHandle(env)}`);
    const url = `https://x.com/${m[1]}/status/${m[2]}`;
    const own = await db.prepare(`SELECT text FROM x_own WHERE x_id = ?1`).bind(m[2]).first().catch(() => null);
    sql = `UPDATE publications SET status = 'published', url = ?2, external_id = ?3, published_at = ?4, last_error = NULL,
             body = COALESCE(body, ?5), agent = ?6 WHERE id = ?1 AND status = ?7 AND updated_at = ?8`;
    binds = [url, m[2], snowflakeTime(m[2]) || nowIso(), own ? own.text : null, who, pub.status, pub.updated_at];
    resolution = `${who}: the tweet is live (${url}); recorded published`;
  } else if (action === 'retry') {
    sql = `UPDATE publications SET status = 'failed', last_error = substr(?2 || IFNULL(last_error, ''), 1, 2000), agent = ?3
           WHERE id = ?1 AND status = ?4 AND updated_at = ?5`;
    binds = [`RELEASED by ${who}: not live on X; retry allowed. Earlier: `, who, pub.status, pub.updated_at];
    resolution = `${who}: not live; released for retry in the next X round`;
  } else if (action === 'skip') {
    const reason = typeof (body && body.reason) === 'string' ? body.reason.trim().slice(0, 500) : '';
    if (!reason) throw new ApiError(422, 'field_required', 'skip requires reason');
    sql = `UPDATE publications SET status = 'skipped', last_error = ?2, agent = ?3 WHERE id = ?1 AND status = ?4 AND updated_at = ?5`;
    binds = [`Skipped by ${who}: ${reason}`, who, pub.status, pub.updated_at];
    resolution = `${who}: skipped on X (${reason})`;
  } else {
    throw new ApiError(422, 'invalid_value', 'action must be live, retry or skip');
  }
  const r = await db.prepare(sql).bind(id, ...binds).run();
  if (!r.meta || !r.meta.changes) throw new ApiError(409, 'conflict', 'The publication changed meanwhile; read it again');
  await resolveIssues(db, {
    postId: pub.post_id,
    kinds: ['x_uncertain', 'x_failed', 'x_post_failed'],
    pubId: action === 'retry' ? null : pub.id,
    by: who,
    resolution
  });
  const settled = await settleJobs(db);
  const updated = await db.prepare('SELECT * FROM publications WHERE id = ?1').bind(id).first();
  return { publication: updated, ...settled };
}
