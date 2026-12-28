import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { routes, notFoundRoute, legacyRedirects } from '../src/seo/routes.js';
import { renderHead } from '../src/seo/head.js';
import { site } from '../src/seo/site.js';
import { faqCategories } from '../src/seo/faqs.js';
import { areas, areaPath } from '../src/seo/areas.js';
import { answersByPath } from '../src/seo/answers.js';
import { byIds, webProjects } from '../src/serviceKit/projectData.js';

/*
 * Post-build step (runs after `vite build`):
 *  1. one HTML document per route, with that route's own SEO head and JS/CSS preloads,
 *     so Google and link previews see the right title, description, canonical and schema
 *     without running JavaScript, and a direct visit never downloads Home first;
 *  2. 404.html (noindex, served with a real 404 status);
 *  3. sitemap.xml with lastmod from git history, robots.txt and llms.txt;
 *  4. Netlify _redirects: legacy 301s, route rewrites and the 404 fallback.
 * All URLs and metadata come from src/seo — edit them there.
 */
const dist = path.resolve('dist');
const manifest = JSON.parse(await readFile(path.join(dist, '.vite/manifest.json'), 'utf8'));
const template = await readFile(path.join(dist, 'index.html'), 'utf8');
const escape = (v) => v.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const SEO_BLOCK = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
if (!SEO_BLOCK.test(template)) throw new Error('index.html is missing the <!--seo--> placeholder');

function preloadsFor(source, deferForIntro = false) {
  // Rollup may represent a shared dynamic facade (e.g. Home) by its chunk name.
  const candidates = Object.keys(manifest).filter((k) => manifest[k].isDynamicEntry && manifest[k].name === path.basename(source, '.jsx'));
  const entry = manifest[source] ? source : candidates.length === 1 ? candidates[0] : null;
  if (!entry) throw new Error(`Missing or ambiguous route build entry: ${source}`);
  const visited = new Set(), scripts = new Set(), styles = new Set();
  (function collect(key) {
    if (visited.has(key)) return;
    visited.add(key);
    const chunk = manifest[key];
    if (!chunk) throw new Error(`Missing chunk: ${key}`);
    scripts.add(chunk.file);
    (chunk.css || []).forEach((f) => styles.add(f));
    (chunk.imports || []).forEach(collect); // never dynamicImports: deferred 3D and other routes
  })(entry);
  const fresh = (f) => !template.includes(`href="/${f}"`);
  const links = [
    ...[...scripts].filter(fresh).map((f) => `<link rel="modulepreload" crossorigin href="/${escape(f)}">`),
    ...[...styles].filter(fresh).map((f) => `<link rel="stylesheet" crossorigin href="/${escape(f)}">`),
  ];
  // The intro owns the initial network budget on its entry routes. Dynamic
  // imports warm these chunks after the guide loads; direct/skip visits retain
  // their normal preload behavior, including during static prerendering.
  return deferForIntro
    ? [`<script>if (!document.documentElement.classList.contains('cave-intro-active')) document.head.insertAdjacentHTML('beforeend', ${JSON.stringify(links.join(''))});</script>`]
    : links;
}

/*
 * Server-rendered first paint inside #root: the page's H1, description and crawlable links
 * to every page. Crawlers that don't run JavaScript (and users on slow connections) get
 * real content instead of an empty div; React replaces it on mount with the full page.
 * It mirrors the page's own metadata, so it is the same content, not alternate content.
 */
const shellNav = routes.filter((r) => r.path !== '/').map((r) => `<li><a href="${r.path}">${escape(r.name)}</a></li>`).join('');
function shellFor(route) {
  const heading = (route.title || '').replace(/\s*\|\s*NexaTech Innovation$/, '').replace(/^NexaTech Innovation\s*\|\s*/, '').replace(/\s*\|\s*/g, ' — ');
  const crumbs = route.path && route.path !== '/' ? `<nav class="ssr-crumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">/</span> <span aria-current="page">${escape(route.name)}</span></nav>` : '';
  return `<div class="ssr-shell"><header class="ssr-top"><a href="/" class="ssr-brand">NexaTech <span>Innovation</span></a></header><main class="ssr-main">${crumbs}<p class="ssr-eyebrow">${escape(route.path === '/' ? 'NexaTech Innovation' : route.name)}</p><h1>${escape(heading)}</h1><p class="ssr-desc">${escape(route.description)}</p><a class="ssr-cta" href="/contact">Start your project</a></main><nav class="ssr-nav" aria-label="Pages"><ul><li><a href="/">Home</a></li>${shellNav}</ul></nav></div>`;
}
const SHELL_CSS = `<style id="ssr-shell-css">.ssr-shell{min-height:100svh;display:flex;flex-direction:column;background:#020617;color:#f4f6fa;font-family:Rubik,system-ui,sans-serif;padding:28px max(20px,6vw)}.ssr-shell a{color:inherit;text-decoration:none}.ssr-brand{font-size:22px;font-weight:600;letter-spacing:-.02em}.ssr-brand span{color:#82d8ff}.ssr-main{flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;max-width:900px;margin:0 auto;padding:60px 0}.ssr-crumbs{font-size:13px;color:#929aaa;margin-bottom:18px}.ssr-eyebrow{font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:#8abfff;margin:0 0 18px}.ssr-shell h1{font-size:clamp(34px,6vw,72px);line-height:1.02;letter-spacing:-.05em;font-weight:600;margin:0}.ssr-desc{max-width:620px;font-size:17px;line-height:1.7;color:#aebbd0;margin:22px 0 0}.ssr-cta{margin-top:30px;padding:14px 26px;border-radius:999px;background:#368bff;color:#fff!important;font-weight:500}.ssr-nav ul{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 18px;list-style:none;margin:0;padding:24px 0 0;border-top:1px solid #ffffff14;font-size:13px;color:#929aaa}</style>`;

