# Local SEO journey — East & North East Delhi

Goal: when anyone searches Google, or asks ChatGPT / Gemini / Perplexity / Copilot, for a
website, app or software company in these areas, **NexaTech Innovation** should appear:

Shahdara · Seelampur · Welcome Colony · Jafrabad (Zafrabad) · Maujpur · Babarpur ·
Krishna Nagar · Jagatpuri · East Azad Nagar · Kanti Nagar · Durgapuri · Shastri Park

Office: R-11 Welcome, Shahdara, North East Delhi 110053.

---

## Strategy

1. **One genuine page per area** — `/website-development-<area>` — with its own intro, local
   business context, focus services, area FAQs and links to neighbouring areas. No copy-paste
   pages with the name swapped (Google treats those as doorway spam).
2. **Hub page** `/areas` linking every area page.
3. **Schema**: each area page has a `Service` with `areaServed` = that locality (`Place` in Delhi,
   with alternate spellings like Zafrabad / Jagat Puri), a `FAQPage` and a 3-level breadcrumb;
   the hub has an `ItemList`; `Organization.areaServed` lists all 12 areas.
4. **Internal links**: the footer of every page links all 12 area pages and the hub.
5. **AI search**: `llms.txt` lists the areas served in person with links; the main FAQ answers
   "Which areas in Delhi do you serve in person?".
6. **Discovery**: sitemap (automatic), IndexNow to Bing on every deploy (automatic), Google
   Search Console requests (manual, below).
7. **Off-site**: Justdial / Google Business Profile with the same address and these localities.
8. **Measure → improve**: check search results every 1–2 weeks and strengthen the weak pages.

Where the content lives: `src/seo/areas.js` (all area text), `src/pages/AreaPage.jsx` and
`src/pages/AreasPage.jsx` (pages), `src/seo/head.js` (schema), `scripts/build-route-pages.mjs`
(llms.txt). To add an area, add an entry in `src/seo/areas.js` — route, sitemap, schema,
footer and llms.txt follow automatically.

---

## Round 1 — 27 Dec 2026 (done)

- [x] 12 area pages + `/areas` hub live (commit `2df6977`), all 200, pre-rendered with full content
- [x] Schema on every area page: Service (areaServed), FAQPage, BreadcrumbList; ItemList on hub
- [x] Sitemap: 12 area URLs + hub; IndexNow submitted the new URLs to Bing on deploy
- [x] Footer links to all areas on every page; FAQ + llms.txt updated
- [x] Build: 28/28 pages pre-rendered, SEO audit passed, 131 internal links verified

**Round 1b — 28 Dec 2026 (done)**

- [x] Schema: office geo coordinates, Google Maps link (`hasMap`), opening hours Mon–Sat 10:00–19:00 (`48dda4d`)
- [x] robots.txt names 22 search engines / AI crawlers explicitly, all allowed (`cb1ef97`)
- [x] AEO "Quick answers" on all 9 service pages: 26 question headings with direct answers and
      17 comparison tables; same answers in each page's FAQPage schema and in llms.txt (`f506d8d`)
      — content in `src/seo/answers.js`
- [x] AEO round 2: homepage business overview (8 Q&A with internal links — what, services,
      technologies, industries, Delhi, contact, custom work), 2 more page-specific questions per
      service (what is it / who needs it, plus process, integrations or audit), internal links
      inside answers; build now validates every Q&A (no duplicates, links resolve) — 174 Q&A on 23 pages

**Baseline searches (27 Dec 2026, right after launch — pages not yet crawled):**

| Query | NexaTech appears? | Who appears |
|---|---|---|
| NexaTech Innovation | ✅ (among other "Nexatech" companies abroad) | nexatechinnovation.in, plus NZ/UK/DE namesakes |
| website development company in Shahdara Delhi | ❌ | Pixelate Nest, Dakshaja, Webcreatix, RankGrow, GK Web, Matrix, Nexus Web Creation |
| web developer near Welcome Seelampur | ❌ | WebDesino, Justdial listings, Indian Yellow Pages, Om Soft Solution |
| app development company North East Delhi | ❌ | CreativeSquadz, Appsinvo, SmoothCoders |
| website development company in Jafrabad / Maujpur / Babarpur | ❌ | **No local company pages at all** — easiest wins |
| website designer Krishna Nagar East Delhi | ❌ | HSI Softech (IndiaMART), Singh Solutions, Traffic Tail |

