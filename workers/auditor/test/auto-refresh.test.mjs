import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderPainel } from '../src/painel.js';

const R = { em: '2026-11-10T22:15:00Z', dataBrt: '2026-11-10', horaBrt: '19:15', slot: '19:15', ok: true, problemas: [], flags: {} };

const autoJs = (html) => [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).find((s) => s.includes('dsb-auditor-auto'));

/** Runs the auto refresh script against a tiny fake page; returns hooks to drive it. */
function montar({ salvo = null, url = 'https://x/panel', ocupado = false, resposta = { ok: true, tipo: 'text/html', corpo: '<select id="auto-refresh">' } } = {}) {
  const store = new Map(salvo == null ? [] : [['dsb-auditor-auto', salvo]]);
  const sess = new Map();
  let agora = 1_000_000;
  const intervals = [];
  const ouvintes = {};
  const sel = { value: '0', blur() {}, addEventListener: (t, f) => (ouvintes[`sel:${t}`] = f) };
  const nota = { textContent: '', title: '', setAttribute() {}, removeAttribute() {} };
  const ida = { reload: 0, replace: null, pedidos: [] };
  const loc = { href: url, replace: (u) => { ida.reload++; ida.replace = u; } };
  const campos = [];
  const doc = {
    hidden: false,
    activeElement: null,
    getElementById: (id) => (id === 'auto-refresh' ? sel : id === 'auto-next' ? nota : null),
    querySelectorAll: (q) => (q.includes('form') ? campos : []),
    querySelector: (q) => (ocupado && q.includes('details.resolver[open]') ? {} : null),
    addEventListener: (t, f) => (ouvintes[`doc:${t}`] = f),
  };
  const DateF = { now: () => agora };
  const fn = new Function('document', 'localStorage', 'sessionStorage', 'location', 'navigator', 'Date', 'setInterval', 'requestAnimationFrame', 'scrollTo', 'window', 'URL', 'history', 'setTimeout', 'addEventListener', 'fetch', autoJs(renderPainel(R)));
  fn(doc,
    { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, v) },
    { getItem: (k) => (sess.has(k) ? sess.get(k) : null), setItem: (k, v) => sess.set(k, v), removeItem: (k) => sess.delete(k) },
    loc, { onLine: true }, DateF, (f) => intervals.push(f), (f) => f(), () => {}, { scrollY: 0 }, URL, { replaceState() {} }, () => {}, () => {}, (u) => {
      ida.pedidos.push(u);
      if (resposta === 'rede') return Promise.reject(new TypeError('offline'));
      return Promise.resolve({ ok: resposta.ok, headers: { get: () => resposta.tipo }, text: async () => resposta.corpo });
    });
  return {
    sel, nota, ida, store, doc, campos,
    async passa(ms) { agora += ms; intervals.forEach((f) => f()); for (let i = 0; i < 5; i++) await Promise.resolve(); },
    muda(v) { sel.value = v; ouvintes['sel:change'](); },
  };
}

test('auto refresh: control on the panel, off by default', async () => {
  const html = renderPainel(R, { rodarAgora: true });
  assert.match(html, /<div class="run-row"><form method="post" action="\/panel" class="rodar">[\s\S]*?<\/form><div class="auto"><span class="muted" id="auto-next" aria-live="off"><\/span><select id="auto-refresh" aria-label="Auto refresh" title="Auto refresh"><option value="0">Auto off<\/option><option value="1">Auto 1 min<\/option><option value="5">Auto 5 min<\/option><option value="15">Auto 15 min<\/option><\/select><\/div><\/div>/);
  assert.match(renderPainel(null), /<div class="run-row"><div class="auto">/);
  assert.match(renderPainel(R), /<div class="run-row"><div class="auto">/);
  const p = montar();
  assert.equal(p.sel.value, '0');
  await p.passa(60 * 60_000);
  assert.equal(p.ida.reload, 0);
});

test('auto refresh: the saved choice reloads the page when due, and is remembered on change', async () => {
  const p = montar({ salvo: '5' });
  assert.equal(p.sel.value, '5');
  await p.passa(4 * 60_000);
  assert.equal(p.ida.reload, 0);
  assert.match(p.nota.textContent, /^1:00$/);
  assert.equal(p.nota.title, 'Next refresh in 1:00');
  await p.passa(60_000);
  assert.equal(p.ida.reload, 1);
  const q = montar();
  q.muda('1');
  assert.equal(q.store.get('dsb-auditor-auto'), '1');
  await q.passa(60_000);
  assert.equal(q.ida.reload, 1);
});

test('auto refresh: waits while the page is hidden or in use, drops one-off flash parameters', async () => {
  const p = montar({ salvo: '1' });
  p.doc.hidden = true;
  await p.passa(5 * 60_000);
  assert.equal(p.ida.reload, 0);
  const q = montar({ salvo: '1', ocupado: true });
  await q.passa(5 * 60_000);
  assert.equal(q.ida.reload, 0);
  assert.equal(q.nota.textContent, 'paused');
  const r = montar({ salvo: '1', url: 'https://x/audit?ok=Saved&sev=error#areas' });
  await r.passa(60_000);
  assert.equal(r.ida.replace, 'https://x/audit?sev=error&auto=1');
  assert.equal(r.nota.textContent, '…');
  assert.deepEqual(r.ida.pedidos, ['https://x/audit?sev=error&auto=1']);
  const e = montar({ salvo: '1' });
  e.campos.push({ type: 'number', tagName: 'INPUT', value: '4', defaultValue: '3' });
  await e.passa(60_000);
  assert.equal(e.ida.reload, 0);
  assert.equal(e.nota.textContent, 'paused');
  e.campos[0].value = '3'; // edit undone: refresh resumes
  await e.passa(15_000);
  assert.equal(e.ida.reload, 1);
  // a Resolve select with no option marked selected shows its first option: not an edit
  const sel = (idx, def) => ({ tagName: 'SELECT', type: 'select-one', selectedIndex: idx, options: [{ defaultSelected: def === 0 }, { defaultSelected: def === 1 }] });
  const f = montar({ salvo: '1' });
  f.campos.push(sel(0, -1));
  await f.passa(60_000);
  assert.equal(f.ida.reload, 1);
  const g = montar({ salvo: '1' });
  g.campos.push(sel(1, -1));
  await g.passa(60_000);
  assert.equal(g.ida.reload, 0);
});

test('auto refresh: a failed check keeps the page and retries in 1 min', async () => {
  for (const resposta of ['rede', { ok: false, tipo: 'text/html', corpo: '' }, { ok: true, tipo: 'application/json', corpo: '{}' }, { ok: true, tipo: 'text/html', corpo: 'Audit unavailable.' }]) {
    const p = montar({ salvo: '1', resposta });
    await p.passa(60_000);
    assert.equal(p.ida.reload, 0);
    assert.equal(p.nota.textContent, 'retry');
    assert.equal(p.ida.pedidos.length, 1);
    await p.passa(60_000);
    assert.equal(p.ida.pedidos.length, 2);
  }
});
