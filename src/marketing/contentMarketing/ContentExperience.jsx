import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Check, Plus, Clock, Quote } from "lucide-react";
import SectionHeading from "../../Ui/SectionHeading";
import useReveal from "../../Ui/useReveal";
import "./contentExperience.css";

/* ---------- 1. Content types ---------- */
const types = [
  { name: "Blog articles & SEO content", goal: "Rank on Google and answer the questions your customers search.", get: ["Keyword-led topic plan", "1,200–2,500 word articles", "Meta titles, descriptions and internal links"] },
  { name: "Website & landing page copy", goal: "Explain what you do clearly — and turn visitors into enquiries.", get: ["Home, service and about pages", "Headlines and calls to action", "Copy written for SEO and conversion"] },
  { name: "Case studies", goal: "Prove results with real stories that sales teams can share.", get: ["Client interview and outline", "Problem → solution → result structure", "Web, PDF and social versions"] },
  { name: "Video scripts", goal: "Short and long-form scripts that hold attention to the end.", get: ["Hooks for the first 3 seconds", "Reels, YouTube and explainer scripts", "On-screen text and captions"] },
  { name: "Email newsletters", goal: "Stay in your customers’ inbox with something worth opening.", get: ["Welcome and nurture sequences", "Monthly newsletters", "Subject lines tested for opens"] },
  { name: "Social media copy", goal: "Captions and carousels that sound like your brand everywhere.", get: ["Platform-specific captions", "Carousel and post copy", "Hashtag and CTA guidance"] },
  { name: "Infographics & visual content", goal: "Turn complex ideas into content people save and share.", get: ["Data research and storyline", "Infographic and carousel copy", "Design-ready briefs"] },
];

