// Broadcast: a free-text push to every blog subscriber, sent by Marcelo from DSB Admin (Push tab, Blog subscribers).
// Separate from the briefing pushes: its own table, its own token (BROADCAST_TOKEN), never touches the briefing
// dedupe or the envio/fanout keys. It obeys the second send lock: no broadcast while PUSH_SEND is not "on".
// Sending runs in batches on the Durable Object's alarm, sized for the free plan's 50 subrequests per run.

import { pushSendOn } from './logica.js';
import { tokensIguais } from './auth.js';
import { listarTodasChaves } from './kv-lista.js';
import { ALERTA_PREFIXOS, resolverAllowlist } from './alerta.js';
import { REGIOES } from './filtros.js';
import { TOPICO } from './constantes.js';

export const SITE = 'https://dsb.duarte.top';
export const BATCH = 8; // per pass: 1 list + 8 gets + 8 sends + up to 8 deletes = 25 subrequests
export const PASS_GAP_MS = 15_000;
export const BROADCAST_TAG = 'dsb-broadcast';
/** Current consent terms version on the blog (/notificacoes, worker/index.js). */
export const TERMS_VERSION = '1.0';

export function createBroadcastSchema(db) {
  db.exec(`CREATE TABLE IF NOT EXISTS broadcasts (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    body TEXT NOT NULL,
    url TEXT NOT NULL,
    sent_by TEXT,
    created_at TEXT NOT NULL,
    state TEXT NOT NULL,
    total INTEGER NOT NULL,
    sent INTEGER NOT NULL DEFAULT 0,
    expired INTEGER NOT NULL DEFAULT 0,
    failed INTEGER NOT NULL DEFAULT 0,
    cursor TEXT,
    note TEXT,
    finished_at TEXT
  )`);
  // Blog subscriptions Marcelo marked as his own in Admin (8-hex id prefix), besides the fixed alert allowlist.
  db.exec(`CREATE TABLE IF NOT EXISTS owned (prefix TEXT PRIMARY KEY, marked_by TEXT, marked_at TEXT NOT NULL)`);
  // kind: 'broadcast' (a push to everyone), 'purge' (delete subscriptions without the current consent) or 'cleanup'
  // (delete subscriptions that follow no topic).
  try {
    db.exec(`ALTER TABLE broadcasts ADD COLUMN kind TEXT NOT NULL DEFAULT 'broadcast'`);
  } catch {
    /* already there */
  }
}

export async function authorizeBroadcast(request, env) {
  const expected = env && env.BROADCAST_TOKEN;
  if (typeof expected !== 'string' || expected.length < 24) return { ok: false, status: 503, erro: 'broadcast_not_configured' };
  const m = /^Bearer\s+(\S+)$/.exec(request.headers.get('Authorization') || '');
  if (!m || !(await tokensIguais(m[1], expected))) return { ok: false, status: 401, erro: 'unauthorized' };
  return { ok: true };
}

const clean = (s, max) => {
  if (typeof s !== 'string') return null;
  const t = s.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '').trim();
  return t && t.length <= max ? t : null;
};

/** {title, body, url?} → the reader payload {titulo, texto, url, tag}; the link must stay on dsb.duarte.top. */
export function validateMessage(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return { erro: 'body' };
  const title = clean(input.title, 80);
  const body = clean(input.body, 400);
  if (!title) return { erro: 'title' };
  if (!body) return { erro: 'body_text' };
  let url = `${SITE}/`;
  if (input.url !== undefined && input.url !== '') {
    try {
      const u = new URL(String(input.url), SITE);
      if (u.origin !== SITE) return { erro: 'url' };
      url = u.toString();
    } catch {
      return { erro: 'url' };
    }
  }
  return { payload: { titulo: title, texto: body, url, tag: BROADCAST_TAG } };
}

// ---------------------------------------------------------------- subscribers (read only)

