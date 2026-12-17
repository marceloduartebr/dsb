import { BLOG_ROUNDS, TYPES, ROUND_TIMES, effective, pickRound, approvedWaiting, readPlan, writePlan, businessDaysSince, brtDateString, validatePlan } from './plan.js';
import { brt } from './schedule.js';
import { auditSettings } from './audit-settings.js';
import { record } from './issues.js';
import { enqueue, pushSettings } from './push.js';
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
const HAND_OFF_MS = 12 * 3600 * 1000;
const MAX_SIMS = 16;
const FRESHEST_TRIES = 4; // a running freshest-first burst: lengths tried before switching it to oldest first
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
/** Days from `now` until the last waiting post reaches its stale limit (nothing can go stale after that), capped. */
function horizonFor(plan, waiting, now) {
  let far = 0;
  for (const p of waiting) {
    if (p.priority === 'high') continue;
    let d = 0;
    while (d <= HORIZON_DAYS && businessDaysSince(p.added_at, now + d * 86400000) < plan.stale_business_days[p.type]) d++;
    far = Math.max(far, d);
  }
  return Math.min(HORIZON_DAYS, far);
}

export function adviseBurst(plan, slots, waiting, now, maxDays = MAX_DAYS) {
  // maxDays bounds the search (the API always searches the full range; the setting only decides what is automatic)
  const horizon = horizonFor(plan, waiting, now); // CPU: simulate only the days in which a post can go stale
  const base = simulate(plan, slots, waiting, now, horizon);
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
  // A new burst picks oldest first (it is there to save the oldest posts). A running freshest-first burst keeps its
  // order if a short extension is enough; otherwise the fix switches it to oldest first.
  const freshest = eff.burst_active ? b.freshest_first !== false : false;
  // Days 0..MAX_DAYS (until = today … today+14, the furthest end the plan accepts), never before a running burst's end.
  const first = eff.burst_active ? Math.max(0, Math.round((Date.parse(`${b.until}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) / 86400000)) : 0;
  const last = Math.min(maxDays, MAX_DAYS);
  let budget = MAX_SIMS; // CPU guard (Workers Free): each simulation replays ~45 rounds over the queue
  const OUT = Symbol('budget');
  let longestFailed = 0;
  const works = (d, factor, ff) => {
    if (budget-- <= 0) throw OUT; // out of budget is not "does not work": stop searching
    const cand = { ...plan, burst: { on: true, until: addDays(today, d), types, factor, freshest_first: ff } };
    return simulate(cand, slots, waiting, now, horizon).lost.size === 0; // saves them without pushing another post past its limit
  };
  const scan = (from, to, factor, ff) => {
    for (let d = from; d <= to; d++) if (works(d, factor, ff)) return d;
    return null;
  };
  const bisect = (factor) => {
    // Oldest first: usually a longer burst publishes no less, so search the shortest one by halves.
    if (!works(last, factor, false)) {
      longestFailed++;
      return null;
    }
    let lo = first;
    let hi = last;
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (works(mid, factor, false)) hi = mid;
      else lo = mid + 1;
    }
    return lo;
  };
  // Cheapest tries first, then the slower fallbacks while the budget lasts: a running freshest-first burst keeps its
  // order for a short extension (that order is not monotonic); the round total cap can make a long oldest-first burst
  // fail where a shorter one works, hence the day-by-day scans.
  const tries = [
    ...(freshest ? [[f0, true, () => scan(first, Math.min(last, first + FRESHEST_TRIES - 1), f0, true)]] : []),
    ...factors.map((f) => [f, false, () => bisect(f)]),
    ...factors.map((f) => [f, false, () => scan(first, last - 1, f, false)])
  ];
  for (const [factor, ff, run] of tries) {
    if (first > last) break;
    let lo;
    try {
      lo = run();
    } catch (e) {
      if (e !== OUT) throw e;
      if (longestFailed === factors.length) break; // the longest burst failed at every factor: "not enough"
      return { ...out, summary: `${atRisk.length} ${atRisk.length === 1 ? 'post goes' : 'posts go'} stale before a round picks ${atRisk.length === 1 ? 'it' : 'them'}. No burst that saves ${atRisk.length === 1 ? 'it' : 'them'} was found within the check's limit.` };
    }
    if (lo === null) continue;
    const until = addDays(today, lo);
    out.fix = { until, days: lo + 1, types, factor, freshest_first: ff, extends: eff.burst_active };
    const what = `${eff.burst_active ? 'Extending burst' : 'Burst'} until ${dayLabel(until)} (${lo + 1} ${lo ? 'days' : 'day'}, ${types.join(', ')}, x${factor}${ff !== freshest ? ', oldest first' : ''})`;
    return { ...out, summary: `${atRisk.length} ${atRisk.length === 1 ? 'post goes' : 'posts go'} stale before a round picks ${atRisk.length === 1 ? 'it' : 'them'}. ${what} is enough.` };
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

/**
 * Respect a person's burst choice: when a person changed the burst (on, off, end, types, factor, order) in the last
 * 12 hours, the guard only warns. Turning off a burst that had already ended does not count (Admin saves an expired
 * burst as off with any other edit).
 */
async function burstSetByHand(db, now) {
  try {
    const rows = (await db.prepare('SELECT plan, changed_by, changed_at FROM publish_plan_log ORDER BY id DESC LIMIT 31').all()).results || [];
    const burst = (r) => {
      const p = JSON.parse(r.plan);
      const b = p.burst || {};
      return { p, key: JSON.stringify([Boolean(b.on), b.on ? b.until : null, b.on ? [...(b.types || [])].sort() : null, b.on ? b.factor : null, b.on ? b.freshest_first !== false : null]) };
    };
    for (let i = 0; i + 1 < rows.length; i++) {
      const at = Date.parse(rows[i].changed_at);
      if (!(now - at <= HAND_OFF_MS)) break;
      if (rows[i].changed_by === GUARD_ACTOR) continue;
      const cur = burst(rows[i]);
      const prev = burst(rows[i + 1]);
      if (cur.key === prev.key) continue;
      const expiredOff = !cur.p.burst?.on && !(prev.p.rounds && effective(prev.p, at).burst_active);
      if (!expiredOff) return true;
    }
    return false;
  } catch {
    return false;
  }
}

/** A blog run of today that was started and has not closed yet (fired, retrying or claimed): its picks still wait. */
async function blogFireOpen(db, now) {
  try {
    const r = await db
      .prepare(`SELECT id FROM schedule_fires WHERE job = 'blog' AND run_date = ?1 AND (status IN ('fired','claimed') OR (status = 'failed' AND next_try_at IS NOT NULL)) LIMIT 1`)
      .bind(brt(now).date)
      .first();
    return Boolean(r);
  } catch {
    return false;
  }
}

/** Does the running plan already cover this burst? */
function covers(plan, fix, now) {
  const eff = effective(plan, now);
  return eff.burst_active && plan.burst.until >= fix.until && plan.burst.factor >= fix.factor && fix.types.every((t) => plan.burst.types.includes(t)) && (plan.burst.freshest_first !== false) === fix.freshest_first;
}

/**
 * Timer step: every 30 minutes, 07:00–21:59 Brasília, outside blog rounds. Auto burst when it is enough and within
 * the setting; otherwise warnings that say what would work. Closes the guard's warnings that no longer apply.
 */
export async function staleGuard(db, now = Date.now(), { force = false } = {}) {
  const t = brt(now);
  if (!force && (t.minutes % 30 >= 5 || t.minutes < 7 * 60 || t.minutes >= 22 * 60)) return null;
  const slots = await blogSlots(db);
  if (!force && (roundInFlight(slots, now) || (await blogFireOpen(db, now)))) return { skipped: 'blog_round_in_flight' };
  const { plan, updated_at: readAt } = await readPlan(db);
  const maxDays = (await auditSettings(db)).stale_auto_burst_days;
  const advice = adviseBurst(plan, slots, await approvedWaiting(db), now);
  const out = { at_risk: advice.at_risk.length, fix: advice.fix, applied: false, warnings: 0, closed: 0 };
  const held = advice.fix && !covers(plan, advice.fix, now) ? await burstSetByHand(db, now) : false;
  if (held) out.held = 'burst changed by hand in the last 12 h';

  let saved = new Set();
  if (advice.fix && maxDays > 0 && advice.fix.days <= maxDays && !held) {
    const fix = advice.fix;
    if (!covers(plan, fix, now)) {
      const next = validatePlan({ ...plan, burst: { ...plan.burst, on: true, until: fix.until, types: fix.types, factor: fix.factor, freshest_first: fix.freshest_first } }, now);
      const ids = advice.at_risk.map((p) => `#${p.id}`).join(', ');
      const note = `Burst until ${fix.until} (${fix.types.join(', ')}, x${fix.factor}) so ${ids} ${advice.at_risk.length === 1 ? 'does' : 'do'} not go stale`;
      // Only if nobody saved the plan meanwhile; otherwise the next pass looks again at the new plan.
      if (!(await writePlan(db, next, GUARD_ACTOR, note, readAt))) return { ...out, skipped: 'plan_changed_meanwhile' };
      if ((await pushSettings(db)).going_stale !== 'off') await enqueue(db, {
        kind: 'auto_burst',
        dedup_key: `autoburst:${new Date(now).toISOString()}`, // one push per change, even if the same burst comes back,
        title: `${fix.extends ? 'Burst extended' : 'Burst on'} until ${dayLabel(fix.until)}`,
        body: `So ${advice.at_risk.length} ${advice.at_risk.length === 1 ? 'post does' : 'posts do'} not go stale: ${ids}`,
        url: '/flow'
      }, now);
      out.applied = true;
    }
    saved = new Set(advice.at_risk.map((p) => p.id));
  } else {
    const limit = held ? `Burst until ${dayLabel(advice.fix.until)} (${advice.fix.days} ${advice.fix.days === 1 ? 'day' : 'days'}, ${advice.fix.types.join(', ')}, x${advice.fix.factor}) is enough; not changed by itself because the burst was set by hand in the last 12 h` : advice.fix ? `Burst until ${dayLabel(advice.fix.until)} (${advice.fix.days} ${advice.fix.days === 1 ? 'day' : 'days'}, ${advice.fix.types.join(', ')}, x${advice.fix.factor}) is enough, above the auto limit of ${maxDays} ${maxDays === 1 ? 'day' : 'days'}: turn it on in Flow, or Publish now / Discard` : `Burst for up to ${MAX_DAYS} days is not enough: in Flow, Publish now or Discard, or raise the round caps`;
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
