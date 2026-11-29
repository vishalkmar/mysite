import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check, Plus, Users, Route, LayoutGrid, MousePointerClick, Flame, Split, Accessibility, MessagesSquare, Search, Bell, ChevronsLeftRight } from "lucide-react";
import { SiFigma, SiAdobexd, SiSketch, SiMiro, SiFramer, SiHotjar } from "react-icons/si";
import SectionHeading from "../Ui/SectionHeading";
import useReveal from "../Ui/useReveal";
import { byIds, projectSrcSet } from "../serviceKit/projectData";
import "./uxExperience.css";

/* ---------- 1. Double diamond ---------- */
const stages = [
  { name: "Discover", mode: "Diverge", copy: "Understand the people, the business and the problem before drawing a single screen.", activities: ["Stakeholder workshops", "User interviews", "Competitor review", "Analytics review"], deliverables: ["Research summary", "Problem statement"] },
  { name: "Define", mode: "Converge", copy: "Turn research into clear priorities everyone can agree on.", activities: ["Personas", "User journey maps", "Information architecture", "Success metrics"], deliverables: ["Personas & journeys", "Sitemap & user flows"] },
  { name: "Develop", mode: "Diverge", copy: "Explore layouts and interactions quickly — then test them with real users.", activities: ["Sketches & wireframes", "Clickable prototypes", "Usability testing", "Iteration"], deliverables: ["Wireframes", "Tested prototype"] },
  { name: "Deliver", mode: "Converge", copy: "Polish the final interface and hand it over ready for development.", activities: ["Visual design", "Design system", "Responsive specs", "Developer handoff"], deliverables: ["High-fidelity UI", "Design system & specs"] },
];

