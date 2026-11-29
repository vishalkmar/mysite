/*
 * Generates one 1200×630 social sharing image per page into public/og/.
 * Run after changing page titles or names:  node scripts/generate-og-images.mjs
 * (needs a local Chrome; uses the playwright dev dependency). Output is committed,
 * so the Netlify build does not need a browser.
 */
import { chromium } from 'playwright';
import { readFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { routes, ogSlug } from '../src/seo/routes.js';
import { site } from '../src/seo/site.js';

const outDir = path.resolve('public/og');
await mkdir(outDir, { recursive: true });
const logo = `data:image/png;base64,${(await readFile(path.resolve('public/logo.png'))).toString('base64')}`;
const esc = (v) => String(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;');

const card = (r) => {
  const headline = r.ogHeadline || r.title.replace(/\s*\|\s*NexaTech Innovation$/, '').replace(/^NexaTech Innovation\s*\|\s*/, '');
  const [main, sub] = headline.split(/\s*\|\s*/);
  return `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;600&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;overflow:hidden;font-family:Rubik,system-ui,sans-serif;color:#f4f6fa;background:#020617;position:relative}
.grid{position:absolute;inset:0;background-image:radial-gradient(#6ca6d940 1px,transparent 1px);background-size:30px 30px;mask-image:linear-gradient(110deg,transparent 30%,#000 90%)}
.glow{position:absolute;width:760px;height:760px;right:-220px;top:-260px;border-radius:50%;background:radial-gradient(circle,#368bff59,transparent 65%)}
.ring{position:absolute;right:90px;bottom:-140px;width:420px;height:420px;border-radius:50%;border:2px solid #82d8ff33}
.ring.two{right:170px;bottom:-60px;width:260px;height:260px;border-color:#368bff55}
.wrap{position:relative;height:100%;padding:64px 72px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:18px;font-size:28px;font-weight:600;letter-spacing:-.02em}
.brand img{width:64px;height:64px;border-radius:50%;background:#fff;object-fit:contain;padding:4px}
.brand span{color:#82d8ff}
.eyebrow{margin-top:auto;display:inline-flex;align-self:flex-start;align-items:center;gap:12px;padding:10px 20px;border:1px solid #82d8ff40;border-radius:999px;font-size:20px;letter-spacing:.16em;text-transform:uppercase;color:#8abfff}
.eyebrow i{width:10px;height:10px;border-radius:50%;background:#82d8ff;box-shadow:0 0 14px #82d8ff}
h1{margin-top:26px;font-size:${main.length > 34 ? 66 : 76}px;line-height:1.02;letter-spacing:-.05em;font-weight:600;max-width:980px}
h2{margin-top:16px;font-size:36px;font-weight:500;letter-spacing:-.03em;background:linear-gradient(90deg,#f4f6fa,#82d8ff 45%,#368bff);-webkit-background-clip:text;color:transparent;max-width:1000px}
.foot{display:flex;justify-content:space-between;align-items:center;margin-top:44px;padding-top:24px;border-top:1px solid #ffffff1f;font-size:22px;color:#aebbd0}
.foot b{font-weight:500;color:#f4f6fa}
</style></head><body><div class="grid"></div><div class="glow"></div><div class="ring"></div><div class="ring two"></div>
<div class="wrap">
  <div class="brand"><img src="${logo}" alt=""><div>NexaTech <span>Innovation</span></div></div>
  <div class="eyebrow"><i></i>${esc(r.name === 'Home' ? 'Web · App · Software · Marketing' : r.name)}</div>
  <h1>${esc(main)}</h1>${sub ? `<h2>${esc(sub)}</h2>` : ''}
  <div class="foot"><span>${esc(new URL(site.url).host)}${r.path === '/' ? '' : esc(r.path)}</span><b>Imagine. Build. Evolve.</b></div>
</div></body></html>`;
};

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const r of routes) {
  await page.setContent(card(r), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(outDir, `${ogSlug(r.path)}.jpg`), type: 'jpeg', quality: 86 });
}
await browser.close();
console.log(`Generated ${routes.length} images in public/og/`);
