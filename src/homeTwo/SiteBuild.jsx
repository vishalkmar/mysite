import { useEffect, useRef, useState } from 'react';
import { Check, MousePointer2 } from 'lucide-react';
import './SiteBuild.css';

/*
  Hero art: a website assembling itself inside a browser window.
  One `step` counter drives everything; each piece appears once step >= its index.
*/
const LAST = 16;      // final step (site complete)
const HOLD = 6;       // extra ticks to hold the finished site before looping
const TICK = 520;     // ms per step

const code = [
  { at: 1, html: <><b>&lt;Nav</b> <i>logo</i>=<u>"yourbrand"</u> <b>/&gt;</b></> },
  { at: 3, html: <><b>&lt;Hero</b> <i>title</i>=<u>"Your idea, live."</u> <b>/&gt;</b></> },
  { at: 6, html: <><b>&lt;Button</b> <i>to</i>=<u>"/start"</u><b>&gt;</b>Get started<b>&lt;/Button&gt;</b></> },
  { at: 8, html: <><b>&lt;Showcase</b> <i>media</i>=<u>"hero.webp"</u> <b>/&gt;</b></> },
  { at: 10, html: <><b>&lt;Features</b> <i>cols</i>=<u>{'{3}'}</u> <b>/&gt;</b></> },
  { at: 14, html: <><em>$</em> npm run deploy <span className="sb-ok">✓ live</span></> },
];

const stages = [
  { label: 'Idea', at: 0 },
  { label: 'Design', at: 4 },
  { label: 'Develop', at: 9 },
  { label: 'Launch', at: LAST },
];

// Cursor waypoints (percent of the browser body) keyed by step
const cursorPath = [
  [8, 8], [8, 8], [70, 8], [18, 32], [18, 32], [22, 44], [18, 58], [18, 58],
  [72, 40], [72, 40], [18, 82], [50, 82], [82, 82], [82, 82], [60, 60], [60, 60], [88, 6],
];

export default function SiteBuild() {
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const [step, setStep] = useState(reduce ? LAST : 0);
  const rootRef = useRef(null);

  useEffect(() => {
    if (reduce) return undefined;
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    if (rootRef.current) io.observe(rootRef.current);
    const id = setInterval(() => {
      if (!visible || document.hidden) return;
      setStep(s => (s >= LAST + HOLD ? 0 : s + 1));
    }, TICK);
    return () => { clearInterval(id); io.disconnect(); };
  }, [reduce]);

  const on = n => (step >= n ? ' is-on' : '');
  const shown = Math.min(step, LAST);
  const pct = Math.round((shown / LAST) * 100);
  const [cx, cy] = cursorPath[shown] || cursorPath[LAST];
  const done = step >= LAST;

  return (
    <div className={`sb${done ? ' is-done' : ''}`} ref={rootRef} aria-hidden="true">
      <div className="sb-browser">
        <div className="sb-bar">
          <i /><i /><i />
          <span className="sb-url"><span className="sb-lock" />yourbrand.com{done && <Check size={11} />}</span>
        </div>

        <div className="sb-body">
          <div className={`sb-nav sb-el${on(1)}`}>
            <span className="sb-logo" />
            <span className="sb-links"><i /><i /><i /></span>
            <span className={`sb-navbtn sb-el${on(2)}`} />
          </div>

          <div className="sb-hero">
            <div className="sb-hero-text">
              <span className={`sb-tag sb-el${on(3)}`}>NEW · 2026</span>
              <span className={`sb-h sb-el${on(4)}`}>Your idea,</span>
              <span className={`sb-h sb-h-accent sb-el${on(5)}`}>now live.</span>
              <span className={`sb-p sb-el${on(5)}`} />
              <span className={`sb-p sb-p-short sb-el${on(6)}`} />
              <span className={`sb-cta sb-el${on(7)}`}>Get started</span>
            </div>
            <div className={`sb-media sb-el${on(8)}`}>
              <span className="sb-media-sun" />
              <span className="sb-media-hill" />
              <span className="sb-media-hill sb-media-hill-2" />
            </div>
          </div>

          <div className="sb-cards">
            {[10, 11, 12].map(n => (
              <div key={n} className={`sb-card sb-el${on(n)}`}><span className="sb-card-ico" /><i /><i className="short" /></div>
            ))}
          </div>

          <span className={`sb-select${step >= 3 && step < 13 ? ' is-on' : ''}`} style={{ '--x': `${cx}%`, '--y': `${cy}%` }} />
          <MousePointer2 className="sb-cursor" size={20} style={{ left: `${cx}%`, top: `${cy}%` }} />
        </div>
      </div>

      <div className="sb-code">
        <div className="sb-code-head"><span>app.jsx</span><em>{done ? 'deployed' : 'editing…'}</em></div>
        {code.map((line, i) => (
          <div key={i} className={`sb-line${step >= line.at ? ' is-on' : ''}`}><small>{i + 1}</small><code>{line.html}</code></div>
        ))}
        <div className="sb-line is-on sb-caret-line"><small>{code.length + 1}</small><span className="sb-caret" /></div>
      </div>

      <div className="sb-progress">
        <div className="sb-progress-top"><span>Build progress</span><b>{pct}%</b></div>
        <div className="sb-track"><span style={{ width: `${pct}%` }} /></div>
        <ul>
          {stages.map(s => <li key={s.label} className={step >= s.at ? 'is-on' : ''}><span>{step >= s.at ? <Check size={10} /> : null}</span>{s.label}</li>)}
        </ul>
      </div>

      <div className={`sb-toast${done ? ' is-on' : ''}`}><span className="h2-live-dot" /> Your site is live</div>
    </div>
  );
}
