import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Search, MousePointerClick, Share2, Mail, PenLine, BarChart3, ArrowUpRight, Check, Plus, ClipboardList, Target, Rocket, SlidersHorizontal, FileBarChart, TrendingUp } from "lucide-react";
import SectionHeading from "../../Ui/SectionHeading";
import useReveal from "../../Ui/useReveal";
import "./digitalExperience.css";

/* ---------- 1. Channel mixer ---------- */
const channels = [
  { key: "seo", Icon: Search, name: "SEO", line: "Be found when customers search.", does: ["Technical and on-page SEO", "Keyword strategy and content", "Local SEO and Google Business Profile"], kpis: ["Organic traffic", "Keyword rankings", "Organic leads"], link: ["/seo", "SEO services"] },
  { key: "ads", Icon: MousePointerClick, name: "Google Ads", line: "Show up at the moment of intent.", does: ["Search, Performance Max and YouTube ads", "Keyword and negative keyword management", "Landing page and conversion tracking"], kpis: ["Cost per lead", "Conversion rate", "Return on ad spend"], link: ["/contact", "Plan a campaign"] },
  { key: "social", Icon: Share2, name: "Social media", line: "Build an audience that trusts you.", does: ["Content, reels and community", "Meta and LinkedIn ads", "Retargeting website visitors"], kpis: ["Reach and engagement", "Clicks and leads", "Cost per result"], link: ["/socialmediamarketing", "Social media marketing"] },
  { key: "email", Icon: Mail, name: "Email", line: "Turn interest into repeat business.", does: ["Welcome and nurture sequences", "Newsletters and offers", "List growth and segmentation"], kpis: ["Open and click rates", "Leads nurtured", "Repeat purchases"], link: ["/contact", "Start email marketing"] },
  { key: "content", Icon: PenLine, name: "Content", line: "Give people a reason to choose you.", does: ["Blogs, guides and case studies", "Website and landing page copy", "Video scripts and social copy"], kpis: ["Traffic from content", "Time on page", "Assisted conversions"], link: ["/contentmarketing", "Content marketing"] },
  { key: "analytics", Icon: BarChart3, name: "Analytics & CRO", line: "Know what works — and do more of it.", does: ["GA4, Tag Manager and conversion setup", "Dashboards and attribution", "A/B tests and landing page improvements"], kpis: ["Conversion rate", "Cost per acquisition", "Revenue by channel"], link: ["/contact", "Audit my tracking"] },
];

