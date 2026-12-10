import { WorkerEntrypoint } from 'cloudflare:workers';
import { AgendaPush } from './agenda.js';
import { tickDoCron } from './cron.js';
import { tratarPedido } from './pedido.js';

export { AgendaPush };

/**
 * Named entrypoint reachable only through a service binding (dsb-auditor's PUSH_CRON), never from the internet.
 * dsb-auditor's cron calls tick(scheduledTime) on its 14:25 and 22:25 UTC weekday ticks.
 */
export class CronAgenda extends WorkerEntrypoint {
  async tick(scheduledTime) {
    const t = Number(scheduledTime);
    if (!Number.isFinite(t)) throw new TypeError('scheduledTime inválido');
    await tickDoCron(this.env, t);
    return { ok: true };
  }
}

export default {
  async fetch(request, env) {
    return tratarPedido(request, env, env.SCHEDULE.getByName('agenda'));
  },

  // Kept so a cron added back to this Worker (rollback) still works the same way.
  async scheduled(controller, env, ctx) {
    ctx.waitUntil(tickDoCron(env, controller.scheduledTime));
  },
};
