import assert from 'node:assert/strict';
import test from 'node:test';
import { papelDoTick } from '../src/horario.js';
import { CRON } from '../src/constantes.js';
import { readFileSync } from 'node:fs';
import worker from '../src/index.js';

// Every tick of "15,25,30,50 10-22 * * *" over one week (Mon 2026-12-07 .. Sun 2026-12-13).
function ticksDaSemana() {
  const out = [];
  for (let d = 7; d <= 13; d++) {
    for (let h = 10; h <= 22; h++) {
      for (const m of [15, 25, 30, 50]) out.push(Date.UTC(2026, 11, d, h, m));
    }
  }
  return out;
}

// Reference: does a UTC instant match a 5-field cron of plain lists/ranges? Weekdays here use JS numbering
// (0 = Sunday), so '1-5' means Monday to Friday, the intended dsb-push days.
function casa(cron, t) {
  const [mi, ho, , , dw] = cron.split(' ');
  const d = new Date(t);
  const em = (campo, v) => campo === '*' || campo.split(',').some((p) => {
    const [a, b] = p.split('-').map(Number);
    return b === undefined ? v === a : v >= a && v <= b;
  });
  return em(mi, d.getUTCMinutes()) && em(ho, d.getUTCHours()) && em(dw, d.getUTCDay());
}

test('papelDoTick: the shared cron reproduces both old crons exactly', () => {
  for (const t of ticksDaSemana()) {
    const esperado = casa('15,30,50 10-21 * * *', t) ? 'auditor' : casa('25 14,22 * * 1-5', t) ? 'push' : null;
    assert.equal(papelDoTick(t), esperado, new Date(t).toISOString());
  }
  // Spot checks
  assert.equal(papelDoTick(Date.UTC(2026, 11, 10, 14, 25)), 'push'); // Thu 11:25 BRT
  assert.equal(papelDoTick(Date.UTC(2026, 11, 10, 22, 25)), 'push'); // Thu 19:25 BRT
  assert.equal(papelDoTick(Date.UTC(2026, 11, 12, 14, 25)), null); // Saturday
  assert.equal(papelDoTick(Date.UTC(2026, 11, 10, 15, 25)), null);
  assert.equal(papelDoTick(Date.UTC(2026, 11, 10, 22, 15)), null);
  assert.equal(papelDoTick(Date.UTC(2026, 11, 13, 10, 50)), 'auditor'); // Sunday still audits
});

function envFalso() {
  const chamadas = { push: [], fila: 0 };
  return {
    chamadas,
    env: {
      PUSH_CRON: { tick: async (t) => { chamadas.push.push(t); return { ok: true }; } },
      FILA: { fetch: async () => { chamadas.fila++; return new Response('{}'); } },
      FILA_INTERNO_TOKEN: 'x'.repeat(32),
    },
  };
}

async function rodar(env, t) {
  const pend = [];
  await worker.scheduled({ scheduledTime: t, cron: '15,25,30,50 10-22 * * *' }, env, { waitUntil: (p) => pend.push(p) });
  await Promise.all(pend);
}

test('scheduled: push ticks call dsb-push with the scheduled time and nothing else', async () => {
  const { env, chamadas } = envFalso();
  const t = Date.UTC(2026, 11, 10, 22, 25);
  await rodar(env, t);
  assert.deepEqual(chamadas.push, [t]);
  assert.equal(chamadas.fila, 0);
});

test('scheduled: extra ticks (:25 off-schedule, 22h) do nothing', async () => {
  const { env, chamadas } = envFalso();
  for (const t of [Date.UTC(2026, 11, 10, 11, 25), Date.UTC(2026, 11, 12, 14, 25), Date.UTC(2026, 11, 10, 22, 30)]) await rodar(env, t);
  assert.deepEqual(chamadas.push, []);
  assert.equal(chamadas.fila, 0);
});

test('scheduled: auditor ticks keep the queue trigger and never call dsb-push', async () => {
  const { env, chamadas } = envFalso();
  await rodar(env, Date.UTC(2026, 11, 10, 11, 30)); // not an audit slot: queue trigger only
  assert.deepEqual(chamadas.push, []);
  assert.equal(chamadas.fila, 1);
});

test('CRON matches wrangler.jsonc and covers every tick papelDoTick uses', () => {
  const texto = readFileSync(new URL('../wrangler.jsonc', import.meta.url), 'utf8');
  assert.ok(texto.includes(`"crons": ["${CRON}"]`));
  for (let d = 7; d <= 13; d++) {
    for (let h = 0; h < 24; h++) {
      for (let m = 0; m < 60; m++) {
        const t = Date.UTC(2026, 11, d, h, m);
        if (papelDoTick(t)) assert.ok(casa(CRON, t), new Date(t).toISOString());
      }
    }
  }
});
