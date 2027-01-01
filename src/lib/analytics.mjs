/**
 * Data behind /analytics.json, read by DSB Admin › Stats › Analytics: one row per published briefing, grouped by
 * type, country, target industry, target size, technology, attack method, people affected and vendor.
 *
 * Where a post's groups come from, in this order:
 *   1. `analytics` in the PT front matter (new posts; written when the article is published);
 *   2. src/data/analytics-backfill.json (the posts that were live before this existed, classified one by one);
 *   3. its tags (rules below), marked `auto: true`.
 * A group nobody stated stays null and shows as "Not stated": nothing is guessed from a company's name.
 * An unknown value is dropped, never an error, so a typo in the front matter cannot stop a publish.
 */
export const SECTORS = ['banking', 'insurance', 'crypto', 'retail', 'healthcare', 'education', 'government', 'telecom', 'technology', 'manufacturing', 'energy', 'transport', 'hospitality', 'media', 'professional-services', 'other', 'cross-industry'];
/** Size of the target organisation; "none" = the post is not about one target (a flaw, a law, a report). */
export const SIZES = ['large', 'medium', 'small', 'public-body', 'none'];
export const TECH = ['network-edge', 'identity', 'cloud-saas', 'ai', 'dev-supply-chain', 'web-cms', 'os-endpoint', 'mobile', 'email', 'virtualization-backup', 'databases', 'it-management', 'voice', 'business-apps', 'payments', 'ot-iot'];
/** How they got in; "none" = the post is not about an attack. */
export const VECTORS = ['ransomware-extortion', 'third-party', 'supply-chain', 'exploited-vulnerability', 'stolen-credentials', 'social-engineering', 'exposure', 'insider-misuse', 'none'];

const SECTOR_TAGS = {
  banking: ['bancos', 'banco', 'setor-financeiro', 'sistema-financeiro', 'servicos-financeiros', 'financeiro', 'pagamentos', 'fintech', 'pix'],
  insurance: ['seguros'],
  crypto: ['cripto', 'criptoativos', 'criptomoedas'],
  retail: ['varejo', 'ecommerce'],
  healthcare: ['saude'],
  education: ['educacao', 'universidade'],
  government: ['setor-publico', 'governo', 'justica'],
  telecom: ['telecom'],
  manufacturing: ['industria', 'manufatura'],
  energy: ['energia', 'mineracao'],
  transport: ['transporte', 'aviacao', 'portos', 'aeroportos'],
  hospitality: ['hotelaria', 'turismo'],
};
const TECH_TAGS = {
  'network-edge': ['perimetro', 'vpn', 'firewall', 'edge', 'netscaler', 'fortinet', 'sonicwall'],
  identity: ['identidade', 'mfa', 'entra-id', 'saml', 'sso'],
  'cloud-saas': ['nuvem', 'cloud', 'saas', 'aws', 'azure', 'microsoft-365', 'kubernetes'],
  ai: ['ia', 'inteligencia-artificial', 'agentes-de-ia', 'shadow-ai', 'aispm', 'mcp', 'ia-generativa'],
  'dev-supply-chain': ['supply-chain', 'github', 'gitlab', 'ci-cd', 'devsecops'],
  'web-cms': ['cms', 'wordpress', 'drupal', 'iis', 'magento', 'ecommerce'],
  'os-endpoint': ['linux', 'windows', 'endpoint'],
  mobile: ['ios', 'android', 'dispositivos-moveis'],
  email: ['email', 'e-mail', 'exchange', 'outlook'],
  'virtualization-backup': ['vmware', 'vcenter', 'virtualizacao', 'backup'],
  databases: ['banco-de-dados', 'dspm'],
  'it-management': ['msp', 'rmm', 'acesso-remoto', 'itsm'],
  voice: ['voip'],
  'business-apps': ['crm', 'sap', 'erp'],
  payments: ['pix', 'cartoes', 'cartao', 'pagamentos'],
  'ot-iot': ['ot', 'tecnologia-operacional'],
};
const VECTOR_TAGS = [
  ['ransomware-extortion', ['ransomware', 'extorsao']],
  ['third-party', ['terceiros', 'terceiro', 'risco-de-terceiros', 'fornecedor', 'fornecedores']],
  ['supply-chain', ['supply-chain', 'cadeia-de-suprimentos']],
  ['social-engineering', ['phishing', 'vishing', 'engenharia-social']],
  ['stolen-credentials', ['credenciais', 'credencial-valida']],
  ['insider-misuse', ['ameaca-interna']],
];
/** Product vendor named in a vulnerability post (title or tags). */
const VENDORS = [
  ['Cisco', /\bcisco\b/], ['Microsoft', /\bmicrosoft\b|\bexchange\b|\boutlook\b|\bazure\b|\bentra[ -]id\b|\bcopilot\b|nemesiis/], ['VMware', /\bvmware\b|\bvcenter\b/],
  ['Citrix', /\bcitrix\b|\bnetscaler\b/], ['SonicWall', /\bsonicwall\b/], ['Fortinet', /\bfortinet\b|\bforti(mail|manager)\b/], ['Ivanti', /\bivanti\b/],
  ['Check Point', /\bcheck[ -]?point\b/], ['Barracuda', /\bbarracuda\b/], ['Mitel', /\bmitel\b/], ['GitLab', /\bgitlab\b/], ['GitHub', /\bgithub\b/],
  ['Arista', /\barista\b|\bvelocloud\b/], ['Adobe', /\badobe\b|\bmagento\b/], ['Drupal', /\bdrupal\b/], ['WordPress', /\bwordpress\b|\bwp[ -]rocket\b/],
  ['HaloPSA', /\bhalopsa\b/], ['Apple', /\bapple\b|\bios\b|\bsafari\b/], ['Oracle', /\boracle\b/], ['SAP', /\bsap\b/], ['Ping Identity', /\bping(am|idm)\b|\bping-identity\b/],
  ['F5', /\bf5\b/], ['IBM', /\bibm\b/], ['Zyxel', /\bzyxel\b/], ['N-able', /\bn-able\b/], ['ConnectWise', /\bconnectwise\b|\bscreenconnect\b/], ['LiteLLM', /\blitellm\b/],
  ['BeyondTrust', /\bbeyondtrust\b/], ['ServiceNow', /\bservicenow\b/], ['Veeam', /\bveeam\b/], ['JetBrains', /\bjetbrains\b|\bteamcity\b/],
];

