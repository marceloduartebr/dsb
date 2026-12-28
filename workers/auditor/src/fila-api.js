// STG source of the queue checks (DATA_SOURCE = "api"): reads dsb-api-stg through the Service Binding API
// (headers x-internal-token = INTERNAL_TOKEN, x-actor = dsb-auditor-stg) instead of Notion.
// It runs POST /sweep first, so the issues shown are current, and returns the queue counts, the approved posts whose cover fails
// plus `issues` (open issues from the API). Never writes posts or publications.
import { TETO_CAPAS_FILA } from './constantes.js';

export const usesApi = (env) => String((env && env.DATA_SOURCE) || '') === 'api';

async function api(env, method, path) {
  const res = await env.API.fetch(
    new Request(`https://dsb-api${path}`, {
      method,
      headers: { 'x-internal-token': String(env.INTERNAL_TOKEN || ''), 'x-actor': 'dsb-auditor-stg', 'content-type': 'application/json' },
      body: method === 'POST' ? '{}' : undefined
    })
  );
  let j = null;
  try {
    j = await res.json();
  } catch {
    /* not JSON */
  }
  if (!res.ok || !j || !j.ok) throw new Error(`dsb-api ${method} ${path}: ${(j && (j.error || j.message)) || `HTTP ${res.status}`}`);
  return j;
}

/** Start of the BRT day (UTC-3) for a YYYY-MM-DD date. */
export const startOfBrtDay = (hoje) => `${hoje}T03:00:00.000Z`;

const resumoIssue = (i) => ({
  id: i.id, severity: i.severity, stage: i.stage, source: i.source, kind: i.kind, post_id: i.post_id, publication_id: i.publication_id ?? null,
  summary: i.summary, suggested_action: i.suggested_action, occurrences: i.occurrences, last_seen_at: i.last_seen_at,
  update_status: i.update_status ?? null
});

/** Open issues read now (not from the last stored run), for the panel: resolving one shows at once. */
export async function issuesAgora(env) {
  if (!env.API || String(env.INTERNAL_TOKEN || '').length < 24) return null;
  return ((await api(env, 'GET', '/issues?limit=200')).items || []).map(resumoIssue);
}

export async function checarFilaApi(env, hoje, checarCapa) {
  if (!env.API || String(env.INTERNAL_TOKEN || '').length < 24) return { ativo: true, fonte: 'api', ok: false, erro: 'api_not_configured' };
  let sweep, posts, issues;
  try {
    sweep = (await api(env, 'POST', '/sweep')).sweep;
    posts = (await api(env, 'GET', '/posts?limit=500')).items || [];
    issues = (await api(env, 'GET', '/issues?limit=200')).items || [];
  } catch (e) {
    return { ativo: true, fonte: 'api', ok: false, erro: String((e && e.message) || e).slice(0, 200) };
  }
  const since = startOfBrtDay(hoje);
  const at = (v) => (v ? new Date(v).toISOString() : '');
  const today = posts.filter((p) => at(p.added_at) >= since);
  const live = posts.filter((p) => p.status === 'new' || p.status === 'approved');
  const byType = {};
  for (const p of live) if (p.status === 'approved') byType[p.type || 'no_type'] = (byType[p.type || 'no_type'] || 0) + 1;
  // A cover is required only once a post is approved (Marcelo, 2026-12-09): only approved covers are checked.
  const approved = live.filter((p) => p.status === 'approved');
  const target = approved.slice(0, TETO_CAPAS_FILA);
  const semCapa = [];
  for (const p of target) {
    const r = await checarCapa(p.image_url, { origem: 'fila', id: String(p.id), topic: p.topic });
    if (!r.ok) semCapa.push({ id: String(p.id), topic: p.topic, status: p.status, imageUrl: p.image_url, motivo: r.motivo, http: r.status, entrouEm: p.added_at });
  }
  return {
    ativo: true,
    fonte: 'api',
    ok: true,
    novosHoje: {
      total: today.length,
      aindaNovo: today.filter((p) => p.status === 'new').length,
      itens: today.map((p) => ({ id: String(p.id), topic: p.topic, tipo: p.type, status: p.status }))
    },
    aprovadosPorTipo: byType,
    fila: { total: live.length, aprovados: approved.length, capasChecadas: target.length, truncado: approved.length > target.length },
    semCapa,
    publicadosHoje: posts.filter((p) => at(p.blog_published_at) >= since).length,
    sweep,
    issues: issues.map(resumoIssue)
  };
}

/** Resolves or ignores one issue in dsb-api-stg with a note; the actor is the panel user's Access email. */
export async function resolveIssue(env, id, status, resolution, email) {
  if (!env.API || String(env.INTERNAL_TOKEN || '').length < 24) throw new Error('dsb-api is not configured in this Worker');
  if (!/^\d{1,9}$/.test(String(id))) throw new Error('invalid issue id');
  if (!['resolved', 'ignored'].includes(status)) throw new Error('outcome must be resolved or ignored');
  const note = String(resolution || '').trim();
  if (!note) throw new Error('a note is required');
  const res = await env.API.fetch(
    new Request(`https://dsb-api/issues/${id}`, {
      method: 'PATCH',
      headers: { 'x-internal-token': String(env.INTERNAL_TOKEN || ''), 'x-actor': `panel:${email || 'unknown'}`, 'content-type': 'application/json' },
      body: JSON.stringify({ status, resolution: note.slice(0, 1000) })
    })
  );
  let j = null;
  try {
    j = await res.json();
  } catch {
    /* not JSON */
  }
  if (!res.ok || !j || !j.ok) throw new Error((j && (j.message || j.error)) || `dsb-api answered ${res.status}`);
  return j.issue || null;
}

