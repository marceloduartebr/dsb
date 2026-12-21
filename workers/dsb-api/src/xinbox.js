import { ApiError, json, nowIso } from './http.js';
import { checkDedup } from './posts.js';
import { listCompetitors } from './competitors.js';
import { record } from './issues.js';
import { ownHandle, storeOwn, followUp } from './xself.js';

/**
 * Weir monitor webhook → x_inbox (migration 0014).
 * POST /webhooks/weir  signed by Weir, not by a Bearer: HMAC-SHA256(WEIR_WEBHOOK_SECRET, `${ts}.${eventId}.${rawBody}`),
 *                      hex, in weir-signature; weir-timestamp within 5 minutes; weir-event-id dedups redeliveries.
 * GET  /x/inbox        ?since=ISO&until=ISO&limit=200&all=1 → posts by post time; without all=1 only posts with a
 *                      link, no dedup hit and no competitor name (the radar's candidates).
 */
const SKEW_S = 300;
const SOURCE_DOWN = /no source could be reached|source (is )?(temporarily )?unavailable|source_unavailable/i;
const KEEP_DAYS = 30;
const MAX_ITEMS = 100;

const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');

async function hmacHex(secret, msg) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', key, enc.encode(msg)));
}

function sameHex(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

export async function signWeir(secret, ts, eventId, raw) {
  return hmacHex(secret, `${ts}.${eventId}.${raw}`);
}

/** X post id → ISO time (snowflake: ms = (id >> 22) + 1288834974657). */
export function snowflakeTime(id) {
  if (!/^\d{1,19}$/.test(String(id || ''))) return null;
  const ms = (BigInt(id) >> 22n) + 1288834974657n;
  return new Date(Number(ms)).toISOString();
}

const X_HOST = /^(?:www\.|mobile\.)?(?:x|twitter)\.com$|^t\.co$|^pic\.x\.com$/i;

/** Links of the post itself (its own entities and text), not of a retweeted or quoted post. */
function ownLinks(r, text) {
  const out = [];
  for (const l of [...((r.entities && Array.isArray(r.entities.urls) && r.entities.urls) || []), ...(text.match(/https?:\/\/[^\s"<>]+/g) || [])]) {
    try {
      const u = new URL(String(l));
      if (!X_HOST.test(u.hostname) && !out.includes(u.toString())) out.push(u.toString());
    } catch {
      /* not a URL */
    }
  }
  return out.slice(0, 5);
}

/** One result in either Weir shape: the X post record (search_x) or the monitor result (externalId, body). */
export function toItem(r) {
  if (!r || typeof r !== 'object') return null;
  const xId = String(r.id && /^\d+$/.test(String(r.id)) ? r.id : r.externalId || '');
  if (!/^\d{1,19}$/.test(xId)) return null;
  const text = String(r.text ?? r.body ?? '').slice(0, 4000);
  const author = (r.author && r.author.username) || r.authorHandle || null;
  const url = typeof r.url === 'string' && r.url ? r.url : `https://x.com/${author || 'i'}/status/${xId}`;
  const raw = [
    ...((r.entities && Array.isArray(r.entities.urls) && r.entities.urls) || []),
    ...((r.retweetedPost && r.retweetedPost.entities && r.retweetedPost.entities.urls) || []),
    ...((r.quotedPost && r.quotedPost.entities && r.quotedPost.entities.urls) || []),
    ...(text.match(/https?:\/\/[^\s"<>]+/g) || [])
  ];
  const links = [];
  for (const l of raw) {
    try {
      const u = new URL(String(l));
      if (X_HOST.test(u.hostname)) continue;
      if (!links.includes(u.toString())) links.push(u.toString());
    } catch {
      /* not a URL */
    }
  }
  const created = r.createdAt && Number.isFinite(Date.parse(r.createdAt)) ? new Date(r.createdAt).toISOString() : null;
  const tco = (text.match(/https:\/\/t\.co\/\w+/g) || []).length > 0;
  // A reply, retweet or quote is not an original post (own tweets: only originals confirm a publication).
  const original = !r.inReplyToId && !r.inReplyToStatusId && !r.retweetedPost && !r.quotedPost && !/^RT @/.test(text);
  return { xId, text, author, url, links: links.slice(0, 5), tco, original, ownLinks: ownLinks(r, text), postedAt: created || snowflakeTime(xId) };
}

async function verify(request, env, raw) {
  const secret = env && env.WEIR_WEBHOOK_SECRET;
  if (typeof secret !== 'string' || secret.length < 24) return { status: 503, error: 'not_configured' };
  const sig = request.headers.get('weir-signature');
  const ts = request.headers.get('weir-timestamp');
  const ev = request.headers.get('weir-event-id');
  if (!sig || !ts || !ev || !/^\d{9,12}$/.test(ts)) return { status: 401, error: 'unsigned' };
  if (Math.abs(Date.now() / 1000 - Number(ts)) > SKEW_S) return { status: 401, error: 'stale_timestamp' };
  if (!sameHex(sig.toLowerCase(), await signWeir(secret, ts, ev, raw))) return { status: 401, error: 'bad_signature' };
  return { ok: true, eventId: ev };
}

/** POST /webhooks/weir. Answers fast (Weir waits 10 s); 2xx even for a duplicate so Weir stops retrying. */
function forward(request, env, raw) {
  const url = String(env.WEIR_FORWARD_URL || '');
  if (!/^https:\/\/[^/]+\/webhooks\/weir$/.test(url) || url === new URL(request.url).origin + '/webhooks/weir') return null;
  const headers = { 'content-type': 'application/json' };
  for (const h of ['weir-signature', 'weir-timestamp', 'weir-event-id']) headers[h] = request.headers.get(h) || '';
  return fetch(url, { method: 'POST', headers, body: raw })
    .then((r) => { if (!r.ok) console.log(JSON.stringify({ event: 'weir_forward_failed', status: r.status })); })
    .catch((e) => console.log(JSON.stringify({ event: 'weir_forward_failed', msg: String((e && e.message) || e).slice(0, 200) })));
}

export async function weirWebhook(request, env, ctx) {
  const raw = await request.text().catch(() => '');
  const v = await verify(request, env, raw);
  if (!v.ok) return json({ ok: false, error: v.error }, v.status);
  // A Weir monitor has one webhook: production relays each verified delivery, unchanged, to STG
  // (WEIR_FORWARD_URL = https://dsb-api-stg.duarte.top/webhooks/weir, same secret there), so both inboxes fill.
  const fwd = forward(request, env, raw);
  if (fwd && ctx && typeof ctx.waitUntil === 'function') ctx.waitUntil(fwd);
  let ev;
  try {
    ev = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400);
  }
  const db = env.DB;
  if (!db) return json({ ok: false, error: 'no_database' }, 503);
  const data = (ev && ev.data) || {};
  const type = String((ev && ev.type) || 'unknown').slice(0, 60);
  const results = Array.isArray(data.results) ? data.results.slice(0, MAX_ITEMS) : [];
  const first = await db
    .prepare(`INSERT OR IGNORE INTO weir_events (event_id, type, monitor_id, run_id, results, error_summary) VALUES (?1, ?2, ?3, ?4, ?5, ?6)`)
    .bind(v.eventId.slice(0, 120), type, data.monitorId ? String(data.monitorId).slice(0, 80) : null, data.runId ? String(data.runId).slice(0, 80) : null, results.length, data.errorSummary ? String(data.errorSummary).slice(0, 500) : null)
    .run();
  if (!first.meta || !first.meta.changes) return json({ ok: true, duplicate: true });

  try {
    return await handleEvent(db, env, v.eventId.slice(0, 120), ev, type, data, results);
  } catch (e) {
    // Let Weir's retry run it again instead of being taken for a duplicate.
    await db.prepare(`DELETE FROM weir_events WHERE event_id = ?1`).bind(v.eventId.slice(0, 120)).run().catch(() => null);
    throw e;
  }
}

/** The source a Weir error names ("no source could be reached: x"), or null when it is not an outage. */
export function outageSource(err) {
  if (!SOURCE_DOWN.test(err)) return null;
  const m = /no source could be reached:\s*([a-z0-9_-]+)/i.exec(err) || /source[_ ](?:is )?(?:temporarily )?unavailable:\s*([a-z0-9_-]+)/i.exec(err);
  const src = (m ? m[1] : 'x').toLowerCase().slice(0, 40); // our monitors all read X
  return SOURCE_ALIASES[src] || src;
}
const SOURCE_ALIASES = { twitter: 'x' };
const SOURCE_NAMES = { x: 'X', reddit: 'Reddit' };
const weirTime = (ev) => (ev && ev.createdAt && Number.isFinite(Date.parse(ev.createdAt)) ? new Date(ev.createdAt).toISOString() : null);

async function handleEvent(db, env, eventId, ev, type, data, results) {
  const monitor = data.monitorId ? String(data.monitorId).slice(0, 80) : null;
  if (type === 'monitor.run.failed') {
    const err = String(data.errorSummary || 'no detail').slice(0, 300);
    // Weir itself cannot reach the source: every monitor fails at once, so it is one issue, not one per monitor.
    const src = outageSource(err);
    const name = src ? SOURCE_NAMES[src] || src : '';
    await record(db, {
      fingerprint: src ? `weir:source_down:${src}` : `weir:run_failed:${monitor || 'unknown'}`,
      source: 'agent',
      check_name: null,
      kind: src ? 'weir_source_down' : 'weir_monitor_failed',
      severity: 'warning',
      stage: 'curation',
      agent: 'weir',
      summary: src
        ? `Weir cannot reach ${name}, so its monitors are failing (latest: monitor ${monitor || '?'}, "${err}")`
        : `Weir monitor ${monitor || ''} run failed: ${err}`,
      // Weir's own time of the failure, so a later delivery is compared Weir clock to Weir clock.
      detail: { ...data, failed_at: weirTime(ev) },
      suggested_action: src
        ? `An outage on Weir's side: nothing to fix here. Until it ends the radar finds an empty inbox and backfills with search_x if Weir answers, and the X self-check waits. Moving the radar to the MINIPC browser is a manual rollback (CLAUDE.md). This closes itself when Weir delivers again.`
        : 'Check the monitor in the Weir dashboard; the radar backfills that list with search_x. This closes itself on the monitor\'s next delivery with results; resolve it by hand if the monitor works but stays quiet.'
    });
    return json({ ok: true, type });
  }
  if (type !== 'monitor.result.created') return json({ ok: true, type });

  // A delivery proves Weir reaches X again: it closes a Weir outage that was about deliveries (source down, stale inbox;
  // an MCP-only outage closes on the next radar run that ends ok, src/issues.js) and this monitor's own failure (and a failure
  // that named no monitor), but only failures from before it was made, so a late retry of an older delivery proves nothing.
  // Times are Weir's (failed_at in the issue's detail vs the delivery's createdAt); last_seen_at is the fallback.
  const made = weirTime(ev) || nowIso();
  const fps = ['weir:source_down:x', 'weir:run_failed:unknown'];
  if (monitor) fps.push(`weir:run_failed:${monitor}`);
  await db
    .prepare(
      `UPDATE issues SET status = 'resolved', resolved_at = ?1, resolved_by = 'auto', resolution = ?2
       WHERE status IN ('open','in_progress') AND (fingerprint IN (?4, ?5, ?6)
              OR (kind = 'weir_outage' AND json_valid(detail) AND json_extract(detail, '$.by_delivery') = 1))
         AND COALESCE(json_extract(detail, '$.failed_at'), last_seen_at) <= ?3`
    )
    .bind(nowIso(), `Weir delivered monitor results again (${eventId})`, made, fps[0], fps[1], fps[2] || fps[1])
    .run()
    .catch((e) => console.log(JSON.stringify({ event: 'weir_issue_close_failed', msg: String((e && e.message) || e).slice(0, 200) })));

  const comp = await listCompetitors(db, new URLSearchParams()).catch(() => ({ competitors: [] }));
  let inserted = 0;
  let own = 0;
  const handle = ownHandle(env).toLowerCase();
  for (const r of results) {
    const it = toItem(r);
    if (!it) continue;
    // @DSBriefing's own tweets confirm X publications (src/xself.js); they are not radar candidates.
    if (String(it.author || '').toLowerCase() === handle) {
      if (it.original) {
        try {
          if (await storeOwn(db, { ...it, links: it.ownLinks }, eventId)) own++;
        } catch (e) {
          console.log(JSON.stringify({ event: 'x_own_store_failed', x_id: it.xId, msg: String((e && e.message) || e).slice(0, 200) }));
        }
      }
      continue;
    }
    const names = matchCompetitors(comp.competitors || [], it.text);
    let dedupPost = null;
    for (const l of it.links) {
      const d = await checkDedup(db, { sourceUrl: l, cves: [] }).catch(() => null);
      if (d && d.collisions && d.collisions.length) {
        dedupPost = d.collisions[0].id;
        break;
      }
    }
    const res = await db
      .prepare(
        `INSERT OR IGNORE INTO x_inbox (x_id, monitor_id, event_id, author, url, text, links, posted_at, competitors, dedup_post_id)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10)`
      )
      .bind(it.xId, monitor, eventId, it.author, it.url.slice(0, 500), it.text,
        JSON.stringify(it.links), it.postedAt || nowIso(), names.length ? JSON.stringify(names) : null, dedupPost)
      .run();
    if (res.meta && res.meta.changes) inserted++;
  }
  await db.prepare(`UPDATE weir_events SET inserted = ?2 WHERE event_id = ?1`).bind(eventId, inserted).run();
  await db.prepare(`DELETE FROM x_inbox WHERE julianday('now') - julianday(received_at) > ?1`).bind(KEEP_DAYS).run();
  // On a retry of a delivery that failed midway, its own tweets are already stored: still run the self-check.
  if (!own) {
    const prior = await db.prepare(`SELECT 1 AS x FROM x_own WHERE event_id = ?1 LIMIT 1`).bind(eventId).first().catch(() => null);
    if (prior) own = 1;
  }
  let self = null;
  if (own) {
    self = await followUp(db, Date.now(), ownHandle(env)); // never throws
    await db.prepare(`DELETE FROM x_own WHERE julianday('now') - julianday(received_at) > ?1`).bind(KEEP_DAYS).run().catch(() => null);
  }
  return json({ ok: true, type, received: results.length, inserted, own, ...(self ? { self } : {}) });
}

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function matchCompetitors(list, text) {
  const out = [];
  for (const c of list) {
    for (const n of [c.name, ...(c.aliases || [])]) {
      const re = new RegExp(`(^|[^\\p{L}\\p{N}])${escape(n)}($|[^\\p{L}\\p{N}])`, n === n.toUpperCase() ? 'u' : 'iu');
      if (re.test(text)) {
        out.push(c.name);
        break;
      }
    }
  }
  return out;
}

/** GET /x/inbox */
export async function listInbox(db, q) {
  const since = q.get('since');
  const until = q.get('until');
  if (!since || !Number.isFinite(Date.parse(since))) throw new ApiError(422, 'invalid_value', 'since (ISO time) is required');
  if (until && !Number.isFinite(Date.parse(until))) throw new ApiError(422, 'invalid_value', 'until must be an ISO time');
  const limit = Math.min(Math.max(Number(q.get('limit')) || 200, 1), 500);
  const all = q.get('all') === '1';
  const s = new Date(since).toISOString();
  const u = until ? new Date(until).toISOString() : '9999';
  const r = await db
    .prepare(
      `SELECT id, x_id, monitor_id, author, url, text, links, posted_at, received_at, competitors, dedup_post_id
       FROM x_inbox WHERE posted_at >= ?1 AND posted_at < ?2 ORDER BY posted_at ASC LIMIT ?3`
    )
    .bind(s, u, all ? limit : 5000)
    .all();
  const rows = (r.results || []).map((x) => ({ ...x, links: JSON.parse(x.links || '[]'), competitors: x.competitors ? JSON.parse(x.competitors) : [] }));
  const counts = { total: rows.length, no_link: 0, dedup: 0, competitor: 0 };
  for (const x of rows) {
    if (!x.links.length && !/https:\/\/t\.co\//.test(x.text || '')) counts.no_link++;
    if (x.dedup_post_id) counts.dedup++;
    if (x.competitors.length) counts.competitor++;
  }
  const items = all
    ? rows
    : rows.filter((x) => (x.links.length || /https:\/\/t\.co\//.test(x.text || '')) && !x.dedup_post_id && !x.competitors.length).slice(0, limit);
  const last = await db.prepare(`SELECT received_at FROM weir_events ORDER BY received_at DESC LIMIT 1`).first();
  return { since: s, until: until ? u : null, counts, last_delivery_at: last ? last.received_at : null, items };
}