function ContentTypes() {
  const [active, setActive] = useState(0);
  const t = types[active];
  return (
    <section className="cmk-types-section">
      <SectionHeading eyebrow="What we write" index="07 formats" title="Words for" accent="every channel." copy="One content team for your website, blog, inbox and social feeds — all in the same voice." />
      <div className="cmk-wrap cmk-types">
        <ol className="cmk-types__index" role="tablist" aria-label="Content formats">
          {types.map((x, i) => (
            <li key={x.name}>
              <button type="button" role="tab" aria-selected={active === i} aria-controls="cmk-type-panel" onClick={() => setActive(i)}>
                <span className="cmk-types__no">{String(i + 1).padStart(2, "0")}</span>
                <span className="cmk-types__name">{x.name}</span>
                <ArrowRight size={20} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
        <aside className="cmk-types__card" id="cmk-type-panel" role="tabpanel" key={active}>
          <span className="cmk-types__issue">No. {String(active + 1).padStart(2, "0")}</span>
          <h3>{t.name}</h3>
          <p>{t.goal}</p>
          <small>What you get</small>
          <ul>{t.get.map((g) => <li key={g}><Check size={16} aria-hidden="true" />{g}</li>)}</ul>
          <Link to="/contact" className="cmk-link">Start with this <ArrowUpRight size={16} /></Link>
        </aside>
      </div>
    </section>
  );
}

/* ---------- 2. Anatomy of an article ---------- */
const notes = [
  ["Search-intent headline", "Matches what people type into Google, with the keyword up front."],
  ["A hook, not a warm-up", "The first two lines tell readers they are in the right place."],
  ["Scannable structure", "Clear H2s, short paragraphs and lists — for readers and for search engines."],
  ["Proof and expertise", "Examples, data and quotes that build trust and authority."],
  ["Internal links", "Guides readers to your service pages and keeps them on your site."],
  ["One clear call to action", "Every article ends with the next step: a call, a download or an enquiry."],
];

function Anatomy() {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <section className="cmk-anatomy-section">
      <SectionHeading eyebrow="What makes content work" index="Anatomy of an article" title="Written to rank." accent="Built to convert." copy="Every piece we publish follows the same principles — so it earns traffic and turns readers into customers." />
      <div className="cmk-wrap cmk-anatomy" ref={ref}>
        <article className="cmk-article" data-nx-reveal aria-label="Sample article layout">
          <div className="cmk-article__meta"><span>Guide</span><span><Clock size={13} aria-hidden="true" /> 7 min read</span></div>
          <p className="cmk-article__title">How much does a business website cost in 2026? <i>1</i></p>
          <p className="cmk-article__lead">If you are planning a new website, the honest answer is “it depends” — so here is exactly what it depends on. <i>2</i></p>
          <div className="cmk-article__lines" aria-hidden="true"><span /><span /><span className="short" /></div>
          <p className="cmk-article__h2">What affects the price? <i>3</i></p>
          <div className="cmk-article__lines" aria-hidden="true"><span /><span className="short" /></div>
          <blockquote><Quote size={16} aria-hidden="true" /> A clear scope saved us weeks and a third of the budget. <i>4</i></blockquote>
          <p className="cmk-article__text">Read our guide to <u>custom web development</u> for a full breakdown. <i>5</i></p>
          <span className="cmk-article__cta">Get a free quote <i>6</i></span>
        </article>
        <ol className="cmk-notes">
          {notes.map(([title, copy], i) => (
            <li key={title} data-nx-reveal style={{ "--nx-delay": `${i * 70}ms` }}>
              <span>{i + 1}</span>
              <div><h3>{title}</h3><p>{copy}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- 3. Pillars ---------- */
const pillars = [
  ["Educate", "Guides, how-tos and explainers that answer real questions.", ["How to choose a CRM", "Website vs web app", "SEO basics for owners"]],
  ["Inspire", "Ideas, trends and stories that make people stop and think.", ["Design trends this year", "Founder lessons", "Behind the scenes"]],
  ["Prove", "Results and stories that show you can deliver.", ["Client case studies", "Before & after", "Testimonials"]],
  ["Convert", "Content that helps a ready buyer say yes.", ["Pricing guides", "Comparison pages", "FAQs and offers"]],
];

function Pillars() {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <section className="cmk-wrap cmk-pillars" ref={ref} aria-labelledby="cmk-pillars-title">
      <div className="cmk-pillars__head" data-nx-reveal>
        <p className="cmk-kicker">03 · Content pillars</p>
        <h2 id="cmk-pillars-title">Four reasons <span>to publish.</span></h2>
      </div>
      <div className="cmk-pillars__grid">
        {pillars.map(([name, copy, examples], i) => (
          <article key={name} data-nx-reveal style={{ "--nx-delay": `${i * 80}ms` }}>
            <span className="cmk-pillars__no">0{i + 1}</span>
            <h3>{name}</h3>
            <p>{copy}</p>
            <ul>{examples.map((e) => <li key={e}>{e}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- 4. Process ---------- */
const steps = [
  ["Research", "Audience, competitors and the questions people search."],
  ["Plan", "Topics, keywords and a calendar you approve upfront."],
  ["Write", "Drafts in your brand voice by specialist writers."],
  ["Edit & optimise", "Fact checks, SEO optimisation and readability."],
  ["Publish & share", "Formatted, published and repurposed for social and email."],
  ["Measure", "Traffic, rankings and leads — then we refine the plan."],
];

function Process() {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <section className="cmk-process-section">
      <SectionHeading eyebrow="How we work" index="06 steps" title="From blank page" accent="to published." align="center" />
      <ol className="cmk-wrap cmk-process" ref={ref}>
        {steps.map(([title, copy], i) => (
          <li key={title} data-nx-reveal style={{ "--nx-delay": `${(i % 3) * 80}ms` }}>
            <span className="cmk-process__no">{String(i + 1).padStart(2, "0")}</span>
            <h3>{title}</h3>
            <p>{copy}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------- 5. FAQ & CTA ---------- */
const faqs = [
  ["What is your approach to content marketing?", "We develop a strategy based on your brand goals, target audience, and channels. Then we create SEO-optimized content tailored for engagement and conversion."],
  ["What types of content do you create?", "We create blogs, articles, social media posts, infographics, videos, email newsletters, and case studies based on your business objectives."],
  ["Do you handle content planning and scheduling?", "Yes, we offer complete editorial planning, including content calendars, topic research, and scheduled publishing across platforms."],
  ["Can you optimize content for SEO?", "Absolutely. We ensure all content includes relevant keywords, proper structure, and meta tags to improve search engine visibility."],
  ["Do you offer content writing only in English?", "While English is our primary language, we can accommodate content in other languages depending on project requirements."],
  ["How do you measure content marketing success?", "We track performance through metrics like traffic, engagement, lead generation, and conversions using tools like Google Analytics and social insights."],
];

function FaqAndCta() {
  return (
    <>
      <section className="cmk-wrap cmk-faq" aria-labelledby="cmk-faq-title">
        <div className="cmk-faq__head">
          <p className="cmk-kicker">05 · Questions</p>
          <h2 id="cmk-faq-title">The editor’s <span>notes.</span></h2>
        </div>
        <div className="cmk-faq__list">
          {faqs.map(([q, a], i) => (
            <details key={q}>
              <summary><span className="cmk-faq__no">{String(i + 1).padStart(2, "0")}</span><span>{q}</span><Plus size={20} aria-hidden="true" /></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="cmk-wrap cmk-cta">
        <p className="cmk-cta__quote">“Good content <em>earns</em> attention.<br />Great content <em>keeps</em> it.”</p>
        <div className="cmk-cta__row">
          <p>Tell us about your audience. We will send back a 30-day content plan to start with.</p>
          <Link to="/contact" className="cmk-btn">Get my content plan <ArrowUpRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}

export default function ContentExperience() {
  return (
    <main className="cmk-x">
      <ContentTypes />
      <Anatomy />
      <Pillars />
      <Process />
      <FaqAndCta />
    </main>
  );
}
