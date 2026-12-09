import { toEnglish } from './i18n.js';
import { montarAreas, problemasDasAreas, alertasDasAreas, problemasProprios, chavesProprias } from './areas.js';
/** Problems (red): every error/critical item of the areas, as "Area: text". Pure. */
export function calcularProblemas(r) {
  return problemasDasAreas(montarAreas(r));
}

/** Warnings (yellow): shown on the panel only, no phone alert, "all clear" stays. Pure. */
export function calcularAlertas(r) {
  return alertasDasAreas(montarAreas(r));
}

/** Monta o alerta (texto livre curto). null = nada a enviar. */
/** Phone alerts in English: the problem line goes through the panel's English map (anchored on <li>). */
function problemaEn(p) {
  return toEnglish(`<li>${p}</li>`).replace(/^<li>/, '').replace(/<\/li>$/, '');
}

export function montarAlerta(r, env = {}) {
  // Own findings only: dsb-api pushes its red issues itself when they turn red.
  const proprios = problemasProprios(montarAreas(r));
  const n = proprios.length;
  if (n > 0) {
    const linhas = proprios.slice(0, 4).map((p) => `• ${problemaEn(p)}`);
    if (n > 4) linhas.push(`• +${n - 4} more`);
    return { titulo: `DSB: ${n} problem(s) at ${r.horaBrt}`, texto: linhas.join('\n').slice(0, 400) };
  }
  if (r.slot === '18:15' && env.ALERTA_OK_DIARIO === 'on' && !(r.problemas || []).length) {
    const pub = r.blog ? r.blog.total : 0;
    const na = (r.alertas || []).length;
    return { titulo: 'DSB: all clear today', texto: `${pub} briefing(s) on the blog; covers and pages OK.${na ? ` ${na} warning(s) open in Audit.` : ''}` };
  }
  return null;
}

function assinatura(alerta) {
  return `${alerta.titulo.replace(/ (às|at) \d\d:\d\d$/, '')}|${alerta.texto}`;
}

/**
 * Canal de alerta: POST /admin/alerta do dsb-push via Service Binding, com ALERTA_TOKEN.
 * Desligado por padrão (ALERTAS != 'on'). Destinos não saem daqui: a allowlist fica no dsb-push.
 * Não repete o mesmo conjunto de problemas no mesmo dia (KV `alerta:ultimo`).
 */
export async function enviarAlertas(env, r) {
  const alerta = montarAlerta(r, env);
  if (env.ALERTAS !== 'on') return { enviado: false, motivo: 'alertas_off', problemas: (r.problemas || []).length };
  if (!alerta) return { enviado: false, motivo: (r.problemas || []).length ? 'so_issues' : 'sem_problemas' }; // so_issues: dsb-api pushes those
  if (!env.PUSH_AGENDA || typeof env.PUSH_AGENDA.fetch !== 'function') return { enviado: false, motivo: 'sem_binding' };
  if (!env.ALERTA_TOKEN) return { enviado: false, motivo: 'sem_token' };
  // Repeat key: the own findings themselves (fixed keys where the text carries a changing error message).
  const sig = (r.problemas || []).length ? `own|${chavesProprias(montarAreas(r)).sort().join('|')}` : assinatura(alerta);
  const kv = env.DSB_AUDITOR;
  if (kv && r.slot !== 'manual') { // 'manual' = POST /rodar (bearer); the panel's Run now is slot 'panel' and keeps this check
    try {
      const ult = await kv.get('alerta:ultimo', 'json');
      if (ult && ult.data === r.dataBrt && ult.sig === sig) return { enviado: false, motivo: 'repetido' };
    } catch {
      /* segue */
    }
  }
  let res;
  try {
    res = await env.PUSH_AGENDA.fetch('https://dsb-push/admin/alerta', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.ALERTA_TOKEN}`, 'content-type': 'application/json' },
      body: JSON.stringify(alerta),
    });
  } catch {
    return { enviado: false, motivo: 'rede' };
  }
  let j = null;
  try {
    j = await res.json();
  } catch {
    j = null;
  }
  const enviado = !!(res.ok && j && j.enviados > 0);
  if (enviado && kv) await kv.put('alerta:ultimo', JSON.stringify({ data: r.dataBrt, sig, em: r.em, slot: r.slot, titulo: alerta.titulo, tipo: (r.problemas || []).length ? 'problema' : 'ok_diario' }));
  return { enviado, http: res.status, enviados: j ? j.enviados ?? 0 : 0, destinos: j && Array.isArray(j.destinos) ? j.destinos : [] };
}
