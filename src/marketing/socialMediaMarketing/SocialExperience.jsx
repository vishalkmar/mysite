import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, MessageCircle, Send, Bookmark, Play, ThumbsUp, Repeat2, Compass, Film, Megaphone, Users, BarChart3, Sparkles, CalendarDays, ArrowUpRight, Check, Plus } from "lucide-react";
import { SiInstagram, SiFacebook, SiLinkedin, SiYoutube } from "react-icons/si";
import SectionHeading from "../../Ui/SectionHeading";
import useReveal from "../../Ui/useReveal";
import "./socialExperience.css";

/* ---------- 1. Platforms ---------- */
const platforms = [
  { key: "instagram", name: "Instagram", Icon: SiInstagram, best: "Brand discovery, visual products and younger audiences.", formats: ["Reels", "Carousels", "Stories", "Collabs"], post: { kind: "reel", caption: "Behind the build: from sketch to launch in 30 seconds.", tag: "#nexatech #webdesign" } },
  { key: "facebook", name: "Facebook", Icon: SiFacebook, best: "Local businesses, communities and lead-generation ads.", formats: ["Lead ads", "Groups", "Video", "Events"], post: { kind: "card", caption: "Need a website that brings in enquiries? Book a free consultation this week.", tag: "Sponsored" } },
  { key: "linkedin", name: "LinkedIn", Icon: SiLinkedin, best: "B2B services, hiring and founder-led thought leadership.", formats: ["Document posts", "Articles", "Founder posts", "Company page"], post: { kind: "doc", caption: "5 signs your business has outgrown spreadsheets — and what to build instead.", tag: "Document · 6 pages" } },
  { key: "youtube", name: "YouTube", Icon: SiYoutube, best: "Long-form education, tutorials and search-driven discovery.", formats: ["Shorts", "Tutorials", "Case studies", "Live"], post: { kind: "video", caption: "How we build a business website in 7 days — full walkthrough", tag: "12:48" } },
];

function PostPreview({ platform }) {
  const { post, name } = platform;
  return (
    <div className={`smm-post smm-post--${post.kind}`} key={platform.key}>
      <div className="smm-post__head"><span className="smm-post__avatar">N</span><div><b>nexatechinnovation</b><small>{post.tag}</small></div></div>
      <div className="smm-post__media" aria-hidden="true">
        {post.kind === "reel" && <><span className="smm-post__big">Sketch<br /><em>→ Launch</em></span><Play size={34} className="smm-post__play" /></>}
        {post.kind === "card" && <><span className="smm-post__big">More<br /><em>enquiries.</em></span><span className="smm-post__cta">Book now</span></>}
        {post.kind === "doc" && <><span className="smm-post__big">5 signs<br /><em>you need software</em></span><span className="smm-post__pages">1 / 6</span></>}
        {post.kind === "video" && <><span className="smm-post__big">Website<br /><em>in 7 days</em></span><Play size={40} className="smm-post__play" /></>}
      </div>
      <div className="smm-post__actions" aria-hidden="true">
        {name === "LinkedIn" ? <><ThumbsUp size={18} /><MessageCircle size={18} /><Repeat2 size={18} /><Send size={18} /></> : <><Heart size={18} /><MessageCircle size={18} /><Send size={18} /><Bookmark size={18} className="smm-post__save" /></>}
      </div>
      <p className="smm-post__caption"><b>nexatechinnovation</b> {post.caption}</p>
    </div>
  );
}

