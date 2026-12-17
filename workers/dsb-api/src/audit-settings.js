import { ApiError, nowIso } from './http.js';

/**
 * Audit thresholds (migration 0016), edited in the Audit tab's Thresholds card and read by the health views.
 * Each key: default, bounds and what it means (the panel shows `label` and `unit`).
 */
export const AUDIT_SETTINGS = {
  cover_grace_min: { default: 30, min: 5, max: 720, unit: 'min', label: 'Approved post without a cover turns red after' },
  linkedin_warn_bdays: { default: 1, min: 1, max: 10, unit: 'business days', label: 'LinkedIn behind the blog: warning at' },
  linkedin_error_bdays: { default: 3, min: 1, max: 20, unit: 'business days', label: 'LinkedIn behind the blog: problem at' },
  x_warn_bdays: { default: 2, min: 1, max: 10, unit: 'business days', label: 'X behind the blog: warning at' },
  x_error_bdays: { default: 4, min: 1, max: 20, unit: 'business days', label: 'X behind the blog: problem at' },
  stale_auto_burst_days: { default: 7, min: 0, max: 14, unit: 'days', label: 'Turn burst on by itself when that keeps posts from going stale, for up to (0 = never)' }
};
const PAIRS = [['linkedin_warn_bdays', 'linkedin_error_bdays'], ['x_warn_bdays', 'x_error_bdays']];

/**
 * Current values, defaults filled in. A read error (e.g. before migration 0016) means the defaults, except with
 * strict (used by the save), which throws so a save never starts from defaults that hide the saved values.
 */
export async function auditSettings(db, { strict = false } = {}) {
  const out = Object.fromEntries(Object.entries(AUDIT_SETTINGS).map(([k, d]) => [k, d.default]));
  try {
    for (const r of (await db.prepare('SELECT key, value FROM audit_settings').all()).results || []) if (r.key in out) out[r.key] = Number(r.value);
  } catch (e) {
    if (strict) throw e; // a save must not start from the defaults
  }
  return out;
}

/** GET /audit/settings */
export async function getAuditSettings(db) {
  const rows = (await db.prepare('SELECT key, updated_by, updated_at FROM audit_settings').all().catch(() => ({ results: [] }))).results || [];
  const changed = rows.filter((r) => r.updated_by).sort((a, b) => String(b.updated_at).localeCompare(String(a.updated_at)))[0] || null;
  return { settings: await auditSettings(db), meta: AUDIT_SETTINGS, changed };
}

/** PATCH /audit/settings {settings: {key: value}} — DSB Admin and the Audit panel only (internal token). */
export async function saveAuditSettings(db, body, session) {
  if (session.via !== 'internal') throw new ApiError(403, 'audit_settings_admin_only', 'Only DSB Admin changes the audit thresholds');
  const want = (body && body.settings) || {};
  if (typeof want !== 'object' || Array.isArray(want)) throw new ApiError(422, 'invalid_value', 'settings must be an object');
  const current = await auditSettings(db, { strict: true });
  const next = { ...current };
  for (const [k, raw] of Object.entries(want)) {
    const d = AUDIT_SETTINGS[k];
    if (!d) throw new ApiError(422, 'invalid_value', `Unknown audit setting: ${k}`);
    const v = typeof raw === 'string' && raw.trim() !== '' ? Number(raw) : raw;
    if (!Number.isInteger(v) || v < d.min || v > d.max) throw new ApiError(422, 'invalid_value', `${k} must be a whole number from ${d.min} to ${d.max}`);
    next[k] = v;
  }
  for (const [w, e] of PAIRS) {
    if (next[e] < next[w]) throw new ApiError(422, 'invalid_value', `${e} (${next[e]}) must be at least ${w} (${next[w]})`);
  }
  const changes = Object.keys(next).filter((k) => next[k] !== current[k]);
  for (const k of changes) {
    await db
      .prepare(`INSERT INTO audit_settings (key, value, updated_by, updated_at) VALUES (?1, ?2, ?3, ?4)
                ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_by = excluded.updated_by, updated_at = excluded.updated_at`)
      .bind(k, next[k], session.actor, nowIso())
      .run();
  }
  return { ...(await getAuditSettings(db)), changed_keys: changes };
}
