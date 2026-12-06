import { useEffect, useRef, useState } from "react";
import "./LiveBuildStudio.css";

/*
  "Live Build Studio": an illustration of a website being built, step by step.
  Ported from nexatech-live-studio-v2.html. Class names are prefixed (lb-) so
  the site's global styles never collide with it.
*/

// [file, status, code, terminal line, pipeline step]
const stages = [
  ["project.config", "Initialize project", 'const project = {\n  name: "orbit",\n  framework: "React",\n  theme: "custom"\n};', "✓ Workspace initialized", 0],
  ["layout.html", "Building navigation", "<header>\n  <Logo />\n  <Navigation />\n  <Button>Get started</Button>\n</header>", "✓ Layout mounted", 0],
  ["Hero.tsx", "Rendering hero component", "export function Hero() {\n  return (\n    <section>\n      <Heading />\n      <CallToAction />\n      <AnalyticsPreview />\n    </section>\n  );\n}", "✓ Hero rendered", 1],
  ["theme.css", "Applying colors and styling", ":root {\n  --primary: #7053eb;\n  --surface: #faf9ff;\n  --radius: 12px;\n}\n.hero {\n  display: grid;\n  gap: 24px;\n}", "✓ Design tokens applied", 1],
  ["Features.tsx", "Building feature components", 'const features = [\n  "Smart workflows",\n  "Real-time insights",\n  "Collaboration"\n];\nreturn features.map(item =>\n  <FeatureCard title={item} />\n);', "✓ Components rendered", 2],
  ["api / build", "Connecting architecture", 'async function build() {\n  await connectAPI();\n  await optimizeAssets();\n  return { status: "ready" };\n}\nbuild();', "✓ Simulated API and build complete", 2],
  ["production", "Build complete", '// All components ready\n// Preview rendered\n// Ready for deployment\n\nconsole.log("Build successful");', "✓ Demo build successful", 3],
];
const LAST = stages.length - 1;
// Fast build: each stage ~0.36s (8 ticks × 45ms), the whole site in ~2.5s,
// then the finished site holds ~7s before replaying.
const STAGE_TICKS = 8;
const TYPE_TICKS = 6; // code for a stage is fully typed within this many ticks
const FINAL_HOLD = 160;

const treeItems = [
  ["◇", "project.config"], ["▤", "layout.html"], ["◫", "Hero.tsx"],
  ["✳", "theme.css"], ["▥", "Features.tsx"], ["↗", "api / build"],
];
const pipeline = [
  { icon: "◇", name: "Design system", step: "01 / UI & UX", c: "#bd9bff" },
  { icon: "⌘", name: "Frontend", step: "02 / Components", c: "#65b9ff" },
  { icon: "▤", name: "Backend", step: "03 / Data & APIs", c: "#ffc784" },
  { icon: "↗", name: "Production", step: "04 / Deployment", c: "#72e6b5" },
];

const TOKEN = /("[^"]*"|\b(?:const|return|async|await|function|export)\b)/g;
function highlight(line) {
  return line.split(TOKEN).map((part, i) => {
    if (!part) return null;
    if (part.startsWith('"')) return <span key={i} className="lb-str">{part}</span>;
    if (/^(const|return|async|await|function|export)$/.test(part)) return <span key={i} className="lb-kw">{part}</span>;
    return part;
  });
}

