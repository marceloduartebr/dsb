import { ApiError, nowIso, nz } from './http.js';
import { issuePush } from './push.js';
import { cancelUpdates } from './updates.js';
import { fetchWeirStatus, WEIR_STATUS_URL } from './weirstatus.js';

const SEVERITIES = ['info', 'warning', 'error', 'critical'];
const STAGES = ['curation', 'review', 'cover', 'approval', 'blog', 'linkedin', 'x', 'job', 'load', 'api'];
const OPEN = `('open','in_progress')`;

const UPSERT = `
INSERT INTO issues (fingerprint, source, check_name, kind, severity, stage, post_id, publication_id,
                    job_run_id, agent, summary, detail, suggested_action, first_seen_at, last_seen_at)
VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?14)
ON CONFLICT(fingerprint) WHERE status IN ${OPEN} DO UPDATE SET
  occurrences = occurrences + 1,
  last_seen_at = excluded.last_seen_at,
  severity = excluded.severity,
  summary = excluded.summary,
  detail = COALESCE(excluded.detail, detail)
RETURNING id, occurrences, status`;

/**
 * Records (or increments) an issue reported by the API or by an agent.
 * An ignored issue is not reopened by the same fingerprint.
 */
export async function record(db, p) {
  if (!SEVERITIES.includes(p.severity)) throw new ApiError(422, 'invalid_value', `severity must be one of: ${SEVERITIES.join(', ')}`);
  if (!STAGES.includes(p.stage)) throw new ApiError(422, 'invalid_value', `stage must be one of: ${STAGES.join(', ')}`);
  if (!p.fingerprint || !p.kind || !p.summary) throw new ApiError(422, 'field_required', 'fingerprint, kind and summary are required');
  if (isWeirOutageKind(p.kind) && !p.folded) return recordWeirOutage(db, p);
  const ignored = await db
    .prepare(`SELECT id FROM issues WHERE fingerprint = ?1 AND status = 'ignored' LIMIT 1`)
    .bind(p.fingerprint)
    .first();
  if (ignored) return { id: ignored.id, status: 'ignored', ignored: true };
  const red = (v) => v === 'error' || v === 'critical';
  const before = red(p.severity)
    ? await db.prepare(`SELECT severity FROM issues WHERE fingerprint = ?1 AND status IN ${OPEN} LIMIT 1`).bind(String(p.fingerprint).slice(0, 300)).first()
    : null;
  const row = await db
    .prepare(UPSERT)
    .bind(
      String(p.fingerprint).slice(0, 300),
      p.source,
      nz(p.check_name),
      String(p.kind).slice(0, 80),
      p.severity,
      p.stage,
      nz(p.post_id),
      nz(p.publication_id),
      nz(p.job_run_id),
      nz(p.agent),
      String(p.summary).slice(0, 500),
      p.detail == null ? null : (typeof p.detail === 'string' ? p.detail : JSON.stringify(p.detail)).slice(0, 8000),
      nz(p.suggested_action),
      nowIso()
    )
    .first();
  // Push when this report made it red: a new red issue, or a warning that escalated. A repeat of a red one does not.
  if (red(p.severity) && !(before && red(before.severity))) await issuePush(db, row, p);
  return row;
}

/**
 * Weir outage: one issue for one event (Marcelo, 2026-12-21). The webhook's "no source could be reached", an agent's
 * "Weir MCP did not connect" or "inbox stale", and the X radar run that failed because of it all land on the open
 * weir_outage issue: each report adds a signal to its detail, the severity only goes up (a failed radar run turns it
 * red, which pushes once). A later Weir delivery closes it when deliveries were part of it (src/xinbox.js), and an
 * MCP-only outage closes on the next radar run that ends ok. Per-monitor failures stay separate.
 */
