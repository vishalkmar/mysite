import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { routes, legacyRedirects } from '../src/seo/routes.js';
import { site } from '../src/seo/site.js';

/*
 * SEO regression check on the built site (runs in `npm run build`; fails the build on errors).
 * Reports missing/duplicate metadata, broken canonicals, invalid JSON-LD, sitemap gaps and
 * routes in src/App.jsx that have no SEO entry.
 */
const dist = path.resolve('dist');
const errors = [], warnings = [];
const seen = { title: new Map(), description: new Map() };
const attr = (html, re) => (html.match(re) || [])[1];

for (const r of routes) {
  const file = r.path === '/' ? 'index.html' : `${r.path.slice(1)}/index.html`;
  const html = await readFile(path.join(dist, file), 'utf8');
  const where = r.path;
  const title = attr(html, /<title>([^<]*)<\/title>/);
  const description = attr(html, /<meta name="description" content="([^"]*)"/);
  const canonical = attr(html, /<link rel="canonical" href="([^"]*)"/);
  const expected = site.url + (r.path === '/' ? '/' : r.path);
  if ((html.match(/<title>/g) || []).length !== 1) errors.push(`${where}: expected exactly one <title>`);
  if (!title) errors.push(`${where}: missing title`);
  else if (title.length > 65) warnings.push(`${where}: title is ${title.length} chars (Google shows ~60)`);
  if (!description) errors.push(`${where}: missing meta description`);
  else if (description.length < 70 || description.length > 170) warnings.push(`${where}: description is ${description.length} chars (aim for 120–160)`);
  for (const [kind, value] of [['title', title], ['description', description]]) {
    if (!value) continue;
    if (seen[kind].has(value)) errors.push(`${where}: duplicate ${kind} (also on ${seen[kind].get(value)})`);
    seen[kind].set(value, where);
  }
  if (canonical !== expected) errors.push(`${where}: canonical is ${canonical}, expected ${expected}`);
  if (!/<meta name="robots" content="index, follow/.test(html)) errors.push(`${where}: not indexable`);
  for (const p of ['og:title', 'og:description', 'og:image', 'og:url', 'og:type', 'og:site_name']) {
    if (!new RegExp(`<meta property="${p}" content="[^"]+"`).test(html)) errors.push(`${where}: missing ${p}`);
  }
  for (const n of ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image']) {
    if (!new RegExp(`<meta name="${n}" content="[^"]+"`).test(html)) errors.push(`${where}: missing ${n}`);
  }
  if (attr(html, /<meta property="og:url" content="([^"]*)"/) !== expected) errors.push(`${where}: og:url does not match canonical`);
  const ogImage = attr(html, /<meta property="og:image" content="([^"]*)"/);
  if (ogImage) {
    const file = path.join(dist, new URL(ogImage).pathname);
    try { await readFile(file); } catch { errors.push(`${where}: og:image file not found (${new URL(ogImage).pathname}); run node scripts/generate-og-images.mjs`); }
  }
  const root = html.slice(html.indexOf('<div id="root">'), html.indexOf('</body>'));
  if ((root.match(/<h1>/g) || []).length !== 1) errors.push(`${where}: pre-rendered shell must contain exactly one <h1>`);
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  if (blocks.length !== 1) errors.push(`${where}: expected one JSON-LD block, found ${blocks.length}`);
  for (const [, json] of blocks) {
    try {
      const types = JSON.parse(json)['@graph'].map((n) => n['@type']);
      for (const t of ['Organization', 'WebSite', r.type || 'WebPage']) if (!types.includes(t)) errors.push(`${where}: JSON-LD missing ${t}`);
      if (r.path !== '/' && !types.includes('BreadcrumbList')) errors.push(`${where}: JSON-LD missing BreadcrumbList`);
      if (r.service && !types.includes('Service')) errors.push(`${where}: JSON-LD missing Service`);
    } catch (e) { errors.push(`${where}: invalid JSON-LD (${e.message})`); }
  }
}

const notFound = await readFile(path.join(dist, '404.html'), 'utf8');
if (!/<meta name="robots" content="noindex/.test(notFound)) errors.push('404.html: must be noindex');
if (/rel="canonical"/.test(notFound)) errors.push('404.html: must not have a canonical URL');

const sitemap = await readFile(path.join(dist, 'sitemap.xml'), 'utf8');
for (const r of routes) if (!sitemap.includes(`<loc>${site.url}${r.path === '/' ? '/' : r.path}</loc>`)) errors.push(`sitemap.xml: missing ${r.path}`);
if (!(await readFile(path.join(dist, 'robots.txt'), 'utf8')).includes(`Sitemap: ${site.url}/sitemap.xml`)) errors.push('robots.txt: missing Sitemap line');

const redirects = await readFile(path.join(dist, '_redirects'), 'utf8');
if (!redirects.trimEnd().endsWith('/*  /404.html  404')) errors.push('_redirects: 404 fallback must be the last rule');

// Every <Route path> in App.jsx must have SEO metadata (or be a known redirect).
const app = await readFile(path.resolve('src/App.jsx'), 'utf8');
const known = new Set([...routes.map((r) => r.path), ...legacyRedirects.map(([from]) => from), '*']);
for (const [, p] of app.matchAll(/<Route\s+path="([^"]+)"/g)) if (!known.has(p)) errors.push(`src/App.jsx: route ${p} has no entry in src/seo/routes.js`);

warnings.forEach((w) => console.warn(`SEO warning: ${w}`));
if (errors.length) {
  errors.forEach((e) => console.error(`SEO error: ${e}`));
  process.exit(1);
}
console.log(`SEO audit passed: ${routes.length} pages, unique titles and descriptions, canonical, Open Graph, Twitter, JSON-LD, sitemap and 404.`);