### Owner tasks after Round 1

Har kaam karke `[ ]` ko `[x]` kar dena.

#### Bing Webmaster — aaj (2 minute) · https://www.bing.com/webmasters

- [ ] **Sitemaps** → `https://nexatechinnovation.in/sitemap.xml` ke aage **Resubmit** (list mein na ho to Submit sitemap)
- [ ] **URL Submission** → neeche ke saare URLs **ek saath** paste karke **Submit**:

```
https://nexatechinnovation.in/areas
https://nexatechinnovation.in/website-development-shahdara
https://nexatechinnovation.in/website-development-seelampur
https://nexatechinnovation.in/website-development-welcome-colony
https://nexatechinnovation.in/website-development-jafrabad
https://nexatechinnovation.in/website-development-maujpur
https://nexatechinnovation.in/website-development-babarpur
https://nexatechinnovation.in/website-development-krishna-nagar
https://nexatechinnovation.in/website-development-jagatpuri
https://nexatechinnovation.in/website-development-east-azad-nagar
https://nexatechinnovation.in/website-development-kanti-nagar
https://nexatechinnovation.in/website-development-durgapuri
https://nexatechinnovation.in/website-development-shastri-park
```

- [ ] 3–4 din baad: **URL Inspection** mein 2–3 URLs daal kar dekhna ki indexed hue ya nahi
      (Bing mein har URL inspect karna zaroori nahi — IndexNow ne already bhej diye hain)

#### Google Search Console — sitemap aaj, indexing 2 din mein · https://search.google.com/search-console

- [ ] **Sitemaps** → `sitemap.xml` likho → **Submit** (sabse pehle, abhi)
- [ ] **Request indexing**: upar search bar mein URL paste → Enter → **"Request indexing"**.
      Google ek din mein ~10 leta hai; "Quota exceeded" aaye to baaki agle din. Har URL ek hi baar.

**Din 1 (7 URLs)**

- [ ] `https://nexatechinnovation.in/areas`
- [ ] `https://nexatechinnovation.in/website-development-shahdara`
- [ ] `https://nexatechinnovation.in/website-development-seelampur`
- [ ] `https://nexatechinnovation.in/website-development-welcome-colony`
- [ ] `https://nexatechinnovation.in/website-development-jafrabad`
- [ ] `https://nexatechinnovation.in/website-development-maujpur`
- [ ] `https://nexatechinnovation.in/website-development-babarpur`

**Din 2 (6 URLs)**

- [ ] `https://nexatechinnovation.in/website-development-krishna-nagar`
- [ ] `https://nexatechinnovation.in/website-development-jagatpuri`
- [ ] `https://nexatechinnovation.in/website-development-east-azad-nagar`
- [ ] `https://nexatechinnovation.in/website-development-kanti-nagar`
- [ ] `https://nexatechinnovation.in/website-development-durgapuri`
- [ ] `https://nexatechinnovation.in/website-development-shastri-park`

- [ ] 3–4 din baad: URL Inspection mein 2–3 URLs check karo → "URL is on Google" dikhna chahiye

#### Baaki

- [ ] **Justdial free listing** (https://www.justdial.com/Free-Listing): address R-11 Welcome,
      categories "Website Designers", "Software Companies", "Mobile App Developers"; description
      mein ye areas likhna: Shahdara, Seelampur, Welcome, Jafrabad, Maujpur, Babarpur,
      Krishna Nagar, Jagatpuri, East Azad Nagar, Kanti Nagar, Durgapuri, Shastri Park
- [ ] 2–3 local clients se Google / Clutch review likhwao (review mein unka area aaye to aur achha)
- [ ] 7–14 din baad: developer / Claude ko bolo **"round 2 karo"**

---

## Round 2 — check after 7–14 days

Run these searches (Google, Bing, and ask ChatGPT / Perplexity / Gemini):

- website development company in <area> (each of the 12)
- website designer near <area> Delhi
- app development company in <area>
- "NexaTech Innovation" + <area>

Record per area: indexed? (Search Console → URL Inspection), position, AI mention.
Then improve the weakest pages: more local detail, extra FAQs from real customer questions,
client stories from that area, photos of real work.

## Round 3 — check after ~1 month

Search Console → Performance → filter queries containing each area name: impressions, clicks,
average position. Bing Webmaster → AI Performance. Strengthen pages with impressions but no
clicks (title/description) and areas with no impressions (more content, links, listings).
