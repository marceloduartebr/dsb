/**
 * Weir's public status page (https://weirapp.io/status, Marcelo 2026-12-22). There is no JSON feed: the page is
 * server-rendered HTML with one row per component (API, Reddit, X, Monitors, Webhooks...) and a state
 * (Operational, Degraded, Outage, No recent data), measured over the last 15 minutes. Weir's API /health stays "ok"
 * during an X outage, so it is no use here. We read the page when a weir_outage issue gets a report, and the sweep
 * refreshes it while the issue is open, to tell a Weir incident from a problem on our side.
 */
export const WEIR_STATUS_URL = 'https://weirapp.io/status';
// The components our pipeline uses: the radar reads X through the API/MCP, the inbox needs Monitors and Webhooks.
const OURS = ['api', 'mcp', 'x', 'monitors', 'webhooks'];
const BAD = /^(degraded|outage|down|partial|major|failing)/i;
const GOOD = /^operational/i;

const text = (html) =>
  String(html)
    .replace(/<!--.*?-->/gs, '')
    .replace(/&amp;/g, '&')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();

/** Parses the page; null when it no longer has the shape we know. */
export function parseWeirStatus(html) {
  const s = String(html || '');
  const head = /<div class="rounded-card[^"]*"><p[^>]*>(.*?)<\/p><\/div>/s.exec(s);
  const components = [];
  // Rows of the components list (the 7-day list after it has no state span, so it is skipped).
  for (const m of s.matchAll(/<li\b[^>]*>(.*?)<\/li>/gs)) {
    const parts = [...m[1].matchAll(/<(p|span)\b[^>]*>(.*?)<\/\1>/gs)].map((x) => text(x[2].replace(/<[^>]+>/g, ''))).filter(Boolean);
    if (parts.length < 3) continue;
    const raw = parts.at(-1);
    const state = raw.replace(/\s*\(.*\)\s*$/, '');
    if (!GOOD.test(state) && !BAD.test(state) && !/^no recent data/i.test(state)) continue;
    components.push({
      name: parts[0].slice(0, 40),
      state: raw.slice(0, 60),
      ...(parts.length > 3 ? { note: parts.slice(2, -1).join(' ').slice(0, 200) } : {})
    });
  }
  if (!components.length) return null;
  return { headline: head ? text(head[1].replace(/<[^>]+>/g, '')).slice(0, 120) : null, components };
}

/**
 * What Weir says about the parts we use: weir_side true when one of them is degraded or down, false when all
 * of them that report are operational (then the cause is more likely on our side), null when it cannot tell.
 */
export function judgeWeirStatus(parsed, checkedAt) {
  if (!parsed) return { checked_at: checkedAt, ok: false, weir_side: null, line: 'Weir status page could not be read' };
  const ours = parsed.components.filter((c) => OURS.includes(c.name.toLowerCase()));
  const bad = ours.filter((c) => BAD.test(c.state));
  const good = ours.filter((c) => GOOD.test(c.state));
  const weirSide = bad.length ? true : good.length && good.length === ours.length ? false : null;
  const line = bad.length
    ? `Weir status: ${bad.map((c) => `${c.name} ${c.state}`).join(', ')}`
    : weirSide === false
      ? 'Weir status: all operational, so check our side'
      : 'Weir status: no recent data';
  return { checked_at: checkedAt, ok: true, weir_side: weirSide, headline: parsed.headline, components: parsed.components, line };
}

/** Reads the page (4 s budget); never throws. */
export async function fetchWeirStatus(now = new Date().toISOString()) {
  try {
    const res = await fetch(WEIR_STATUS_URL, { headers: { accept: 'text/html', 'user-agent': 'dsb-api status check' }, signal: AbortSignal.timeout(4000) });
    if (!res.ok) return { checked_at: now, ok: false, weir_side: null, line: `Weir status page answered ${res.status}` };
    return judgeWeirStatus(parseWeirStatus(await res.text()), now);
  } catch (e) {
    return { checked_at: now, ok: false, weir_side: null, line: 'Weir status page could not be read' };
  }
}