export function deviceOf(ua = '') {
  const u = String(ua);
  const os = /iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) ? 'iPad' : /Android/.test(u) ? 'Android' : /Mac OS X|Macintosh/.test(u) ? 'Mac' : /Windows/.test(u) ? 'Windows' : /Linux/.test(u) ? 'Linux' : 'Unknown';
  const br = /Edg\//.test(u) ? 'Edge' : /OPR\//.test(u) ? 'Opera' : /Firefox\//.test(u) ? 'Firefox' : /CriOS|Chrome\//.test(u) ? 'Chrome' : /Safari\//.test(u) ? 'Safari' : '';
  return br ? `${os} · ${br}` : os;
}

export function serviceOf(endpoint = '') {
  let h = '';
  try {
    h = new URL(endpoint).host;
  } catch {
    return 'unknown';
  }
  if (/push\.apple\.com$/.test(h)) return 'Apple';
  if (/fcm\.googleapis\.com$|android\.googleapis\.com$/.test(h)) return 'Google';
  if (/mozilla\.com$|mozaws\.net$/.test(h)) return 'Mozilla';
  if (/notify\.windows\.com$/.test(h)) return 'Microsoft';
  return 'other';
}

/**
 * A readable subscription that can never match a briefing push, judged as the sender does (inscricaoCompativel):
 * it does not follow the briefing topic (topicos missing or without it), or its types or regions filter is an empty
 * list (or names no known region). Missing types or regions mean "all", so those still follow.
 */
export function followsNothing(rec) {
  if (!rec || typeof rec !== 'object') return false;
  if (!Array.isArray(rec.topicos) || !rec.topicos.includes(TOPICO)) return true;
  if (Array.isArray(rec.tipos) && !rec.tipos.length) return true;
  if (Array.isArray(rec.regioes) && !rec.regioes.some((r) => Object.hasOwn(REGIOES, r))) return true;
  return false;
}

export const MAX_OWNED = 6; // keeps a subscribers page within the subrequest budget

/** Marcelo's own blog subscriptions: the fixed alert allowlist plus the ones marked in Admin. */
export function ownedPrefixes(db) {
  const marked = db ? db.exec(`SELECT prefix FROM owned ORDER BY marked_at`).map((r) => r.prefix) : [];
  return new Set([...ALERTA_PREFIXOS, ...marked]);
}

/** POST /admin/subscribers/mine {id, mine}: marks or unmarks a blog subscription as Marcelo's. The allowlist is fixed. */
export function markOwned(db, { id, mine, by = '', now = new Date() }) {
  const p = String(id || '').toLowerCase();
  if (!/^[0-9a-f]{8}$/.test(p)) return { ok: false, erro: 'id', message: 'Unknown subscriber id.' };
  if (ALERTA_PREFIXOS.includes(p)) return { ok: false, erro: 'fixed', message: 'Your alert devices are always yours.' };
  if (mine) {
    const n = db.exec(`SELECT COUNT(*) AS n FROM owned`)[0].n;
    const has = db.exec(`SELECT prefix FROM owned WHERE prefix = ?`, [p]).length;
    if (!has && n >= MAX_OWNED) return { ok: false, erro: 'too_many', message: `At most ${MAX_OWNED} marked devices; unmark one first.` };
    db.exec(`INSERT OR REPLACE INTO owned (prefix, marked_by, marked_at) VALUES (?, ?, ?)`, [p, String(by).slice(0, 120) || null, now.toISOString()]);
  } else db.exec(`DELETE FROM owned WHERE prefix = ?`, [p]);
  return { ok: true };
}

/**
 * POST /admin/subscribers/remove {id}: deletes one blog subscription by its 8-hex id (the prefix Admin shows) and
 * drops a "mine" mark on it. The prefix must match exactly one key. A marked id with no subscription left is only
 * unmarked. The fixed alert allowlist lives in alerta.js: its record can be deleted, its entry stays until the code
 * changes. Returns {ok, removed, unmarked}.
 */