function DoubleDiamond() {
  const [active, setActive] = useState(0);
  const s = stages[active];
  return (
    <section className="ux-diamond-section">
      <SectionHeading eyebrow="How we design" index="Double Diamond" title="Research first." accent="Pixels second." copy="A proven design process: explore widely, decide clearly — twice. Click a stage to see what happens in it." />
      <div className="ux-wrap ux-diamond">
        <div className="ux-diamond__visual" role="tablist" aria-label="Design process stages">
          <svg viewBox="0 0 800 220" aria-hidden="true" className="ux-diamond__svg">
            <path d="M10 110 L205 10 L400 110 L205 210 Z" className={active < 2 ? "is-on" : ""} />
            <path d="M400 110 L595 10 L790 110 L595 210 Z" className={active >= 2 ? "is-on" : ""} />
            <line x1="205" y1="10" x2="205" y2="210" /><line x1="595" y1="10" x2="595" y2="210" />
          </svg>
          <div className="ux-diamond__labels">
            {stages.map((x, i) => (
              <button key={x.name} type="button" role="tab" aria-selected={active === i} aria-controls="ux-stage-panel" onClick={() => setActive(i)}>
                <small>0{i + 1} · {x.mode}</small>{x.name}
              </button>
            ))}
          </div>
        </div>
        <div className="ux-diamond__panel" id="ux-stage-panel" role="tabpanel" key={s.name}>
          <div><span className="ux-diamond__no">0{active + 1}</span><h3>{s.name}</h3><p>{s.copy}</p></div>
          <div><small>Activities</small><ul>{s.activities.map((a) => <li key={a}>{a}</li>)}</ul></div>
          <div><small>You receive</small><ul className="ux-diamond__out">{s.deliverables.map((d) => <li key={d}><Check size={15} aria-hidden="true" />{d}</li>)}</ul></div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 2. Wireframe → UI slider ---------- */
function Screen({ variant }) {
  const ui = variant === "ui";
  return (
    <div className={`ux-screen ux-screen--${variant}`} aria-hidden="true">
      <div className="ux-screen__nav"><b>{ui ? "orbit." : ""}</b><span /><span /><span /><i>{ui ? "Get started" : ""}</i></div>
      <div className="ux-screen__hero">
        <div>
          <em>{ui ? "PROJECT MANAGEMENT" : ""}</em>
          <strong>{ui ? <>Plan less.<br />Ship more.</> : ""}</strong>
          <p>{ui ? "Every task, file and update your team needs — in one calm workspace." : ""}</p>
          <div className="ux-screen__cta"><span>{ui ? "Start free" : ""}</span><span>{ui ? "Watch demo" : ""}</span></div>
        </div>
        <div className="ux-screen__card">
          <div className="ux-screen__row"><b>{ui ? "This week" : ""}</b><Bell size={14} /></div>
          {[["Design review", "On track", 72], ["Launch checklist", "Due Fri", 45], ["Client feedback", "Done", 100]].map(([t, st, w]) => (
            <div className="ux-screen__task" key={t}><span>{ui ? t : ""}</span><i style={{ "--w": `${w}%` }} /><small>{ui ? st : ""}</small></div>
          ))}
        </div>
      </div>
      <div className="ux-screen__features">{["Boards", "Timeline", "Reports"].map((f) => <div key={f}><Search size={16} /><b>{ui ? f : ""}</b><span /></div>)}</div>
    </div>
  );
}

function WireframeSlider() {
  const [pos, setPos] = useState(50);
  return (
    <section className="ux-wrap ux-compare" aria-labelledby="ux-compare-title">
      <div className="ux-compare__head">
        <p className="ux-kicker">02 · From structure to style</p>
        <h2 id="ux-compare-title">Wireframe first. <span>Then the polish.</span></h2>
        <p>We agree on structure and flow in grey boxes — fast and cheap to change — before adding colour, type and detail. Drag to compare.</p>
      </div>
      <div className="ux-compare__frame" style={{ "--pos": `${pos}%` }}>
        <div className="ux-compare__layer"><Screen variant="ui" /></div>
        <div className="ux-compare__layer ux-compare__layer--wire"><Screen variant="wire" /></div>
        <div className="ux-compare__handle" aria-hidden="true"><span><ChevronsLeftRight size={18} /></span></div>
        <span className="ux-compare__tag ux-compare__tag--l">Wireframe</span>
        <span className="ux-compare__tag ux-compare__tag--r">Final UI</span>
        <input type="range" min="0" max="100" value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label="Compare wireframe and final design" />
      </div>
      <p className="ux-compare__note">Illustrative example of our design process.</p>
    </section>
  );
}

/* ---------- 3. Design system ---------- */
const swatches = [["Primary", "#368BFF"], ["Accent", "#82D8FF"], ["Ink", "#F4F6FA"], ["Surface", "#0B1224"], ["Success", "#7FE8C9"], ["Warning", "#FFC66B"]];
const typeScale = [["Display", "56 / 600", "ux-ds__t1"], ["Heading", "32 / 500", "ux-ds__t2"], ["Body", "16 / 400", "ux-ds__t3"], ["Caption", "12 / 500", "ux-ds__t4"]];

function DesignSystem() {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <section className="ux-ds-section">
      <SectionHeading eyebrow="Consistency at scale" index="Design systems" title="One system." accent="Every screen." copy="Colours, type, spacing and components defined once — so your product looks and behaves the same everywhere, and developers build faster." />
      <div className="ux-wrap ux-ds" ref={ref}>
        <article className="ux-ds__card ux-ds__colors" data-nx-reveal>
          <small>Colour tokens</small>
          <ul>{swatches.map(([n, hex]) => <li key={n}><i style={{ background: hex }} /><b>{n}</b><code>{hex}</code></li>)}</ul>
        </article>
        <article className="ux-ds__card ux-ds__type" data-nx-reveal style={{ "--nx-delay": "80ms" }}>
          <small>Type scale · Rubik</small>
          <ul>{typeScale.map(([n, spec, cls]) => <li key={n}><span className={cls}>{n}</span><code>{spec}</code></li>)}</ul>
        </article>
        <article className="ux-ds__card ux-ds__components" data-nx-reveal style={{ "--nx-delay": "160ms" }}>
          <small>Components & states</small>
          <div className="ux-ds__buttons" aria-hidden="true"><span className="b1">Primary</span><span className="b2">Secondary</span><span className="b3">Disabled</span></div>
          <div className="ux-ds__input" aria-hidden="true"><label>Email address</label><span>you@company.com</span></div>
          <div className="ux-ds__input is-error" aria-hidden="true"><label>Password</label><span>••••••</span><em>Use at least 8 characters</em></div>
          <div className="ux-ds__row" aria-hidden="true"><span className="ux-ds__toggle"><i /></span>Notifications<span className="ux-ds__badge">New</span></div>
        </article>
      </div>
    </section>
  );
}

/* ---------- 4. Methods & tools ---------- */
const methods = [
  [MessagesSquare, "User interviews", "Hear the real goals and frustrations."],
  [Users, "Personas", "Design for specific people, not everyone."],
  [Route, "Journey mapping", "See every step and where users drop off."],
  [LayoutGrid, "Card sorting", "Organise navigation the way users think."],
  [MousePointerClick, "Usability testing", "Watch people use it — then fix what trips them."],
  [Flame, "Heatmaps", "See where people click, scroll and stop."],
  [Split, "A/B testing", "Let data choose between two good ideas."],
  [Accessibility, "Accessibility audits", "WCAG-friendly colour, contrast and navigation."],
];
const tools = [[SiFigma, "Figma"], [SiAdobexd, "Adobe XD"], [SiSketch, "Sketch"], [SiMiro, "Miro"], [SiFramer, "Framer"], [SiHotjar, "Hotjar"]];

function Methods() {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <section className="ux-wrap ux-methods" ref={ref} aria-labelledby="ux-methods-title">
      <div className="ux-methods__head" data-nx-reveal>
        <p className="ux-kicker">04 · Research & testing</p>
        <h2 id="ux-methods-title">Decisions backed <span>by real users.</span></h2>
      </div>
      <ul className="ux-methods__grid">
        {methods.map((m, i) => {
          const [Icon, title, copy] = m;
          return (
            <li key={title} data-nx-reveal style={{ "--nx-delay": `${(i % 4) * 60}ms` }}>
              <Icon size={22} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          );
        })}
      </ul>
      <div className="ux-methods__tools" data-nx-reveal>
        <small>Tools we design with</small>
        <ul>{tools.map((t) => { const [Icon, name] = t; return <li key={name}><Icon aria-hidden="true" />{name}</li>; })}</ul>
      </div>
    </section>
  );
}

