import { montarAreas, problemasDasAreas, alertasDasAreas } from './areas.js';
import { X_FIXABLE, canUpdatePost } from './fila-api.js';
import { emBrasilia } from './horario.js';
import { SITE } from './constantes.js';
import { toEnglish } from './i18n.js';

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtIsoBrt(iso) {
  if (!iso) return '—';
  try {
    const b = emBrasilia(new Date(iso));
    return `${b.data} ${b.hhmm} BRT`;
  } catch {
    return String(iso);
  }
}

/** What started the run: a scheduled slot, opening the panel (STG) or a manual run. */
function origemExecucao(slot) {
  if (slot === 'view') return 'Ran when the panel was opened';
  if (slot === 'manual') return 'Run by hand';
  if (slot === 'panel') return 'Run from the panel';
  return /^\d\d:\d\d$/.test(String(slot || '')) ? `Scheduled check at ${slot}` : `Slot ${slot || '—'}`;
}

// Issue filter (All open issues): client-side, preset and kept in the address (?sev=&stage=) so a view can be linked.
const ISSUES_JS = `<script>(function(){
var box=document.getElementById('issues-filtro'),lista=document.getElementById('issues-lista'),n=document.getElementById('issues-n');
if(!box||!lista)return;var sel={sev:box.querySelector('[data-f=sev]'),stage:box.querySelector('[data-f=stage]')};
var q=new URLSearchParams(location.search);
['sev','stage'].forEach(function(k){var v=q.get(k);if(v&&sel[k].querySelector('option[value="'+v.replace(/"/g,'')+'"]'))sel[k].value=v;});
if(q.get('sev')||q.get('stage')){var d=document.getElementById('issues');if(d)d.open=true;}
function aplica(){var s=sel.sev.value,st=sel.stage.value,c=0;
 lista.querySelectorAll('li').forEach(function(li){var ok=(!s||li.dataset.sev===s)&&(!st||li.dataset.stage===st);li.hidden=!ok;if(ok)c++;});
 n.textContent=c+' shown';var u=new URL(location.href);
 ['sev','stage'].forEach(function(k){if(sel[k].value)u.searchParams.set(k,sel[k].value);else u.searchParams.delete(k);});
 u.searchParams.delete('run');u.searchParams.delete('ok');u.searchParams.delete('err');history.replaceState(null,'',u.pathname+u.search+u.hash);}
function solta(){aplica();this.blur();}sel.sev.addEventListener('change',solta);sel.stage.addEventListener('change',solta);aplica();
})();</script>`;

const SEV_ORDER = { critical: 0, error: 1, warning: 2, info: 3 };
const SEV_CLS = { critical: 'bad', error: 'bad', warning: 'warn', info: 'muted' };
const ESTADO = { ok: ['ok', 'OK'], warn: ['warn', 'Warning'], bad: ['bad', 'Problem'], na: ['na', 'No data'] };

const updateWaiting = (i) => i.update_status === 'open' || i.update_status === 'claimed';
const NOTA = 'Note (required)', NOTA_POST = 'What to update (optional)';
const DICA = 'What was done, or why it can be ignored', DICA_POST = 'Empty: Claude checks the source and adds what changed';

const resolverForm = (i) => `<details class="resolver"><summary>Resolve…</summary><form method="post" action="/panel" class="resolver-form">
<input type="hidden" name="acao" value="issue"><input type="hidden" name="id" value="${esc(i.id)}">
<label>Outcome <select name="status"><option value="resolved">Resolved</option><option value="ignored">Ignored</option>${canUpdatePost(i) && !updateWaiting(i) ? '<option value="update_post">Update the post</option>' : ''}</select></label>
<label class="nota"><span>${NOTA}</span><textarea name="resolution" required maxlength="1000" rows="2" placeholder="${DICA}"></textarea></label>
<button type="submit">Save</button></form></details>`;

/** An "Update the post" request on its way: shown on the issue until the blog round closes it. */
const updateHtml = (i) => (updateWaiting(i) ? `<br><span class="tag">${i.update_status === 'claimed' ? 'Updating the post now' : 'Post update requested: next blog round'}</span>` : '');

// "Update the post" needs no note: the note becomes optional instructions for the update.
const RESOLVER_JS = `<script>(function(){document.addEventListener('change',function(e){var s=e.target;
if(!s||s.name!=='status'||!s.form||!s.form.classList.contains('resolver-form'))return;
var t=s.form.elements.resolution,u=s.value==='update_post';if(!t)return;t.required=!u;
t.placeholder=u?'${DICA_POST}':'${DICA}';t.previousElementSibling.textContent=u?'${NOTA_POST}':'${NOTA}';});})();</script>`;

// X publication fixes: every fixable X issue carries the form.
function xFixForm(i) {
  if (i.stage !== 'x' || !i.post_id || !X_FIXABLE.includes(i.kind)) return '';
  return `<details class="resolver xfix"><summary>Fix on X…</summary><form method="post" action="/panel" class="resolver-form">
<input type="hidden" name="acao" value="x"><input type="hidden" name="post_id" value="${esc(i.post_id)}">
<label>Check <a href="https://x.com/DSBriefing" target="_blank" rel="noopener">@DSBriefing</a>, then <select name="x_action"><option value="retry">Not live: retry next round</option><option value="live">It's live (paste the link)</option><option value="skip">Skip on X</option></select></label>
<label class="nota">Tweet link (for live)<input name="url" type="url" maxlength="300" placeholder="https://x.com/DSBriefing/status/…"></label>
<label class="nota">Reason (for skip)<input name="reason" maxlength="500"></label>
<button type="submit">Apply</button></form></details>`;
}

function itemHtml(x) {
  const i = x.issue;
  const marca = `<span class="${x.sev === 'bad' ? 'bad' : 'warn'}">${x.sev === 'bad' ? 'Problem' : 'Warning'}</span>`;
  if (!i) return `<li>${marca} ${esc(x.texto)}</li>`;
  return `<li>${marca} #${esc(i.id)}${i.post_id ? ` · post ${esc(i.post_id)}` : ''} — ${esc(i.summary)}${i.occurrences > 1 ? ` <span class="muted">×${esc(i.occurrences)}</span>` : ''}${i.suggested_action ? `<br><span class="muted">${esc(i.suggested_action)}</span>` : ''}${updateHtml(i)}${xFixForm(i)}${resolverForm(i)}</li>`;
}

