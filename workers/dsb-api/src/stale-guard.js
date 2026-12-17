import { BLOG_ROUNDS, TYPES, ROUND_TIMES, effective, pickRound, approvedWaiting, readPlan, writePlan, businessDaysSince, brtDateString, validatePlan } from './plan.js';
import { brt } from './schedule.js';
import { auditSettings } from './audit-settings.js';
import { record } from './issues.js';
import { enqueue } from './push.js';
import { nowIso } from './http.js';

/**
 * Stale guard (Marcelo, 2026-12-17): look ahead instead of only flagging a post once it is stale.
 *
 * It plays the coming blog rounds out against the current approved queue (the same picks GET /plan/round makes, at
 * each round's own time). A post that reaches its stale limit before any round picks it is "at risk": the rounds
 * skip stale posts, so after that only Publish now or Discard can help. For the at-risk posts it then tries burst
 * mode (its types plus theirs, the plan's factor, then 3) ending today, tomorrow, … up to 14 days, and keeps the
 * shortest burst after which none of them goes stale.
 *
 * In the timer: when that burst fits the audit setting `stale_auto_burst_days`, the guard turns burst on (or
 * extends it; it never shortens or narrows a burst) and says so in a push and the plan's change log. Otherwise it
 * opens one warning per at-risk post (kind stale_risk) saying whether a longer burst would do and until when; the
 * warning closes by itself once the post is no longer at risk.
 */

const BRT = -3 * 3600 * 1000;
const HORIZON_DAYS = 15; // burst can last at most 14 days, plus the day after it ends
const MAX_DAYS = 14;
const QUIET_MIN = 90; // no action while a blog round may still be running (its picks are not in the queue yet)
const MAX_ISSUES = 5;
export const GUARD_ACTOR = 'auto (stale guard)';
const CHECK = 'stale_guard';

const DEFAULT_SLOTS = BLOG_ROUNDS.map((round) => ({ round, time: ROUND_TIMES[round], days: '0123456', mode: round === 'blog_midday' ? 'burst' : 'on' }));

async function blogSlots(db) {
  try {
    const r = (await db.prepare('SELECT round, time, days, mode FROM schedule_slots WHERE round IS NOT NULL').all()).results || [];
    const blog = r.filter((s) => BLOG_ROUNDS.includes(s.round));
    return blog.length ? blog : DEFAULT_SLOTS;
  } catch {
    return DEFAULT_SLOTS;
  }
}

/** Every blog round run after `now` for `days` days, in time order; burst-only slots only while burst is active. */
export function blogRuns(slots, plan, now, days = HORIZON_DAYS) {
  const out = [];
  for (let i = 0; i <= days; i++) {
    const day = brt(now + i * 86400000);
    for (const s of slots) {
      if (s.mode === 'off' || !String(s.days).includes(String(day.dow))) continue;
      const at = Date.parse(`${day.date}T${s.time}:00.000Z`) - BRT;
      if (at <= now) continue;
      if (s.mode === 'burst' && !effective(plan, at).burst_active) continue;
      out.push({ round: s.round, at });
    }
  }
  return out.sort((a, b) => a.at - b.at);
}

/**
 * Plays the rounds out. A post without a cover is assumed to get one (covers are their own check).
 * → {picked: Map id → at, lost: Map id → at it was first skipped as stale}. Posts already stale at `now` are left out.
 */
export function simulate(plan, slots, waiting, now, days = HORIZON_DAYS) {
  const limit = (p) => plan.stale_business_days[p.type];
  let w = waiting
    .filter((p) => p.priority === 'high' || !(businessDaysSince(p.added_at, now) >= limit(p)))
    .map((p) => (p.image_source === 'none' ? { ...p, image_source: 'assumed' } : p));
  const picked = new Map();
  const lost = new Map();
  for (const { round, at } of blogRuns(slots, plan, now, days)) {
    if (!w.length) break;
    const r = pickRound(plan, round, { waiting: w }, at);
    const gone = new Set();
    for (const p of r.items) {
      picked.set(p.id, at);
      gone.add(p.id);
    }
    for (const p of r.stale) {
      lost.set(p.id, at);
      gone.add(p.id);
    }
    if (gone.size) w = w.filter((p) => !gone.has(p.id));
  }
  return { picked, lost };
}

