import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync, readdirSync } from 'node:fs';
import { analyticsRows, groupsFromTags, readGroups, SECTORS, SIZES, TECH, VECTORS } from '../../src/lib/analytics.mjs';

const RAIZ = new URL('../../', import.meta.url);
const backfill = JSON.parse(readFileSync(new URL('src/data/analytics-backfill.json', RAIZ), 'utf8'));
const post = (data, id = '2027-01-02-a') => ({ id, data: { title: 'T', pubDate: '2027-01-02T09:00:00-03:00', sourceName: 'S', tipo: 'incidente', tags: [], ...data } });

test('backfill: every value is in the lists, so none is dropped', () => {
  for (const [id, g] of Object.entries(backfill)) {
    if (g.sector) assert.ok(SECTORS.includes(g.sector), id);
    if (g.size) assert.ok(SIZES.includes(g.size), id);
    for (const t of g.tech || []) assert.ok(TECH.includes(t), `${id} ${t}`);
    if (g.vector) assert.ok(VECTORS.includes(g.vector), id);
  }
});

test('backfill covers the posts that were live on 2027-01-01', () => {
  const ids = readdirSync(new URL('src/content/briefings/', RAIZ)).map((f) => f.replace(/\.md$/, '')).filter((i) => i.slice(0, 10) < '2027-01-01');
  assert.deepEqual(ids.filter((i) => !backfill[i]), []);
});

test('front matter wins over the backfill, which wins over the tags', () => {
  const p = post({ tags: ['saude'], analytics: { sector: 'retail', tech: ['ai'] } });
  assert.equal(analyticsRows([p], { [p.id]: { sector: 'banking' } })[0].sector, 'retail');
  const q = post({ tags: ['saude'] });
  assert.equal(analyticsRows([q], { [q.id]: { sector: 'banking' } })[0].sector, 'banking');
  const [r] = analyticsRows([q]);
  assert.deepEqual([r.sector, r.auto], ['healthcare', true]);
});

test('unknown front matter values are dropped and never throw', () => {
  assert.equal(readGroups('retail'), null);
  assert.equal(readGroups({ sector: 'shops', affected: 'many' }), null);
  assert.deepEqual(readGroups({ sector: 'retail', tech: 'ai', affected: -1 }), { sector: 'retail', size: null, tech: ['ai'], vector: null, affected: null });
});

test('tags: what a post does not state stays null', () => {
  assert.deepEqual(groupsFromTags(['vazamento'], 'incidente'), { sector: null, size: null, tech: [], vector: null, affected: null });
  assert.equal(groupsFromTags(['Saúde', 'terceiros'], 'incidente').vector, 'third-party');
});

test('vendors and KEV only on vulnerability posts; newest first', () => {
  const rows = analyticsRows([post({ title: 'Cisco cai', tags: ['kev'] }, 'a'), post({ title: 'Cisco ASA no KEV', tipo: 'vulnerabilidades', pubDate: '2027-01-03T09:00:00-03:00' }, 'b')]);
  assert.deepEqual(rows.map((r) => [r.id, r.vendors, r.kev]), [['b', ['Cisco'], true], ['a', [], false]]);
});

test('vendors: the Portuguese verb "entra" is not Microsoft Entra', () => {
  const v = (title) => analyticsRows([post({ title, tipo: 'vulnerabilidades' })])[0].vendors;
  assert.deepEqual(v('GPUStack entra no KEV'), []);
  assert.deepEqual(v('Falha no Entra ID'), ['Microsoft']);
});
