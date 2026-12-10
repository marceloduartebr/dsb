import { logEvento } from './log.js';

/**
 * The cron tick of the schedule. dsb-push has no cron trigger of its own any more (Workers Free allows 5 per
 * account): dsb-auditor's cron calls this at 14:25 and 22:25 UTC on weekdays through the CronAgenda entrypoint
 * (src/index.js), passing the tick's scheduledTime, so the window and the dedupe work exactly as before.
 */
export function tickDoCron(env, scheduledTime) {
  const programado = new Date(scheduledTime).toISOString();
  logEvento('cron', { programado });
  return env.SCHEDULE.getByName('agenda').tick({ origem: 'cron', programado });
}