/** An area's items, worst first; three or more of one kind fold into one expandable line. */
function itensArea(itens) {
  const ord = [...itens].sort((a, b) => (a.sev === b.sev ? 0 : a.sev === 'bad' ? -1 : 1));
  const grupos = new Map();
  for (const x of ord) {
    const k = x.issue ? x.issue.kind : `check:${x.sev}`;
    if (!grupos.has(k)) grupos.set(k, []);
    grupos.get(k).push(x);
  }
  const out = [];
  for (const [k, g] of grupos) {
    if (g.length < 3 || !g[0].issue) {
      out.push(...g.map(itemHtml));
      continue;
    }
    const nBad = g.filter((x) => x.sev === 'bad').length;
    const rotulo = k === 'channel_overdue' ? 'Behind the blog' : k.replace(/_/g, ' ');
    out.push(`<li class="grupo"><details data-k="${esc(k)}"><summary>${esc(rotulo)} ×${g.length}${nBad ? ` <span class="bad">${nBad} problem(s)</span>` : ''}</summary><ul class="lista">${g.map(itemHtml).join('')}</ul></details></li>`);
  }
  return `<ul class="lista">${out.join('')}</ul>`;
}

function areasHtml(areas) {
  return areas.map((a) => {
    const [cls, rot] = ESTADO[a.estado] || ESTADO.na;
    const cab = `<span class="area-cab"><span class="estado ${cls}">${rot}</span><strong class="area-nome">${esc(a.nome)}</strong><span class="resumo">${esc(a.resumo)}</span></span>`;
    if (!a.itens.length) return `<div class="area">${cab}</div>`;
    return `<details class="area"${a.estado === 'bad' ? ' open' : ''}><summary>${cab}</summary>${itensArea(a.itens)}</details>`;
  }).join('\n');
}

/** All open issues (collapsed), with the severity/stage filter; the forms live in the areas above. */
function todasIssuesHtml(r) {
  const n = r.notion || {};
  if (!n.ativo || !n.ok) return '';
  const list = [...(n.issues || [])].sort((a, b) => (SEV_ORDER[a.severity] ?? 9) - (SEV_ORDER[b.severity] ?? 9));
  const counts = {};
  for (const i of list) counts[i.severity] = (counts[i.severity] || 0) + 1;
  const head = ['critical', 'error', 'warning', 'info'].filter((s) => counts[s]).map((s) => `${counts[s]} ${s}${counts[s] === 1 || s === 'info' ? '' : s === 'critical' ? '' : 's'}`).join(' · ') || 'none';
  const sw = n.sweep ? `<p class="muted">Sweep: ${esc(n.sweep.checks)} checks, ${esc(n.sweep.opened_or_seen)} opened or seen, ${esc(n.sweep.resolved)} resolved${(n.sweep.failures || []).length ? `, <span class="bad">${n.sweep.failures.length} failed</span>` : ''}.</p>` : '';
  const items = list.map((i) => `<li data-sev="${esc(i.severity)}" data-stage="${esc(i.stage)}"><span class="${SEV_CLS[i.severity] || ''}">${esc(i.severity)}</span> <span class="tag">${esc(i.stage)}</span> #${esc(i.id)}${i.post_id ? ` · post ${esc(i.post_id)}` : ''} — ${esc(i.summary)}${i.occurrences > 1 ? ` <span class="muted">×${esc(i.occurrences)}</span>` : ''}${i.severity === 'info' ? resolverForm(i) : ''}</li>`).join('');
  const stages = [...new Set(list.map((i) => i.stage))].sort();
  const opt = (v, label, c) => `<option value="${esc(v)}">${esc(label)}${c == null ? '' : ` (${c})`}</option>`;
  const filtro = list.length
    ? `<div class="filtro-issues" id="issues-filtro"><label>Severity <select data-f="sev">${opt('', 'All')}${['critical', 'error', 'warning', 'info'].filter((s) => counts[s]).map((s) => opt(s, s, counts[s])).join('')}</select></label>
<label>Stage <select data-f="stage">${opt('', 'All')}${stages.map((st) => opt(st, st, list.filter((i) => i.stage === st).length)).join('')}</select></label>
<span class="muted" id="issues-n">${list.length} shown</span></div>`
    : '';
  return `<details class="card" id="issues"><summary><h2>All open issues</h2> <span class="muted">${list.length} in dsb-api-stg · ${head}</span></summary>${sw}${list.length ? `${filtro}<ul class="lista" id="issues-lista">${items}</ul>${ISSUES_JS}` : '<p class="ok">No open issues.</p>'}</details>`;
}

function contagensFila(r) {
  const n = r.notion || {};
  if (!n.ativo) return '<p class="muted">No dsb-api source.</p>';
  if (!n.ok) return `<p class="bad">dsb-api-stg: ${esc(n.erro || 'error')}</p>`;
  const tipos = n.aprovadosPorTipo || {};
  const tipoLinhas = Object.keys(tipos).sort().map((t) => `<li><strong>${esc(t)}</strong>: ${tipos[t]}</li>`).join('') || '<li>—</li>';
  return `<ul class="lista">
    <li>Added today: <strong>${n.novosHoje?.total ?? 0}</strong> (still new: ${n.novosHoje?.aindaNovo ?? 0})</li>
    <li>In the queue: <strong>${n.fila?.total ?? 0}</strong> (approved: ${n.fila?.aprovados ?? '—'})</li>
    <li>Published today: <strong>${n.publicadosHoje ?? 0}</strong></li>
    <li>Approved by type:<ul>${tipoLinhas}</ul></li>
  </ul>`;
}

const FIRE = {
  done: ['ok', 'ran'], claimed: ['warn', 'running'], fired: ['warn', 'started, not claimed yet'], logged: ['muted', 'logged (no start in this environment)'],
  missed: ['bad', 'missed'], failed: ['bad', 'could not start'], error: ['bad', 'run failed'], skipped: ['muted', 'skipped'],
};

/** Today's slots (dsb-api schedule) with their state, in time order. */
export function agendaHojeHtml(agenda, agora = new Date()) {
  if (!agenda) return '<p class="muted">Could not read the schedule.</p>';
  const b = emBrasilia(agora);
  const dia = String(new Date(`${b.data}T12:00:00Z`).getUTCDay());
  // A burst slot runs only while burst is active (Flow tab); otherwise it is not part of today.
  const hoje = (agenda.slots || []).filter((s) => s.mode !== 'off' && !(s.mode === 'burst' && !agenda.burstActive) && String(s.days || '').includes(dia)).sort((a, c) => String(a.time).localeCompare(String(c.time)));
  if (!hoje.length) return '<p class="muted">No slots today.</p>';
  const linhas = hoje.map((s) => {
    const f = s.last_fire && s.last_fire.run_date === b.data ? s.last_fire : null;
    let cls, txt;
    if (f) [cls, txt] = FIRE[f.status] || ['muted', f.status];
    else if (String(s.time) > b.hhmm) [cls, txt] = ['muted', 'upcoming'];
    else [cls, txt] = ['warn', 'not started yet'];
    const quem = s.starts === 'self' ? ' <span class="tag">self</span>' : '';
    const burst = s.mode === 'burst' ? ' <span class="tag">burst</span>' : '';
    return `<li><span class="mono">${esc(s.time)}</span><span class="ag-slot">${esc(s.label || s.slot)}${quem}${burst}</span><span class="${cls}">${esc(txt)}</span></li>`;
  }).join('');
  const modo = agenda.mode === 'log' ? '<p class="muted">Log mode: slots are recorded, nothing is started.</p>' : '';
  return `${modo}<ul class="agenda">${linhas}</ul>`;
}

