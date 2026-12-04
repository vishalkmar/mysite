import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Mic, ArrowRight, ArrowUpRight, Check, AlertTriangle, Wrench, Globe, Plus, MapPin, FileText, Link2, Gauge } from "lucide-react";
import { SiGooglesearchconsole, SiGoogleanalytics, SiGoogletagmanager, SiSemrush, SiYoast, SiGoogle } from "react-icons/si";
import SectionHeading from "../../Ui/SectionHeading";
import useReveal from "../../Ui/useReveal";
import { WovenCloth } from "../../shaders/woven-cloth/WovenCloth";
import "../../shaders/threeui.css";
import "./seoExperience.css";

/* ---------- 0. ThreeUI WovenCloth — Washi Noren ----------
   Mounted only when the section nears the viewport: the cloth loads three.js r160
   from a CDN inside its own sandboxed iframe, so it never slows the first paint. */
function NorenShowcase() {
  const ref = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setShow(true); io.disconnect(); } }, { rootMargin: "300px" });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <section className="seo-noren" ref={ref} aria-label="Washi noren — woven cloth animation">
      <div className="shader-frame">
        {show && (
          <WovenCloth
            variant="washi"
            hue={0}
            saturation={1.00}
            brightness={1.00}
          />
        )}
      </div>
    </section>
  );
}

/* ---------- 1. Search result simulator ---------- */
const competitors = [
  { site: "directory-listing.example", title: "Top 50 Web Development Companies — Directory", desc: "Compare ratings, prices and reviews of agencies near you." },
  { site: "competitor-studio.example", title: "Web Development Services | Competitor Studio", desc: "Websites and apps for small and medium businesses." },
];

function SerpSimulator() {
  const [after, setAfter] = useState(true);
  const yours = (
    <article className="seo-serp__result seo-serp__result--yours" key="yours">
      <div className="seo-serp__site"><span className="seo-serp__fav">N</span><div><b>NexaTech Innovation</b><small>nexatechinnovation.in › webdevelopment</small></div></div>
      <h3>{after ? "Web Development Company | Custom Websites & Web Apps" : "Home"}</h3>
      <p>{after ? "Custom web development with React, Next.js, Node.js, Laravel, WordPress and Shopify: business websites, online stores, SaaS platforms…" : "Welcome to our website. Click here to learn more."}</p>
      {after && (
        <ul className="seo-serp__links">
          {["App Development", "Software Development", "SEO Services", "Contact Us"].map((l) => <li key={l}>{l}</li>)}
        </ul>
      )}
      <span className="seo-serp__badge">Your website</span>
    </article>
  );
  const others = competitors.map((c) => (
    <article className="seo-serp__result" key={c.site}>
      <div className="seo-serp__site"><span className="seo-serp__fav seo-serp__fav--muted">{c.site[0].toUpperCase()}</span><div><b>{c.site.split(".")[0].replace(/-/g, " ")}</b><small>{c.site}</small></div></div>
      <h3>{c.title}</h3>
      <p>{c.desc}</p>
    </article>
  ));
  return (
    <section className="seo-wrap seo-serp" aria-labelledby="seo-serp-title">
      <div className="seo-serp__copy">
        <p className="seo-kicker">01 · Search, seen by your customers</p>
        <h2 id="seo-serp-title">The difference between page four <span>and the first click.</span></h2>
        <p>Most people never scroll past the first few results. SEO is how your business earns that space — with a clear title, a description that answers the search, and pages Google trusts.</p>
        <div className="seo-toggle" role="group" aria-label="Compare search results">
          <button type="button" aria-pressed={!after} onClick={() => setAfter(false)}>Before SEO</button>
          <button type="button" aria-pressed={after} onClick={() => setAfter(true)}>After SEO</button>
        </div>
        <ul className="seo-serp__notes">
          <li><Check size={16} /> A unique, keyword-led title for every page</li>
          <li><Check size={16} /> Descriptions written to earn the click</li>
          <li><Check size={16} /> Structured data for sitelinks and rich results</li>
        </ul>
      </div>
      <div className="seo-serp__window" aria-live="polite">
        <div className="seo-serp__bar">
          <SiGoogle aria-hidden="true" />
          <div className="seo-serp__query"><Search size={16} aria-hidden="true" /><span>web development company in delhi</span><Mic size={16} aria-hidden="true" /></div>
        </div>
        <div className={`seo-serp__list ${after ? "is-after" : "is-before"}`}>
          {after ? [yours, ...others] : others}
          {!after && <div className="seo-serp__page"><span>Page 1 · 2 · 3 ·</span> <b>4</b></div>}
          {!after && yours}
        </div>
        <p className="seo-serp__caption">Illustrative example of a search result page.</p>
      </div>
    </section>
  );
}