/** X issues the panel offers one-click fixes for (dsb-api POST /publications/:id/action). */
export const X_FIXABLE = ['x_uncertain', 'x_failed', 'x_post_failed', 'publication_failed', 'publication_stuck'];
const X_ACTIONS = ['live', 'retry', 'skip'];

/**
 * Fixes the X publication of a post from the panel: live (with the tweet URL), retry or skip (with a reason).
 * dsb-api closes the post's X issues and the x-publish job issues it settles.
 */
export async function actOnXPublication(env, postId, action, { url = '', reason = '' } = {}, email) {
  if (!env.API || String(env.INTERNAL_TOKEN || '').length < 24) throw new Error('dsb-api is not configured in this Worker');
  if (!/^\d{1,9}$/.test(String(postId))) throw new Error('invalid post id');
  if (!X_ACTIONS.includes(action)) throw new Error('pick live, retry or skip');
  const call = async (method, path, body) => {
    const res = await env.API.fetch(
      new Request(`https://dsb-api${path}`, {
        method,
        headers: { 'x-internal-token': String(env.INTERNAL_TOKEN || ''), 'x-actor': `panel:${email || 'unknown'}`, 'content-type': 'application/json' },
        body: body ? JSON.stringify(body) : undefined
      })
    );
    let j = null;
    try {
      j = await res.json();
    } catch {
      /* not JSON */
    }
    if (!res.ok || !j || !j.ok) throw new Error((j && (j.message || j.error)) || `dsb-api answered ${res.status}`);
    return j;
  };
  const post = (await call('GET', `/posts/${postId}`)).post || {};
  const pub = (post.publications || []).find((p) => p.channel === 'x' && p.lang === 'pt');
  if (!pub) throw new Error(`post ${postId} has no X publication`);
  const body = { action };
  if (action === 'live') body.url = String(url || '').trim().slice(0, 300);
  if (action === 'skip') body.reason = String(reason || '').trim().slice(0, 500);
  return (await call('POST', `/publications/${pub.id}/action`, body)).publication || null;
}

async function callApi(env, method, path, body, actor) {
  if (!env.API || String(env.INTERNAL_TOKEN || '').length < 24) throw new Error('dsb-api is not configured in this Worker');
  const res = await env.API.fetch(
    new Request(`https://dsb-api${path}`, {
      method,
      headers: { 'x-internal-token': String(env.INTERNAL_TOKEN || ''), 'x-actor': actor || 'dsb-auditor', 'content-type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined
    })
  );
  let j = null;
  try {
    j = await res.json();
  } catch {
    /* not JSON */
  }
  if (!res.ok || !j || !j.ok) throw new Error((j && (j.message || j.error)) || `dsb-api answered ${res.status}`);
  return j;
}

/** An agent's issue about a post's text (not a channel failure or a cover) can be resolved by updating the post. */
export const canUpdatePost = (i) => i.source === 'agent' && !!i.post_id && i.stage !== 'cover' && i.kind !== 'removal_suggested' && !X_FIXABLE.includes(i.kind);

/** "Update the post": dsb-api queues it and the next blog round edits the article, which resolves the issue. */
export async function requestPostUpdate(env, id, instructions, email) {
  if (!/^\d{1,9}$/.test(String(id))) throw new Error('invalid issue id');
  const j = await callApi(env, 'POST', `/issues/${id}/update-post`, { instructions: String(instructions || '').trim().slice(0, 1000) }, `panel:${email || 'unknown'}`);
  return j.update || {};
}

/** Audit thresholds (dsb-api GET /audit/settings): values, bounds and labels; null when dsb-api lacks them. */
export async function lerAuditSettings(env) {
  try {
    const j = await callApi(env, 'GET', '/audit/settings');
    return { settings: j.settings || {}, meta: j.meta || {}, changed: j.changed || null };
  } catch {
    return null;
  }
}

/** Saves the Thresholds form: only the known keys, as whole numbers; dsb-api checks bounds and warn ≤ error. */
export async function salvarAuditSettings(env, form, email) {
  const atual = await lerAuditSettings(env);
  if (!atual) throw new Error('dsb-api has no audit settings yet (migration 0016)');
  const settings = {};
  for (const k of Object.keys(atual.meta)) {
    const v = form.get(k);
    if (v == null || String(v).trim() === '') continue;
    const num = Number(String(v).trim());
    if (!Number.isInteger(num)) throw new Error(`${k} must be a whole number`);
    settings[k] = num;
  }
  return (await callApi(env, 'PATCH', '/audit/settings', { settings }, `panel:${email || 'unknown'}`)).changed_keys || [];
}

/** Schedule (dsb-api GET /schedule) for today's card; null when it cannot be read. */
export async function lerSchedule(env) {
  try {
    const j = await callApi(env, 'GET', '/schedule');
    return { slots: j.slots || [], mode: j.mode || null, burstActive: !!j.burst_active };
  } catch {
    return null;
  }
}
