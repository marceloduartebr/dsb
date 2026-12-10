/** Auditor DSB: só leitura. Nunca publica, nunca muda Notion, nunca faz fan-out de push. */
export const SITE = 'https://dsb.duarte.top';
export const CAPAS_HOST = 'covers.duarte.top';
export const REPO = 'marceloduartebr/dsb';
export const UA = 'DSB-Auditor/1.0';

/** Audit times (America/Sao_Paulo, fixed UTC−3), every day since 2026-12-09 (Marcelo). */
export const SLOTS_BRT = ['07:50', '08:15', '09:15', '09:50', '17:50', '18:15'];
/**
 * One cron for two jobs (Workers Free: 5 crons per account). The auditor's own ticks are still
 * "15,30,50 10-21 * * *" (CRON_AUDITOR); dsb-push's schedule "25 14,22 * * 1-5" (CRON_PUSH) rides along and is
 * handed to dsb-push through the PUSH_CRON binding. Every other tick of CRON exits without doing anything.
 */
export const CRON = '15,25,30,50 10-22 * * *';
export const CRON_AUDITOR = '15,30,50 10-21 * * *';
export const CRON_PUSH = '25 14,22 * * 1-5';
export const OFFSET_BRT_MIN = -180;

/** Orçamento de subrequests externas (Workers Free = 50 por invocação). */
export const TETO_SLUGS_BLOG = 5; // 5 x (3 páginas + 1 md + 1 capa) = 25
export const TETO_CAPAS_FILA = 12;
export const ORCAMENTO = 45;
export const TIMEOUT_MS = 8000;

export const HISTORICO_MAX = 30;