/* ---------- 2. Pillars ---------- */
const pillars = [
  { key: "technical", Icon: Gauge, name: "Technical SEO", lead: "A fast, crawlable foundation Google can trust.", items: ["Site speed and Core Web Vitals", "Crawling, indexing and XML sitemaps", "Canonical URLs, redirects and 404s", "Structured data (schema.org)", "Mobile usability and HTTPS"] },
  { key: "onpage", Icon: FileText, name: "On-page SEO", lead: "Every page built around what people actually search.", items: ["Keyword research and mapping", "Titles, meta descriptions and headings", "Internal linking and anchor text", "Image optimisation and alt text", "Search-intent focused page copy"] },
  { key: "content", Icon: Search, name: "Content", lead: "Pages and articles that answer questions — and rank.", items: ["Topic clusters and content plans", "Service and landing page content", "Blog articles that target real queries", "Refreshing content that has slipped", "FAQ and comparison content"] },
  { key: "authority", Icon: Link2, name: "Authority", lead: "Signals that tell Google your site deserves to rank.", items: ["Quality backlinks and digital PR", "Business directory citations", "Brand mentions and partnerships", "Toxic link review", "Social profile consistency"] },
  { key: "local", Icon: MapPin, name: "Local SEO", lead: "Be found by customers searching near you.", items: ["Google Business Profile optimisation", "Consistent name, address and phone", "Local landing pages", "Review strategy", "Map pack visibility"] },
];

