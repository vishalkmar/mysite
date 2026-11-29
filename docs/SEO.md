# SEO guide — nexatechinnovation.in

How search, social sharing and structured data work on this site, and what to do when pages change.

## Where things live

| What | File |
| --- | --- |
| Brand details: name, URL, logo, phone, email, address, social profiles, founder | `src/seo/site.js` |
| Every public page: title, description, target keyword, schema type, sitemap priority, portfolio images | `src/seo/routes.js` |
| Builds the `<head>` (meta, Open Graph, Twitter, canonical) and the JSON-LD graph | `src/seo/head.js` |
| Keeps `<head>` in sync during in-app navigation | `src/seo/SeoManager.jsx` (mounted in `src/App.jsx`) |
| Visible breadcrumbs (Home / Page) | `src/seo/Breadcrumbs.jsx` |
| Per-route HTML, 404 page, sitemap, robots.txt, Netlify redirects | `scripts/build-route-pages.mjs` |
| Build-time checks (fails the build on SEO regressions) | `scripts/seo-audit.mjs` |
| Social share images (`public/og/*.jpg`) | `scripts/generate-og-images.mjs` |
| Full-page pre-rendering (SSG) | `scripts/prerender.mjs` + `src/routePages.jsx` |

`index.html` contains a `<!--seo-->` placeholder. Never hard-code titles, descriptions, canonical URLs or JSON-LD in components — they would conflict with the central data.

## What the build produces

`npm run build` runs `vite build`, then `build-route-pages.mjs`, then `prerender.mjs`, then `seo-audit.mjs`.

- **One HTML document per page** (`dist/<page>/index.html`) with that page's title, description, robots, canonical, Open Graph and Twitter tags, one JSON-LD graph, preloads for only that page's JS/CSS, and a pre-rendered shell inside `#root` (H1, description, breadcrumb, links to every page). React replaces the shell on load, so crawlers that do not run JavaScript still see real content.
- **Full pre-rendered content** (`prerender.mjs`): headless Chromium opens every built page, scrolls through it and writes the complete `#root` HTML into that page's file — the same result as Next.js static generation. Google gets all text, headings and links in the first response. In the browser, `main.jsx` loads the current page's code first and React replaces the snapshot with the same page in one step (no blank state). Until React is ready, entrance animations are disabled (`html:not(.app-ready)`), so the snapshot shows the final state. If Chromium is missing, or a page fails, the build continues and that page keeps the shell. Netlify installs Chromium in the build command (`netlify.toml`).
- **`404.html`** — `noindex`, served with a real 404 status for unknown URLs.
- **`sitemap.xml`** — every page with `lastmod` from git history, plus image entries (share card and portfolio screenshots).
- **`robots.txt`** — allows everything except `/.netlify/`, points to the sitemap.
- **`_redirects`** — `www` → apex (301), legacy URLs (301), one rewrite per page, then the 404 fallback.
- **Deploy previews / branch deploys** (Netlify `CONTEXT` other than `production`) also get `_headers` with `X-Robots-Tag: noindex, nofollow`.

## Structured data

Every indexable page has one `@graph`:

- `Organization` + `ProfessionalService` (name, logo, image, address, phone, email, contact point, `sameAs` social profiles, founder)
- `WebSite`
- `WebPage` (or `AboutPage` / `ContactPage`)
- `BreadcrumbList` (all pages except home)
- `Service` (service pages)

Do not add `AggregateRating` or `Review` markup for the company's own testimonials — Google treats self-serving reviews as spam. `HowTo` is no longer shown by Google; `FAQPage` rich results are limited to government and health sites.

## Common tasks

### Add a new page
1. Add the `<Route>` in `src/App.jsx` and its import in `pageImports` / `importsByPath`.
2. Add an entry to `routes` in `src/seo/routes.js` (unique `title` ≤ 60 characters, unique `description` 120–160 characters, `keyword`, `name`, `type`, `source`, `priority`, `changefreq`; `service` for service pages).
3. Run `node scripts/generate-og-images.mjs` to create its share image, and commit `public/og/`.
4. Run `npm run build`. The audit fails if the route has no SEO entry, metadata is duplicated, the share image is missing, or a link is broken.

### Rename or remove a page
Add `['/old-path', '/new-path']` to `legacyRedirects` in `src/seo/routes.js` so the old URL keeps its ranking through a 301.

### Change a title or description
Edit `src/seo/routes.js`, then regenerate share images (`node scripts/generate-og-images.mjs`) if the title changed.

### Add a social profile
Add it to `site.social` in `src/seo/site.js`. It is used for `Organization.sameAs`, the footer and the social sidebar. Link back to the website from the profile itself.

### Images
- Use WebP, sized close to how large it is displayed, with a descriptive file name (`seo-strategy-showcase.webp`, not `two.jpg`).
- Give every `<img>` meaningful `alt` text (empty `alt=""` only for decorative images) and `width`/`height`.
- Portfolio screenshots have a 720px copy (`*-720.webp`); use `projectSrcSet()` from `src/serviceKit/projectData.js`.

## Checks

| Command | What it does |
| --- | --- |
| `npm run build` | Build + route pages + audit (fails on errors) |
| `npm run seo:audit` | Re-run the audit on an existing `dist/` |

The audit checks: one title per page, missing/duplicate titles and descriptions, canonical and `og:url`, robots, Open Graph and Twitter tags, share image files, JSON-LD validity and required types, one pre-rendered H1, the 404 page, sitemap coverage, robots.txt, the redirect order, every `<Route>` having SEO data, and every internal link in `src/` pointing to a real page, redirect or file.

## After each deploy (manual)

1. Google Search Console → Sitemaps → submit `https://nexatechinnovation.in/sitemap.xml` (once; it is re-read automatically).
2. URL Inspection → "Request indexing" for pages whose content changed.
3. Rich Results Test (https://search.google.com/test/rich-results) on the home page and one service page.
4. LinkedIn Post Inspector (https://www.linkedin.com/post-inspector/) to refresh share previews.
5. PageSpeed Insights (https://pagespeed.web.dev/) for Core Web Vitals on mobile.

## Outside the codebase

- Google Business Profile with exactly the same name, address and phone as `src/seo/site.js`.
- Each social profile links to https://nexatechinnovation.in.
- GA4 and consent mode are configured inside the Google Tag Manager container (`GTM-WS9WBKNJ`).