const addDays = (date, n) => new Date(Date.parse(`${date}T00:00:00Z`) + n * 86400000).toISOString().slice(0, 10);
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** 'Fri 19 Dec' for a 'YYYY-MM-DD' (or an instant, read in Brasília). */
export function dayLabel(v) {
  const d = new Date(typeof v === 'number' ? Date.parse(`${brtDateString(v)}T00:00:00Z`) : Date.parse(`${v}T00:00:00Z`));
  return `${DOW[d.getUTCDay()]} ${d.getUTCDate()} ${MON[d.getUTCMonth()]}`;
}

/**
 * The look-ahead, without side effects (GET /plan/burst-advice).
 * → {at_risk: [{id, type, topic, stale_at}], burst_active, fix: {until, days, types, factor, extends} | null, summary}
 */
export function adviseBurst(plan, slots, waiting, now, maxDays = MAX_DAYS) {
  const base = simulate(plan, slots, waiting, now);
  const byId = new Map(waiting.map((p) => [p.id, p]));
  const atRisk = [...base.lost].map(([id, at]) => {
    const p = byId.get(id);
    return { id, type: p.type, topic: p.topic, added_at: p.added_at, stale_at: new Date(at).toISOString() };
  });
  const eff = effective(plan, now);
  const b = plan.burst || {};
  const out = { at_risk: atRisk, burst_active: eff.burst_active, burst_until: eff.burst_until, fix: null };
  if (!atRisk.length) return { ...out, summary: 'No approved post goes stale before a blog round picks it.' };

  const today = brtDateString(now);
  const types = TYPES.filter((t) => (eff.burst_active && b.types.includes(t)) || atRisk.some((p) => p.type === t));
  const f0 = Math.max(eff.burst_active ? b.factor : b.factor || 2, 2);
  const factors = [...new Set([f0, 3])].filter((f) => f <= 3);
  const from = eff.burst_active ? b.until : today; // never shorten a running burst
  for (const factor of factors) {
    for (let d = 0; d < Math.min(maxDays, MAX_DAYS); d++) {
      const until = addDays(today, d);
      if (until < from) continue;
      const cand = { ...plan, burst: { on: true, until, types, factor, freshest_first: b.freshest_first !== false } };
      const sim = simulate(cand, slots, waiting, now);
      if (sim.lost.size === 0) { // saves the at-risk posts without pushing another one past its limit
        out.fix = { until, days: d + 1, types, factor, extends: eff.burst_active };
        const what = `${eff.burst_active ? 'Extending burst' : 'Burst'} until ${dayLabel(until)} (${d + 1} ${d ? 'days' : 'day'}, ${types.join(', ')}, x${factor})`;
        return { ...out, summary: `${atRisk.length} ${atRisk.length === 1 ? 'post goes' : 'posts go'} stale before a round picks ${atRisk.length === 1 ? 'it' : 'them'}. ${what} is enough.` };
      }
    }
  }
  return { ...out, summary: `${atRisk.length} ${atRisk.length === 1 ? 'post goes' : 'posts go'} stale before a round picks ${atRisk.length === 1 ? 'it' : 'them'}. Burst for up to ${MAX_DAYS} days is not enough.` };
}

export async function burstAdvice(db, now = Date.now()) {
  const { plan } = await readPlan(db);
  const settings = await auditSettings(db);
  const advice = adviseBurst(plan, await blogSlots(db), await approvedWaiting(db), now);
  return { ...advice, auto_burst_max_days: settings.stale_auto_burst_days, generated_at: new Date(now).toISOString() };
}

/** True while a blog round may still be publishing (a slot time within the last QUIET_MIN minutes, today). */
function roundInFlight(slots, now) {
  const t = brt(now);
  return slots.some((s) => {
    if (s.mode === 'off' || !String(s.days).includes(String(t.dow))) return false;
    const m = Number(s.time.slice(0, 2)) * 60 + Number(s.time.slice(3, 5));
    return t.minutes >= m && t.minutes - m < QUIET_MIN;
  });
}

/** Does the running plan already cover this burst? */
function covers(plan, fix, now) {
  const eff = effective(plan, now);
  return eff.burst_active && plan.burst.until >= fix.until && plan.burst.factor >= fix.factor && fix.types.every((t) => plan.burst.types.includes(t));
}