const documentFor = (route, source) =>
  template
    .replace(SEO_BLOCK, renderHead(route))
    .replace('</head>', `${preloadsFor(source, ['/', '/hometwo'].includes(route.path)).join('\n    ')}\n    ${SHELL_CSS}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${shellFor(route)}</div>`);

// 1. Route documents. Each page is written as a flat file (dist/about.html), never as a
// folder (dist/about/index.html): for a folder Netlify 301-redirects /about to /about/,
// which contradicts the canonical, sitemap and internal links (all /about) and makes
// Google report "Redirect error". A flat file is served at /about with a 200.
for (const route of routes) {
  const file = route.path === '/' ? path.join(dist, 'index.html') : path.join(dist, `${route.path.slice(1)}.html`);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, documentFor(route, route.source));
}

// 2. Not-found document
await writeFile(path.join(dist, '404.html'), documentFor(notFoundRoute, 'src/notfound.jsx'));

// 3. Sitemap + robots
const buildDate = new Date().toISOString();
function lastModified(source) {
  try {
    // A page folder changes with its sections; a root-level page (src/Home.jsx) only with itself.
    const target = path.dirname(source) === 'src' ? source : path.dirname(source);
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', target], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    return out || buildDate;
  } catch { return buildDate; }
}
// Image sitemap entries: the page's share card plus the portfolio screenshots it shows.
const imagesFor = (r) => [r.image.path, ...byIds(r.portfolio).map((p) => p.image)]
  .map((src) => `\n    <image:image><image:loc>${site.url}${src}</image:loc></image:image>`).join('');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${routes.filter((r) => !r.noindex).map((r) => `  <url>
    <loc>${site.url}${r.path === '/' ? '/' : r.path}</loc>
    <lastmod>${lastModified(r.source)}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority.toFixed(1)}</priority>${imagesFor(r)}
  </url>`).join('\n')}
</urlset>
`;
await writeFile(path.join(dist, 'sitemap.xml'), sitemap);
// Search engines and AI assistants are named explicitly so there is no doubt they may
// read the public site. A crawler that finds its own name uses only that group and ignores
// "*", so every group repeats the same rules (including the /.netlify/ block).
const CRAWLERS = [
  ['Search engines', ['Googlebot', 'Bingbot', 'Applebot', 'DuckDuckBot', 'YandexBot', 'Slurp']],
  ['OpenAI (ChatGPT search, browsing, training)', ['OAI-SearchBot', 'ChatGPT-User', 'GPTBot']],
  ['Anthropic (Claude)', ['ClaudeBot', 'Claude-SearchBot', 'Claude-User']],
  ['Perplexity', ['PerplexityBot', 'Perplexity-User']],
  ['Google Gemini / Apple Intelligence', ['Google-Extended', 'Applebot-Extended']],
  ['Other AI assistants and datasets', ['Amazonbot', 'Meta-ExternalAgent', 'CCBot', 'cohere-ai', 'MistralAI-User', 'DuckAssistBot']],
];
const RULES = 'Allow: /\nDisallow: /.netlify/';
await writeFile(path.join(dist, 'robots.txt'), `# NexaTech Innovation — every search engine and AI assistant is welcome to read the public site.
# AI summary of the site: ${site.url}/llms.txt

User-agent: *
${RULES}

${CRAWLERS.map(([label, agents]) => `# ${label}\n${agents.map((a) => `User-agent: ${a}`).join('\n')}\n${RULES}`).join('\n\n')}

