/*
 * Static pre-rendering (SSG) for the built site — the React/Vite equivalent of what
 * Next.js does at build time. Runs after build-route-pages.mjs.
 *
 * For every public page it opens the built site in headless Chromium, lets the page
 * render, scrolls through it so deferred sections mount, and writes the resulting
 * #root HTML into dist/<page>/index.html. Search engines and link previews then get
 * the full page content in the first response; in the browser React replaces it with
 * the same page on load (see src/main.jsx and src/routePages.jsx).
 *
 * It never fails the build: if Chromium is unavailable or a page errors, that page
 * keeps the lightweight pre-rendered shell from build-route-pages.mjs.
 */
import { createServer } from 'node:http';
import { readFile, writeFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { routes } from '../src/seo/routes.js';

const dist = path.resolve('dist');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff', '.glb': 'model/gltf-binary', '.mp4': 'video/mp4', '.xml': 'application/xml', '.txt': 'text/plain' };

async function fileFor(urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0]).replace(/\/+$/, '') || '/';
  for (const candidate of [clean, `${clean}/index.html`, `${clean}.html`]) {
    const file = path.join(dist, candidate);
    if (!file.startsWith(dist)) return null;
    try { if ((await stat(file)).isFile()) return file; } catch { /* try next */ }
  }
  return null;
}

const server = createServer(async (req, res) => {
  const file = await fileFor(req.url);
  const target = file || path.join(dist, '404.html');
  res.writeHead(file ? 200 : 404, { 'Content-Type': TYPES[path.extname(target)] || 'application/octet-stream' });
  res.end(await readFile(target));
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;

async function launch() {
  let chromium;
  try { ({ chromium } = await import('playwright')); } catch { return null; }
  for (const options of [{}, { channel: 'chrome' }]) {
    try { return await chromium.launch({ headless: true, ...options }); } catch { /* try next */ }
  }
  return null;
}

const browser = await launch();
if (!browser) {
  console.warn('Prerender: Chromium is not available — pages keep the lightweight shell. (Run `npx playwright install chromium`.)');
  server.close();
  process.exit(0);
}

// Before the app starts, show the snapshot in its final state: no entrance animations that
// would replay when React mounts. main.jsx adds .app-ready once React has rendered.
const PRERENDER_CSS = '<style id="prerender-css">html:not(.app-ready) #root *,html:not(.app-ready) #root *::before,html:not(.app-ready) #root *::after{animation:none!important;transition:none!important}</style>';

const context = await browser.newContext({ viewport: { width: 1366, height: 900 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
// Capture the real landing page, without running the visitor's 3D introduction.
await context.addInitScript(() => { window.__NEXA_PRERENDER__ = true; });
// No analytics hits from the build, and no third-party calls except fonts.
await context.route('**/*', (route) => {
  const url = new URL(route.request().url());
  if (url.origin === origin || /(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) return route.continue();
  return route.abort();
});

let done = 0;
for (const route of routes) {
  const file = route.path === '/' ? path.join(dist, 'index.html') : path.join(dist, route.path.slice(1), 'index.html');
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  try {
    await page.goto(origin + route.path, { waitUntil: 'load', timeout: 45000 });
    await page.waitForFunction(() => !document.querySelector('#root > .ssr-shell') && document.querySelector('#root h1'), null, { timeout: 20000 });
    // Scroll through the page so lazy and deferred sections mount, then return to the top.
    await page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      for (let y = 0; y < document.documentElement.scrollHeight; y += 500) { window.scrollTo(0, y); await wait(90); }
      window.scrollTo(0, 0);
      await wait(400);
    });
    await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {});
    const snapshot = await page.evaluate(() => {
      const root = document.getElementById('root').cloneNode(true);
      root.querySelectorAll('script, canvas, iframe, video source').forEach((el) => el.remove());
      // Stylesheets added at runtime (lazy chunks) and CSS-in-JS styles used by the snapshot.
      const sheets = [...document.querySelectorAll('link[rel="stylesheet"][href^="/assets/"]')].map((l) => l.getAttribute('href'));
      const styles = [...document.querySelectorAll('head style[data-styled], head style[data-emotion]')].map((s) => s.textContent).join('\n');
      return { html: root.innerHTML, h1: root.querySelectorAll('h1').length, sheets, styles };
    });
    if (snapshot.h1 !== 1 || snapshot.html.length < 2000) throw new Error(`unexpected render (h1=${snapshot.h1}, ${snapshot.html.length} bytes)`);

    let doc = await readFile(file, 'utf8');
    const extraSheets = snapshot.sheets.filter((href) => !doc.includes(`href="${href}"`))
      // Below-the-fold CSS: non-blocking, so it does not delay the first paint.
      .map((href) => `<link rel="stylesheet" href="${href}" media="print" onload="this.media='all'">`);
    const head = [PRERENDER_CSS, ...extraSheets, snapshot.styles ? `<style data-prerender>${snapshot.styles.replaceAll('</style', '<\\/style')}</style>` : ''].filter(Boolean).join('\n    ');
    const start = doc.indexOf('<div id="root">');
    const end = doc.lastIndexOf('</body>');
    if (start < 0 || end < 0) throw new Error('missing #root');
    doc = doc.slice(0, start) + `<div id="root">${snapshot.html}</div>\n  ` + doc.slice(end);
    doc = doc.replace(/<style id="ssr-shell-css">[\s\S]*?<\/style>/, '').replace('</head>', `    ${head}\n  </head>`);
    await writeFile(file, doc);
    done++;
    console.log(`Prerender: ${route.path.padEnd(22)} ${Math.round(Buffer.byteLength(doc) / 1024)} KB${errors.length ? `  (page errors: ${errors.length})` : ''}`);
  } catch (error) {
    console.warn(`Prerender: ${route.path} kept the shell — ${error.message.split('\n')[0]}`);
  } finally {
    await page.close();
  }
}

await browser.close();
server.close();
console.log(`Prerender: ${done}/${routes.length} pages pre-rendered with full content.`);