// Short labels so each threshold fits one line on a phone; the full meaning stays in the title and the note.
const ROTULO_CURTO = {
  cover_grace_min: 'No cover: red after',
  linkedin_warn_bdays: 'LinkedIn lag: warning',
  linkedin_error_bdays: 'LinkedIn lag: problem',
  x_warn_bdays: 'X lag: warning',
  x_error_bdays: 'X lag: problem',
};

/** Thresholds card: the audit settings from dsb-api, each with its meaning and bounds. */
export function limitesHtml(cfg) {
  if (!cfg) return '<p class="muted">dsb-api has no audit settings yet.</p>';
  const campos = Object.entries(cfg.meta || {}).map(([k, m]) => `<label class="limite" title="${esc(m.label)} (${esc(m.min)}–${esc(m.max)} ${esc(m.unit)})"><span class="lim-rot">${esc(ROTULO_CURTO[k] || m.label)}</span>
<span class="lim-val"><input type="number" inputmode="numeric" name="${esc(k)}" value="${esc(cfg.settings[k])}" min="${esc(m.min)}" max="${esc(m.max)}" step="1" required><span class="lim-un">${esc(m.unit === 'business days' ? 'days' : m.unit)}</span></span></label>`).join('');
  const mudou = cfg.changed ? `<p class="muted">Last change: ${esc(cfg.changed.key)} by ${esc(cfg.changed.updated_by)}, ${esc(fmtIsoBrt(cfg.changed.updated_at))}.</p>` : '';
  return `<form method="post" action="/panel" class="limites"><input type="hidden" name="acao" value="settings">${campos}
<p class="muted">Lag counts business days (Mon–Fri, Brasília) from the day after the blog article. Changes apply at the next sweep.</p>
<button type="submit" class="btn-primario">Save thresholds</button></form>${mudou}`;
}

function ultimoAlertaLinha(ultimoAlerta) {
  if (!ultimoAlerta || !(ultimoAlerta.titulo || ultimoAlerta.sig)) return 'no phone alert sent yet';
  const titulo = ultimoAlerta.titulo || String(ultimoAlerta.sig).split('|')[0];
  return `last phone alert: ${titulo} (${ultimoAlerta.em ? fmtIsoBrt(ultimoAlerta.em) : ultimoAlerta.data || '—'})`;
}


const FONTES = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,600;8..60,700&display=swap">';

const IC_LUA = '<svg class="i-lua" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
const IC_SOL = '<svg class="i-sol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

/** <head> com identidade DSB (mesma do blog e da DSB Queue): fontes, tema claro/escuro; ícone próprio do painel (escudo + lupa) em /pwa/dsba/. */
/** English everywhere; API names say dsb-api-stg only on STG. */
function finish(html, ambiente = '') {
  const out = toEnglish(html);
  return ambiente === 'stg' ? out : out.split('dsb-api-stg').join('dsb-api').split('(D1 · STG)').join('(D1)');
}

