/**
 * The Audit panel's areas (Marcelo, 2026-12-09): every finding shows once, under one area, with one state.
 * Red (problem) = an error/critical item: counted in the header and sent to the phone. Yellow (warning) = shown only.
 * dsb-api issues are placed by stage; the auditor's own checks (blog pages, live covers, approved cover links,
 * dark square, push) join the same areas. A cover is required only on approved posts: dsb-api owns "missing"
 * (warning during the grace period, then error); the auditor adds "broken link" and "dark square".
 */
export const AREAS = [
  { id: 'blog', nome: 'Blog', stages: ['blog'] },
  { id: 'covers', nome: 'Covers', stages: ['cover'] },
  { id: 'linkedin', nome: 'LinkedIn', stages: ['linkedin'] },
  { id: 'x', nome: 'X', stages: ['x'] },
  { id: 'curation', nome: 'Curation & approval', stages: ['curation', 'review', 'approval'] },
  { id: 'jobs', nome: 'Jobs & API', stages: ['job', 'load', 'api'] },
  { id: 'push', nome: 'Push', stages: [] },
];

const sevOf = (s) => (s === 'error' || s === 'critical' ? 'bad' : s === 'warning' ? 'warn' : 'info');
const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** Business days behind from a lag summary ("LinkedIn 3 business days behind (…)"). */
export function diasAtras(summary) {
  const m = /(\d+) business days? behind/.exec(String(summary || ''));
  return m ? Number(m[1]) : null;
}

function areaDoStage(stage) {
  return (AREAS.find((a) => a.stages.includes(stage)) || AREAS.find((a) => a.id === 'jobs')).id;
}

/** Areas with their items, state and one-line summary. Pure: reads the run (and its live issues). */
export function montarAreas(r) {
  const itens = Object.fromEntries(AREAS.map((a) => [a.id, []]));
  const add = (area, sev, texto, extra = {}) => itens[area].push({ sev, texto, ...extra });
  const n = r.notion || {};
  const apiOk = !!(n.ativo && n.ok);
  const issues = apiOk ? n.issues || [] : [];

  // Blog: today's briefings live in PT/ES/EN with a working cover.
  const blog = r.blog || {};
  if (blog.ok === false && blog.erro) add('blog', 'bad', `Catalog unavailable (${blog.status ?? blog.erro})`, { chave: 'blog:catalog' });
  for (const i of blog.itens || []) {
    const pg = i.paginas || {};
    if (pg.pt !== 200 || pg.es !== 200 || pg.en !== 200) add('blog', 'bad', `${i.slug}: PT ${pg.pt} / ES ${pg.es} / EN ${pg.en}`, { chave: `blog:${i.slug}:pages` });
    if (i.capa && !i.capa.ok) add('blog', 'bad', `${i.slug}: live cover ${i.capa.motivo || 'failed'}`, { chave: `blog:${i.slug}:cover` });
  }
  const gh = r.github || {};
  if (gh.ok === false) add('blog', 'warn', `Could not read the blog commits: ${gh.erro || 'failed'}`);

  // Covers: one line per approved post. dsb-api's missing_cover issue wins over the auditor's own finding.
  const comIssue = new Set(issues.filter((i) => i.stage === 'cover' && i.post_id != null).map((i) => String(i.post_id)));
  for (const c of apiOk ? n.semCapa || [] : []) {
    if (comIssue.has(String(c.id))) continue;
    // No open dsb-api cover issue (e.g. it was ignored): the auditor still reports the approved post.
    const que = c.motivo === 'sem_capa' ? 'no cover' : `cover link ${c.motivo || 'failed'}${c.http ? ` (HTTP ${c.http})` : ''}`;
    add('covers', 'bad', `${String(c.topic || c.id).slice(0, 80)}: ${que}`, { postId: c.id, chave: `covers:${c.id}` });
  }
  for (const q of (r.quadrado && r.quadrado.positivas) || []) {
    add('covers', 'bad', `Dark square behind the shield: ${q.origem === 'fila' ? String(q.topic || q.id || '').slice(0, 80) : q.slug}`);
  }

  // Push: dsb-push health and the blog's push-event Action.
  if (r.push && !r.push.ok) add('push', 'bad', 'dsb-push /health failed');
  const pe = gh.pushEvento;
  if (pe && pe.conclusao === 'failure') add('push', 'bad', `Push-event Action failed (${pe.sha})`, { chave: 'push:event' });

  // Curation: nothing added by the first check of the day.
  if (apiOk && r.slot === '07:50' && n.novosHoje && n.novosHoje.total === 0) add('curation', 'bad', 'Nothing added today by 07:50');
  if (n.ativo && !n.ok) add('jobs', 'bad', `Could not read dsb-api: ${n.erro || 'error'}`, { chave: 'jobs:dsb-api-read' });

  for (const i of issues) {
    const sev = sevOf(i.severity);
    if (sev === 'info') continue;
    add(areaDoStage(i.stage), sev, String(i.summary || ''), { issue: i });
  }

  return AREAS.map((a) => {
    const lista = itens[a.id];
    const nBad = lista.filter((x) => x.sev === 'bad').length;
    const nWarn = lista.filter((x) => x.sev === 'warn').length;
    // Without dsb-api data the API areas show "No data"; Jobs keeps its red line when the read failed.
    const semDados = !apiOk && !['blog', 'push'].includes(a.id) && !(a.id === 'jobs' && n.ativo);
    const estado = nBad ? 'bad' : nWarn ? 'warn' : semDados ? 'na' : 'ok';
    return { ...a, estado, itens: lista, resumo: resumoArea(a.id, lista, r, { nBad, nWarn, semDados }) };
  });
}