function ChannelMixer() {
  const [active, setActive] = useState(0);
  const c = channels[active];
  return (
    <section className="dgm-mixer-section">
      <SectionHeading eyebrow="Your channel mix" index="06 channels" title="Every channel." accent="One growth plan." copy="We combine the channels that fit your goals and budget — and measure them all in one place." />
      <div className="dgm-wrap dgm-mixer">
        <div className="dgm-mixer__grid" role="tablist" aria-label="Marketing channels">
          {channels.map((x, i) => (
            <button key={x.key} type="button" role="tab" aria-selected={active === i} aria-controls="dgm-channel-panel" onClick={() => setActive(i)}>
              <x.Icon size={24} aria-hidden="true" />
              <b>{x.name}</b>
              <small>{x.line}</small>
            </button>
          ))}
        </div>
        <div className="dgm-mixer__panel" id="dgm-channel-panel" role="tabpanel" key={c.key}>
          <div className="dgm-mixer__title"><span><c.Icon size={22} aria-hidden="true" /></span><div><h3>{c.name}</h3><p>{c.line}</p></div></div>
          <div className="dgm-mixer__cols">
            <div><small>What we do</small><ul>{c.does.map((d) => <li key={d}><Check size={16} aria-hidden="true" />{d}</li>)}</ul></div>
            <div><small>What we measure</small><ul className="dgm-mixer__kpis">{c.kpis.map((k) => <li key={k}><TrendingUp size={16} aria-hidden="true" />{k}</li>)}</ul></div>
          </div>
          <Link to={c.link[0]} className="dgm-link">{c.link[1]} <ArrowUpRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- 2. Funnel map ---------- */
const stages = [
  ["Awareness", "People discover your brand.", ["Social reels", "YouTube ads", "SEO articles", "Display"]],
  ["Consideration", "They compare and research.", ["Search ads", "Case studies", "Retargeting", "Reviews"]],
  ["Conversion", "They contact you or buy.", ["Landing pages", "Lead forms", "Offers", "WhatsApp"]],
  ["Loyalty", "They come back and refer.", ["Email", "Remarketing", "Community", "Referrals"]],
];

function FunnelMap() {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <section className="dgm-wrap dgm-funnel" ref={ref} aria-labelledby="dgm-funnel-title">
      <div className="dgm-funnel__head" data-nx-reveal>
        <p className="dgm-kicker">02 · Full-funnel</p>
        <h2 id="dgm-funnel-title">A plan for every step <span>of the customer journey.</span></h2>
      </div>
      <ol className="dgm-funnel__stages">
        {stages.map(([name, copy, chips], i) => (
          <li key={name} data-nx-reveal style={{ "--i": i, "--nx-delay": `${i * 90}ms` }}>
            <span className="dgm-funnel__step">Stage {i + 1}</span>
            <h3>{name}</h3>
            <p>{copy}</p>
            <ul>{chips.map((ch) => <li key={ch}>{ch}</li>)}</ul>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------- 3. Dashboard ---------- */
const kpis = [
  ["Website sessions", "12,480", "+18%", [30, 42, 38, 51, 47, 60, 66]],
  ["Leads", "318", "+24%", [20, 26, 25, 33, 39, 41, 48]],
  ["Cost per lead", "₹412", "−11%", [60, 55, 57, 50, 46, 44, 40]],
  ["Return on ad spend", "3.6×", "+0.4", [30, 34, 33, 38, 41, 40, 45]],
];
const breakdown = [["Google Ads", 38], ["SEO", 27], ["Social", 19], ["Email", 10], ["Referral", 6]];

function Sparkline({ points }) {
  const max = Math.max(...points), min = Math.min(...points);
  const d = points.map((p, i) => `${(i / (points.length - 1)) * 100},${30 - ((p - min) / (max - min || 1)) * 26 - 2}`).join(" ");
  return <svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><polyline points={d} fill="none" strokeWidth="2" vectorEffect="non-scaling-stroke" /></svg>;
}

function Dashboard() {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <section className="dgm-dash-section">
      <SectionHeading eyebrow="Total transparency" index="Your dashboard" title="Every rupee," accent="accounted for." copy="You get a live dashboard with the numbers that matter to your business — not vanity metrics." />
      <div className="dgm-wrap" ref={ref}>
        <div className="dgm-dash" data-nx-reveal>
          <div className="dgm-dash__bar"><b>Growth dashboard</b><span>Last 30 days</span><em>Sample data</em></div>
          <div className="dgm-dash__kpis">
            {kpis.map(([label, value, delta, points]) => (
              <div key={label} className="dgm-dash__kpi">
                <small>{label}</small>
                <b>{value}</b>
                <span className={delta.startsWith("−") && label !== "Cost per lead" ? "is-down" : "is-up"}>{delta}</span>
                <Sparkline points={points} />
              </div>
            ))}
          </div>
          <div className="dgm-dash__bottom">
            <div className="dgm-dash__chart">
              <small>Leads per week</small>
              <div className="dgm-dash__bars">{[42, 55, 48, 66, 61, 74, 70, 86, 79, 92, 88, 100].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
            </div>
            <div className="dgm-dash__split">
              <small>Leads by channel</small>
              <ul>{breakdown.map(([name, value]) => <li key={name}><span>{name}</span><i style={{ "--w": `${value}%` }} /><b>{value}%</b></li>)}</ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 4. Process ---------- */
const steps = [
  [ClipboardList, "Audit", "Your website, tracking, competitors and current results."],
  [Target, "Strategy", "Goals, audience, channel mix and a monthly budget plan."],
  [Rocket, "Launch", "Campaigns, content and tracking go live together."],
  [SlidersHorizontal, "Optimise", "Weekly tests on ads, audiences, pages and offers."],
  [FileBarChart, "Report", "Monthly results, insights and the plan for next month."],
];

function Process() {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <section className="dgm-wrap dgm-process" ref={ref} aria-labelledby="dgm-process-title">
      <p className="dgm-kicker">04 · How we work</p>
      <h2 id="dgm-process-title">Five steps. <span>Repeated every month.</span></h2>
      <ol>
        {steps.map((step, i) => {
          const [Icon, title, copy] = step;
          return (
            <li key={title} data-nx-reveal style={{ "--nx-delay": `${i * 80}ms` }}>
              <span className="dgm-process__icon"><Icon size={22} aria-hidden="true" /></span>
              <small>Step {i + 1}</small>
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/* ---------- 5. FAQ & CTA ---------- */
const faqs = [
  ["What services are included in your digital marketing package?", "Our digital marketing services include SEO, social media marketing, email marketing, PPC campaigns, and analytics tracking."],
  ["How do you develop a digital marketing strategy?", "We analyze your business, competitors, and target audience to create a tailored digital strategy that aligns with your goals."],
  ["Do you manage social media accounts?", "Yes, we handle content creation, posting schedules, audience engagement, and performance monitoring across all major platforms."],
  ["Can you help with paid ad campaigns?", "Definitely. We manage PPC campaigns on Google Ads, Facebook, Instagram, and LinkedIn to drive targeted traffic and conversions."],
  ["How often do you report campaign performance?", "We provide detailed monthly reports with insights on traffic, engagement, ad performance, and actionable recommendations."],
  ["Will I have access to campaign data?", "Yes, we ensure full transparency. You’ll have access to dashboards and data, and we walk you through the results regularly."],
];

function FaqAndCta() {
  return (
    <>
      <section className="dgm-faq-section">
        <SectionHeading eyebrow="Questions" index="06 answers" title="Straight answers." accent="No jargon." />
        <div className="dgm-wrap dgm-faq">
          {faqs.map(([q, a]) => (
            <details key={q}><summary>{q}<Plus size={20} aria-hidden="true" /></summary><p>{a}</p></details>
          ))}
        </div>
      </section>
      <section className="dgm-wrap dgm-cta">
        <div className="dgm-cta__box">
          <div>
            <p className="dgm-kicker">Free growth audit</p>
            <h2>Let’s find your next <span>100 customers.</span></h2>
            <Link to="/contact" className="dgm-btn">Book a free audit <ArrowUpRight size={17} /></Link>
          </div>
          <ul>
            {["Website and tracking review", "Competitor and channel analysis", "Quick wins you can apply this month", "A 90-day growth plan"].map((t) => <li key={t}><Check size={17} aria-hidden="true" />{t}</li>)}
          </ul>
        </div>
      </section>
    </>
  );
}

export default function DigitalExperience() {
  return (
    <main className="dgm-x">
      <ChannelMixer />
      <FunnelMap />
      <Dashboard />
      <Process />
      <FaqAndCta />
    </main>
  );
}
