import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tickDoCron } from '../src/cron.js';

test('tickDoCron chama o tick do DO "agenda" com origem cron e o horário agendado', async () => {
  const chamadas = [];
  const env = {
    SCHEDULE: {
      getByName(nome) {
        return { tick: async (pedido) => { chamadas.push({ nome, pedido }); return { ok: true }; } };
      },
    },
  };
  const t = Date.parse('2026-12-10T14:25:00Z');
  await tickDoCron(env, t);
  assert.deepEqual(chamadas, [{ nome: 'agenda', pedido: { origem: 'cron', programado: '2026-12-10T14:25:00.000Z' } }]);
});
