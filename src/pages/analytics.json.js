import { getCollection } from 'astro:content';
import backfill from '../data/analytics-backfill.json';
import { analyticsRows } from '../lib/analytics.mjs';

/** Published briefings with their groups, for DSB Admin › Stats › Analytics. Rebuilt with every publish. */
export async function GET() {
  const [pt, en] = await Promise.all([getCollection('briefings'), getCollection('briefingsEn')]);
  const titles = new Map(en.map((p) => [p.id, p.data.title]));
  const posts = analyticsRows(pt.map((p) => ({ id: p.id, title: titles.get(p.id), data: p.data })), backfill);
  return new Response(JSON.stringify({ v: 1, built_at: new Date().toISOString(), site: 'https://dsb.duarte.top', posts }), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
