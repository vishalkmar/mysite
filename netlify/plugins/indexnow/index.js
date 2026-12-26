// IndexNow: after every production deploy goes live, tell Bing (and the other
// IndexNow search engines: Yandex, Seznam, Naver…) which pages are new or changed.
// ChatGPT search and Copilot read Bing's index, so this also helps AI search.
//
// How "changed" is decided: before publishing, the live sitemap is compared with the
// new one (dist/sitemap.xml); a page is sent when it is new or its <lastmod> moved.
// The key file public/<KEY>.txt proves to the search engines that we own the site.
// Nothing here can fail the build: every problem is only logged.
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const SITE = 'https://nexatechinnovation.in';
const KEY = 'e6b4fc7243771bd5c66fc14ed9379317';
const ENDPOINT = 'https://api.indexnow.org/indexnow';

// <loc> → <lastmod> for every page in a sitemap
function parseSitemap(xml) {
  const pages = new Map();
  for (const [, block] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim();
    if (loc) pages.set(loc, block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]?.trim() || '');
  }
  return pages;
}

let changed = [];
const isProduction = () => process.env.CONTEXT === 'production';

export const onPostBuild = async ({ constants }) => {
  if (!isProduction()) return;
  try {
    const next = parseSitemap(await readFile(path.join(constants.PUBLISH_DIR, 'sitemap.xml'), 'utf8'));
    let live = new Map();
    try {
      const res = await fetch(`${SITE}/sitemap.xml`, { signal: AbortSignal.timeout(10000) });
      if (res.ok) live = parseSitemap(await res.text());
    } catch { /* site unreachable: treat every page as new */ }
    changed = [...next].filter(([loc, lastmod]) => live.get(loc) !== lastmod).map(([loc]) => loc);
    console.log(`IndexNow: ${changed.length} new or changed page(s) to submit after the deploy.`);
  } catch (error) {
    console.log(`IndexNow: skipped (${error.message})`);
  }
};

export const onSuccess = async () => {
  if (!isProduction() || changed.length === 0) return;
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: changed }),
      signal: AbortSignal.timeout(15000),
    });
    // 200/202 = accepted. 403 = key file not found yet, 422 = URLs do not match the host.
    console.log(`IndexNow: submitted ${changed.length} URL(s) → HTTP ${res.status}`);
  } catch (error) {
    console.log(`IndexNow: submit failed (${error.message})`);
  }
};
