/** Auditor DSB: só leitura. Nunca publica, nunca muda Notion, nunca faz fan-out de push. */
export const SITE = 'https://dsb.duarte.top';
export const CAPAS_HOST = 'covers.duarte.top';
export const REPO = 'marceloduartebr/dsb';
export const UA = 'DSB-Auditor/1.0';

/** Audit times (America/Sao_Paulo, fixed UTC−3), every day since 2026-12-09 (Marcelo). */
export const SLOTS_BRT = ['07:50', '08:15', '09:15', '09:50', '17:50', '18:15'];
/**
 * One cron for two jobs (Workers Free: 5 crons per account). CRON is the only trigger; papelDoTick (horario.js)
 * sorts its ticks with the lists below, all in UTC:
 * - auditor: minutes TICK_AUDITOR.minutos, hours horaDe..horaAte, every day (the old "15,30,50 10-21 * * *").
 * - push: minute TICK_PUSH.minuto, hours TICK_PUSH.horas, Monday to Friday (dsb-push's 11:25 and 19:25 BRT),
 *   handed to dsb-push through the PUSH_CRON binding. Days are JS getUTCDay() numbers (0 = Sunday). Note that
 *   Cloudflare's cron numbers weekdays 1 = Sunday, so dsb-push's old "25 14,22 * * 1-5" fired Sunday to Thursday.
 * Every other tick of CRON exits without doing anything. Keep CRON in step with wrangler.jsonc.
 */
export const CRON = '15,25,30,50 10-22 * * *';
export const TICK_AUDITOR = { minutos: [15, 30, 50], horaDe: 10, horaAte: 21 };
export const TICK_PUSH = { minuto: 25, horas: [14, 22], dias: [1, 2, 3, 4, 5] };
export const OFFSET_BRT_MIN = -180;

/** Orçamento de subrequests externas (Workers Free = 50 por invocação). */
export const TETO_SLUGS_BLOG = 5; // 5 x (3 páginas + 1 md + 1 capa) = 25
export const TETO_CAPAS_FILA = 12;
export const ORCAMENTO = 45;
export const TIMEOUT_MS = 8000;

export const HISTORICO_MAX = 30;