const WEIR_OUTAGE = /^weir_(?:outage|source_down|unavailable|down|unreachable|timeout|connect\w*|mcp\w*|inbox_stale|stale_inbox)$/;
export const isWeirOutageKind = (kind) => WEIR_OUTAGE.test(String(kind || ''));
const DELIVERY_KINDS = ['weir_source_down', 'weir_inbox_stale', 'weir_stale_inbox'];
const RANK = { info: 0, warning: 1, error: 2, critical: 3 };
const IGNORED_HOLD_MS = 6 * 3600000;
const WEIR_OUTAGE_ACTION =
  `An outage on Weir's side (see ${WEIR_STATUS_URL}): nothing to fix here. Until it ends the radar finds a stale inbox and backfills with search_x if Weir answers, and the X self-check waits. Moving the radar to the MINIPC browser is a manual rollback (CLAUDE.md). This closes itself when Weir delivers again.`;
const OUR_SIDE_ACTION =
  `Weir's status page (${WEIR_STATUS_URL}) shows X, Monitors and Webhooks operational, so the cause is more likely on our side: check the Weir webhook (dsb-api /webhooks/weir, WEIR_WEBHOOK_SECRET), the monitors in the Weir dashboard, the Weir connector of the DSB Production environment and the credits (GET /v1/usage). This closes itself when Weir delivers again.`;
const STATUS_FRESH_MS = 10 * 60000;
const actionFor = (st) => (st && st.weir_side === false ? OUR_SIDE_ACTION : WEIR_OUTAGE_ACTION);
const withStatus = (base, st) => `${base}${st && st.line ? `. ${st.line}` : ''}`.slice(0, 500);
const fresh = (st, now) => st && st.checked_at && Date.parse(now) - Date.parse(st.checked_at) < STATUS_FRESH_MS;

async function recordWeirOutage(db, p) {
  const now = nowIso();
  const open = await db
    .prepare(`SELECT * FROM issues WHERE kind = 'weir_outage' AND status IN ${OPEN} ORDER BY id DESC LIMIT 1`)
    .first();
  if (!open) {
    // Ignoring an outage silences it, not the next one: reports within 6 h of the ignore stay with the ignored issue.
    const ign = await db
      .prepare(`SELECT id, resolved_at FROM issues WHERE kind = 'weir_outage' AND status = 'ignored' ORDER BY id DESC LIMIT 1`)
      .first();
    if (ign && Date.parse(now) - Date.parse(ign.resolved_at) < IGNORED_HOLD_MS) {
      // A radar run folded into the ignored outage stays covered by it (no job_failed of its own).
      await db
        .prepare(
          `UPDATE issues SET last_seen_at = ?2,
             detail = CASE WHEN ?3 IS NULL THEN detail
                           ELSE json_set(CASE WHEN json_valid(detail) THEN detail ELSE '{}' END, '$.jobs[#]', ?3) END
           WHERE id = ?1`
        )
        .bind(ign.id, now, p.radar_fold ? Number(p.job_run_id) : null)
        .run();
      return { id: ign.id, status: 'ignored', ignored: true };
    }
  }
  let prev = {};
  try {
    prev = open && open.detail ? JSON.parse(open.detail) : {};
  } catch {
    prev = {};
  }
  // failed_at: the newest signal's time, Weir's clock when the report carries it, so a delivery made before it closes nothing.
  const pd = p.detail && typeof p.detail === 'object' ? p.detail : null;
  const t = pd && pd.failed_at ? Date.parse(pd.failed_at) : NaN;
  const at = Number.isFinite(t) && t <= Date.parse(now) ? new Date(t).toISOString() : now;
  const signal = {
    at,
    kind: String(p.kind).slice(0, 80),
    by: p.agent || p.source || null,
    summary: String(p.summary).slice(0, 200),
    ...(p.job_run_id ? { job_run_id: p.job_run_id } : {}),
    ...(typeof p.detail === 'string' ? { detail: p.detail.slice(0, 200) } : {})
  };
  const signals = [...(Array.isArray(prev.signals) ? prev.signals : []), signal].slice(-8);
  const failedAt = [prev.failed_at, at].filter(Boolean).sort().at(-1);
  // Radar runs folded into this outage: migration 0018's job_failed check skips exactly these.
  const jobs = [...(Array.isArray(prev.jobs) ? prev.jobs : []), ...(p.radar_fold ? [Number(p.job_run_id)] : [])].slice(-60);
  const severity = open && RANK[open.severity] > RANK[p.severity] ? open.severity : p.severity;
  // What Weir's status page says (read at most every 10 min per outage), to tell its incident from our side.
  // Read after the upsert, never between reading the open outage and writing it, so concurrent reports still merge.
  const known = prev.weir_status || null;
  const weirStatus = fresh(known, now) ? known : null;
  // record() keeps 8000 chars of detail: drop the oldest signals rather than store cut (invalid) JSON.
  const base = `Weir outage: ${signal.summary}${open ? ` (${open.occurrences + 1} reports)` : ''}`;
  const detail = { failed_at: failedAt, by_delivery: Boolean(prev.by_delivery) || DELIVERY_KINDS.includes(signal.kind), base_summary: base, weir_status: known, signals, jobs };
  while (JSON.stringify(detail).length > 7500 && detail.signals.length > 1) detail.signals.shift();
  const summary = withStatus(base, known);
  const row = await record(db, {
    ...p,
    fingerprint: open ? open.fingerprint : `weir:outage:${now}`,
    kind: 'weir_outage',
    stage: 'curation',
    severity,
    summary,
    // by_delivery: Weir's deliveries were part of it (source down, stale inbox), so a delivery may close it (src/xinbox.js).
    detail,
    suggested_action: actionFor(known),
    post_id: null,
    publication_id: null,
    job_run_id: p.job_run_id || null,
    folded: true
  });
  if (!weirStatus && row && row.id && !row.ignored) await setWeirStatus(db, row.id, await fetchWeirStatus(now));
  return row;
}

