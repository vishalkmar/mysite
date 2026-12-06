import { useEffect, useRef, useState } from "react";
import "./AppBuildStudio.css";

/*
  "Mobile App Build Studio": a phone UI assembling itself, component by component.
  Ported from nexatech-app-build.html. Class names are prefixed (apb-) so the
  site's global styles never collide with it.
*/

// [step name, file, code, terminal line]
const phases = [
  ["Initialize", "App.tsx", "export default function App() {\n  return <SafeAreaView>\n    <HomeScreen />\n  </SafeAreaView>\n}", "Project initialized"],
  ["Header", "Header.tsx", "<Header>\n  <Greeting />\n  <ProfileAvatar />\n</Header>", "Header mounted"],
  ["Search", "Search.tsx", '<SearchBar\n  placeholder="Find an experience"\n  onChange={setQuery}\n/>', "Search component ready"],
  ["Hero layout", "Hero.tsx", "<HeroBanner>\n  <Title>Make today an adventure</Title>\n  <Button>Explore now</Button>\n</HeroBanner>", "Hero wireframe ready"],
  ["Apply design", "theme.ts", 'const theme = {\n  primary: "#6854D9",\n  radius: 20,\n  background: "#F8F9FF",\n  typography: "Modern"\n};', "Design tokens applied"],
  ["Categories", "Categories.tsx", "<CategoryGrid\n  columns={4}\n  items={categories}\n/>", "Category grid rendered"],
  ["Content cards", "Experience.tsx", "<ExperienceList>\n  {items.map(item => (\n    <ExperienceCard data={item} />\n  ))}\n</ExperienceList>", "Experience cards mounted"],
  ["Navigation", "Navigation.tsx", '<Tab.Navigator>\n  <Tab.Screen name="Home" />\n  <Tab.Screen name="Explore" />\n  <Tab.Screen name="Saved" />\n  <Tab.Screen name="Profile" />\n</Tab.Navigator>', "Navigation shell ready"],
  ["Build preview", "build.gradle", "> validate UI\n> bundle assets\n> assemble preview\n\n✓ Mobile UI ready", "Preview build complete"],
];
const LAST = phases.length - 1;
// Fast build: each phase 0.3s, the whole app in ~2.7s, then the finished
// screen holds ~8s before replaying.
const INTERVAL = 300;
const HOLD = 8000;
const DURATION = LAST * INTERVAL + HOLD;
const TYPE_SHARE = 0.8; // code for a phase is fully typed in the first 80% of it

const arch = [
  { name: "01 / UI Components", c: "#c3a2ff", at: 3 },
  { name: "02 / Navigation", c: "#78c8ff", at: 7 },
  { name: "03 / State & Data", c: "#ffc68b", at: 6 },
  { name: "04 / Android Build", c: "#6ce9b0", at: 8 },
];
const tabs = [["⌂", "Home"], ["⌕", "Explore"], ["♡", "Saved"], ["◎", "Profile"]];
const categories = [
  ["✧", "Discover", "#e6e0ff", "#7855d7"], ["♧", "Wellness", "#d9f5ec", "#278e75"],
  ["△", "Adventure", "#ffead7", "#db8744"], ["♫", "Events", "#dceaff", "#4277d4"],
];