export async function removeSubscriber(db, kv, { id }) {
  const p = String(id || '').toLowerCase();
  if (!/^[0-9a-f]{8}$/.test(p)) return { ok: false, erro: 'id', message: 'Unknown subscriber id.' };
  const page = await kv.list({ prefix: `sub:${p}`, limit: 2 });
  const keys = (page.keys || []).map((k) => k.name).filter((n) => /^sub:[0-9a-f]{64}$/.test(n));
  if (keys.length > 1) return { ok: false, erro: 'ambiguous', message: 'More than one subscription starts with this id.' };
  const marked = db.exec(`SELECT prefix FROM owned WHERE prefix = ?`, [p]).length > 0;
  if (!keys.length && !marked) return { ok: false, erro: 'id', message: 'No subscription with this id.' };
  if (keys.length) await kv.delete(keys[0]);
  if (marked) db.exec(`DELETE FROM owned WHERE prefix = ?`, [p]);
  return { ok: true, removed: keys.length === 1, unmarked: marked };
}

/** One subscriber as Admin shows it: never the endpoint or keys. */
export function subscriberView(key, raw, owned = new Set(ALERTA_PREFIXOS)) {
  let s = null;
  try {
    s = typeof raw === 'string' ? JSON.parse(raw) : null;
  } catch {
    s = null;
  }
  const id = String(key).slice(4, 12);
  const mine = owned.has(id); // Marcelo's own (alert allowlist or marked in Admin)
  const fixed = ALERTA_PREFIXOS.includes(id);
  if (!s || typeof s !== 'object') return { id, mine, fixed, unreadable: true };
  return {
    id,
    mine,
    fixed,
    device: deviceOf(s.ua),
    service: serviceOf(s.endpoint),
    created: s.criado || null,
    updated: s.atualizado || null,
    types: Array.isArray(s.tipos) ? s.tipos : null,
    regions: Array.isArray(s.regioes) ? s.regioes : null,
    consent: typeof s.termo === 'string' ? s.termo : null,
    accepted: typeof s.aceito_em === 'string' ? s.aceito_em : null,
    noTopics: followsNothing(s)
  };
}

/** GET /admin/subscribers?cursor=: total, a page of up to 30 subscribers and Marcelo's own ones (35 subrequests at most). */
export async function subscribersPage(kv, cursor = '', limit = 30, owned = new Set(ALERTA_PREFIXOS)) {
  const total = (await listarTodasChaves(kv, 'sub:')).length;
  const page = await kv.list({ prefix: 'sub:', cursor: cursor || undefined, limit: Math.min(Math.max(limit, 1), 30) });
  const items = [];
  for (const k of page.keys || []) items.push(subscriberView(k.name, await kv.get(k.name), owned));
  // Marcelo's own subscriptions, whatever page they fall on: the allowlist (2 lists + 2 gets) and the marked ones
  // (1 list + 1 get each, at most MAX_OWNED).
  const mine = [];
  for (const a of await resolverAllowlist(kv)) {
    mine.push(a.chave ? subscriberView(a.chave, await kv.get(a.chave), owned) : { id: a.prefixo, mine: true, fixed: true, missing: a.erro || 'ausente' });
  }
  for (const p of [...owned].filter((x) => !ALERTA_PREFIXOS.includes(x)).slice(0, MAX_OWNED)) {
    const l = await kv.list({ prefix: `sub:${p}`, limit: 1 });
    const k = (l.keys || [])[0];
    mine.push(k ? subscriberView(k.name, await kv.get(k.name), owned) : { id: p, mine: true, missing: 'ausente' });
  }
  return { total, items, mine, cursor: page.list_complete ? '' : page.cursor || '' };
}

// ---------------------------------------------------------------- the broadcast job

const row = (db, sql, params = []) => db.exec(sql, params)[0] || null;

export function activeBroadcast(db) {
  return row(db, `SELECT * FROM broadcasts WHERE state = 'sending' ORDER BY id DESC LIMIT 1`);
}