Sitemap: ${site.url}/sitemap.xml
`);

// 3b. llms.txt (https://llmstxt.org): a plain-language map of the site for AI assistants
// (ChatGPT, Perplexity, Gemini, Claude…): who we are, what each page covers, how to reach us.
// Generated from the same route data as the sitemap, so it never goes out of date.
const link = (r) => `- [${r.name}](${site.url}${r.path === '/' ? '/' : r.path}): ${r.description}`;
const indexable = routes.filter((r) => !r.noindex);
const a = site.address;
const llms = `# ${site.name}

> ${site.description}

${site.name} is a web, app and software development company based in ${a.addressLocality}, ${a.addressRegion}, India (founded ${site.foundingDate}). It works with startups and growing businesses in India and abroad, from the first design to launch, marketing and ongoing support.

## Contact

- Email: ${site.email}
- Phone / WhatsApp: ${site.telephone.replace(/^\+91-?(\d{5})(\d{5})$/, '+91 $1 $2')}
- Address: ${a.streetAddress}, ${a.addressLocality}, ${a.addressRegion} ${a.postalCode}, India
- Contact page: ${site.url}/contact
- Office hours: ${site.openingHours.days[0]}–${site.openingHours.days.at(-1)}, ${site.openingHours.opens}–${site.openingHours.closes} IST
- Google Maps: ${site.map}

## Official profiles

${Object.entries({ ...site.social, ...site.listings }).map(([name, url]) => `- ${({ linkedin: 'LinkedIn', youtube: 'YouTube', x: 'X (Twitter)', goodfirms: 'GoodFirms' })[name] || name[0].toUpperCase() + name.slice(1)}: ${url}`).join('\n')}

## Areas served in person (East & North East Delhi)

From the office at R-11 Welcome, Shahdara, NexaTech Innovation meets clients in person in these areas. Each has its own page:

${areas.map((ar) => `- [Website & app development in ${ar.name}](${site.url}${areaPath(ar.slug)})${ar.alsoKnownAs?.length ? ` (also: ${ar.alsoKnownAs.join(', ')})` : ''}`).join('\n')}

All areas: ${site.url}/areas. Clients elsewhere in India and abroad work with us remotely.

## Services

${indexable.filter((r) => r.service && !r.area).map(link).join('\n')}

## Company

${indexable.filter((r) => !r.service && !['/privacy', '/termsandconditions'].includes(r.path)).map(link).join('\n')}

## Selected work

${webProjects.map((p) => `- ${p.name}: ${p.category.replace(' · ', ' — ')}`).join('\n')}

Screenshots and details: ${site.url}/webdevelopment

## Quick answers by service

${Object.entries(answersByPath).map(([p, items]) => `### ${routes.find((r) => r.path === p)?.name || p} (${site.url}${p})\n\n${items.map((a) => `- **${a.q}** ${a.answer}`).join('\n')}`).join('\n\n')}

## Frequently asked questions

${faqCategories.flatMap((c) => c.questions).map((q) => `- **${q.question}** ${q.answer}`).join('\n')}

## Optional

${indexable.filter((r) => ['/privacy', '/termsandconditions'].includes(r.path)).map(link).join('\n')}
`;
await writeFile(path.join(dist, 'llms.txt'), llms);

// 4. Netlify redirects. Netlify reads _redirects before netlify.toml and matches
// "/path" and "/path/" alike. Real files (assets, images, sitemap) are served first.
const host = new URL(site.url).host;
const lines = [
  '# Generated by scripts/build-route-pages.mjs — edit src/seo/routes.js instead.',
  `https://www.${host}/*  ${site.url}/:splat  301!`,
  `http://www.${host}/*  ${site.url}/:splat  301!`,
  ...legacyRedirects.map(([from, to]) => `${from}  ${to}  301!`),
  ...routes.filter((r) => r.path !== '/').map((r) => `${r.path}  ${r.path}.html  200`),
  '/*  /404.html  404',
];
await writeFile(path.join(dist, '_redirects'), lines.join('\n') + '\n');
// Netlify deploy previews and branch deploys must never be indexed (only CONTEXT=production is).
const context = process.env.CONTEXT;
if (context && context !== 'production') {
  await writeFile(path.join(dist, '_headers'), '/*\n  X-Robots-Tag: noindex, nofollow\n');
  console.log(`SEO: ${context} build — every response is sent with X-Robots-Tag: noindex.`);
}

// The build manifest is not public: keep a private copy for scripts/seo-audit.mjs, then remove it.
await mkdir(path.resolve('node_modules/.cache/nexa-seo'), { recursive: true });
await writeFile(path.resolve('node_modules/.cache/nexa-seo/manifest.json'), JSON.stringify(manifest));
await rm(path.join(dist, '.vite'), { recursive: true, force: true });

console.log(`SEO: ${routes.length} route documents, 404.html, sitemap.xml (${routes.length} URLs), robots.txt, _redirects.`);
