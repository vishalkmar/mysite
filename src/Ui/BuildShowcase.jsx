import { useEffect, useRef, useState } from "react";
import LiveBuildStudio from "./LiveBuildStudio";
import AppBuildStudio from "./AppBuildStudio";
import "./BuildShowcase.css";

/*
  Web build + app build in one place, at full size.
  A viewport-sized window pins under the site header, and scrolling drives it:
    1. the web studio scrolls through like normal content,
    2. it fades out to the right while the app studio slides in from the left,
    3. the app studio scrolls through like normal content.
  The section's height is set to exactly the scroll distance this needs.
*/
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const smooth = t => t * t * (3 - 2 * t);

export default function BuildShowcase() {
  const sectionRef = useRef(null);
  const stickyRef = useRef(null);
  const webRef = useRef(null);
  const appRef = useRef(null);
  const [showApp, setShowApp] = useState(false);
  const [appRun, setAppRun] = useState(0); // bump to replay the app build each time it comes in

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let appShown = false;
    let m = { headerH: 92, winH: 600, webScroll: 0, appScroll: 0, hold: 0, swap: 1, total: 1 };

    const measure = () => {
      const section = sectionRef.current;
      const sticky = stickyRef.current;
      if (!section || !sticky || !webRef.current || !appRef.current) return;
      const header = document.querySelector("header.fixed-top");
      const headerH = Math.round(header ? header.getBoundingClientRect().height : 92);
      section.style.setProperty("--bs-top", `${headerH}px`);
      const winH = window.innerHeight - headerH;
      const webScroll = Math.max(0, webRef.current.offsetHeight - winH);
      const appScroll = Math.max(0, appRef.current.offsetHeight - winH);
      const hold = Math.round(winH * 0.2);
      const swap = Math.round(winH * 0.9);
      const total = webScroll + hold + swap + hold + appScroll;
      m = { headerH, winH, webScroll, appScroll, hold, swap, total };
      section.style.height = `${winH + total}px`;
    };

    const update = () => {
      frame = 0;
      const section = sectionRef.current;
      if (!section || !webRef.current || !appRef.current) return;
      const s = clamp(m.headerH - section.getBoundingClientRect().top, 0, m.total);
      const swapStart = m.webScroll + m.hold;
      const webY = -Math.min(s, m.webScroll);
      const raw = clamp((s - swapStart) / m.swap, 0, 1);
      const t = reduced ? (raw >= 0.5 ? 1 : 0) : smooth(raw);
      const appY = -clamp(s - (swapStart + m.swap + m.hold), 0, m.appScroll);

      webRef.current.style.transform = `translate3d(${(t * 45).toFixed(2)}%, ${webY}px, 0) scale(${(1 - t * 0.08).toFixed(3)})`;
      webRef.current.style.opacity = String(1 - t);
      webRef.current.style.filter = t > 0 && t < 1 ? `blur(${(t * 6).toFixed(1)}px)` : "";
      appRef.current.style.transform = `translate3d(${((t - 1) * 100).toFixed(2)}%, ${appY}px, 0)`;
      appRef.current.style.opacity = String(0.2 + 0.8 * t);

      const nowApp = t >= 0.5;
      if (nowApp !== appShown) {
        appShown = nowApp;
        setShowApp(nowApp);
        if (nowApp) setAppRun(r => r + 1);
      }
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const onResize = () => { measure(); update(); };

    const sizes = new ResizeObserver(onResize);
    [webRef.current, appRef.current].forEach(el => el && sizes.observe(el));
    document.fonts?.ready.then(onResize);
    onResize();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section className="bs" ref={sectionRef} aria-label="How we build: websites and apps">
      <div className="bs-sticky" ref={stickyRef}>
        <div className={`bs-panel${showApp ? " is-hidden" : ""}`} ref={webRef} aria-hidden={showApp}>
          <LiveBuildStudio active={!showApp} />
        </div>
        <div className={`bs-panel${showApp ? "" : " is-hidden"}`} ref={appRef} aria-hidden={!showApp}>
          <AppBuildStudio key={appRun} active={showApp} />
        </div>
      </div>
    </section>
  );
}
