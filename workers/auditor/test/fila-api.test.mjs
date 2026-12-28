// STG auditor source: checarFilaApi reads the real dsb-api code (SQLite) through a fake Service Binding.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handle } from '../../dsb-api/src/index.js';
import { createD1 } from '../../dsb-api/test/d1-sqlite.mjs';
import { checarFilaApi, usesApi, startOfBrtDay } from '../src/fila-api.js';
import { calcularProblemas, calcularAlertas } from '../src/alertas.js';
import { renderPainel } from '../src/painel.js';

const T = 'internal-000000000000000000000000';

function setup() {
  const apiEnv = { DB: createD1(), INTERNAL_TOKEN: T };
  const call = async (method, path, body) =>
    (await handle(new Request(`https://x${path}`, { method, headers: { 'x-internal-token': T, 'x-actor': 'test', 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined }), apiEnv)).json();
  const env = { DATA_SOURCE: 'api', INTERNAL_TOKEN: T, API: { fetch: (r) => handle(r, apiEnv) } };
  return { env, call };
}

const checarCapa = async (url) => (url && url.startsWith('https://covers.duarte.top/covers/') ? { ok: true } : { ok: false, motivo: 'sem_capa' });
const hoje = new Date(Date.now() - 3 * 3600_000).toISOString().slice(0, 10);

test('usesApi and BRT day start', () => {
  assert.equal(usesApi({ DATA_SOURCE: 'api' }), true);
  assert.equal(usesApi({}), false);
  assert.equal(startOfBrtDay('2026-11-16'), '2026-11-16T03:00:00.000Z');
});

test('queue counts, missing cover and open issues come from dsb-api after a sweep', async () => {
  const { env, call } = setup();
  const a = (await call('POST', '/posts', { topic: 'Leak A', type: 'incident', source_url: 'https://e.com/a' })).post;
  await call('POST', '/posts', { topic: 'Leak B', type: 'news', source_url: 'https://e.com/b', image_source: 'og', image_url: 'https://covers.duarte.top/covers/b.jpg' });
  await call('POST', `/posts/${a.id}/status`, { to: 'approved' });
  await call('POST', '/posts', { topic: 'Dup', type: 'incident', source_url: 'https://e.com/a?utm_source=x' }); // rejected → api issue

  const n = await checarFilaApi(env, hoje, checarCapa);
  assert.equal(n.ok, true, n.erro);
  assert.equal(n.fonte, 'api');
  assert.equal(n.novosHoje.total, 2);
  assert.equal(n.novosHoje.aindaNovo, 1);
  assert.deepEqual(n.aprovadosPorTipo, { incident: 1 });
  assert.deepEqual(n.semCapa.map((c) => c.topic), ['Leak A']);
  assert.ok(n.sweep.checks >= 14, String(n.sweep.checks)); // 14, or 15 with intake_waiting (dsb-api 0006)
  const kinds = n.issues.map((i) => i.kind).sort();
  assert.deepEqual(kinds, ['missing_cover', 'rejected_subject_already_covered']);

  const r = { notion: n, slot: 'view' };
  const problems = calcularProblemas(r);
  // One cover line: the dsb-api issue; the auditor's own "no cover" finding for the same post is not repeated.
  assert.equal(problems.filter((p) => p.startsWith('Covers: ')).length, 1, problems.join(' | '));
  assert.ok(problems.some((p) => /^Covers: .*Leak A/.test(p)), problems.join(' | '));
  assert.ok(calcularAlertas(r).every((a) => !a.startsWith('Covers: ')));

  const html = renderPainel({ ...r, em: new Date().toISOString(), ok: false, problemas: problems, alertas: [], flags: {} }, { ambiente: 'stg' });
  assert.match(html, /All open issues/);
  assert.match(html, /Queue \(D1 · STG\)/);
  const prod = renderPainel({ ...r, em: new Date().toISOString(), ok: false, problemas: problems, alertas: [], flags: {} });
  assert.match(prod, /All open issues/);
  assert.match(prod, /Queue \(D1\)/);
  assert.doesNotMatch(prod, /dsb-api-stg|STG/);
});

test('API down or not configured is reported, not thrown', async () => {
  assert.equal((await checarFilaApi({ DATA_SOURCE: 'api' }, hoje, checarCapa)).erro, 'api_not_configured');
  const env = { DATA_SOURCE: 'api', INTERNAL_TOKEN: 'wrong-token-wrong-token-wrong', API: { fetch: (r) => handle(r, { DB: createD1(), INTERNAL_TOKEN: T }) } };
  const n = await checarFilaApi(env, hoje, checarCapa);
  assert.equal(n.ok, false);
  assert.match(n.erro, /unauthorized/);
});

test('STG panel shows the STG badge in the title and the header; production does not', () => {
  const r = { em: new Date().toISOString(), ok: true, problemas: [], alertas: [], flags: {} };
  const stg = renderPainel(r, { ambiente: 'stg' });
  assert.match(stg, /<title>DSB Auditor STG — panel<\/title>/);
  assert.match(stg, /<b class="stg">STG<\/b> D1 via dsb-api-stg · DSB Auditor/);
  const prod = renderPainel(r);
  assert.match(prod, /<title>DSB Auditor — panel<\/title>/);
  assert.doesNotMatch(prod, /class="stg"/);
  assert.match(renderPainel(null, { ambiente: 'stg' }), /<title>DSB Auditor STG<\/title>/);
});

test('Panel: English interface (content kept) and an issue filter, on STG and in production', () => {
  const r = {
    em: new Date().toISOString(), dataBrt: '2026-11-16', horaBrt: '19:47', slot: 'view', ok: false, flags: {},
    blog: { total: 1, itens: [{ slug: '2026-11-16-x', paginas: { pt: 200, es: 404, en: 200 }, capa: { ok: false, motivo: 'http_404' } }] },
    github: { ok: true, commits: [1] }, push: { ok: true },
    notion: { ativo: true, ok: true, fonte: 'api', novosHoje: { total: 2, aindaNovo: 1 }, aprovadosPorTipo: {}, fila: { total: 3 },
      semCapa: [{ id: '3', topic: 'Vazamento na Prefeitura', motivo: 'http_404' }], publicadosHoje: 1,
      issues: [{ id: 7, severity: 'error', stage: 'cover', summary: 'Approved without a cover' }, { id: 8, severity: 'warning', stage: 'load', summary: 'Slug repeated' }] }
  };
  r.problemas = calcularProblemas(r);
  r.alertas = calcularAlertas(r);
  const en = renderPainel(r, { ambiente: 'stg' });
  for (const s of ['<h1>Audit panel</h1>', '<h2>Areas</h2>', '2 added today (1 still new)', 'Vazamento na Prefeitura: cover link http_404', '<html lang="en">'])
    assert.ok(en.includes(s), s);
  for (const s of ['Painel de auditoria', 'Checagens', 'adicionados hoje', 'Nenhum', 'última execução', '<h2>Checks</h2>', '<h2>Problems</h2>', 'Missing covers']) assert.ok(!en.includes(s), s);
  assert.ok(en.includes('Vazamento na Prefeitura'), 'content stays as written');
  assert.match(en, /<select data-f="sev">.*<option value="error">error \(1\)<\/option>/s);
  assert.match(en, /<select data-f="stage">.*<option value="cover">cover \(1\)<\/option>.*<option value="load">load \(1\)<\/option>/s);
  assert.match(en, /<li data-sev="warning" data-stage="load">/);
  const prod = renderPainel(r);
  assert.ok(prod.includes('<h1>Audit panel</h1>') && prod.includes('<html lang="en">') && !prod.includes('Painel de auditoria'));
});

// --- STG panel: resolve or ignore an issue with a note ---
import { tratar } from '../src/index.js';

const b64u = (buf) => Buffer.from(buf).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
async function accessJwt(team, aud, email) {
  const { privateKey, publicKey } = await crypto.subtle.generateKey(
    { name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign', 'verify']);
  const jwk = { ...(await crypto.subtle.exportKey('jwk', publicKey)), kid: 'k1', alg: 'RS256' };
  const h = b64u(JSON.stringify({ alg: 'RS256', kid: 'k1' }));
  const p = b64u(JSON.stringify({ iss: team, aud: [aud], email, exp: Math.floor(Date.now() / 1000) + 600 }));
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', privateKey, new TextEncoder().encode(`${h}.${p}`));
  return { jwt: `${h}.${p}.${b64u(Buffer.from(sig))}`, jwk };
}

test('STG panel: issues get a resolve form; POST resolves with a note as the Access user; origin and note are enforced', async () => {
  const { env: base, call } = setup();
  await call('POST', '/posts', { topic: 'Dup', type: 'incident', source_url: 'https://e.com/a' });
  await call('POST', '/posts', { topic: 'Dup 2', type: 'incident', source_url: 'https://e.com/a?utm_source=x' }); // rejected → issue
  const open = (await call('GET', '/issues?status=open')).items;
  assert.equal(open.length, 1);
  const id = open[0].id;

  const html = renderPainel({ em: new Date().toISOString(), ok: true, problemas: [], alertas: [], flags: {}, notion: { ativo: true, ok: true, fonte: 'api', issues: open } }, { ambiente: 'stg' });
  assert.match(html, /<details class="resolver"><summary>Resolve…<\/summary><form method="post" action="\/panel"/);
  assert.match(html, /<textarea name="resolution" required/);

  const team = 'https://team.cloudflareaccess.com', aud = 'aud-stg';
  const { jwt, jwk } = await accessJwt(team, aud, 'marcelo@example.com');
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (u) => (String(u).startsWith(team) ? new Response(JSON.stringify({ keys: [jwk] })) : realFetch(u));
  try {
    const env = { ...base, ACCESS_TEAM: team, ACCESS_AUD: aud };
    const post = (body, headers = {}) => tratar(new Request('https://dsba-stg.duarte.top/panel', {
      method: 'POST', body: new URLSearchParams(body).toString(),
      headers: { 'content-type': 'application/x-www-form-urlencoded', Origin: 'https://dsba-stg.duarte.top', 'Cf-Access-Jwt-Assertion': jwt, ...headers }
    }), env);

    assert.equal((await tratar(new Request('https://dsba-stg.duarte.top/panel', { method: 'POST', body: 'acao=issue', headers: { 'content-type': 'application/x-www-form-urlencoded', Origin: 'https://dsba-stg.duarte.top' } }), env)).status, 401);
    assert.equal((await post({ acao: 'issue', id, status: 'resolved', resolution: 'x' }, { Origin: 'https://evil.example' })).status, 403);

    let r = await post({ acao: 'issue', id, status: 'resolved', resolution: '' });
    assert.equal(r.status, 303);
    assert.match(decodeURIComponent(r.headers.get('Location').replace(/\+/g, ' ')), /err=Could not update the issue: a note is required/);

    r = await post({ acao: 'issue', id, status: 'resolved', resolution: 'Test rejection from the STG walkthrough' });
    assert.equal(r.status, 303);
    assert.match(decodeURIComponent(r.headers.get('Location').replace(/\+/g, ' ')), /\/panel\?run=1&ok=Issue #\d+ resolved with your note\.#areas/);
    const done = (await call('GET', `/issues?status=resolved`)).items.find((i) => i.id === id);
    assert.equal(done.resolution, 'Test rejection from the STG walkthrough');
    assert.equal(done.resolved_by, 'panel:marcelo@example.com');
  } finally {
    globalThis.fetch = realFetch;
  }
  // production on Notion (no DATA_SOURCE=api): POST /panel stays 405 (resolving needs the API)
  assert.equal((await tratar(new Request('https://dsb-auditor.duarte.top/panel', { method: 'POST' }), {})).status, 405);
});

test('Panel issue list is read live: a resolved issue leaves at once; a second click on it is no new rejection', async () => {
  const { env: base, call } = setup();
  await call('POST', '/posts', { topic: 'Dup', type: 'incident', source_url: 'https://e.com/a' });
  await call('POST', '/posts', { topic: 'Dup 2', type: 'incident', source_url: 'https://e.com/a?utm_source=x' }); // rejected → issue
  const open = (await call('GET', '/issues?status=open')).items;
  assert.equal(open.length, 1);
  const id = open[0].id;
  // The stored run (production: written only by the scheduled slots) still lists the issue.
  const stored = { em: new Date().toISOString(), slot: '09:50', ok: true, problemas: [], alertas: [], flags: {}, notion: { ativo: true, ok: true, fonte: 'api', issues: open } };
  const kv = { get: async (k) => (k === 'ultimo' ? stored : null), put: async () => {} };
  const env = { ...base, DSB_AUDITOR: kv, ADMIN_TOKEN: 'a'.repeat(32) };
  const resolve = () => tratar(new Request('https://dsb-auditor.duarte.top/embed/panel', {
    method: 'POST', body: new URLSearchParams({ acao: 'issue', id, status: 'resolved', resolution: 'checked' }).toString(),
    headers: { 'content-type': 'application/x-www-form-urlencoded', 'x-admin-token': 'a'.repeat(32), 'x-actor': 'marcelo@example.com' }
  }), env);
  const page = async () => (await tratar(new Request('https://dsb-auditor.duarte.top/embed/panel', { headers: { 'x-admin-token': 'a'.repeat(32), 'x-actor': 'marcelo@example.com' } }), env)).text();
  assert.match(await page(), new RegExp(`#${id}\\b`));
  assert.match(decodeURIComponent((await resolve()).headers.get('Location')), /ok=Issue/);
  const after = await page();
  assert.doesNotMatch(after, new RegExp(`#${id} `), 'the resolved issue is gone though the stored run still has it');
  assert.match(after, /No open issues\./);
  // A stale second click on the same outcome answers ok and opens no rejection issue.
  assert.match(decodeURIComponent((await resolve()).headers.get('Location')), /ok=Issue/);
  assert.equal((await call('GET', '/issues?status=open')).items.length, 0);
});

test('URLs are English everywhere: /panel and ?tab=views&window=; old /painel links redirect', async () => {
  const stg = { DATA_SOURCE: 'api', APP_ENV: 'stg' };
  let r = await tratar(new Request('https://dsba-stg.duarte.top/painel?aba=leituras&janela=24h&sev=error'), stg);
  assert.equal(r.status, 301);
  assert.equal(r.headers.get('Location'), '/panel?tab=views&window=24h&sev=error');
  r = await tratar(new Request('https://dsba-stg.duarte.top/painel'), stg);
  assert.equal(r.headers.get('Location'), '/panel');
  const html = renderPainel({ em: new Date().toISOString(), ok: true, problemas: [], alertas: [], flags: {} }, { ambiente: 'stg' });
  assert.ok(html.includes('href="/panel"') && html.includes('href="/panel?tab=views"') && html.includes('>Views</a>'), 'English links and tab');
  assert.ok(!html.includes('/painel') && !html.includes('aba=') && !html.includes('Readership'));
  const prod = renderPainel({ em: new Date().toISOString(), ok: true, problemas: [], alertas: [], flags: {} });
  assert.ok(prod.includes('href="/panel?tab=views"') && prod.includes('>Views</a>') && !prod.includes('/painel'));
  r = await tratar(new Request('https://dsb-auditor.duarte.top/painel?aba=leituras'), {});
  assert.equal(r.status, 301);
  assert.equal(r.headers.get('Location'), '/panel?tab=views');
  assert.equal((await tratar(new Request('https://dsb-auditor.duarte.top/panel?tab=views'), {})).status, 404); // no auth configured → 404
});

// --- Panel: one-click fixes on X issues (dsb-api POST /publications/:id/action) ---
import { actOnXPublication } from '../src/fila-api.js';

test('Panel: an X issue gets one "Fix on X" form per post; the action goes to the post\'s X publication', async () => {
  const issues = [
    { id: 111, severity: 'critical', stage: 'x', kind: 'x_uncertain', post_id: 232, summary: 'may be live' },
    { id: 113, severity: 'error', stage: 'x', kind: 'publication_failed', post_id: 232, publication_id: 1131, summary: 'Failed on x/pt' },
    { id: 117, severity: 'warning', stage: 'linkedin', kind: 'channel_overdue', post_id: 232, summary: 'no LinkedIn' }
  ];
  const html = renderPainel({ em: new Date().toISOString(), ok: true, problemas: [], alertas: [], flags: {}, notion: { ativo: true, ok: true, fonte: 'api', issues } }, { ambiente: 'prod' });
  assert.equal((html.match(/name="acao" value="x"/g) || []).length, 2, 'both X issues of the post carry the form');
  assert.match(html, /<details class="resolver xfix"><summary>Fix on X…<\/summary><form method="post" action="\/panel"/, 'posts where the Resolve form posts');
  assert.match(html, /name="post_id" value="232"/);

  const seen = [];
  const env = {
    INTERNAL_TOKEN: T,
    API: {
      fetch: async (r) => {
        const body = r.method === 'POST' ? await r.json() : null;
        seen.push([r.method, new URL(r.url).pathname, body, r.headers.get('x-actor')]);
        if (r.method === 'GET') return Response.json({ ok: true, post: { id: 232, publications: [{ id: 900, channel: 'blog', lang: 'pt' }, { id: 1131, channel: 'x', lang: 'pt' }] } });
        return Response.json({ ok: true, publication: { id: 1131, status: 'failed' } });
      }
    }
  };
  const pub = await actOnXPublication(env, '232', 'retry', {}, 'marcelo@example.com');
  assert.equal(pub.id, 1131);
  assert.deepEqual(seen[1], ['POST', '/publications/1131/action', { action: 'retry' }, 'panel:marcelo@example.com']);
  await actOnXPublication(env, '232', 'live', { url: ' https://x.com/DSBriefing/status/1 ' }, 'm');
  assert.deepEqual(seen[3][2], { action: 'live', url: 'https://x.com/DSBriefing/status/1' });
  await assert.rejects(actOnXPublication(env, '232', 'delete', {}, 'm'), /pick live, retry or skip/);
  await assert.rejects(actOnXPublication(env, 'x', 'retry', {}, 'm'), /invalid post id/);
});

// --- Audit revamp (2026-12-09): areas, lag grouping, today's schedule, thresholds, run now ---
import { montarAreas, diasAtras } from '../src/areas.js';
import { agendaHojeHtml, limitesHtml } from '../src/painel.js';

const lag = (id, d, sev) => ({ id, severity: sev, stage: 'linkedin', kind: 'channel_overdue', post_id: id, summary: `LinkedIn ${d} business day${d === 1 ? '' : 's'} behind (on the blog since Mon 7 Dec): Post ${id}` });

test('areas: LinkedIn lag is one line with the count and the oldest lag; three or more fold into one group', () => {
  assert.equal(diasAtras('LinkedIn 3 business days behind (x)'), 3);
  assert.equal(diasAtras('LinkedIn 1 business day behind (x)'), 1);
  const r = { slot: 'view', blog: { itens: [] }, push: { ok: true }, notion: { ativo: true, ok: true, fonte: 'api', semCapa: [], novosHoje: { total: 0 }, issues: [lag(1, 1, 'warning'), lag(2, 2, 'warning'), lag(3, 3, 'error')] } };
  const li = montarAreas(r).find((a) => a.id === 'linkedin');
  assert.equal(li.estado, 'bad');
  assert.equal(li.resumo, '3 posts behind the blog, oldest 3 business days (1 problem, 2 warnings)');
  assert.deepEqual(calcularProblemas(r), ['LinkedIn: LinkedIn 3 business days behind (on the blog since Mon 7 Dec): Post 3']);
  const html = renderPainel({ ...r, em: new Date().toISOString() });
  assert.match(html, /<details class="area" open><summary><span class="area-cab"><span class="estado bad">Problem<\/span><strong class="area-nome">LinkedIn<\/strong>/);
  assert.match(html, /Behind the blog ×3 <span class="bad">1 problem\(s\)<\/span>/);
});

test('areas: covers only for approved posts; a dark square and a broken link are problems, no cover is dsb-api only', () => {
  const r = { slot: 'view', blog: { itens: [] }, push: { ok: true }, quadrado: { ativo: true, checadas: 4, positivas: [{ origem: 'fila', topic: 'Square' }] },
    notion: { ativo: true, ok: true, fonte: 'api', fila: { capasChecadas: 4 }, novosHoje: { total: 1 },
      semCapa: [{ id: '5', topic: 'No cover yet', motivo: 'sem_capa' }, { id: '6', topic: 'Broken', motivo: 'http_404', http: 404 }],
      issues: [{ id: 9, severity: 'warning', stage: 'cover', kind: 'missing_cover', post_id: 5, summary: 'No cover, approved 10 min ago: No cover yet' }] } };
  const c = montarAreas(r).find((a) => a.id === 'covers');
  assert.deepEqual(c.itens.map((x) => [x.sev, x.texto]), [
    ['bad', 'Broken: cover link http_404 (HTTP 404)'],
    ['bad', 'Dark square behind the shield: Square'],
    ['warn', 'No cover, approved 10 min ago: No cover yet']
  ]);
  const ok = montarAreas({ ...r, quadrado: { ativo: true, checadas: 4, positivas: [] }, notion: { ...r.notion, semCapa: [], issues: [] } }).find((a) => a.id === 'covers');
  assert.equal(ok.estado, 'ok');
  assert.equal(ok.resumo, 'Every approved post has a cover · 4 covers checked · 4 checked for the dark square');
});

test("today's schedule: ran, missed, running, upcoming, not started; off and other days left out", () => {
  const agora = new Date('2026-12-09T15:00:00Z'); // Wed 12:00 BRT
  const slot = (slot, time, extra = {}) => ({ slot, label: slot, time, days: '12345', mode: 'on', starts: 'api', ...extra });
  const fire = (status, run_date = '2026-12-09') => ({ status, run_date });
  const html = agendaHojeHtml({ mode: 'live', slots: [
    slot('curation', '07:00', { last_fire: fire('done') }),
    slot('covers', '08:00', { last_fire: fire('missed') }),
    slot('x_radar', '11:50', { last_fire: fire('claimed') }),
    slot('blog_burst', '11:30', { last_fire: fire('done', '2026-12-08') }),
    slot('linkedin_pm', '17:30'),
    slot('weekend', '09:00', { days: '06' }),
    slot('off', '10:00', { mode: 'off' })
  ] }, agora);
  const rows = [...html.matchAll(/<li><span class="mono">([^<]+)<\/span><span class="ag-slot">([^<]+).*?<\/span><span class="(\w+)">([^<]+)<\/span><\/li>/g)].map((m) => `${m[1]} ${m[2]} ${m[3]} ${m[4]}`);
  assert.deepEqual(rows, [
    '07:00 curation ok ran', '08:00 covers bad missed', '11:30 blog_burst warn not started yet', '11:50 x_radar warn running', '17:30 linkedin_pm muted upcoming'
  ]);
  assert.equal(agendaHojeHtml(null), '<p class="muted">Could not read the schedule.</p>');
});

const META = {
  cover_grace_min: { default: 30, min: 5, max: 720, unit: 'min', label: 'Approved post without a cover turns red after' },
  linkedin_warn_bdays: { default: 1, min: 1, max: 10, unit: 'business days', label: 'LinkedIn behind the blog: warning at' }
};

test('thresholds: the form shows each setting with its bounds; saving PATCHes dsb-api as the panel user', async () => {
  const html = limitesHtml({ settings: { cover_grace_min: 30, linkedin_warn_bdays: 1 }, meta: META, changed: { key: 'cover_grace_min', updated_by: 'panel:m@x', updated_at: '2026-12-09T15:00:00Z' } });
  assert.match(html, /<input type="hidden" name="acao" value="settings">/);
  assert.match(html, /<span class="lim-rot">No cover: red after<\/span>/);
  assert.match(html, /<input type="number" inputmode="numeric" name="cover_grace_min" value="30" min="5" max="720" step="1" required><span class="lim-un">min<\/span>/);
  assert.match(html, /<span class="lim-un">days<\/span>/);
  assert.match(html, /<button type="submit" class="btn-primario">Save thresholds<\/button>/);
  assert.match(html, /Last change: cover_grace_min by panel:m@x, 2026-12-09 12:00 BRT/);

  const seen = [];
  const T2 = 'admin-token-000000000000000000000000';
  const env = {
    DATA_SOURCE: 'api', INTERNAL_TOKEN: T, ADMIN_TOKEN: T2,
    API: { fetch: async (req) => {
      const body = req.method === 'PATCH' ? await req.json() : null;
      seen.push({ method: req.method, path: new URL(req.url).pathname, actor: req.headers.get('x-actor'), body });
      if (req.method === 'GET') return Response.json({ ok: true, settings: { cover_grace_min: 30, linkedin_warn_bdays: 1 }, meta: META });
      if (body.settings.cover_grace_min > 720) return Response.json({ ok: false, error: 'invalid_value', message: 'cover_grace_min must be a whole number from 5 to 720' }, { status: 422 });
      return Response.json({ ok: true, changed_keys: Object.keys(body.settings).filter((k) => body.settings[k] !== { cover_grace_min: 30, linkedin_warn_bdays: 1 }[k]) });
    } }
  };
  const post = (form) => tratar(new Request('https://dsb-auditor/embed/panel', { method: 'POST', body: new URLSearchParams(form).toString(), headers: { 'content-type': 'application/x-www-form-urlencoded', 'x-admin-token': T2, 'x-actor': 'marcelo@example.com' } }), env);
  let r = await post({ acao: 'settings', cover_grace_min: '45', linkedin_warn_bdays: '1' });
  assert.equal(r.status, 303);
  assert.match(decodeURIComponent(r.headers.get('Location').replace(/\+/g, ' ')), /ok=Thresholds saved \(cover_grace_min\); they apply at the next sweep\.#limites/);
  const patch = seen.find((x) => x.method === 'PATCH');
  assert.deepEqual(patch.body, { settings: { cover_grace_min: 45, linkedin_warn_bdays: 1 } });
  assert.equal(patch.actor, 'panel:marcelo@example.com');
  r = await post({ acao: 'settings', cover_grace_min: '900' });
  assert.match(decodeURIComponent(r.headers.get('Location').replace(/\+/g, ' ')), /err=Could not save the thresholds: cover_grace_min must be a whole number from 5 to 720/);
  r = await post({ acao: 'settings', cover_grace_min: '1.5' });
  assert.match(decodeURIComponent(r.headers.get('Location').replace(/\+/g, ' ')), /err=Could not save the thresholds: cover_grace_min must be a whole number/);
});

test('run audit now: runs once, then waits 2 min (KV); no KV means no limit', async () => {
  const { env: base } = setup();
  const T2 = 'admin-token-000000000000000000000000';
  const m = new Map();
  const kv = { async get(k, t) { const v = m.get(k); return v == null ? null : t === 'json' ? JSON.parse(v) : v; }, async put(k, v) { m.set(k, v); } };
  const env = { ...base, ADMIN_TOKEN: T2, DSB_AUDITOR: kv };
  const deps = { fetchImpl: async () => new Response('{}', { status: 404 }) };
  const post = () => tratar(new Request('https://dsb-auditor/embed/panel', { method: 'POST', body: 'acao=run', headers: { 'content-type': 'application/x-www-form-urlencoded', 'x-admin-token': T2 } }), env, undefined, deps);
  let r = await post();
  let loc = decodeURIComponent(r.headers.get('Location').replace(/\+/g, ' '));
  assert.match(loc, /ok=Audit run: \d+ problem\(s\), \d+ warning\(s\)\.#areas/);
  assert.doesNotMatch(loc, /run=1/);
  assert.equal(JSON.parse(m.get('ultimo')).slot, 'panel');
  r = await post();
  loc = decodeURIComponent(r.headers.get('Location').replace(/\+/g, ' '));
  assert.match(loc, /err=An audit ran less than 2 min ago; try again in \d+ s\./);
});

test('review fixes: phone alert leaves issue problems to dsb-api; ignored cover issue still shows; burst off hides burst slots; info issues can be resolved', async () => {
  const { montarAlerta } = await import('../src/alertas.js');
  const withIssue = { slot: '09:15', horaBrt: '09:15', blog: { itens: [] }, push: { ok: true }, notion: { ativo: true, ok: true, fonte: 'api', semCapa: [], novosHoje: { total: 1 }, issues: [{ id: 9, severity: 'error', stage: 'cover', kind: 'missing_cover', post_id: 5, summary: 'No cover, approved 45 min ago: A' }] } };
  withIssue.problemas = calcularProblemas(withIssue);
  assert.equal(withIssue.problemas.length, 1, 'the panel counts it');
  assert.equal(montarAlerta(withIssue), null, 'dsb-api pushes issue problems itself; the auditor alert does not repeat them');
  assert.equal(montarAlerta({ ...withIssue, slot: '18:15' }, { ALERTA_OK_DIARIO: 'on' }), null, 'no all clear while a problem is open');

  const ignored = { slot: 'view', blog: { itens: [] }, push: { ok: true }, notion: { ativo: true, ok: true, fonte: 'api', novosHoje: { total: 1 }, issues: [], semCapa: [{ id: '42', topic: 'Post 42', motivo: 'sem_capa' }] } };
  assert.deepEqual(calcularProblemas(ignored), ['Covers: Post 42: no cover']);

  const agora = new Date('2026-12-09T16:00:00Z'); // 13:00 BRT
  const slots = [{ slot: 'blog_burst', label: 'Blog midday', time: '12:30', days: '12345', mode: 'burst' }];
  assert.equal(agendaHojeHtml({ slots, burstActive: false }, agora), '<p class="muted">No slots today.</p>');
  assert.match(agendaHojeHtml({ slots, burstActive: true }, agora), /Blog midday <span class="tag">burst<\/span>/);

  const html = renderPainel({ em: new Date().toISOString(), slot: 'view', blog: { itens: [] }, push: { ok: true }, notion: { ativo: true, ok: true, fonte: 'api', issues: [{ id: 77, severity: 'info', stage: 'load', summary: 'fyi' }] } });
  assert.match(html, /#77 — fyi<details class="resolver"><summary>Resolve…/);
  assert.doesNotMatch(html, /Run audit now/, 'no KV: no Run now button (STG runs on view)');
});

test('Panel: "Update the post" is an outcome of an agent issue about a post; it asks dsb-api and shows as requested', async () => {
  const issues = [
    { id: 255, severity: 'warning', stage: 'blog', source: 'agent', kind: 'stale_text', post_id: 376, summary: 'text predates the restoration' },
    { id: 256, severity: 'error', stage: 'blog', source: 'health', kind: 'publication_failed', post_id: 377, summary: 'failed' },
    { id: 257, severity: 'warning', stage: 'curation', source: 'agent', kind: 'weir_outage', post_id: null, summary: 'outage' }
  ];
  const painel = (list) => renderPainel({ em: new Date().toISOString(), ok: true, problemas: [], alertas: [], flags: {}, notion: { ativo: true, ok: true, fonte: 'api', issues: list } }, { ambiente: 'prod' });
  const html = painel(issues);
  assert.equal((html.match(/<option value="update_post">/g) || []).length, 1, 'only the agent issue about a post');
  const waiting = painel([{ ...issues[0], update_status: 'open' }]);
  assert.match(waiting, /Post update requested: next blog round/);
  assert.doesNotMatch(waiting, /<option value="update_post">/);
  assert.match(painel([{ ...issues[0], update_status: 'refused' }]), /<option value="update_post">/, 'it can be asked again');

  const seen = [];
  const env = {
    DATA_SOURCE: 'api', INTERNAL_TOKEN: T, ADMIN_TOKEN: 'a'.repeat(32),
    API: { fetch: async (r) => { seen.push([r.method, new URL(r.url).pathname, await r.json(), r.headers.get('x-actor')]); return Response.json({ ok: true, update: { id: 1, post_id: 376, status: 'open' } }); } }
  };
  const r = await tratar(new Request('https://dsb-auditor.duarte.top/embed/panel', {
    method: 'POST', body: new URLSearchParams({ acao: 'issue', id: '255', status: 'update_post', resolution: '' }).toString(),
    headers: { 'content-type': 'application/x-www-form-urlencoded', 'x-admin-token': 'a'.repeat(32), 'x-actor': 'marcelo@example.com' }
  }), env);
  assert.equal(r.status, 303);
  assert.match(decodeURIComponent(r.headers.get('Location').replace(/\+/g, ' ')), /ok=Update of post 376 requested/);
  assert.deepEqual(seen, [['POST', '/issues/255/update-post', { instructions: '' }, 'panel:marcelo@example.com']]);
});