/** Writes only $.weir_status (json_set), so a report or folded run written meanwhile is kept. */
async function setWeirStatus(db, id, st) {
  const r = await db
    .prepare(
      `UPDATE issues SET detail = json_set(CASE WHEN json_valid(detail) THEN detail ELSE '{}' END, '$.weir_status', json(?2)),
         summary = CASE WHEN json_valid(detail) AND json_extract(detail, '$.base_summary') IS NOT NULL
                        THEN substr(json_extract(detail, '$.base_summary') || ?3, 1, 500) ELSE summary END,
         suggested_action = ?4
       WHERE id = ?1 AND status IN ${OPEN}`
    )
    .bind(id, JSON.stringify(st), st && st.line ? `. ${st.line}` : '', actionFor(st))
    .run();
  return (r.meta && r.meta.changes) || 0;
}

/** Sweep: re-reads Weir's status page for an open outage at most every 15 min, so the issue shows where Weir is now. */
export async function refreshWeirOutageStatus(db, now = nowIso()) {
  const o = await db
    .prepare(
      `SELECT id, json_extract(detail, '$.weir_status.checked_at') AS checked_at FROM issues
       WHERE kind = 'weir_outage' AND status IN ${OPEN} AND json_valid(detail) ORDER BY id DESC LIMIT 1`
    )
    .first();
  if (!o) return null;
  if (o.checked_at && Date.parse(now) - Date.parse(o.checked_at) < 15 * 60000) return null;
  const st = await fetchWeirStatus(now);
  const changed = await setWeirStatus(db, o.id, st);
  return { id: o.id, weir_side: st.weir_side, line: st.line, changed };
}

/**
 * An X radar run that failed because of Weir is part of the outage, not an issue of its own: it turns the
 * weir_outage issue red (opening it if no report came first), and the job_failed check skips it (migration 0018).
 */