function resumoArea(id, lista, r, { nBad, nWarn, semDados }) {
  const n = r.notion || {};
  const blog = r.blog || {};
  const contagem = () => [nBad ? plural(nBad, 'problem') : '', nWarn ? plural(nWarn, 'warning') : ''].filter(Boolean).join(', ');
  if (semDados) return n.ativo ? 'dsb-api unavailable' : 'No dsb-api source';
  if (id === 'linkedin' || id === 'x') {
    const lag = lista.filter((x) => x.issue && x.issue.kind === 'channel_overdue');
    const outros = lista.length - lag.length;
    if (!lista.length) return 'Up to date with the blog';
    const partes = [];
    if (lag.length) {
      const dias = lag.map((x) => diasAtras(x.issue.summary)).filter((d) => d != null);
      partes.push(`${plural(lag.length, 'post')} behind the blog${dias.length ? `, oldest ${plural(Math.max(...dias), 'business day')}` : ''}`);
    }
    if (outros) partes.push(plural(outros, 'other issue'));
    return `${partes.join(' · ')} (${contagem()})`;
  }
  if (lista.length) return contagem();
  if (id === 'blog') return blog.ok === false ? 'Catalog unavailable' : `${plural(blog.total ?? 0, 'briefing')} today · PT/ES/EN pages and covers OK`;
  if (id === 'covers') {
    const q = r.quadrado || {};
    return `Every approved post has a cover · ${plural((n.fila && n.fila.capasChecadas) || 0, 'cover')} checked${q.ativo ? ` · ${q.checadas ?? 0} checked for the dark square` : ''}`;
  }
  if (id === 'curation') return `${n.novosHoje?.total ?? 0} added today (${n.novosHoje?.aindaNovo ?? 0} still new) · ${n.fila?.total ?? 0} in the queue`;
  if (id === 'jobs') return 'No failed or stuck jobs';
  if (id === 'push') {
    const pe = (r.github || {}).pushEvento;
    return `dsb-push healthy${pe ? ` · push-event Action ${pe.conclusao || pe.status || '?'}` : ''}`;
  }
  return 'OK';
}

/** Problems (red) as "Area: text", for the header count and the phone alert. */
export function problemasDasAreas(areas) {
  return areas.flatMap((a) => a.itens.filter((x) => x.sev === 'bad').map((x) => `${a.nome}: ${x.texto}`));
}

/**
 * Problems the auditor's phone alert sends: its own findings only. Issue-backed problems are pushed by dsb-api
 * itself the moment they turn red (Marcelo, 2026-12-09), so the alert never repeats them.
 */
export function problemasProprios(areas) {
  return areas.flatMap((a) => a.itens.filter((x) => x.sev === 'bad' && !x.issue).map((x) => `${a.nome}: ${x.texto}`));
}

/** One stable key per own finding (its text, or a fixed key where the text carries a changing error). */
export function chavesProprias(areas) {
  return areas.flatMap((a) => a.itens.filter((x) => x.sev === 'bad' && !x.issue).map((x) => x.chave || `${a.id}:${x.texto}`));
}

/** Warnings (yellow) as "Area: text". */
export function alertasDasAreas(areas) {
  return areas.flatMap((a) => a.itens.filter((x) => x.sev === 'warn').map((x) => `${a.nome}: ${x.texto}`));
}