export default function LiveBuildStudio({ active = true }) {
  const reduced = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const [{ stage, tick }, setPlayhead] = useState(reduced ? { stage: LAST, tick: STAGE_TICKS } : { stage: 0, tick: 0 });
  const [paused, setPaused] = useState(reduced);
  const rootRef = useRef(null);
  const visibleRef = useRef(false);
  const activeRef = useRef(active);
  useEffect(() => { activeRef.current = active; }, [active]);

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => { visibleRef.current = entry.isIntersecting; }, { rootMargin: "100px" });
    if (rootRef.current) io.observe(rootRef.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(() => {
      if (!visibleRef.current || !activeRef.current || document.hidden) return;
      // Advance one tick; move to the next stage once the current one has run its course.
      setPlayhead(({ stage: s, tick: t }) => (t + 1 > (s === LAST ? FINAL_HOLD : STAGE_TICKS)
        ? { stage: (s + 1) % stages.length, tick: 0 }
        : { stage: s, tick: t + 1 }));
    }, 45);
    return () => clearInterval(id);
  }, [paused]);

  const [file, status, source, , step] = stages[stage];
  const typed = source.slice(0, Math.min(source.length, Math.ceil((source.length * tick) / TYPE_TICKS)));
  const percent = Math.round(((stage + Math.min(1, tick / STAGE_TICKS)) / stages.length) * 100);
  const show = n => (stage >= n ? " is-show" : "");
  const terminal = ["$ npm run dev", ...stages.slice(0, stage + 1).map(s => s[3])].join("\n");

  const replay = () => { setPaused(false); setPlayhead({ stage: 0, tick: 0 }); };

  return (
    <section className="lb" ref={rootRef} aria-labelledby="lb-title">
      <div className="lb-intro">
        <div>
          <div className="lb-eyebrow">NEXATECH / ENGINEERING IN MOTION</div>
          <h2 id="lb-title">Watch ideas<br /> <em>come to life.</em></h2>
        </div>
        <p>From the first line of code to the final experience. See how design, engineering and architecture work together.</p>
      </div>

      <div className="lb-studio">
        <div className="lb-toolbar">
          <div className="lb-dots" aria-hidden="true"><i /><i /><i /></div>
          <strong>nexatech / build-studio</strong>
          <span className="lb-live">{paused ? "PAUSED" : "LIVE DEMO"}</span>
          <div className="lb-controls">
            <button type="button" onClick={() => setPaused(p => !p)}>{paused ? "Play" : "Pause"}</button>
            <button type="button" onClick={replay}>↻ Replay</button>
          </div>
        </div>

        <div className="lb-workspace" aria-hidden="true">
          <aside className="lb-layers">
            <div className="lb-label">EXPLORER / LAYERS</div>
            <ul className="lb-tree">
              {treeItems.map(([icon, name], i) => (
                <li key={name} className={i < stage ? "is-done" : i === stage ? "is-active" : ""}>
                  {icon} {name} <span>{i < stage ? "✓" : i === stage ? "●" : ""}</span>
                </li>
              ))}
            </ul>
          </aside>

          <div className="lb-editor">
            <div className="lb-label">SOURCE EDITOR</div>
            <div className="lb-tabs"><b>{file}</b></div>
            <div className="lb-code">
              {typed.split("\n").map((line, i) => (
                <div key={i}><span className="lb-ln">{i + 1}</span>{highlight(line)}</div>
              ))}
              <i className="lb-cursor" />
            </div>
            <div className="lb-terminal">{terminal}</div>
          </div>

          <div className="lb-canvas">
            <div className="lb-canvas-head"><span>LIVE PREVIEW</span><span>DESKTOP / RESPONSIVE</span></div>
            <div className="lb-browser">
              <div className="lb-address">‹ › ↻ <span>🔒 localhost:3000</span> ⋯</div>
              <div className={`lb-site${stage < 3 ? " is-wire" : ""}`}>
                <div className={`lb-site-nav lb-piece${show(1)}`}>
                  <strong>orbit.</strong><small>Product Solutions About</small><b>Get started ↗</b>
                </div>
                <div className={`lb-hero lb-piece${show(2)}`}>
                  <div>
                    <div className="lb-tag">THE FUTURE OF WORK</div>
                    <h3>Make every<br /> <em>idea count.</em></h3>
                    <p>One intelligent workspace to bring your team, projects and ambitions together.</p>
                    <span className="lb-cta">Explore the platform ↗</span>
                  </div>
                  <div className="lb-visual">
                    <small>WORKSPACE OVERVIEW</small>
                    <strong>Productivity</strong>
                    <div className="lb-bars">{[30, 48, 38, 72, 62, 94].map(h => <i key={h} style={{ "--h": `${h}%` }} />)}</div>
                    <footer>↗ Your work, in sync</footer>
                  </div>
                </div>
                <div className={`lb-features lb-piece${show(4)}`}>
                  <h4>Everything works together.</h4>
                  <div className="lb-cards">
                    <div className="lb-feature" style={{ "--c": "#e2d7ff" }}><i>✳</i><b>Smart workflows</b><small>Make work effortless.</small></div>
                    <div className="lb-feature" style={{ "--c": "#c9f5e4" }}><i>↗</i><b>Real-time insights</b><small>Know what matters.</small></div>
                    <div className="lb-feature" style={{ "--c": "#ffe6c9" }}><i>◇</i><b>Team collaboration</b><small>Build better together.</small></div>
                  </div>
                </div>
                <div className={`lb-site-footer lb-piece${show(5)}`}><strong>orbit.</strong><span>Designed to move you forward.</span></div>
              </div>
            </div>
          </div>
        </div>

        <div className="lb-statusbar">
          <span>{status}</span>
          <div className="lb-meter"><i style={{ width: `${percent}%` }} /></div>
          <span>{percent}%</span>
        </div>
      </div>

      <div className="lb-pipeline">
        {pipeline.map((node, i) => (
          <div key={node.name} className={`lb-node${i <= step ? " is-on" : ""}`} style={{ "--c": node.c }}>
            <i aria-hidden="true">{node.icon}</i>
            <div><b>{node.name}</b><small>{node.step}</small></div>
          </div>
        ))}
      </div>
      <p className="lb-note">An interactive illustration of our development process · auto-replays</p>
    </section>
  );
}