function cabeca(titulo, ambiente = '', fonte = '') {
  const stg = ambiente === 'stg';
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow">
<title>${esc(stg ? titulo.replace(/^DSB Auditor/, 'DSB Auditor STG') : titulo)}</title>
<script>try{var t=localStorage.getItem('dsb-auditor-tema');if(t==='claro'||t==='escuro')document.documentElement.dataset.tema=t;}catch(e){}</script>
<meta name="theme-color" content="#0b0e13" media="(prefers-color-scheme: dark)"><meta name="theme-color" content="#f6f4ef" media="(prefers-color-scheme: light)">
<meta name="apple-mobile-web-app-status-bar-style" content="black">
<link rel="icon" href="/pwa/dsba/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/pwa/dsba/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" sizes="180x180" href="/pwa/dsba/apple-touch-icon.png">
${FONTES}
<style>${CSS}</style>
</head>
<body>
<header class="topo"><div class="container">
<a class="brand" href="/painel" aria-label="DSB Auditor — painel"><img class="mark" src="${SITE}/brand-mark-128.png" width="38" height="38" alt="" decoding="async"><span class="txt"><span class="wm">Data Security Briefing</span><small>${stg ? '<b class="stg">STG</b> D1 via dsb-api-stg · DSB Auditor' : fonte === 'api' ? 'D1 via dsb-api · DSB Auditor' : 'Auditoria · DSB Auditor'}</small></span></a>
<button type="button" class="btn-icone" id="tema" aria-label="Alternar tema claro/escuro" title="Tema">${IC_LUA}${IC_SOL}</button>
</div></header>`;
}

// Só no app instalado (standalone + toque). Pílula criada no gesto e removida depois, abaixo do topo
// (z-index 10 < 20), sem camada fixa em repouso: não reintroduz o esmaecido do topo no iOS.
// Também recompõe o topo ao voltar ao primeiro plano (will-change + translateZ(0) por 2 quadros), sem reload.
const PTR_JS = `<script>(function(){
var sa=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
if(!sa)return;
var tp=document.querySelector('.topo'),pend=false;
function recompor(){if(!tp||pend)return;pend=true;tp.style.willChange='transform';tp.style.transform='translateZ(0)';
 requestAnimationFrame(function(){requestAnimationFrame(function(){tp.style.transform='';tp.style.willChange='';pend=false;});});}
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')recompor();});
addEventListener('pageshow',function(e){if(e.persisted)recompor();});addEventListener('focus',recompor);
if(!('ontouchstart' in window))return;
var LIMIAR=56,inicio=0,puxando=false,ultimo=0,ocupado=false,pil=null;
function noTopo(){return (window.scrollY||document.documentElement.scrollTop||0)<=0;}
function mostra(px,atualizando){ultimo=px;
 if(!pil){pil=document.createElement('div');pil.className='ptr';pil.setAttribute('role','status');pil.innerHTML='<span class="ptr-ring" aria-hidden="true"></span><span class="ptr-label"></span>';document.body.appendChild(pil);}
 pil.classList.toggle('is-visible',px>4||atualizando);pil.classList.toggle('is-refreshing',atualizando);
 pil.style.transform='translate(-50%,'+Math.min(px,64)+'px)';
 pil.lastChild.textContent=atualizando?'Atualizando…':(px>=LIMIAR?'Solte para atualizar':'Puxe para atualizar');}
function some(){if(ocupado)return;if(pil){pil.remove();pil=null;}ultimo=0;}
function vai(){ocupado=true;mostra(56,true);setTimeout(function(){location.reload();},120);}
addEventListener('touchstart',function(e){if(ocupado||!noTopo()||e.touches.length!==1)return;var t=e.target;
 if(t&&t.closest&&t.closest('input,textarea,select,button,summary,dialog'))return;inicio=e.touches[0].clientY;puxando=true;ultimo=0;},{passive:true});
addEventListener('touchmove',function(e){if(!puxando||ocupado)return;var dy=e.touches[0].clientY-inicio;
 if(dy<4||!noTopo()){if(ultimo)some();return;}var p=dy*0.6;mostra(p,false);if(e.cancelable&&p>8)e.preventDefault();},{passive:false});
addEventListener('touchend',function(){if(!puxando)return;puxando=false;if(ultimo>=LIMIAR)vai();else some();},{passive:true});
addEventListener('touchcancel',function(){puxando=false;some();},{passive:true});
addEventListener('pageshow',function(e){if(e.persisted){ocupado=false;some();}});
})();</script>`;

// Auto refresh (per device, localStorage like the theme): Off / 1 / 5 / 15 min. Reloads only while the page is
// visible, online and idle (no form field focused or changed, no Resolve / Fix on X open); otherwise it waits and
// retries every 15 s. It fetches the page first and only navigates to a real panel (else retries in 1 min). Keeps open areas/groups and the scroll position (an area that newly turned red opens), drops the
// one-off ok/err/run parameters, and marks the reload ?auto=1 so STG's run-on-view does not run the audit for it.
const AUTO_OPCOES = [0, 1, 5, 15];
const AUTO_HTML = `<div class="auto"><span class="muted" id="auto-next" aria-live="off"></span><select id="auto-refresh" aria-label="Auto refresh" title="Auto refresh">${AUTO_OPCOES.map((m) => `<option value="${m}">${m ? `Auto ${m} min` : 'Auto off'}</option>`).join('')}</select></div>`;
/** Bottom row of the Last run card: Run audit now on the left, auto refresh on the right. */
const linhaRodar = (rodarAgora) => `<div class="run-row">${rodarAgora ? rodarHtml() : ''}${AUTO_HTML}</div>`;
const AUTO_JS = `<script>(function(){
var s=document.getElementById('auto-refresh'),nota=document.getElementById('auto-next');if(!s)return;
var K='dsb-auditor-auto',KS='dsb-auditor-auto-state',OPC=[${AUTO_OPCOES.join(',')}],min=0,due=0,espera=false,falha=false;
try{min=parseInt(localStorage.getItem(K)||'0',10)||0;}catch(e){}
if(OPC.indexOf(min)<0)min=0;s.value=String(min);
try{var u0=new URL(location.href);if(u0.searchParams.has('auto')){u0.searchParams.delete('auto');history.replaceState(null,'',u0.pathname+u0.search+u0.hash);}}catch(e){}
function ruim(d){return !!d.querySelector(':scope>summary .estado.bad');}
function chave(d){if(d.id)return '#'+d.id;var n=d.querySelector(':scope>summary .area-nome');if(n)return 'a:'+n.textContent;
 if(d.dataset&&d.dataset.k){var a=d.closest('details.area'),an=a&&a.querySelector(':scope>summary .area-nome');return 'g:'+(an?an.textContent:'')+':'+d.dataset.k;}return '';}
try{var st=JSON.parse(sessionStorage.getItem(KS)||'null');sessionStorage.removeItem(KS);
 if(st&&st.open&&Math.abs(Date.now()-(st.t||0))<60000){
  document.querySelectorAll('main details').forEach(function(d){var k=chave(d);if(!k||!Object.prototype.hasOwnProperty.call(st.open,k))return;
   if(d.classList.contains('area')&&d.open&&ruim(d)&&!(st.bad&&st.bad[k]))return;d.open=!!st.open[k];});
  if(st.y)requestAnimationFrame(function(){scrollTo(0,st.y);});}}catch(e){}
function editado(){var fs=document.querySelectorAll('main form input,main form textarea,main form select');
 for(var i=0;i<fs.length;i++){var f=fs[i];if(f.type==='hidden')continue;
  if(f.tagName==='SELECT'){var d0=0;for(var j=0;j<f.options.length;j++)if(f.options[j].defaultSelected){d0=j;break;}if(f.selectedIndex!==d0)return true;}
  else if(f.type==='checkbox'||f.type==='radio'){if(f.checked!==f.defaultChecked)return true;}
  else if(f.value!==f.defaultValue)return true;}return false;}
function ocupado(){if(document.hidden||navigator.onLine===false)return true;
 var a=document.activeElement;if(a&&a.closest&&a.closest('form')&&a.matches('input,textarea,select'))return true;
 return editado()||!!document.querySelector('details.resolver[open],.ptr');}
function agenda(){espera=false;falha=false;due=min?Date.now()+min*60000:0;mostra();}
function diz(t,d){nota.textContent=t;nota.title=d;if(d)nota.setAttribute('aria-label',d);else nota.removeAttribute('aria-label');}
function mostra(){if(!nota)return;if(!min){diz('','');return;}
 if(due===Infinity){diz('…','Refreshing');return;}
 if(espera){diz('paused','Auto refresh paused: the page is in use');return;}
 if(falha){diz('retry','Could not refresh; retrying in 1 min');return;}
 var r=Math.max(0,Math.ceil((due-Date.now())/1000));
 var mm=Math.floor(r/60)+':'+('0'+r%60).slice(-2);diz(mm,'Next refresh in '+mm);}
function vai(){var u=new URL(location.href);['ok','err','run'].forEach(function(k){u.searchParams.delete(k);});u.searchParams.set('auto','1');u.hash='';
 due=Infinity;mostra();
 function erro(){espera=false;falha=true;due=Date.now()+60000;mostra();}
 // Fetch first: a failed answer (5xx, Access sign-in, offline) would leave a page with no auto refresh.
 fetch(u.href,{credentials:'same-origin',cache:'no-store',redirect:'error'}).then(function(r){
  if(!r.ok||(r.headers.get('content-type')||'').indexOf('text/html')<0)return erro();
  return r.text().then(function(t){if(t.indexOf('id="auto-refresh"')<0)return erro();
   var open={},bad={};document.querySelectorAll('main details').forEach(function(d){var k=chave(d);if(k){open[k]=d.open;if(d.classList.contains('area'))bad[k]=ruim(d);}});
   try{sessionStorage.setItem(KS,JSON.stringify({open:open,bad:bad,y:window.scrollY||0,t:Date.now()}));}catch(e){}
   location.replace(u.href);
   setTimeout(function(){if(due===Infinity)agenda();},120000);});
 }).catch(erro);}
function tick(){if(!min||due===Infinity)return;if(Date.now()>=due){if(ocupado()){espera=true;due=Date.now()+15000;mostra();return;}espera=false;vai();return;}mostra();}
s.addEventListener('change',function(){min=parseInt(s.value,10)||0;try{localStorage.setItem(K,String(min));}catch(e){}agenda();s.blur();});
document.addEventListener('visibilitychange',function(){if(!document.hidden)tick();});
addEventListener('pageshow',function(e){if(e.persisted)agenda();});
agenda();setInterval(tick,1000);
})();</script>`;

const RODAPE_JS = `<script>(function(){var b=document.getElementById('tema');if(!b)return;b.addEventListener('click',function(){var r=document.documentElement;var a=r.dataset.tema||(matchMedia('(prefers-color-scheme: light)').matches?'claro':'escuro');var n=a==='claro'?'escuro':'claro';r.dataset.tema=n;try{localStorage.setItem('dsb-auditor-tema',n);}catch(e){}});})();</script>`;

function abas(atual) {
  const item = (id, href, rotulo) => `<a href="${href}"${atual === id ? ' class="on" aria-current="page"' : ''}>${rotulo}</a>`;
  return `<nav class="abas" aria-label="Seções do painel">${item('auditoria', '/painel', 'Auditoria')}${item('leituras', '/painel?aba=leituras', 'Leituras')}</nav>`;
}

const ROTULO_JANELA = { '24h': 'últimas 24 horas', '7d': 'últimos 7 dias', '30d': 'últimos 30 dias' };
const fmtN = (n) => (Number(n) || 0).toLocaleString('pt-BR');

function barras(obj, ordem, total) {
  const chaves = ordem || Object.keys(obj).sort((a, b) => obj[b] - obj[a]);
  const soma = total || chaves.reduce((t, k) => t + (obj[k] || 0), 0);
  return `<ul class="barras">${chaves.map((k) => {
    const v = obj[k] || 0;
    const pct = soma ? Math.round((v / soma) * 100) : 0;
    return `<li><div class="b-topo"><span>${esc(k)}</span><span class="b-n">${fmtN(v)} <small>${pct}%</small></span></div><div class="b-trilho"><div class="b-barra" style="width:${pct}%"></div></div></li>`;
  }).join('')}</ul>`;
}

/** Aba "Leituras": analytics do blog (Cloudflare Web Analytics), já agregado e em cache. */
export function renderLeituras(dados, opts = {}) {
  const html = renderLeiturasPt(dados, opts);
  return finish(html, opts.ambiente);
}

function renderLeiturasPt(dados, { janela = '7d', ambiente = '' } = {}) {
  const jan = ROTULO_JANELA[janela] ? janela : '7d';
  const seg = Object.keys(ROTULO_JANELA).map((k) => `<a href="/painel?aba=leituras&amp;janela=${k}"${k === jan ? ' class="on" aria-current="true"' : ''}>${k}</a>`).join('');
  let corpo;
  if (!dados || !dados.ok) {
    const erro = dados && dados.erro === 'sem_token' ? 'Token de Analytics ausente (CF_ANALYTICS_TOKEN / CF_ACCOUNT_ID).' : `Não foi possível ler o Web Analytics: ${dados && dados.erro || 'erro'}.`;
    corpo = `<section class="card"><p class="bad">${esc(erro)}</p></section>`;
  } else {
    const j = dados.janelas[jan] || {};
    const quando = fmtIsoBrt(dados.geradoEm);
    const ranking = (j.ranking || []).length
      ? `<ol class="ranking">${j.ranking.map((p) => `<li><div class="r-txt"><a href="${SITE}/briefings/${esc(p.slug)}/" target="_blank" rel="noopener">${esc(p.titulo)}</a><div class="r-meta"><span class="tag">${esc(p.tipo)}</span><span>PT ${fmtN(p.idiomas.PT)} · ES ${fmtN(p.idiomas.ES)} · EN ${fmtN(p.idiomas.EN)}</span></div></div><div class="r-n">${fmtN(p.leituras)}</div></li>`).join('')}</ol>`
      : '<p class="muted">Nenhuma leitura de briefing nesta janela.</p>';
    const tipos = { 'Notícia': 0, Incidente: 0, Vulnerabilidades: 0, ...(j.porTipo || {}) };
    const ordemTipos = ['Notícia', 'Incidente', 'Vulnerabilidades', ...Object.keys(tipos).filter((k) => !['Notícia', 'Incidente', 'Vulnerabilidades'].includes(k))];
    const outros = (j.outrosHosts || []).length ? `<p class="muted nota">Outros: ${j.outrosHosts.map(([h, n]) => `${esc(h)} (${fmtN(n)})`).join(', ')}</p>` : '';
    corpo = `
  <section class="card destaque">
    <div class="kpis">
      <div><div class="label">Páginas vistas</div><div class="kpi">${fmtN(j.paginas)}</div></div>
      <div><div class="label">Visitas</div><div class="kpi">${j.visitas == null ? '—' : fmtN(j.visitas)}</div></div>
      <div><div class="label">Leituras de briefings</div><div class="kpi">${fmtN(j.leiturasPosts)}</div></div>
      <div><div class="label">Briefings lidos</div><div class="kpi">${fmtN(j.totalPosts)}</div></div>
    </div>
  </section>

  <section class="card">
    <h2>Mais lidos · ${esc(ROTULO_JANELA[jan])}</h2>
    ${ranking}
  </section>

  <div class="grade grade3">
  <section class="card"><h2>Por tipo</h2>${barras(tipos, ordemTipos)}</section>
  <section class="card"><h2>Por idioma</h2>${barras(j.porIdioma || {}, ['PT', 'ES', 'EN'])}</section>
  <section class="card"><h2>Por origem</h2>${barras(j.porOrigem || {}, ['LinkedIn', 'X', 'Google', 'Direto', 'Outros', 'Navegação no blog'])}${outros}</section>
  </div>

  <p class="aviso"><strong>Estimativa.</strong> Dados do Cloudflare Web Analytics com amostragem (quanto maior a janela, mais amostrado); sem bots. Ranking soma PT/ES/EN do mesmo briefing; tipo, idioma e origem contam só leituras de briefings. Atualizado ${esc(quando)}${dados.doCache ? ' (cache de até 30 min)' : ''}${dados.aviso ? ` · última tentativa falhou: ${esc(dados.aviso)}` : ''}.</p>`;
  }
  return `${cabeca('DSB Auditor — leituras', ambiente)}
<main>
  ${abas('leituras')}
  <div class="titulo">
    <h1>Leituras do blog</h1>
    <p class="sub">dsb.duarte.top · Cloudflare Web Analytics · horários em Brasília (BRT)</p>
  </div>
  <nav class="seg" aria-label="Janela">${seg}</nav>
  ${corpo}
</main>
${RODAPE_JS}${PTR_JS}
</body>
</html>`;
}

/** HTML do painel a partir do estado já gravado (sem rede extra). */
export function renderPainel(ultimo, opts = {}) {
  const html = renderPainelPt(ultimo, opts);
  return finish(html, opts.ambiente);
}

function flashHtml(flash) {
  if (!flash || !flash.texto) return '';
  return `<section class="card flash ${flash.erro ? 'bad' : 'ok'}" role="status">${esc(flash.texto)}</section>`;
}

function renderPainelPt(ultimo, { ultimoAlerta = null, ambiente = '', flash = null, fonte = '', limites = null, agenda = null, agora = new Date(), rodarAgora = false } = {}) {
  if (!ultimo) {
    return `${cabeca('DSB Auditor', ambiente, fonte)}
<main>${abas('auditoria')}<div class="titulo"><h1>Audit panel</h1></div>${flashHtml(flash)}<section class="card"><p class="muted">No run yet.</p>${linhaRodar(rodarAgora)}</section></main>
${RODAPE_JS}${PTR_JS}${AUTO_JS}</body></html>`;
  }
  const areas = montarAreas(ultimo);
  const nP = problemasDasAreas(areas).length;
  const nA = alertasDasAreas(areas).length;
  const statusGeral = (nP ? `<span class="pill bad">${nP} problem(s)</span>` : '<span class="pill ok">All good</span>') + (nA ? ` <span class="pill warn">${nA} warning(s)</span>` : '');
  const api = ultimo.notion && ultimo.notion.fonte === 'api';
  return `${cabeca('DSB Auditor — painel', ambiente, fonte)}
<main>
  ${abas('auditoria')}
  <div class="titulo">
    <h1>Audit panel</h1>
    <p class="sub">Red = problem · yellow = warning · times in BRT</p>
  </div>
  ${flashHtml(flash)}

  <section class="card destaque">
    <div class="row">
      <div>
        <div class="label">Last run</div>
        <div class="valor">${esc(fmtIsoBrt(ultimo.em))}</div>
        <div class="muted">${esc(origemExecucao(ultimo.slot))}</div>
      </div>
      <div class="status">${statusGeral}</div>
    </div>
    ${linhaRodar(rodarAgora)}
  </section>

  <section class="card" id="areas">
    <h2>Areas</h2>
    ${areasHtml(areas)}
  </section>

  ${api ? `<section class="card" id="agenda"><h2>Today's schedule</h2>${agendaHojeHtml(agenda, agora)}</section>` : ''}

  ${todasIssuesHtml(ultimo)}
  ${RESOLVER_JS}

  <div class="grade">
  <section class="card">
    <h2>Queue (D1 · STG)</h2>
    ${contagensFila(ultimo)}
  </section>
  </div>

  ${api ? `<section class="card" id="limites"><h2>Thresholds</h2>${limitesHtml(limites)}</section>` : ''}

  <footer class="muted">${esc(ultimoAlertaLinha(ultimoAlerta))} · phone alerts ${esc((ultimo.flags && ultimo.flags.alertas) || 'off')} · subrequests of the last run: ${esc(ultimo.subrequests?.usadas ?? '—')}/${esc(ultimo.subrequests?.orcamento ?? '—')}</footer>
</main>
${RODAPE_JS}${PTR_JS}${AUTO_JS}
</body>
</html>`;
}

function rodarHtml() {
  return `<form method="post" action="/panel" class="rodar"><input type="hidden" name="acao" value="run"><button type="submit" class="btn-sec" title="At most once every 2 min">Run audit now</button> <span class="muted run-nota">once every 2 min</span></form>`;
}

const CSS = `
.area{padding:.6rem 0;border-bottom:1px solid var(--bs)}.area:last-child{border-bottom:0}.area>summary{cursor:pointer;list-style:none}.area>summary::-webkit-details-marker{display:none}
.area-cab{display:grid;grid-template-columns:4.6rem 1fr;column-gap:.5rem;align-items:baseline}.area-nome{font-weight:600}.area .resumo{grid-column:2;color:var(--muted);font-size:14px;line-height:1.4}
details.area>summary .area-nome::after{content:"▸";margin-left:.35rem;color:var(--faint);font-size:.8em}details.area[open]>summary .area-nome::after{content:"▾"}
.estado{font-size:.78rem;font-weight:600;white-space:nowrap}.estado.na{color:var(--faint)}
.area>.lista{margin:.5rem 0 .2rem 5.1rem;padding-left:1rem}
@media (max-width:640px){.area>.lista{margin-left:0}}
.grupo>details>summary{cursor:pointer}
#issues>summary{cursor:pointer}#issues>summary h2{display:inline}
.agenda{list-style:none;margin:0;padding:0}.agenda li{display:flex;align-items:baseline;gap:.75rem;padding:.5rem 0;border-bottom:1px solid var(--bs);white-space:nowrap}.agenda li:last-child{border-bottom:0}
.agenda .ag-slot{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}.agenda .mono{font-size:13px;color:var(--muted)}
.limites{display:grid;gap:.25rem}.limites .limite{display:flex;justify-content:space-between;align-items:center;gap:.75rem;margin:0;padding:.35rem 0;border-bottom:1px solid var(--bs)}
.lim-rot{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lim-val{display:flex;align-items:center;gap:.4rem;white-space:nowrap}
.lim-val input{width:4.2rem;min-height:40px;padding:6px 8px;font:inherit;font-size:16px;text-align:right;border:1px solid var(--border);border-radius:8px;background:var(--bg2);color:var(--fg)}.lim-un{width:2.6rem;color:var(--muted);font-size:14px}
.btn-primario{width:100%;min-height:48px;margin-top:.5rem;border:0;border-radius:10px;background:var(--gold);color:#fff;font:600 16px "IBM Plex Sans",ui-sans-serif,system-ui,sans-serif;cursor:pointer}
.btn-sec{min-height:44px;padding:0 16px;border:1px solid var(--border);border-radius:10px;background:var(--bg2);color:var(--fg);font:500 15px "IBM Plex Sans",ui-sans-serif,system-ui,sans-serif;cursor:pointer}
.resolver-form button{min-height:40px}
.rodar{margin-top:.8rem;display:flex;align-items:center;gap:.75rem;flex-wrap:wrap}
.run-row{margin-top:.8rem;display:flex;align-items:center;justify-content:space-between;gap:.6rem .75rem;flex-wrap:wrap}.run-row .rodar{margin-top:0}
.auto{margin-left:auto;display:flex;align-items:center;gap:.5rem}#auto-next{white-space:nowrap}
@media (max-width:640px){.run-row .run-nota{display:none}.run-row .btn-sec{padding:0 12px;white-space:nowrap}.auto select{max-width:8.2rem}}.auto select{min-height:40px;padding:4px 8px;border:1px solid var(--border);border-radius:8px;background:var(--bg2);color:var(--fg);font:inherit;font-size:16px}#auto-next{font-size:14px;font-variant-numeric:tabular-nums}
:root{color-scheme:dark;--bg:#0b0e13;--bg2:#10141b;--card:#171c25;--border:#2a3140;--bs:#232a36;--fg:#eef1f6;--muted:#9aa3b2;--faint:#6b7382;--gold:#d4a054;--gold-dim:#3a2e1a;--ok:#7dcca3;--ok-dim:#173226;--bad:#e59a9a;--bad-dim:#2a1818;--warn:#e8c15a;--warn-dim:#33290f;--glow:rgba(212,160,84,.08)}
:root[data-tema="claro"]{color-scheme:light;--bg:#f6f4ef;--bg2:#efece5;--card:#ffffff;--border:#ddd8cc;--bs:#e7e3da;--fg:#1a1f29;--muted:#545c6b;--faint:#7a8191;--gold:#9a6a1f;--gold-dim:#f4ead8;--ok:#1f7a4f;--ok-dim:#e2f3ea;--bad:#b23b3b;--bad-dim:#f8e6e6;--warn:#8a6200;--warn-dim:#fbf0cf;--glow:rgba(154,106,31,.07)}
@media (prefers-color-scheme:light){:root:not([data-tema="escuro"]){color-scheme:light;--bg:#f6f4ef;--bg2:#efece5;--card:#ffffff;--border:#ddd8cc;--bs:#e7e3da;--fg:#1a1f29;--muted:#545c6b;--faint:#7a8191;--gold:#9a6a1f;--gold-dim:#f4ead8;--ok:#1f7a4f;--ok-dim:#e2f3ea;--bad:#b23b3b;--bad-dim:#f8e6e6;--warn:#8a6200;--warn-dim:#fbf0cf;--glow:rgba(154,106,31,.07)}}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;-webkit-font-smoothing:antialiased}
body{margin:0;min-height:100dvh;padding:0 env(safe-area-inset-right,0px) 0 env(safe-area-inset-left,0px);font:15px/1.5 "IBM Plex Sans",ui-sans-serif,system-ui,-apple-system,sans-serif;background:radial-gradient(1200px 420px at 12% -10%,var(--glow),transparent 55%),linear-gradient(180deg,var(--bg) 0%,var(--bg2) 100%);color:var(--fg);overscroll-behavior-y:contain}
.ptr{position:fixed;top:calc(env(safe-area-inset-top,0px) + 4.5rem);left:50%;z-index:10;display:flex;align-items:center;gap:8px;padding:8px 14px;border:1px solid var(--border);border-radius:999px;background:var(--card);color:var(--gold);font-size:12px;font-weight:600;letter-spacing:.04em;white-space:nowrap;transform:translate(-50%,-8px);opacity:0;pointer-events:none;transition:opacity .16s ease}
.ptr.is-visible{opacity:1}.ptr-ring{width:14px;height:14px;border:2px solid var(--gold-dim);border-top-color:var(--gold);border-radius:50%;flex-shrink:0}
.ptr.is-refreshing .ptr-ring{animation:ptr-spin .7s linear infinite}@keyframes ptr-spin{to{transform:rotate(360deg)}}
.topo{position:sticky;top:0;z-index:20;background:var(--bg);border-bottom:1px solid var(--border);padding-top:env(safe-area-inset-top,0px)}
.topo .container{max-width:860px;margin:0 auto;padding:0 20px;display:flex;justify-content:space-between;align-items:center;gap:1rem;min-height:3.9rem}
.brand{display:flex;align-items:center;gap:10px;min-width:0;color:inherit;text-decoration:none}
.brand img.mark{width:38px;height:38px;flex-shrink:0;object-fit:contain;display:block;background:transparent}
.brand .txt{min-width:0}
.brand .wm{display:block;font:700 17px/1.1 "Source Serif 4",Georgia,serif;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.brand small{display:block;margin-top:3px;font-size:12px;color:var(--muted);white-space:nowrap}
.filtro-issues{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;margin:8px 0 4px;font-size:13px;color:var(--muted)}
.lista li[hidden]{display:none!important}
.resolver{margin:4px 0 2px}.resolver>summary{cursor:pointer;color:var(--muted);font-size:12px}
.resolver-form{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:flex-end;margin:6px 0;font-size:13px;color:var(--muted)}
.resolver-form select,.resolver-form textarea,.resolver-form input{display:block;margin-top:4px;padding:4px 8px;border:1px solid var(--border);border-radius:6px;background:var(--bg2);color:var(--fg);font:inherit}
.resolver-form .nota{flex:1 1 260px}.resolver-form textarea{width:100%}
.resolver-form button{padding:6px 14px;border:1px solid var(--border);border-radius:6px;background:var(--bg2);color:var(--fg);font:inherit;cursor:pointer}
.flash.ok{border-color:var(--ok)}.flash.bad{border-color:var(--bad)}
.filtro-issues select{margin-left:6px;padding:4px 8px;border:1px solid var(--border);border-radius:6px;background:var(--bg2);color:var(--fg);font:inherit}
.stg{display:inline-block;margin-right:6px;padding:0 6px;border-radius:4px;background:#f0a070;color:#1a140b;font-weight:700;letter-spacing:.06em}
:root[data-tema="claro"] .stg{background:#a5501c;color:#fff}
@media (prefers-color-scheme:light){:root:not([data-tema="escuro"]) .stg{background:#a5501c;color:#fff}}
.btn-icone{display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;width:2.4rem;height:2.4rem;padding:0;border:1px solid var(--border);border-radius:999px;background:var(--card);color:var(--fg);cursor:pointer}
.btn-icone:hover{color:var(--gold);border-color:var(--gold)}
.btn-icone svg{display:block;width:1.15rem;height:1.15rem;shape-rendering:geometricPrecision}
.btn-icone,.brand{-webkit-appearance:none;appearance:none;-webkit-tap-highlight-color:transparent;box-shadow:none;filter:none}
.btn-icone .i-sol{display:none}:root[data-tema="claro"] .btn-icone .i-sol{display:block}:root[data-tema="claro"] .btn-icone .i-lua{display:none}
@media (prefers-color-scheme:light){:root:not([data-tema="escuro"]) .btn-icone .i-sol{display:block}:root:not([data-tema="escuro"]) .btn-icone .i-lua{display:none}}
a:focus-visible,button:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
main{max-width:860px;margin:0 auto;padding:22px 20px max(2.5rem,calc(env(safe-area-inset-bottom,0px) + 1.5rem))}
.titulo{margin:0 0 14px}
h1{font:700 clamp(24px,5vw,32px)/1.15 "Source Serif 4",Georgia,serif;margin:0 0 6px;letter-spacing:-.01em}
h2{margin:0 0 12px;font:600 11px "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--gold)}
.sub,.muted{color:var(--muted)}
.sub{margin:0;font-size:13px}
.mono{font-family:"IBM Plex Mono",ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px}
.card{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:16px 18px;margin:12px 0}
.destaque{border-color:var(--gold);box-shadow:inset 3px 0 0 var(--gold)}
.destaque .row{display:flex;justify-content:space-between;gap:1rem;align-items:center;flex-wrap:wrap}
.label{font:600 10.5px "IBM Plex Mono",ui-monospace,monospace;text-transform:uppercase;letter-spacing:.12em;color:var(--faint)}
.valor{font:600 19px/1.3 "Source Serif 4",Georgia,serif;margin:4px 0}
.status{font-size:14px}
.pill{display:inline-flex;align-items:center;gap:6px;padding:6px 14px;border-radius:999px;font-weight:600}
.pill.ok{background:var(--ok-dim);color:var(--ok)}.pill.bad{background:var(--bad-dim);color:var(--bad)}.pill.warn{background:var(--warn-dim);color:var(--warn)}
.pill::before{content:"";width:7px;height:7px;border-radius:50%;background:currentColor}
table{width:100%;border-collapse:collapse;font-size:14px}
th,td{text-align:left;padding:9px 6px;border-bottom:1px solid var(--bs);vertical-align:top}
tr:last-child td{border-bottom:0}
th{color:var(--faint);font:600 10.5px "IBM Plex Mono",ui-monospace,monospace;text-transform:uppercase;letter-spacing:.1em}
td:first-child{font-weight:500}
.det{color:var(--muted);word-break:break-word}
.ok{color:var(--ok);font-weight:600}
.bad{color:var(--bad);font-weight:600}
.warn{color:var(--warn);font-weight:600}
.na{color:var(--faint)}
.lista{margin:4px 0 0;padding-left:1.1rem}
.lista li{margin:4px 0}
.lista li::marker{color:var(--gold)}
.tag{display:inline-block;font:600 10.5px "IBM Plex Mono",ui-monospace,monospace;padding:2px 8px;border-radius:999px;background:var(--gold-dim);color:var(--gold);margin-right:4px;text-transform:uppercase;letter-spacing:.06em}
.flags strong{color:var(--gold)}
.grade{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}
footer{margin-top:20px;font-size:12px;color:var(--faint)}
@media (max-width:640px){
  .grade{display:block}
  .topo .container,main{padding-left:14px;padding-right:14px}
  .brand .wm{font-size:15px}
  thead{display:none}
  tbody tr{display:grid;grid-template-columns:1fr auto;gap:2px 10px;padding:10px 0;border-bottom:1px solid var(--bs)}
  tbody tr:last-child{border-bottom:0}
  tbody td{padding:0;border:0}
  tbody td.det{grid-column:1 / -1;font-size:13px}
}
.abas{display:flex;gap:4px;margin:0 0 16px;border-bottom:1px solid var(--border)}
.abas a{padding:10px 14px;margin-bottom:-1px;border-bottom:2px solid transparent;color:var(--muted);text-decoration:none;font-weight:600;font-size:14px}
.abas a:hover{color:var(--fg)}.abas a.on{color:var(--gold);border-bottom-color:var(--gold)}
.seg{display:inline-flex;gap:2px;padding:3px;margin:0 0 4px;border:1px solid var(--border);border-radius:999px;background:var(--card)}
.seg a{padding:6px 14px;border-radius:999px;color:var(--muted);text-decoration:none;font:600 12.5px "IBM Plex Mono",ui-monospace,monospace}
.seg a.on{background:var(--gold-dim);color:var(--gold)}
.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.kpi{font:700 26px/1.1 "Source Serif 4",Georgia,serif;margin-top:4px}
.ranking{margin:0;padding:0;list-style:none;counter-reset:r}
.ranking li{display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-bottom:1px solid var(--bs);counter-increment:r}
.ranking li:last-child{border-bottom:0}
.ranking li::before{content:counter(r);flex:0 0 1.6rem;font:700 18px/1.3 "Source Serif 4",Georgia,serif;color:var(--gold)}
.r-txt{flex:1;min-width:0}.r-txt a{color:var(--fg);text-decoration:none;font-weight:600;line-height:1.35}.r-txt a:hover{color:var(--gold)}
.r-meta{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin-top:5px;font-size:12px;color:var(--faint)}
.r-n{font:700 18px/1.3 "IBM Plex Mono",ui-monospace,monospace;color:var(--fg);font-variant-numeric:tabular-nums}
.barras{margin:0;padding:0;list-style:none}.barras li{margin:0 0 10px}
.b-topo{display:flex;justify-content:space-between;gap:8px;font-size:13.5px}.b-n{font-variant-numeric:tabular-nums;font-weight:600}.b-n small{color:var(--faint);font-weight:500}
.b-trilho{height:6px;margin-top:5px;border-radius:999px;background:var(--bs);overflow:hidden}.b-barra{height:100%;border-radius:999px;background:var(--gold)}
.grade3{grid-template-columns:repeat(3,1fr)}
.nota{font-size:12px;margin:6px 0 0}
.aviso{margin:14px 0 0;padding:12px 14px;border:1px dashed var(--border);border-radius:12px;font-size:12.5px;color:var(--muted)}
.aviso strong{color:var(--gold)}
@media (max-width:860px){.grade3{grid-template-columns:1fr 1fr}}
@media (max-width:640px){.kpis{grid-template-columns:1fr 1fr}.kpi{font-size:22px}.grade3{display:block}}
`;
