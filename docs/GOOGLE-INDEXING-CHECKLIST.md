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

- [x] **Import from Google Search Console** dabao. (ho gaya — sitemap, URL submission, Site Scan bhi)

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

## Step 7 — AI search (ChatGPT, Gemini, Perplexity, Copilot)

AI tools jawab dete waqt Google/Bing ke index aur dusri sites par aapke zikr se company ko pehchante hain.

**Website mein ho chuka hai (developer ne kar diya):**

- [x] Redirect error fix (`/about` jaise URLs seedha 200 dete hain)
- [x] Bing Webmaster Tools + sitemap + URL submission
- [x] IndexNow — har deploy par badle pages apne aap Bing tak jaate hain
- [x] Saare AI crawlers allowed (GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot, Google-Extended)
- [x] Schema: Organization (address, phone, area served, price), har service, aur 72 sawaal-jawab (FAQPage)
- [x] FAQs page AI-friendly (pehli line mein seedha jawab, ₹6,999 se shuru, 2–15 din)
- [x] `https://nexatechinnovation.in/llms.txt` — AI ke liye site ka saaraansh, services, kaam aur FAQs

**Aapke karne ke kaam (ek ek karke, isme push nahi chahiye):**

Har profile par details **bilkul same**: NexaTech Innovation · https://nexatechinnovation.in ·
+91 95407 92427 · info@nexatechinnovation.in · R-11 Welcome, Shahdara, North East Delhi, Delhi 110053

1. - [ ] **LinkedIn company page** poora bharo — https://www.linkedin.com/company/110428582/
   → Edit page → website, description (services), phone, location, logo, cover
2. - [x] **Clutch** (profile bana, review mein hai — schema/llms.txt mein jud gaya) (agency directory, AI "best company" jawabon mein cite karta hai) — https://clutch.co → upar **Get Listed**
3. - [x] **GoodFirms** (listing approval pending — link schema/llms.txt mein jud gaya; approve hone par URL check karna) — https://www.goodfirms.co/get-listed
4. - [ ] **DesignRush** — https://www.designrush.com → **Get Listed**
5. - [ ] **Justdial** (India local search) — https://www.justdial.com/Free-Listing
6. - [ ] **Sulekha** — https://www.sulekha.com → **List your business / Free listing**
7. - [ ] **Crunchbase** (company ki jaankari ka bada source) — https://www.crunchbase.com → sign up → **Add a company**
8. - [ ] Clients se **Clutch / GoodFirms par review** likhwao (2–3 bhi kaafi hain)
9. - [ ] Har profile ban jaane ke baad uska link developer ko do → `src/seo/site.js` ke `social`
   mein jodna hai (schema ka `sameAs`), taaki AI ko pata chale ye sab ek hi company hai.
   Saare links ek saath dena — ek hi push mein ho jayega.

Google Business Profile: verification ke bina edits nahi dikhte — office/dukaan ho tab karna.

**Har mahine check karo (5 minute):**

- [ ] Bing Webmaster → **AI Performance** — Copilot/Bing AI jawabon mein kitni baar cite hue
- [ ] Google Search Console → **Pages** (Indexed badh raha hai?) aur **Performance**
- [ ] ChatGPT, Perplexity, Gemini mein khud poochho:
  - "NexaTech Innovation kya karti hai?"
  - "best web development company in Shahdara Delhi"
  - "website banwane ka kharcha Delhi"
- [ ] Google Analytics → referral traffic: `chatgpt.com`, `perplexity.ai`, `copilot.microsoft.com`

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