// Weir-specific outage words only: a generic "failed" near "Weir" (e.g. an inbox write that failed) stays a job_failed.
const WEIR_DOWN_NOTE = /weir\b[^.;\n]{0,60}?\b(unavailable|down|outage|time[sd]? ?out|timeout|connect_timeout|(?:did not|could not|cannot|can't|failed to) connect|unreachable|not reachable|stale)/i;
export async function foldRadarFailure(db, job) {
  // An ok run whose notes still say Weir was down (backfilled, empty inbox) proves nothing.
  if (job && job.status === 'ok' && /^x[-_]radar/i.test(job.job)) return WEIR_DOWN_NOTE.test(job.notes || '') ? null : closeOutageByRun(db, job);
  if (!job || job.status !== 'error' || !/^x[-_]radar/i.test(job.job) || !WEIR_DOWN_NOTE.test(job.notes || '')) return null;
  return record(db, {
    fingerprint: `job_failed:${job.id}`,
    source: 'api',
    check_name: null,
    kind: 'weir_outage',
    severity: 'error',
    stage: 'curation',
    agent: job.agent || null,
    job_run_id: job.id,
    radar_fold: true,
    summary: `${job.job} run ${job.id} failed: ${job.notes}`
  });
}

/** A radar run that ended ok proves Weir's MCP answers: it closes an MCP-only outage whose newest signal came before the run started. */
async function closeOutageByRun(db, job) {
  await db
    .prepare(
      `UPDATE issues SET status = 'resolved', resolved_at = ?1, resolved_by = 'auto', resolution = ?2
       WHERE kind = 'weir_outage' AND status IN ${OPEN}
         AND NOT (json_valid(detail) AND json_extract(detail, '$.by_delivery') = 1)
         AND COALESCE(json_extract(CASE WHEN json_valid(detail) THEN detail ELSE '{}' END, '$.failed_at'), last_seen_at) <= ?3`
    )
    .bind(nowIso(), `The X radar ran ok (job ${job.id})`, job.started_at)
    .run();
  return null;
}

/** A write rejected by the API becomes an issue (source = api). Never breaks the original response. */
export async function recordRejection(db, { error, route, session, body, postId = null }) {
  try {
    const target = error.extra && error.extra.key ? error.extra.key : postId != null ? `post:${postId}` : route;
    const r = await record(db, {
      fingerprint: `api:${error.code}:${target}`.slice(0, 300),
      source: 'api',
      kind: `rejected_${error.code}`,
      severity: error.status >= 500 ? 'error' : 'warning',
      stage: stageOfRoute(route),
      post_id: postId,
      agent: session ? session.actor : null,
      summary: `${route}: ${error.message}`,
      detail: { code: error.code, extra: error.extra || null, body: summarizeBody(body) },
      suggested_action: suggestedAction(error.code)
    });
    return r ? r.id : null;
  } catch {
    return null;
  }
}

function stageOfRoute(route) {
  if (route.includes('/status')) return 'approval';
  if (route.startsWith('POST /posts')) return 'curation';
  if (route.includes('/publications') || route.includes('/updates') || route.includes('/update-post')) return 'blog';
  if (route.includes('/jobs')) return 'job';
  return 'api';
}

function suggestedAction(code) {
  return (
    {
      subject_already_covered: 'Do not insert it again; if there is a new fact, send it as follow_up_of the existing post',
      subject_discarded: 'Subject already discarded; only resend it as follow_up_of with a new fact',
      slug_taken: 'Generate another slug',
      missing_key: 'Send the CVEs of the post or a specific article URL',
      missing_cover: 'Run dsb-covers before publishing to the blog',
      blog_not_published: 'Publish the PT blog article before the derived channel',
      invalid_transition: 'Check the current status of the post before changing it',
      cover_host_invalid: 'Upload the cover to covers.duarte.top',
      publication_already_claimed: 'Another job already claimed or completed this publication; do not repeat it',
      removal_not_allowed: 'Only the queue app removes published posts; report the post as an issue (kind removal_suggested)',
      blog_unsettled: 'Record the pending or failed blog language, then send the update result again',
      update_not_claimed: 'Claim the update again (POST /updates/:id/claim) and send its claimed_at as claim',
      post_removed: 'The post was removed; do not publish it on any channel'
    }[code] || 'Check the data sent and retry the operation'
  );
}

function summarizeBody(body) {
  if (!body || typeof body !== 'object') return null;
  const out = {};
  for (const [k, v] of Object.entries(body)) out[k] = typeof v === 'string' && v.length > 300 ? `${v.slice(0, 300)}… (${v.length} chars)` : v;
  return out;
}

const FILTERS = ['status', 'severity', 'stage', 'source', 'kind', 'post_id'];

export async function list(db, params) {
  const where = [];
  const binds = [];
  for (const col of FILTERS) {
    const v = params.get(col);
    if (v == null || v === '') continue;
    const values = v.split(',').map((x) => x.trim()).filter(Boolean).slice(0, 10);
    where.push(`${col} IN (${values.map(() => '?').join(',')})`);
    binds.push(...values.map((x) => (col === 'post_id' ? Number(x) : x)));
  }
  if (!params.get('status')) where.push(`status IN ${OPEN}`);
  const limit = Math.min(Math.max(Number(params.get('limit')) || 100, 1), 500);
  // update_status: the newest "Update the post" request of the issue, for the Audit panel (src/updates.js).
  const sql = `SELECT *, (SELECT u.status FROM post_updates u WHERE u.issue_id = issues.id ORDER BY u.id DESC LIMIT 1) AS update_status
    FROM issues ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
    ORDER BY CASE severity WHEN 'critical' THEN 0 WHEN 'error' THEN 1 WHEN 'warning' THEN 2 ELSE 3 END, last_seen_at DESC
    LIMIT ${limit}`;
  const r = await db.prepare(sql).bind(...binds).all();
  return r.results || [];
}

export async function summary(db) {
  const r = await db
    .prepare(
      `SELECT stage, severity, COUNT(*) AS n FROM issues WHERE status IN ${OPEN}
       GROUP BY stage, severity ORDER BY stage, severity`
    )
    .all();
  return r.results || [];
}

const FINAL = ['resolved', 'ignored'];

/** Manual handling: in_progress, resolved or ignored (the last two require a note). */
export async function update(db, id, body, session) {
  const to = body.status;
  if (!['open', 'in_progress', 'resolved', 'ignored'].includes(to)) throw new ApiError(422, 'invalid_value', 'status must be open, in_progress, resolved or ignored');
  const note = typeof body.resolution === 'string' ? body.resolution.trim().slice(0, 1000) : '';
  if (FINAL.includes(to) && !note) throw new ApiError(422, 'note_required', 'Resolving or ignoring requires a note (resolution)');
  const current = await db.prepare('SELECT * FROM issues WHERE id = ?1').bind(id).first();
  if (!current) throw new ApiError(404, 'not_found', 'Issue not found');
  // Same final outcome again (a second click, a stale panel): answer with the issue as it is, no rejection.
  if (FINAL.includes(current.status) && current.status === to) return current;
  if (FINAL.includes(current.status)) throw new ApiError(409, 'issue_closed', `Issue is already ${current.status}`);
  const r = await db
    .prepare(
      `UPDATE issues SET status = ?2,
         resolved_at = CASE WHEN ?2 IN ('resolved','ignored') THEN ?3 ELSE NULL END,
         resolved_by = CASE WHEN ?2 IN ('resolved','ignored') THEN ?4 ELSE NULL END,
         resolution  = CASE WHEN ?2 IN ('resolved','ignored') THEN ?5 ELSE resolution END
       WHERE id = ?1 AND status = ?6 RETURNING *`
    )
    .bind(id, to, nowIso(), session.actor, note || null, current.status)
    .first();
  if (!r) throw new ApiError(409, 'conflict', 'The issue changed while it was being updated; read it again');
  // Closed by hand: the post update it asked for is off.
  if (FINAL.includes(to)) await cancelUpdates(db, 'issue_id', id).run();
  return r;
}

export async function markNotified(db, ids) {
  const items = (Array.isArray(ids) ? ids : []).map(Number).filter(Number.isInteger).slice(0, 200);
  if (!items.length) return 0;
  const r = await db
    .prepare(`UPDATE issues SET notified_at = ?1 WHERE id IN (${items.map((_, i) => `?${i + 2}`).join(',')}) AND notified_at IS NULL`)
    .bind(nowIso(), ...items)
    .run();
  return (r.meta && r.meta.changes) || 0;
}

const VIEW_OK = /^v_hc_[a-z_]+$/;
const RED_OPEN = `SELECT id, kind, severity, stage, summary, fingerprint FROM issues
                  WHERE source = 'health' AND status IN ${OPEN} AND severity IN ('error', 'critical')`;

/**
 * Sweep: opens/updates what the checks find and closes what stopped happening.
 * Only closes issues of checks that ran without error in this sweep.
 */
export async function sweep(db) {
  const started = nowIso();
  const checks = (await db.prepare('SELECT name, view_name FROM health_checks WHERE enabled = 1 ORDER BY name').all()).results || [];
  const out = { started_at: started, checks: 0, opened_or_seen: 0, resolved: 0, failures: [] };
  let redBefore = new Set();
  try {
    redBefore = new Set((((await db.prepare(RED_OPEN).all()).results) || []).map((r) => r.id));
  } catch {
    /* no push this sweep rather than a burst */
    redBefore = null;
  }
  for (const c of checks) {
    if (!VIEW_OK.test(c.view_name)) {
      out.failures.push({ check: c.name, error: 'invalid view_name' });
      continue;
    }
    try {
      const ins = await db
        .prepare(
          `INSERT INTO issues (fingerprint, source, check_name, kind, severity, stage, post_id, publication_id,
                               summary, suggested_action, first_seen_at, last_seen_at)
           SELECT h.fingerprint, 'health', ?1, h.kind, h.severity, h.stage, h.post_id, h.publication_id,
                  h.summary, h.suggested_action, ?2, ?2
           FROM ${c.view_name} h
           WHERE NOT EXISTS (SELECT 1 FROM issues i WHERE i.fingerprint = h.fingerprint AND i.status = 'ignored')
           ON CONFLICT(fingerprint) WHERE status IN ${OPEN} DO UPDATE SET
             occurrences = occurrences + 1, last_seen_at = excluded.last_seen_at,
             severity = excluded.severity, summary = excluded.summary`
        )
        .bind(c.name, started)
        .run();
      const fix = await db
        .prepare(
          `UPDATE issues SET status = 'resolved', resolved_at = ?2, resolved_by = 'auto',
                  resolution = 'Condition no longer occurs'
           WHERE source = 'health' AND check_name = ?1 AND status IN ${OPEN} AND last_seen_at < ?2`
        )
        .bind(c.name, started)
        .run();
      out.checks++;
      out.opened_or_seen += (ins.meta && ins.meta.changes) || 0;
      out.resolved += (fix.meta && fix.meta.changes) || 0;
    } catch (e) {
      out.failures.push({ check: c.name, error: String((e && e.message) || e).slice(0, 200) });
    }
  }
  // Push a health issue when it turns red in this sweep (opened as error/critical, or a warning that escalated),
  // any day (Marcelo, 2026-12-09). Issues already red before the sweep (e.g. at deploy) do not push; a condition
  // that flaps pushes at most once a day (dedup key red:<fingerprint>:<BRT day>). Two queries per sweep.
  try {
    const after = (await db.prepare(RED_OPEN).all()).results || [];
    const fresh = redBefore ? after.filter((r) => !redBefore.has(r.id)) : [];
    const day = new Date(Date.parse(started) - 3 * 3600000).toISOString().slice(0, 10);
    for (const r of fresh.slice(0, 5)) await issuePush(db, r, r, undefined, `red:${r.fingerprint}:${day}`);
    out.turned_red = fresh.length;
  } catch (e) {
    out.failures.push({ check: 'push', error: String((e && e.message) || e).slice(0, 200) });
  }
  try {
    const w = await refreshWeirOutageStatus(db);
    if (w) out.weir_status = w;
  } catch (e) {
    out.failures.push({ check: 'weir_status', error: String((e && e.message) || e).slice(0, 200) });
  }
  return out;
}