function Pillars() {
  const [active, setActive] = useState(0);
  const p = pillars[active];
  return (
    <section className="seo-pillars-section">
      <SectionHeading eyebrow="What we optimise" index="05 pillars" title="Five pillars." accent="One strategy." copy="Rankings come from everything working together. We cover every layer of search, not just keywords." />
      <div className="seo-wrap seo-pillars">
        <div className="seo-pillars__tabs" role="tablist" aria-label="SEO pillars">
          {pillars.map((x, i) => (
            <button key={x.key} type="button" role="tab" aria-selected={active === i} aria-controls="seo-pillar-panel" onClick={() => setActive(i)}>
              <span className="seo-pillars__num">{String(i + 1).padStart(2, "0")}</span>
              <x.Icon size={20} aria-hidden="true" />
              <span>{x.name}</span>
            </button>
          ))}
        </div>
        <div className="seo-pillars__panel" id="seo-pillar-panel" role="tabpanel" key={p.key}>
          <span className="seo-pillars__big" aria-hidden="true">{String(active + 1).padStart(2, "0")}</span>
          <h3>{p.name}</h3>
          <p>{p.lead}</p>
          <ul>{p.items.map((it) => <li key={it}><Check size={16} aria-hidden="true" />{it}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. Audit ---------- */
const audit = [
  ["pass", "HTTPS and secure pages"],
  ["pass", "Mobile-friendly layout"],
  ["warn", "Slow Largest Contentful Paint on mobile"],
  ["fix", "Duplicate titles on 6 pages"],
  ["warn", "Images without alt text"],
  ["fix", "Broken internal links"],
  ["pass", "XML sitemap submitted"],
  ["warn", "Thin content on service pages"],
];
const statusIcon = { pass: Check, warn: AlertTriangle, fix: Wrench };
const statusText = { pass: "Passed", warn: "Improve", fix: "Fix" };

function Audit() {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <section className="seo-wrap seo-audit" ref={ref} aria-labelledby="seo-audit-title">
      <div className="seo-audit__copy" data-nx-reveal>
        <p className="seo-kicker">03 · Where every project starts</p>
        <h2 id="seo-audit-title">A complete SEO audit, <span>in plain language.</span></h2>
        <p>Before changing anything, we check how search engines see your site today — speed, structure, content and links — and turn it into a prioritised list of fixes.</p>
        <Link to="/contact" className="seo-btn">Request an SEO audit <ArrowRight size={17} /></Link>
      </div>
      <div className="seo-audit__report" data-nx-reveal>
        <div className="seo-audit__head">
          <div><small>SEO AUDIT REPORT</small><b>yourwebsite.com</b></div>
          <span className="seo-audit__sample">Sample</span>
        </div>
        <div className="seo-audit__scores">
          {[["Technical", 72], ["On-page", 58], ["Content", 64], ["Authority", 41]].map(([label, value]) => (
            <div key={label} className="seo-audit__score" style={{ "--v": value }}>
              <div className="seo-audit__ring"><span>{value}</span></div>
              <small>{label}</small>
            </div>
          ))}
        </div>
        <ul className="seo-audit__list">
          {audit.map(([s, label]) => { const Icon = statusIcon[s]; return (
            <li key={label} className={`is-${s}`}><Icon size={15} aria-hidden="true" /><span>{label}</span><em>{statusText[s]}</em></li>
          ); })}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 4. Roadmap ---------- */
const roadmap = [
  ["Month 1", "Audit & foundations", "Technical fixes, tracking setup, keyword research and a page-by-page plan."],
  ["Month 2", "On-page & content", "Titles, descriptions, headings, internal links and new or improved page content."],
  ["Month 3", "Authority & local", "Directory citations, backlinks, Google Business Profile and review strategy."],
  ["Ongoing", "Measure & grow", "Monthly reports, new content, and doubling down on what moves rankings."],
];

function Roadmap() {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <section className="seo-roadmap-section">
      <SectionHeading eyebrow="How it unfolds" index="First 90 days" title="A clear roadmap." accent="Month by month." copy="SEO compounds over time. You always know what we are working on and why." />
      <ol className="seo-wrap seo-roadmap" ref={ref}>
        {roadmap.map(([when, title, copy], i) => (
          <li key={when} data-nx-reveal style={{ "--nx-delay": `${i * 90}ms` }}>
            <span className="seo-roadmap__dot" aria-hidden="true" />
            <small>{when}</small>
            <h3>{title}</h3>
            <p>{copy}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------- 5. Tools & reporting ---------- */
const tools = [
  [SiGooglesearchconsole, "Search Console"], [SiGoogleanalytics, "Google Analytics 4"], [SiGoogletagmanager, "Tag Manager"],
  [SiSemrush, "Semrush"], [SiYoast, "Yoast SEO"], [Globe, "Screaming Frog"], [Search, "Ahrefs"], [Gauge, "PageSpeed Insights"],
];
const report = ["Keyword rankings and movement", "Organic traffic and conversions", "Pages gaining and losing visibility", "Technical issues found and fixed", "Backlinks earned", "Next month's priorities"];

function ToolsAndReport() {
  return (
    <section className="seo-wrap seo-tools" aria-labelledby="seo-tools-title">
      <div className="seo-tools__grid">
        <div>
          <p className="seo-kicker">05 · Tools & reporting</p>
          <h2 id="seo-tools-title">Measured with the tools <span>Google itself uses.</span></h2>
          <ul className="seo-tools__logos">
            {tools.map((tool) => { const [Icon, name] = tool; return <li key={name}><Icon aria-hidden="true" />{name}</li>; })}
          </ul>
        </div>
        <div className="seo-tools__report">
          <small>Every month you receive</small>
          <h3>A report you can actually read.</h3>
          <ul>{report.map((r) => <li key={r}><Check size={16} aria-hidden="true" />{r}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- 6. FAQ & CTA ---------- */
const faqs = [
  ["What is SEO and why is it important for my business?", "SEO (Search Engine Optimization) improves your website’s visibility in search engines like Google, helping potential customers find you organically and increasing traffic without paid ads."],
  ["What’s the difference between on-page and off-page SEO?", "On-page SEO focuses on optimizing your website content, meta tags, and structure. Off-page SEO involves building backlinks, social signals, and improving your site’s authority externally."],
  ["How long does it take to see SEO results?", "SEO is a long-term strategy. Typically, noticeable improvements in rankings and traffic appear within 3–6 months, depending on competition and effort."],
  ["Do you perform keyword research?", "Yes, we conduct thorough keyword research using tools like SEMrush and Google Keyword Planner to target terms your audience is actively searching for."],
  ["Will you optimize my website's speed and mobile usability?", "Absolutely. We optimize load speed, mobile responsiveness, and Core Web Vitals to enhance both user experience and SEO rankings."],
  ["Do you provide SEO reports and analytics?", "Yes, we provide monthly SEO reports showing keyword rankings, traffic, backlinks, technical issues, and suggested improvements."],
];

function FaqAndCta() {
  return (
    <>
      <section className="seo-wrap seo-faq" aria-labelledby="seo-faq-title">
        <div className="seo-faq__side">
          <p className="seo-kicker">06 · Questions</p>
          <h2 id="seo-faq-title">SEO, <span>answered.</span></h2>
          <p>Still unsure where to start? A free audit call is the quickest way to find out.</p>
        </div>
        <div className="seo-faq__list">
          {faqs.map(([q, a]) => (
            <details key={q}><summary>{q}<Plus size={20} aria-hidden="true" /></summary><p>{a}</p></details>
          ))}
        </div>
      </section>
      <section className="seo-wrap seo-cta">
        <div className="seo-cta__box">
          <div className="seo-cta__search" aria-hidden="true"><Search size={18} /><span>your business, found first</span></div>
          <h2>Ready to be found first?</h2>
          <p>Tell us your website and your goals. We will show you where you stand and what to fix first.</p>
          <div className="seo-cta__actions">
            <Link to="/contact" className="seo-btn">Get a free SEO audit <ArrowUpRight size={17} /></Link>
            <Link to="/digitalmarketing" className="seo-link">Explore digital marketing</Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default function SeoExperience() {
  return (
    <main className="seo-x">
      <NorenShowcase />
      <SerpSimulator />
      <Pillars />
      <Audit />
      <Roadmap />
      <ToolsAndReport />
      <FaqAndCta />
    </main>
  );
}