/* ---------- 5. Work ---------- */
const work = byIds(["cyphermind", "seychelles", "shriyamuna", "devshay", "mcti"]);

function Work() {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <section className="ux-work-section">
      <SectionHeading eyebrow="Interfaces we designed" index={`${String(work.length).padStart(2, "0")} live projects`} title="Designed" accent="to be used." copy="Dashboards, booking flows, catalogues and product sites — clear hierarchy and screens that feel effortless." />
      <div className="ux-wrap ux-work" ref={ref}>
        {work.map((p, i) => (
          <article key={p.id} className={i === 0 ? "is-wide" : ""} data-nx-reveal style={{ "--nx-delay": `${(i % 2) * 80}ms`, "--accent": p.accent }}>
            <div className="ux-work__frame">
              <div className="ux-work__bar" aria-hidden="true"><i /><i /><i /><span>{p.name}</span></div>
              <img src={p.image} srcSet={projectSrcSet(p)} sizes={i === 0 ? "(max-width: 760px) 92vw, 86vw" : "(max-width: 760px) 92vw, 43vw"} alt={`${p.name} — interface designed by NexaTech Innovation`} loading="lazy" decoding="async" width="1890" height="816" />
            </div>
            <div className="ux-work__info"><h3>{p.name}</h3><p>{p.category}</p><ul>{p.tags.map((t) => <li key={t}>{t}</li>)}</ul></div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- 6. FAQ & CTA ---------- */
const faqs = [
  ["What’s your approach to UI/UX design?", "We focus on user-centered design, beginning with research, wireframes, and prototypes, then final UI using modern design systems."],
  ["Which tools do you use for designing?", "We use Figma, Adobe XD, Sketch, and InVision for UI/UX design and collaboration."],
  ["Do you conduct user testing?", "Yes, we conduct usability testing sessions to ensure the design meets user expectations before finalizing."],
  ["Can you work with our existing brand guidelines?", "Definitely. We incorporate your branding, color schemes, and fonts to ensure consistency across all platforms."],
  ["Will the design be responsive and mobile-friendly?", "Yes, we design mobile-first and ensure responsiveness across all devices using grids and adaptive layouts."],
  ["Do you provide interactive prototypes?", "Yes, our designs are shared as interactive prototypes so stakeholders can review and give feedback before development."],
];

function FaqAndCta() {
  return (
    <>
      <section className="ux-wrap ux-faq" aria-labelledby="ux-faq-title">
        <div className="ux-faq__head">
          <p className="ux-kicker">06 · Questions</p>
          <h2 id="ux-faq-title">Design, <span>demystified.</span></h2>
        </div>
        <div className="ux-faq__list">
          {faqs.map(([q, a]) => (
            <details key={q}><summary>{q}<Plus size={20} aria-hidden="true" /></summary><p>{a}</p></details>
          ))}
        </div>
      </section>
      <section className="ux-wrap ux-cta">
        <div className="ux-cta__box">
          <div className="ux-cta__cursor" aria-hidden="true"><MousePointerClick size={20} /><span>You</span></div>
          <h2>Let’s design something people <span>love to use.</span></h2>
          <p>Share your product idea or the screens that need work. We will start with a free UX review.</p>
          <Link to="/contact" className="ux-btn">Get a free UX review <ArrowUpRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}

export default function UxExperience() {
  return (
    <main className="ux-x">
      <DoubleDiamond />
      <WireframeSlider />
      <DesignSystem />
      <Methods />
      <Work />
      <FaqAndCta />
    </main>
  );
}
