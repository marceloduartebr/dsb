import { OFFSET_BRT_MIN, SLOTS_BRT } from './constantes.js';

/** Converte um instante UTC para { data: 'AAAA-MM-DD', hhmm: 'HH:MM', diaSemana: 0-6 } em Brasília (UTC−3 fixo). */
export function emBrasilia(instante) {
  const ms = (instante instanceof Date ? instante.getTime() : Number(instante)) + OFFSET_BRT_MIN * 60000;
  const d = new Date(ms);
  const p = (n) => String(n).padStart(2, '0');
  return {
    data: `${d.getUTCFullYear()}-${p(d.getUTCMonth() + 1)}-${p(d.getUTCDate())}`,
    hhmm: `${p(d.getUTCHours())}:${p(d.getUTCMinutes())}`,
    diaSemana: d.getUTCDay(),
  };
}

/** Audit slot of a cron tick, or null when the tick is not one of the times (exits without network). Every day. */
export function slotDoTick(scheduledTime) {
  const b = emBrasilia(scheduledTime);
  return SLOTS_BRT.includes(b.hhmm) ? b.hhmm : null;
}

export function inicioDoDiaBrt(data) {
  return `${data}T00:00:00-03:00`;
}

/**
 * What a tick of the shared cron is for. auditor: one of "15,30,50 10-21 * * *" (the queue push trigger runs,
 * and the audit if it is a slot). push: one of "25 14,22 * * 1-5" (dsb-push's schedule). Anything else: null.
 * All in UTC, like the cron itself.
 */
export function papelDoTick(scheduledTime) {
  const d = new Date(Number(scheduledTime));
  const min = d.getUTCMinutes();
  const hora = d.getUTCHours();
  const dia = d.getUTCDay();
  if ([15, 30, 50].includes(min) && hora >= 10 && hora <= 21) return 'auditor';
  if (min === 25 && (hora === 14 || hora === 22) && dia >= 1 && dia <= 5) return 'push';
  return null;
}
