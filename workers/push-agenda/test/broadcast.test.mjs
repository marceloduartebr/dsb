import assert from 'node:assert/strict';
import test from 'node:test';
import { banco } from './util-banco.mjs';
import {
  BATCH, BROADCAST_TAG, activeBroadcast, broadcastPass, cancelBroadcast, createBroadcastSchema, deviceOf, recentBroadcasts,
  serviceOf, startBroadcast, startPurge, startCleanup, followsNothing, removeSubscriber, subscriberView, subscribersPage, validateMessage, markOwned, ownedPrefixes
} from '../src/broadcast.js';
import { tratarPedido } from '../src/pedido.js';

const ON = { PUSH_SEND: 'on' };
const TOKEN = 'broadcast-token-with-at-least-24-chars';

function kv(n) {
  const m = new Map();
  for (let i = 0; i < n; i++) {
    m.set(`sub:${String(i).padStart(64, '0')}`, JSON.stringify({ endpoint: i % 2 ? `https://fcm.googleapis.com/fcm/send/${i}` : `https://web.push.apple.com/Q${i}`, keys: { p256dh: 'p', auth: 'a' }, topicos: ['edicao'], tipos: ['incidente'], regioes: ['br'], criado: '2026-11-0' + ((i % 9) + 1) + 'T10:00:00.000Z', ua: i % 2 ? 'Mozilla/5.0 (Windows NT 10.0) Chrome/131.0 Safari/537.36' : 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) Safari/604.1' }));
  }
  const keys = () => [...m.keys()].sort();
  return {
    m,
    async get(k) { return m.has(k) ? m.get(k) : null; },
    async delete(k) { m.delete(k); },
    async list({ prefix = '', cursor, limit = 1000 } = {}) {
      const all = keys().filter((k) => k.startsWith(prefix));
      // Opaque cursor like KV's: resumes after the last key returned, so deletes do not skip anyone.
      const rest = cursor ? all.filter((x) => x > cursor) : all;
      const slice = rest.slice(0, limit);
      const complete = slice.length >= rest.length;
      return { keys: slice.map((name) => ({ name })), list_complete: complete, cursor: complete ? '' : slice.at(-1) };
    }
  };
}

function db() {
  const d = banco();
  createBroadcastSchema(d);
  return d;
}

test('message: title 80, text 400, link only on dsb.duarte.top, broadcast tag', () => {
  assert.deepEqual(validateMessage({ title: 'Urgent', body: 'Read this', url: '/briefings/x' }).payload, { titulo: 'Urgent', texto: 'Read this', url: 'https://dsb.duarte.top/briefings/x', tag: BROADCAST_TAG });
  assert.equal(validateMessage({ title: 'x'.repeat(81), body: 'b' }).erro, 'title');
  assert.equal(validateMessage({ title: 't', body: '' }).erro, 'body_text');
  assert.equal(validateMessage({ title: 't', body: 'b', url: 'https://evil.example/' }).erro, 'url');
  assert.equal(validateMessage({ title: 't', body: 'b' }).payload.url, 'https://dsb.duarte.top/');
});

test('subscribers: total, a page without endpoints or keys, device and service in plain words', async () => {
  const k = kv(35);
  const p = await subscribersPage(k, '');
  assert.equal(p.total, 35);
  assert.equal(p.items.length, 30);
  assert.ok(p.cursor);
  const first = p.items[0];
  assert.deepEqual(Object.keys(first).sort(), ['accepted', 'consent', 'created', 'device', 'fixed', 'id', 'mine', 'noTopics', 'regions', 'service', 'types', 'updated']);
  assert.equal(first.mine, false);
  assert.deepEqual(p.mine.map((x) => [x.id, x.missing]), [['568add3d', 'ausente'], ['d48327b1', 'ausente']]);
  assert.equal(first.id, '00000000');
  assert.equal(first.device, 'iPhone · Safari');
  assert.equal(first.service, 'Apple');
  assert.ok(!JSON.stringify(p).includes('fcm.googleapis.com/fcm/send'));
  assert.equal((await subscribersPage(k, p.cursor)).items.length, 5);
  assert.equal(deviceOf(''), 'Unknown');
  assert.equal(serviceOf('nope'), 'unknown');
  assert.deepEqual(subscriberView('sub:abcdef1234', '{bad'), { id: 'abcdef12', mine: false, fixed: false, unreadable: true });
  const k2 = kv(3);
  k2.m.set(`sub:568add3d${'0'.repeat(56)}`, JSON.stringify({ endpoint: 'https://web.push.apple.com/me', ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) Safari/604.1' }));
  const p2 = await subscribersPage(k2, '');
  assert.deepEqual(p2.mine.map((x) => [x.id, x.mine, x.device]), [['568add3d', true, 'iPhone · Safari'], ['d48327b1', true, undefined]]);
  assert.equal(p2.items.find((x) => x.id === '568add3d').mine, true);
});

test('start: refused without PUSH_SEND, with a wrong count, or while another is sending', () => {
  const d = db();
  const payload = validateMessage({ title: 't', body: 'b' }).payload;
  assert.equal(startBroadcast(d, {}, { payload, confirm: 3, total: 3 }).erro, 'push_send_off');
  assert.equal(startBroadcast(d, { PUSH_ENVIO: 'on' }, { payload, confirm: 3, total: 3 }).ok, true, 'the old lock name still counts');
  assert.equal(startBroadcast(d, ON, { payload, confirm: 3, total: 3 }).erro, 'broadcast_running');
  cancelBroadcast(d, { by: 'm' });
  assert.equal(startBroadcast(d, ON, { payload, confirm: 2, total: 3 }).erro, 'confirm_mismatch');
  assert.equal(startBroadcast(d, ON, { payload, confirm: 0, total: 0 }).erro, 'no_subscribers');
  assert.equal(recentBroadcasts(d)[0].state, 'cancelled');
});

test('passes: batches of 8 through every subscriber; expired deleted; failures counted; done at the end', async () => {
  const d = db();
  const k = kv(20);
  const payload = validateMessage({ title: 'Urgent', body: 'Read this' }).payload;
  startBroadcast(d, ON, { payload, sentBy: 'marcelo@x', confirm: 20, total: 20 });
  const seen = [];
  const send = async (rec, p) => {
    seen.push(p);
    if (rec.endpoint === 'https://web.push.apple.com/Q4') return { classe: 'expirado', status: 410 };
    if (rec.endpoint.endsWith('/7')) return { classe: 'transiente', status: 503 };
    return { classe: 'ok', status: 201 };
  };
  let passes = 0;
  let r;
  do { r = await broadcastPass(d, ON, { kv: k, send }); passes++; } while (r.continue && passes < 10);
  assert.equal(passes, Math.ceil(20 / BATCH));
  const b = recentBroadcasts(d)[0];
  assert.equal(b.state, 'done');
  assert.equal(b.sent, 18);
  assert.equal(b.expired, 1);
  assert.equal(b.failed, 1);
  assert.equal(k.m.size, 19, 'the expired subscription is deleted');
  assert.deepEqual(seen[0], { titulo: 'Urgent', texto: 'Read this', url: 'https://dsb.duarte.top/', tag: BROADCAST_TAG });
  assert.equal(activeBroadcast(d), null);
});

test('PUSH_SEND turned off mid-way stops the broadcast', async () => {
  const d = db();
  startBroadcast(d, ON, { payload: validateMessage({ title: 't', body: 'b' }).payload, confirm: 20, total: 20 });
  await broadcastPass(d, ON, { kv: kv(20), send: async () => ({ classe: 'ok' }) });
  const r = await broadcastPass(d, {}, { kv: kv(20), send: async () => ({ classe: 'ok' }) });
  assert.equal(r.continue, false);
  assert.equal(recentBroadcasts(d)[0].state, 'stopped');
  assert.equal(recentBroadcasts(d)[0].sent, 8);
});

test('routes: own token only; validation; test goes through the allowlist path; start and status reach the agenda', async () => {
  const req = (path, opts = {}) => new Request(`https://p.test${path}`, opts);
  const calls = [];
  const agenda = {
    subscribers: async (c) => { calls.push(['subscribers', c]); return { total: 2, items: [], cursor: '' }; },
    broadcastStatus: async () => ({ sending: null, recent: [], pushSend: true }),
    broadcastStart: async (x) => { calls.push(['start', x]); return { ok: true }; },
    broadcastCancel: async (by) => { calls.push(['cancel', by]); return { ok: true }; }
  };
  const env = { BROADCAST_TOKEN: TOKEN, ADMIN_TOKEN: 'admin-token-xxxxxxxxxxxxxxxxxxxxxx' };
  const auth = { Authorization: `Bearer ${TOKEN}`, 'content-type': 'application/json' };
  assert.equal((await tratarPedido(req('/admin/subscribers'), {}, agenda)).status, 503);
  assert.equal((await tratarPedido(req('/admin/subscribers', { headers: { Authorization: `Bearer ${env.ADMIN_TOKEN}` } }), env, agenda)).status, 401, 'the admin token does not open broadcasts');
  assert.equal((await tratarPedido(req('/admin/subscribers?cursor=9', { headers: auth }), env, agenda)).status, 200);
  assert.deepEqual(calls.at(-1), ['subscribers', '9']);
  assert.equal((await tratarPedido(req('/admin/broadcast', { method: 'POST', headers: auth, body: JSON.stringify({ title: '', body: 'b' }) }), env, agenda)).status, 400);
  let alerted = null;
  const t = await tratarPedido(req('/admin/broadcast/test', { method: 'POST', headers: auth, body: JSON.stringify({ title: 'T', body: 'B' }) }), env, agenda, { enviarAlerta: async (_e, p) => { alerted = p; return { ok: true, destinos: [] }; } });
  assert.equal(t.status, 200);
  assert.equal(alerted.tag, BROADCAST_TAG);
  const s = await tratarPedido(req('/admin/broadcast', { method: 'POST', headers: auth, body: JSON.stringify({ title: 'T', body: 'B', confirm: 2, by: 'marcelo@x' }) }), env, agenda);
  assert.equal(s.status, 200);
  assert.deepEqual(calls.at(-1)[1].confirm, 2);
  assert.equal((await tratarPedido(req('/admin/broadcast', { headers: auth }), env, agenda)).status, 200);
  await tratarPedido(req('/admin/broadcast/cancel', { method: 'POST', headers: auth, body: JSON.stringify({ by: 'm' }) }), env, agenda);
  assert.deepEqual(calls.at(-1), ['cancel', 'm']);
});

test('a cancel that lands while a pass is sending is kept: the pass counts its sends but does not resume the row', async () => {
  const d = db();
  startBroadcast(d, ON, { payload: validateMessage({ title: 't', body: 'b' }).payload, confirm: 20, total: 20 });
  let first = true;
  const send = async () => {
    if (first) {
      first = false;
      cancelBroadcast(d, { by: 'm' });
    }
    return { classe: 'ok' };
  };
  const r = await broadcastPass(d, ON, { kv: kv(20), send });
  assert.equal(r.continue, false);
  const b = recentBroadcasts(d)[0];
  assert.equal(b.state, 'cancelled');
  assert.equal(b.sent, 8);
  assert.equal(activeBroadcast(d), null);
  assert.equal(startBroadcast(d, ON, { payload: validateMessage({ title: 't', body: 'b' }).payload, confirm: 20, total: 20 }).ok, true);
  assert.equal(d.exec(`SELECT COUNT(*) AS n FROM broadcasts WHERE state = 'sending'`)[0].n, 1);
});

test('purge: deletes every subscription without the current consent, keeps the consented ones, sends nothing, ignores PUSH_SEND', async () => {
  const d = db();
  const k = kv(20);
  for (const i of [3, 11, 17]) {
    const key = `sub:${String(i).padStart(64, '0')}`;
    k.m.set(key, JSON.stringify({ ...JSON.parse(k.m.get(key)), termo: '1.0', aceito_em: '2026-11-25T17:00:00Z' }));
  }
  k.m.set(`sub:${'f'.repeat(64)}`, '{bad');
  k.m.set(`sub:568add3d${'0'.repeat(56)}`, JSON.stringify({ endpoint: 'https://web.push.apple.com/me' }));
  assert.equal(startPurge(d, { confirm: 20, total: 22 }).erro, 'confirm_mismatch');
  assert.equal(startPurge(d, { confirm: 22, total: 22, sentBy: 'm@x' }).ok, true);
  assert.equal(startBroadcast(d, ON, { payload: validateMessage({ title: 't', body: 'b' }).payload, confirm: 21, total: 21 }).erro, 'broadcast_running', 'one job at a time');
  let sends = 0;
  let r;
  let passes = 0;
  do { r = await broadcastPass(d, {}, { kv: k, send: async () => { sends++; return { classe: 'ok' }; } }); passes++; } while (r.continue && passes < 10);
  assert.equal(sends, 0);
  const b = recentBroadcasts(d)[0];
  assert.equal(b.kind, 'purge');
  assert.equal(b.state, 'done');
  assert.equal(b.sent, 18, 'revoked: 17 without consent + the unreadable one');
  assert.equal(b.failed, 4, 'kept: the consented ones and your own device');
  assert.deepEqual([...k.m.keys()].map((x) => x.slice(4, 6)).sort(), ['00', '00', '00', '56']);
  assert.equal(subscriberView(`sub:${'0'.repeat(62)}03`, k.m.get(`sub:${'0'.repeat(62)}03`)).consent, '1.0');
});

test('route: revoke-unconsented reaches the agenda with the typed count, behind BROADCAST_TOKEN', async () => {
  const calls = [];
  const agenda = { purgeStart: async (x) => { calls.push(x); return { ok: false, erro: 'confirm_mismatch' }; } };
  const env = { BROADCAST_TOKEN: TOKEN };
  const req = (h) => new Request('https://p.test/admin/subscribers/revoke-unconsented', { method: 'POST', headers: h, body: JSON.stringify({ confirm: 7, by: 'm' }) });
  assert.equal((await tratarPedido(req({}), env, agenda)).status, 401);
  const r = await tratarPedido(req({ Authorization: `Bearer ${TOKEN}`, 'content-type': 'application/json' }), env, agenda);
  assert.equal(r.status, 409);
  assert.deepEqual(calls, [{ sentBy: 'm', confirm: 7 }]);
});

test('owned: Marcelo marks blog subscriptions as his; they list as mine, purge keeps them; the allowlist is fixed; at most 6', async () => {
  const d = db();
  const k = kv(10);
  const id = '00000000';
  assert.equal(markOwned(d, { id: 'xyz', mine: true }).erro, 'id');
  assert.equal(markOwned(d, { id: '568add3d', mine: false }).erro, 'fixed');
  // kv(10) keys are zero-padded: 00000000… is subscriber 0; give subscriber 7 a unique prefix to mark.
  const key7 = `sub:${String(7).padStart(64, '0')}`;
  const rec7 = k.m.get(key7);
  k.m.delete(key7);
  k.m.set(`sub:7777abcd${'0'.repeat(56)}`, rec7);
  assert.equal(markOwned(d, { id: '7777ABCD', mine: true, by: 'm@x' }).ok, true);
  const owned = ownedPrefixes(d);
  assert.ok(owned.has('7777abcd') && owned.has('568add3d'));
  const p = await subscribersPage(k, '', 30, owned);
  assert.deepEqual(p.mine.map((x) => [x.id, x.mine, Boolean(x.fixed)]), [['568add3d', true, true], ['d48327b1', true, true], ['7777abcd', true, false]]);
  assert.equal(p.items.find((x) => x.id === '7777abcd').mine, true);
  assert.equal(p.items.find((x) => x.id === id).mine, false);
  startPurge(d, { confirm: 10, total: 10 });
  let r;
  do { r = await broadcastPass(d, {}, { kv: k, send: async () => ({ classe: 'ok' }) }); } while (r.continue);
  assert.deepEqual([...k.m.keys()].map((x) => x.slice(4, 12)), ['7777abcd'], 'only the marked one survives');
  assert.equal(markOwned(d, { id: '7777abcd', mine: false }).ok, true);
  assert.equal(ownedPrefixes(d).has('7777abcd'), false);
  for (let i = 0; i < 6; i++) markOwned(d, { id: `0000000${i}`, mine: true });
  assert.equal(markOwned(d, { id: 'abcdef01', mine: true }).erro, 'too_many');
});

test('route: /admin/subscribers/mine reaches the agenda', async () => {
  const calls = [];
  const agenda = { markMine: async (x) => { calls.push(x); return { ok: true }; } };
  const r = await tratarPedido(new Request('https://p.test/admin/subscribers/mine', { method: 'POST', headers: { Authorization: `Bearer ${TOKEN}`, 'content-type': 'application/json' }, body: JSON.stringify({ id: 'abcd1234', mine: true, by: 'm' }) }), { BROADCAST_TOKEN: TOKEN }, agenda);
  assert.equal(r.status, 200);
  assert.deepEqual(calls, [{ id: 'abcd1234', mine: true, by: 'm' }]);
});

test('followsNothing: empty types, empty or unknown regions, or no briefing topic; missing filters follow everything', () => {
  assert.equal(followsNothing({ topicos: ['edicao'], tipos: ['incidente'], regioes: ['br'] }), false);
  assert.equal(followsNothing({ topicos: ['edicao'], endpoint: 'x' }), false, 'no types or regions filter = all');
  assert.equal(followsNothing({ endpoint: 'x' }), true, 'no topicos: the sender skips it');
  assert.equal(followsNothing({ topicos: ['edicao'], tipos: [], regioes: ['br'] }), true);
  assert.equal(followsNothing({ topicos: ['edicao'], tipos: ['incidente'], regioes: [] }), true);
  assert.equal(followsNothing({ topicos: ['edicao'], regioes: ['xx', 'toString'] }), true);
  assert.equal(followsNothing({ topicos: [] }), true);
  assert.equal(followsNothing(null), false);
  assert.equal(subscriberView(`sub:${'1'.repeat(64)}`, JSON.stringify({ endpoint: 'https://web.push.apple.com/a', tipos: [] })).noTopics, true);
  assert.equal(subscriberView(`sub:${'1'.repeat(64)}`, JSON.stringify({ endpoint: 'https://web.push.apple.com/a', topicos: ['edicao'] })).noTopics, false);
});

test('cleanup: removes only readable subscriptions that follow no topic, keeps yours and unreadable ones, sends nothing', async () => {
  const d = db();
  const k = kv(20);
  for (const [i, patch] of [[2, { tipos: [] }], [5, { regioes: [] }], [9, { topicos: [] }]]) {
    const key = `sub:${String(i).padStart(64, '0')}`;
    k.m.set(key, JSON.stringify({ ...JSON.parse(k.m.get(key)), ...patch }));
  }
  k.m.set(`sub:${'f'.repeat(64)}`, '{bad');
  k.m.set(`sub:568add3d${'0'.repeat(56)}`, JSON.stringify({ endpoint: 'https://web.push.apple.com/me', tipos: [] }));
  assert.equal(startCleanup(d, { confirm: 3, total: 22 }).erro, 'confirm_mismatch');
  assert.equal(startCleanup(d, { confirm: 22, total: 22, sentBy: 'm@x' }).ok, true);
  assert.equal(startPurge(d, { confirm: 22, total: 22 }).erro, 'broadcast_running', 'one job at a time');
  let sends = 0;
  let r;
  let passes = 0;
  do { r = await broadcastPass(d, {}, { kv: k, send: async () => { sends++; return { classe: 'ok' }; } }); passes++; } while (r.continue && passes < 10);
  assert.equal(sends, 0);
  const b = recentBroadcasts(d)[0];
  assert.equal(b.kind, 'cleanup');
  assert.equal(b.state, 'done');
  assert.equal(b.sent, 3);
  assert.equal(b.failed, 19);
  assert.equal(k.m.size, 19);
  for (const i of [2, 5, 9]) assert.equal(k.m.has(`sub:${String(i).padStart(64, '0')}`), false);
});

test('route: subscribers/cleanup reaches the agenda with the typed count, behind BROADCAST_TOKEN', async () => {
  const calls = [];
  const agenda = { cleanupStart: async (x) => { calls.push(x); return { ok: true }; } };
  const env = { BROADCAST_TOKEN: TOKEN };
  const req = (h) => new Request('https://p.test/admin/subscribers/cleanup', { method: 'POST', headers: h, body: JSON.stringify({ confirm: 7, by: 'm' }) });
  assert.equal((await tratarPedido(req({}), env, agenda)).status, 401);
  const r = await tratarPedido(req({ Authorization: `Bearer ${TOKEN}`, 'content-type': 'application/json' }), env, agenda);
  assert.equal(r.status, 200);
  assert.deepEqual(calls, [{ sentBy: 'm', confirm: 7 }]);
});

test('remove: deletes one subscription by its 8-hex id and its mine mark; a marked id with nothing left is only unmarked', async () => {
  const d = db();
  const k = kv(3);
  const key = `sub:94027d1d${'0'.repeat(56)}`;
  k.m.set(key, JSON.stringify({ endpoint: 'https://web.push.apple.com/old', topicos: ['edicao'] }));
  markOwned(d, { id: '94027d1d', mine: true });
  assert.equal((await removeSubscriber(d, k, { id: 'nothex' })).erro, 'id');
  assert.equal((await removeSubscriber(d, k, { id: '00000000' })).erro, 'ambiguous', 'kv(3) keys all start with 00000000');
  assert.deepEqual(await removeSubscriber(d, k, { id: '94027D1D' }), { ok: true, removed: true, unmarked: true });
  assert.equal(k.m.has(key), false);
  assert.equal(ownedPrefixes(d).has('94027d1d'), false);
  assert.equal((await removeSubscriber(d, k, { id: '94027d1d' })).erro, 'id');
  markOwned(d, { id: 'abcdef01', mine: true });
  assert.deepEqual(await removeSubscriber(d, k, { id: 'abcdef01' }), { ok: true, removed: false, unmarked: true });
  const fixedKey = `sub:d48327b1${'0'.repeat(56)}`;
  k.m.set(fixedKey, '{}');
  assert.deepEqual(await removeSubscriber(d, k, { id: 'd48327b1' }), { ok: true, removed: true, unmarked: false });
});

test('route: subscribers/remove reaches the agenda behind BROADCAST_TOKEN', async () => {
  const calls = [];
  const agenda = { removeOne: async (x) => { calls.push(x); return { ok: true, removed: true }; } };
  const env = { BROADCAST_TOKEN: TOKEN };
  const req = (h) => new Request('https://p.test/admin/subscribers/remove', { method: 'POST', headers: h, body: JSON.stringify({ id: '94027d1d', by: 'm' }) });
  assert.equal((await tratarPedido(req({}), env, agenda)).status, 401);
  assert.equal((await tratarPedido(req({ Authorization: `Bearer ${TOKEN}`, 'content-type': 'application/json' }), env, agenda)).status, 200);
  assert.deepEqual(calls, [{ id: '94027d1d', by: 'm' }]);
});
