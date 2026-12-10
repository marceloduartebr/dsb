import { OFFSET_BRT_MIN, SLOTS_BRT, TICK_AUDITOR, TICK_PUSH } from './constantes.js';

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
 * What a tick of the shared cron is for (UTC, see TICK_AUDITOR / TICK_PUSH in constantes.js). auditor: the queue
 * push trigger runs, and the audit if it is a slot. push: dsb-push's schedule. Anything else: null.
 */
export function papelDoTick(scheduledTime) {
  const d = new Date(Number(scheduledTime));
  const min = d.getUTCMinutes();
  const hora = d.getUTCHours();
  if (TICK_AUDITOR.minutos.includes(min) && hora >= TICK_AUDITOR.horaDe && hora <= TICK_AUDITOR.horaAte) return 'auditor';
  if (min === TICK_PUSH.minuto && TICK_PUSH.horas.includes(hora) && TICK_PUSH.dias.includes(d.getUTCDay())) return 'push';
  return null;
}