/**
 * Timer step: every 30 minutes, 07:00–21:59 Brasília, outside blog rounds. Auto burst when it is enough and within
 * the setting; otherwise warnings that say what would work. Closes the guard's warnings that no longer apply.
 */
export async function staleGuard(db, now = Date.now(), { force = false } = {}) {
  const t = brt(now);
  if (!force && (t.minutes % 30 >= 5 || t.minutes < 7 * 60 || t.minutes >= 22 * 60)) return null;
  const slots = await blogSlots(db);
  if (!force && roundInFlight(slots, now)) return { skipped: 'blog_round_in_flight' };
  const { plan } = await readPlan(db);
  const maxDays = (await auditSettings(db)).stale_auto_burst_days;
  const advice = adviseBurst(plan, slots, await approvedWaiting(db), now);
  const out = { at_risk: advice.at_risk.length, fix: advice.fix, applied: false, warnings: 0, closed: 0 };

  let saved = new Set();
  if (advice.fix && maxDays > 0 && advice.fix.days <= maxDays) {
    const fix = advice.fix;
    if (!covers(plan, fix, now)) {
      const next = validatePlan({ ...plan, burst: { ...plan.burst, on: true, until: fix.until, types: fix.types, factor: fix.factor } }, now);
      const ids = advice.at_risk.map((p) => `#${p.id}`).join(', ');
      await writePlan(db, next, GUARD_ACTOR, `Burst until ${fix.until} (${fix.types.join(', ')}, x${fix.factor}) so ${ids} ${advice.at_risk.length === 1 ? 'does' : 'do'} not go stale`);
      await enqueue(db, {
        kind: 'going_stale',
        dedup_key: `autoburst:${fix.until}:${fix.types.join('+')}:${fix.factor}`,
        title: `${fix.extends ? 'Burst extended' : 'Burst on'} until ${dayLabel(fix.until)}`,
        body: `So ${advice.at_risk.length} ${advice.at_risk.length === 1 ? 'post does' : 'posts do'} not go stale: ${ids}`,
        url: '/flow'
      }, now);
      out.applied = true;
    }
    saved = new Set(advice.at_risk.map((p) => p.id));
  } else {
    const limit = advice.fix ? `Burst until ${dayLabel(advice.fix.until)} (${advice.fix.days} ${advice.fix.days === 1 ? 'day' : 'days'}, ${advice.fix.types.join(', ')}, x${advice.fix.factor}) is enough, above the auto limit of ${maxDays} ${maxDays === 1 ? 'day' : 'days'}: turn it on in Flow, or Publish now / Discard` : `Burst for up to ${MAX_DAYS} days is not enough: in Flow, Publish now or Discard, or raise the round caps`;
    for (const p of advice.at_risk.slice(0, MAX_ISSUES)) {
      const summary = `Goes stale ${dayLabel(Date.parse(p.stale_at))} before any blog round picks it (${p.type}, limit ${plan.stale_business_days[p.type]} business days): ${p.topic}`;
      const row = await record(db, { fingerprint: `stale_risk:${p.id}`, source: 'health', check_name: CHECK, kind: 'stale_risk', severity: 'warning', stage: 'approval', post_id: p.id, summary, suggested_action: limit });
      if (row && row.id && !row.ignored) await db.prepare('UPDATE issues SET suggested_action = ?2 WHERE id = ?1').bind(row.id, limit).run();
      out.warnings++;
    }
  }
  // Close the guard's warnings for posts no longer at risk (published, discarded, saved by burst, or stale already:
  // then going_stale reports it).
  const keep = advice.at_risk.filter((p) => !saved.has(p.id)).slice(0, MAX_ISSUES).map((p) => `stale_risk:${p.id}`);
  const open = (await db.prepare(`SELECT id, fingerprint FROM issues WHERE check_name = ?1 AND status IN ('open','in_progress')`).bind(CHECK).all()).results || [];
  for (const i of open.filter((x) => !keep.includes(x.fingerprint))) {
    const why = saved.size && saved.has(Number(i.fingerprint.split(':')[1])) ? `Burst until ${advice.fix.until} keeps it from going stale` : 'No longer at risk of going stale';
    await db.prepare(`UPDATE issues SET status = 'resolved', resolved_at = ?2, resolved_by = 'auto', resolution = ?3 WHERE id = ?1`).bind(i.id, nowIso(), why).run();
    out.closed++;
  }
  return out;
}