export function recentBroadcasts(db, n = 10) {
  return db.exec(`SELECT id, kind, title, body, url, sent_by, created_at, state, total, sent, expired, failed, note, finished_at FROM broadcasts ORDER BY id DESC LIMIT ?`, [n]);
}

/**
 * Starts a broadcast. Refused when PUSH_SEND is not on, when one is already sending, or when `confirm` is not the
 * current subscriber count (Marcelo types the number he sees in Admin).
 */
export function startBroadcast(db, env, { payload, sentBy, confirm, total, now = new Date() }) {
  if (!pushSendOn(env)) return { ok: false, erro: 'push_send_off', message: 'Reader pushes are locked (PUSH_SEND is not on).' };
  if (activeBroadcast(db)) return { ok: false, erro: 'broadcast_running', message: 'A broadcast is already sending.' };
  if (!Number.isInteger(total) || total < 1) return { ok: false, erro: 'no_subscribers', message: 'There are no subscribers.' };
  if (Number(confirm) !== total) return { ok: false, erro: 'confirm_mismatch', message: `Type the subscriber count (${total}) to confirm.` };
  db.exec(
    `INSERT INTO broadcasts (title, body, url, sent_by, created_at, state, total) VALUES (?, ?, ?, ?, ?, 'sending', ?)`,
    [payload.titulo, payload.texto, payload.url, String(sentBy || '').slice(0, 120) || null, now.toISOString(), total]
  );
  return { ok: true, broadcast: activeBroadcast(db) };
}

/**
 * Starts a purge: deletes every subscription that has no acceptance of the current consent terms, in the same
 * batches and lane as a broadcast (one job at a time). Sends nothing, so PUSH_SEND does not apply.
 * `confirm` must be the current subscriber count. In the row: sent = revoked, failed = kept (consented).
 */
export function startPurge(db, { sentBy, confirm, total, now = new Date() }) {
  if (activeBroadcast(db)) return { ok: false, erro: 'broadcast_running', message: 'A broadcast, revoke or clean-up is already running.' };
  if (!Number.isInteger(total) || total < 1) return { ok: false, erro: 'no_subscribers', message: 'There are no subscribers.' };
  if (Number(confirm) !== total) return { ok: false, erro: 'confirm_mismatch', message: `Type the subscriber count (${total}) to confirm.` };
  db.exec(
    `INSERT INTO broadcasts (kind, title, body, url, sent_by, created_at, state, total) VALUES ('purge', ?, '', '', ?, ?, 'sending', ?)`,
    [`Revoke subscriptions without consent v${TERMS_VERSION}`, String(sentBy || '').slice(0, 120) || null, now.toISOString(), total]
  );
  return { ok: true, broadcast: activeBroadcast(db) };
}

/**
 * Starts a clean-up: deletes every subscription that follows no topic (followsNothing), in the same batches and lane
 * as a broadcast. Sends nothing, so PUSH_SEND does not apply. Marcelo's own devices and unreadable records stay.
 * `confirm` must be the current subscriber count. In the row: sent = removed, failed = kept.
 */
export function startCleanup(db, { sentBy, confirm, total, now = new Date() }) {
  if (activeBroadcast(db)) return { ok: false, erro: 'broadcast_running', message: 'A broadcast, revoke or clean-up is already running.' };
  if (!Number.isInteger(total) || total < 1) return { ok: false, erro: 'no_subscribers', message: 'There are no subscribers.' };
  if (Number(confirm) !== total) return { ok: false, erro: 'confirm_mismatch', message: `Type the subscriber count (${total}) to confirm.` };
  db.exec(
    `INSERT INTO broadcasts (kind, title, body, url, sent_by, created_at, state, total) VALUES ('cleanup', ?, '', '', ?, ?, 'sending', ?)`,
    ['Remove subscriptions that follow no topic', String(sentBy || '').slice(0, 120) || null, now.toISOString(), total]
  );
  return { ok: true, broadcast: activeBroadcast(db) };
}

