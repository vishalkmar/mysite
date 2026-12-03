# Google par website laane ki checklist — NexaTech Innovation

Website: https://nexatechinnovation.in
Har step karke `[ ]` ko `[x]` kar dena.

---

## Step 0 — Deploy check (5 minute)

- [ ] Netlify → **Deploys** → latest deploy ka **log** kholo. Ye 2 lines honi chahiye:
  - `Prerender: 15/15 pages pre-rendered with full content.`
  - `SEO audit passed`
  - Agar `Chromium is not available` dikhe → site chalegi, par pre-render nahi hua. Developer ko batana.
- [ ] Browser mein kholo: `view-source:https://nexatechinnovation.in/webdevelopment`
  → page ka poora text (headings, services) dikhna chahiye.

---

## Step 1 — Google Search Console (sabse zaroori)

Link: https://search.google.com/search-console

- [ ] Sahi Google account se login karo (neeche "Kaunsa email tha?" dekho).
- [ ] Property na ho to **Domain** property banao (`nexatechinnovation.in`) aur DNS se verify karo.
  Ye http/https aur www sab cover karti hai.
- [ ] Left menu → **Sitemaps** → `sitemap.xml` likho → **Submit**.
- [ ] **Request indexing** — upar search bar mein URL daalo → "Request indexing".
  Google ek din mein ~10 hi deta hai:

  **Din 1**
  - [ ] https://nexatechinnovation.in/
  - [ ] https://nexatechinnovation.in/webdevelopment
  - [ ] https://nexatechinnovation.in/appdevelopment
  - [ ] https://nexatechinnovation.in/softwaredevelopment
  - [ ] https://nexatechinnovation.in/webdesign
  - [ ] https://nexatechinnovation.in/uiuxdesign
  - [ ] https://nexatechinnovation.in/seo
  - [ ] https://nexatechinnovation.in/digitalmarketing

  **Din 2**
  - [ ] https://nexatechinnovation.in/socialmediamarketing
  - [ ] https://nexatechinnovation.in/contentmarketing
  - [ ] https://nexatechinnovation.in/about
  - [ ] https://nexatechinnovation.in/contact
  - [ ] https://nexatechinnovation.in/faqs

- [ ] 5–7 din baad **Pages** report dekho → "Indexed" badhna chahiye.
  "Not indexed" mein kuch dikhe to screenshot lekar developer ko bhejo.

---

## Step 2 — Schema check

Link: https://search.google.com/test/rich-results

- [ ] Home page test karo → **Organization** green
- [ ] Ek service page (jaise /webdevelopment) test karo → **Breadcrumbs** green

---

## Step 3 — Bing aur DuckDuckGo (2 minute)

Link: https://www.bing.com/webmasters

- [ ] **Import from Google Search Console** dabao.

---

## Step 4 — Google Business Profile (local search ke liye)

Link: https://business.google.com

Har jagah details **bilkul same** likhni hain:

| | |
|---|---|
| Naam | NexaTech Innovation |
| Category | Website Designer (+ Software Company) |
| Address | R-11 Welcome, Shahdara, North East Delhi, Delhi 110053 |
| Phone | +91 95407 92427 |
| Email | info@nexatechinnovation.in |
| Website | https://nexatechinnovation.in |

- [ ] Profile banao aur verify karo (postcard / phone / video)
- [ ] Logo aur office ki photos daalo
- [ ] Clients se Google review likhwao

---

## Step 5 — Social profiles par website ka link

- [ ] LinkedIn company page → Website + Description + Location (naam: "NexaTech **I**nnovation", bada I)
- [ ] YouTube → About → Links → Website
- [ ] Instagram bio → website link
- [ ] Facebook page → website link
- [ ] GitHub profile → website link

---

## Step 6 — Backlinks (free company listings)

Har jagah naam, address aur phone same:

- [ ] Clutch — https://clutch.co
- [ ] GoodFirms — https://www.goodfirms.co
- [ ] DesignRush — https://www.designrush.com
- [ ] Justdial — https://www.justdial.com
- [ ] IndiaMART — https://www.indiamart.com
- [ ] Sulekha — https://www.sulekha.com

---

## Kitna time lagega

| Kab | Kya hoga |
|---|---|
| 3–10 din | Pages index hone lagenge. Check: Google par `site:nexatechinnovation.in` search karo |
| 2–4 hafte | "NexaTech Innovation" search karne par site upar |
| 2–6 mahine | "web development company Delhi" jaise keywords par ranking (content, reviews, backlinks par depend) |

---

## Kaunsa email tha? (Search Console / Tag Manager)

Website mein lage tags se email pata **nahi** chalta. Ye tareeke try karo:

1. **Har Gmail mein search karo:** `from:sc-noreply@google.com` ya `Search Console`.
   Jis inbox mein "Welcome to Search Console" / "Verified owner" mail mile, wahi account hai.
2. **Har Google account se login karke** https://search.google.com/search-console kholo.
   Jis account mein `nexatechinnovation.in` property dikhe, wahi hai.
3. Wahan **Settings → Users and permissions** mein saare owners ke email dikhte hain.
4. Tag Manager (`GTM-WS9WBKNJ`) ke liye https://tagmanager.google.com par isi tarah check karo.
5. Pehle ye email try karo: `vk722413@gmail.com` (website ke code mein yahi account use hua hai), aur aapke baaki Gmail accounts.

Agar kisi account mein na mile: kisi bhi account se **naya Domain property** bana kar DNS se verify kar lo.
Purana data nahi milega, lekin baaki sab normal kaam karega.

---

## Aage naya page banaye to (developer ke liye)

- `src/seo/routes.js` mein page ki entry daalo → `npm run build`
- Title, description, sitemap, share image, schema aur pre-render apne aap ho jaata hai
- Poori details: `docs/SEO.md`
