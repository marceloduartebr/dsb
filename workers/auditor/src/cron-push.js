// dsb-push's schedule (14:25 and 22:25 UTC, Monday to Friday) rides on this Worker's cron (Workers Free: 5 crons per account).
// PUSH_CRON is a service binding to dsb-push's named entrypoint CronAgenda, which runs exactly what dsb-push's
// own scheduled() used to run, with the same scheduledTime. Only the cron calls this; nothing in the panel does.

export async function dispararCronPush(env, scheduledTime) {
  if (!env || !env.PUSH_CRON || typeof env.PUSH_CRON.tick !== 'function') {
    console.log(JSON.stringify({ evento: 'cron_push_sem_binding' }));
    return { pulado: 'sem_binding' };
  }
  try {
    const r = await env.PUSH_CRON.tick(Number(scheduledTime));
    console.log(JSON.stringify({ evento: 'cron_push', programado: new Date(Number(scheduledTime)).toISOString(), ok: Boolean(r && r.ok) }));
    return { ok: Boolean(r && r.ok), resultado: r };
  } catch (e) {
    console.log(JSON.stringify({ evento: 'cron_push_erro', msg: String(e && e.message).slice(0, 200) }));
    return { erro: true };
  }
}