export function cancelBroadcast(db, { by = '', now = new Date() } = {}) {
  const b = activeBroadcast(db);
  if (!b) return { ok: false, erro: 'none_sending' };
  db.exec(`UPDATE broadcasts SET state = 'cancelled', note = ?, finished_at = ? WHERE id = ?`, [`cancelled by ${String(by).slice(0, 80) || 'admin'}`, now.toISOString(), b.id]);
  return { ok: true };
}

/**
 * One sending pass: the next BATCH subscribers after the saved cursor. Expired subscriptions (404/410) are deleted,
 * as the briefing sender does; other failures are only counted (no retry: a broadcast goes out once).
 * deps: { kv, send(record, payload) → {classe} }. Returns {continue: boolean}.
 */
export async function broadcastPass(db, env, deps, now = new Date()) {
  const b = activeBroadcast(db);
  if (!b) return { continue: false };
  const purge = b.kind === 'purge';
  const cleanup = b.kind === 'cleanup';
  const owned = purge || cleanup ? ownedPrefixes(db) : null;
  if (!purge && !cleanup && !pushSendOn(env)) {
    db.exec(`UPDATE broadcasts SET state = 'stopped', note = 'PUSH_SEND turned off while sending', finished_at = ? WHERE id = ? AND state = 'sending'`, [now.toISOString(), b.id]);
    return { continue: false };
  }
  const page = await deps.kv.list({ prefix: 'sub:', cursor: b.cursor || undefined, limit: BATCH });
  let sent = 0;
  let expired = 0;
  let failed = 0;
  const payload = { titulo: b.title, texto: b.body, url: b.url, tag: BROADCAST_TAG };
  for (const k of page.keys || []) {
    const raw = await deps.kv.get(k.name);
    let rec = null;
    try {
      rec = typeof raw === 'string' ? JSON.parse(raw) : null;
    } catch {
      rec = null;
    }
    if (purge) {
      // Keep subscriptions that accepted the current terms and Marcelo's own (allowlist or marked, N/A in Admin);
      // everything else (unreadable included) goes.
      if ((rec && rec.termo === TERMS_VERSION) || owned.has(k.name.slice(4, 12))) failed++;
      else {
        await deps.kv.delete(k.name);
        sent++;
      }
      continue;
    }
    if (cleanup) {
      // Only readable subscriptions that follow no topic go; Marcelo's own stay whatever their filters.
      if (followsNothing(rec) && !owned.has(k.name.slice(4, 12))) {
        await deps.kv.delete(k.name);
        sent++;
      } else failed++;
      continue;
    }
    if (!rec || !rec.endpoint) {
      failed++;
      continue;
    }
    let r;
    try {
      r = await deps.send(rec, payload);
    } catch {
      r = { classe: 'transiente' };
    }
    if (r.classe === 'ok') sent++;
    else if (r.classe === 'expirado') {
      expired++;
      await deps.kv.delete(k.name);
    } else failed++;
  }
  const done = Boolean(page.list_complete) || !page.cursor;
  // The sends above awaited the network, so a cancel may have landed meanwhile: count what went out, but only a
  // row still 'sending' moves on (a cancelled or stopped row keeps its state and is never resumed).
  db.exec(
    `UPDATE broadcasts SET sent = sent + ?, expired = expired + ?, failed = failed + ?, cursor = ?,
       state = CASE WHEN state = 'sending' THEN ? ELSE state END,
       finished_at = CASE WHEN state = 'sending' THEN ? ELSE finished_at END
     WHERE id = ?`,
    [sent, expired, failed, done ? null : page.cursor, done ? 'done' : 'sending', done ? now.toISOString() : null, b.id]
  );
  const still = row(db, `SELECT state FROM broadcasts WHERE id = ?`, [b.id]);
  return { continue: !done && Boolean(still) && still.state === 'sending' };
}