export default function AppBuildStudio({ active = true }) {
  const reduced = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const [elapsed, setElapsed] = useState(reduced ? DURATION - 1 : 0);
  const [playing, setPlaying] = useState(!reduced);
  const [tab, setTab] = useState("Home");
  const [caption, setCaption] = useState("ANDROID / iOS · LIVE PREVIEW");
  const panelRef = useRef(null);
  const visibleRef = useRef(false);
  const activeRef = useRef(active);
  useEffect(() => { activeRef.current = active; }, [active]);

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => { visibleRef.current = entry.isIntersecting; }, { rootMargin: "100px" });
    if (panelRef.current) io.observe(panelRef.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return undefined;
    let last = performance.now();
    const id = setInterval(() => {
      const now = performance.now();
      const dt = Math.min(100, now - last);
      last = now;
      if (!visibleRef.current || !activeRef.current || document.hidden) return;
      setElapsed(e => (e + dt) % DURATION);
    }, 40);
    return () => clearInterval(id);
  }, [playing]);

  const n = Math.min(LAST, Math.floor(elapsed / INTERVAL));
  const done = n === LAST;
  const code = phases[n][2];
  const len = done ? code.length : Math.max(0, Math.min(code.length, Math.ceil(((elapsed - n * INTERVAL) / (INTERVAL * TYPE_SHARE)) * code.length)));
  const pct = Math.min(100, Math.round((elapsed / (LAST * INTERVAL)) * 100));
  const show = at => (at <= n ? " is-show" : "");

  const pickTab = name => {
    setTab(name);
    setCaption(`${name.toUpperCase()} · TAB INTERACTION PREVIEW`);
  };
  const replay = () => { setElapsed(0); setPlaying(true); };

  return (
    <section className="apb" ref={panelRef} aria-labelledby="apb-title">
        <div className="apb-eyebrow">NEXATECH / ENGINEERING IN MOTION</div>
        <h2 id="apb-title">From idea to <span>app.</span></h2>
        <p className="apb-intro">Watch a mobile experience take shape, one component at a time. From the first line of code to the final screen.</p>

        <div className="apb-workspace">
          <div className="apb-toolbar">
            <div className="apb-dots" aria-hidden="true"><i /><i /><i /></div>
            <span>orbit-app / mobile studio</span>
            <span className="apb-live">{done ? "● PREVIEW READY" : "● BUILDING"}</span>
          </div>

          <div className="apb-layout">
            <aside className="apb-editor" aria-hidden="true">
              <div className="apb-label">EXPLORER / SRC</div>
              <div>
                {phases.map((p, i) => <div key={p[1]} className={`apb-file${i === n ? " is-active" : ""}`}>◇ {p[1]}</div>)}
              </div>
              <div className="apb-code">{code.slice(0, len)}{len < code.length ? " ▌" : ""}</div>
              <div className="apb-label">BUILD OUTPUT</div>
              <div className="apb-terminal">{`› ${phases[n][3]}\n${done ? "✓ Simulation successful" : "› Rendering components…"}`}</div>
            </aside>

            <div className="apb-stage">
              <div className="apb-phone">
                <div className="apb-notch" />
                <div className={`apb-screen${n < 4 ? " is-wire" : ""}`}>
                  <div className={`apb-status apb-piece${show(0)}`}><span>9:41</span><span>▴ ▰ 100%</span></div>
                  <div className={`apb-appheader apb-piece${show(1)}`}>
                    <div><small>MONDAY / DISCOVER</small><strong>Explore your day.</strong></div>
                    <div className="apb-avatar">A</div>
                  </div>
                  <div className={`apb-search apb-piece${show(2)}`}>⌕ <span>Find an experience...</span></div>
                  <div className={`apb-hero apb-piece${show(3)}`}>
                    <small>THE WORLD IS YOURS</small>
                    <h3>Make today<br />an adventure.</h3>
                    <button type="button" tabIndex={n >= 3 ? 0 : -1} onClick={() => { pickTab("Explore"); setCaption("EXPLORE · CTA INTERACTION PREVIEW"); }}>Explore now ↗</button>
                    <div className="apb-orb" />
                  </div>
                  <div className={`apb-piece${show(5)}`}>
                    <div className="apb-sectiontitle">Explore categories <small>See all</small></div>
                    <div className="apb-categories">
                      {categories.map(([icon, name, bg, fg]) => (
                        <div key={name} className="apb-category"><b style={{ "--bg": bg, "--fg": fg }}>{icon}</b>{name}</div>
                      ))}
                    </div>
                  </div>
                  <div className={`apb-piece${show(6)}`}>
                    <div className="apb-sectiontitle">Popular this week <small>View all</small></div>
                    <div className="apb-cards">
                      <div className="apb-card"><div className="apb-art" /><strong>Mindful mornings</strong><small>Wellness · 45 min</small></div>
                      <div className="apb-card"><div className="apb-art is-alt" /><strong>Creative escape</strong><small>Art · 2 hours</small></div>
                    </div>
                  </div>
                  <nav className={`apb-bottomnav apb-piece${show(7)}`} aria-label="Demo app tabs">
                    {tabs.map(([icon, name]) => (
                      <button key={name} type="button" tabIndex={n >= 7 ? 0 : -1} className={tab === name ? "is-selected" : ""} onClick={() => pickTab(name)}>
                        <b aria-hidden="true">{icon}</b>{name}
                      </button>
                    ))}
                  </nav>
                </div>
                <div className="apb-homebar" />
              </div>
              <div className="apb-caption">{caption}</div>
            </div>

            <aside className="apb-inspector" aria-hidden="true">
              <div className="apb-label">BUILD PIPELINE</div>
              <div>
                {phases.map((p, i) => {
                  const isDone = i < n || done;
                  return (
                    <div key={p[0]} className={`apb-step${i === n ? " is-active" : ""}${isDone ? " is-done" : ""}`}>
                      <i>{isDone ? "✓" : String(i + 1).padStart(2, "0")}</i><span>{p[0]}</span>
                    </div>
                  );
                })}
              </div>
              <div className="apb-label apb-label-gap">APP ARCHITECTURE</div>
              <div className="apb-arch">
                {arch.map(a => <div key={a.name} className={`apb-node${n >= a.at ? " is-on" : ""}`} style={{ "--c": a.c }}>{a.name}</div>)}
              </div>
            </aside>
          </div>

          <div className="apb-controls">
            <button type="button" onClick={() => setPlaying(p => !p)}>{playing ? "Pause" : "Play"}</button>
            <button type="button" onClick={replay}>↻ Replay</button>
            <div className="apb-track" role="progressbar" aria-label="Animation progress" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${pct}%` }} /></div>
            <span className="apb-percent">{pct}%</span>
          </div>
        </div>

        <div className="apb-footer">
          <span>DESIGN → COMPONENTS → INTERACTION → BUILD</span>
          <span>Interactive UI simulation · No actual APK compilation</span>
        </div>
    </section>
  );
}