const norm = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const oneOf = (v, list) => (list.includes(v) ? v : null);

/** Keeps the known values of an `analytics` object (front matter or backfill); null when it holds none. */
export function readGroups(a) {
  if (!a || typeof a !== 'object' || Array.isArray(a)) return null;
  const tech = (Array.isArray(a.tech) ? a.tech : [a.tech]).filter((t) => TECH.includes(t));
  const n = Number(a.affected);
  const g = {
    sector: oneOf(a.sector, SECTORS),
    size: oneOf(a.size, SIZES),
    tech: [...new Set(tech)],
    vector: oneOf(a.vector, VECTORS),
    affected: Number.isSafeInteger(n) && n > 0 ? n : null,
  };
  return g.sector || g.size || g.tech.length || g.vector || g.affected ? g : null;
}

/** Groups from the tags alone, for a post with no classification of its own. */
export function groupsFromTags(tags, tipo) {
  const t = new Set((tags || []).map(norm));
  const has = (list) => list.some((x) => t.has(x));
  const vuln = tipo === 'vulnerabilidades';
  const sector = vuln ? 'cross-industry' : Object.keys(SECTOR_TAGS).find((k) => has(SECTOR_TAGS[k])) || null;
  const vector = vuln ? 'exploited-vulnerability' : tipo === 'noticia' ? 'none' : (VECTOR_TAGS.find(([, l]) => has(l)) || [null])[0];
  return { sector, size: vuln ? 'none' : null, tech: Object.keys(TECH_TAGS).filter((k) => has(TECH_TAGS[k])), vector, affected: null };
}

/** One row per post, newest first. `posts` = [{ id, title, data }], `backfill` = { <id>: groups }. */
export function analyticsRows(posts, backfill = {}) {
  return posts
    .map(({ id, title, data }) => {
      const given = readGroups(data.analytics) || readGroups(backfill[id]);
      const g = given || groupsFromTags(data.tags, data.tipo);
      const text = norm(`${data.title} ${(data.tags || []).join(' ')}`);
      const vuln = data.tipo === 'vulnerabilidades';
      return {
        id,
        title: title || data.title,
        date: new Date(data.pubDate).toISOString(),
        type: { incidente: 'incident', noticia: 'news', vulnerabilidades: 'vulnerability' }[data.tipo] || 'incident',
        country: data.pais || null,
        source: data.sourceName,
        ...g,
        vendors: vuln ? VENDORS.filter(([, re]) => re.test(text)).map(([v]) => v) : [],
        kev: vuln && /\bkev\b/.test(text),
        ...(given ? {} : { auto: true }),
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.id < b.id ? -1 : 1));
}