function Platforms() {
  const [active, setActive] = useState(0);
  const p = platforms[active];
  return (
    <section className="smm-platforms-section">
      <SectionHeading eyebrow="Where your audience scrolls" index="04 platforms" title="Right platform." accent="Right message." copy="Every platform has its own language. We plan content for the ones your customers actually use." />
      <div className="smm-wrap smm-platforms">
        <div className="smm-platforms__list" role="tablist" aria-label="Social platforms">
          {platforms.map((x, i) => (
            <button key={x.key} type="button" role="tab" aria-selected={active === i} aria-controls="smm-platform-panel" onClick={() => setActive(i)}>
              <x.Icon aria-hidden="true" /><span>{x.name}</span><ArrowUpRight size={18} aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className="smm-platforms__panel" id="smm-platform-panel" role="tabpanel">
          <div className="smm-platforms__info" key={p.key}>
            <p className="smm-kicker">Best for</p>
            <h3>{p.best}</h3>
            <p className="smm-kicker smm-kicker--gap">Formats that work</p>
            <ul>{p.formats.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
          <div className="smm-platforms__phone"><PostPreview platform={p} /><small>Sample post</small></div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 2. Services bento ---------- */
// Order fills a 3 × 3 grid exactly: wide (2) + 1, tall (2 rows) + 1 + 1, then 1 + 1.
const services = [
  { Icon: Compass, title: "Strategy & audits", copy: "Audience research, competitor review and a clear plan for what to post, where and why.", size: "wide" },
  { Icon: Sparkles, title: "Content creation", copy: "Graphics, carousels and captions in your brand voice." },
  { Icon: Megaphone, title: "Paid social ads", copy: "Meta and LinkedIn campaigns with targeting, A/B tests and conversion tracking — every rupee measured against leads and sales.", size: "tall" },
  { Icon: Film, title: "Reels & shorts", copy: "Scripts, editing and trends adapted to your brand." },
  { Icon: Users, title: "Community management", copy: "Replies, DMs and comments handled so no customer is left waiting." },
  { Icon: Heart, title: "Influencer collaborations", copy: "Finding creators who fit your audience and managing the partnership." },
  { Icon: BarChart3, title: "Analytics & reporting", copy: "Reach, engagement, clicks and leads in one monthly report." },
];

function Services() {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <section className="smm-services-section">
      <SectionHeading eyebrow="What we handle" index="End-to-end" title="From idea" accent="to inbox." copy="Strategy, content, ads and community — one team running your social presence." align="center" />
      <div className="smm-wrap smm-bento" ref={ref}>
        {services.map((s, i) => (
          <article key={s.title} className={`smm-bento__card ${s.size ? `smm-bento__card--${s.size}` : ""}`} data-nx-reveal style={{ "--nx-delay": `${(i % 3) * 80}ms` }}>
            <span className="smm-bento__icon"><s.Icon size={22} aria-hidden="true" /></span>
            <h3>{s.title}</h3>
            <p>{s.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- 3. Content calendar ---------- */
const week = [
  ["Mon", "Carousel", "5 tips your customers search for", "edu"],
  ["Tue", "Story", "Poll: what should we build next?", "eng"],
  ["Wed", "Reel", "Behind the scenes of a launch", "brand"],
  ["Thu", "Ad", "Lead campaign · free consultation", "ad"],
  ["Fri", "Post", "Client result + testimonial", "proof"],
  ["Sat", "Reel", "Trend adapted to your niche", "brand"],
  ["Sun", "Story", "Weekly recap and Q&A", "eng"],
];
const legend = [["edu", "Educate"], ["eng", "Engage"], ["brand", "Brand"], ["proof", "Proof"], ["ad", "Paid"]];

function Calendar() {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <section className="smm-wrap smm-calendar" ref={ref} aria-labelledby="smm-cal-title">
      <div className="smm-calendar__copy" data-nx-reveal>
        <p className="smm-kicker">03 · Consistency, planned</p>
        <h2 id="smm-cal-title">A month of content, <span>approved in one go.</span></h2>
        <p>You review a full content calendar before anything goes live. Every post has a purpose — to educate, engage, build the brand, prove results or convert.</p>
        <ul className="smm-calendar__legend">{legend.map(([k, l]) => <li key={k} className={`is-${k}`}><i />{l}</li>)}</ul>
      </div>
      <div className="smm-calendar__board" data-nx-reveal>
        <div className="smm-calendar__bar"><CalendarDays size={18} aria-hidden="true" /><b>Content calendar</b><span>Sample week</span></div>
        <ol>
          {week.map(([day, format, title, kind]) => (
            <li key={day} className={`is-${kind}`}>
              <span className="smm-calendar__day">{day}</span>
              <div><em>{format}</em><b>{title}</b></div>
              <Check size={16} aria-hidden="true" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- 4. Funnel ---------- */
const funnel = [
  ["Reach", "Reels, collaborations and targeted ads put your brand in front of new people."],
  ["Engagement", "Useful, entertaining posts turn viewers into followers who comment and share."],
  ["Clicks & leads", "Clear calls to action, lead forms and DMs bring enquiries to your inbox."],
  ["Customers", "Retargeting, proof and fast replies turn interest into paying customers."],
];

function Funnel() {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <section className="smm-funnel-section">
      <SectionHeading eyebrow="Followers are not the goal" index="Growth funnel" title="From scroll" accent="to sale." copy="We plan social media around business results — every stage has content and a metric." />
      <ol className="smm-wrap smm-funnel" ref={ref}>
        {funnel.map(([title, copy], i) => (
          <li key={title} data-nx-reveal style={{ "--i": i, "--nx-delay": `${i * 90}ms` }}>
            <span className="smm-funnel__bar"><b>{String(i + 1).padStart(2, "0")}</b>{title}</span>
            <p>{copy}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------- 5. FAQ & CTA ---------- */
const faqs = [
  ["What is social media marketing and why is it important?", "Social media marketing uses platforms like Facebook, Instagram, LinkedIn, and Twitter to promote your brand, build relationships, and drive targeted traffic to your business."],
  ["Which platforms do you manage?", "We manage Facebook, Instagram, LinkedIn, Twitter, Pinterest, and YouTube — based on where your target audience is most active."],
  ["Do you create content for social media posts?", "Yes, we handle everything from strategy and content planning to creating graphics, writing captions, and scheduling posts."],
  ["Can you run paid ad campaigns on social media?", "Absolutely. We create and manage paid ad campaigns with targeting, A/B testing, and optimization for conversions and engagement."],
  ["How do you measure the effectiveness of campaigns?", "We track reach, engagement, follower growth, clicks, and conversions using analytics tools and provide detailed monthly reports."],
  ["Will you help grow my audience organically?", "Yes, we use a combination of consistent posting, hashtags, engagement strategies, and community building to grow your audience over time."],
];

function FaqAndCta() {
  return (
    <>
      <section className="smm-faq-section">
        <SectionHeading eyebrow="Questions" index="06 answers" title="Before you" accent="hit post." />
        <div className="smm-wrap smm-faq">
          {faqs.map(([q, a]) => (
            <details key={q}><summary><span>{q}</span><Plus size={18} aria-hidden="true" /></summary><p>{a}</p></details>
          ))}
        </div>
      </section>
      <section className="smm-wrap smm-cta">
        <div className="smm-cta__box">
          <div className="smm-cta__chips" aria-hidden="true"><span><Heart size={14} /> 2.4k</span><span><MessageCircle size={14} /> 186</span><span><Send size={14} /> 92</span></div>
          <h2>Let’s make your brand impossible to scroll past.</h2>
          <p>Tell us about your audience and goals. We will come back with a content plan and the platforms to start with.</p>
          <Link to="/contact" className="smm-btn">Plan my social media <ArrowUpRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}

export default function SocialExperience() {
  return (
    <main className="smm-x">
      <Platforms />
      <Services />
      <Calendar />
      <Funnel />
      <FaqAndCta />
    </main>
  );
}
