import { useEffect } from 'react';

export default function usePageMotion(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const reveals = [...root.querySelectorAll('[data-reveal]')];
    const lines = [...root.querySelectorAll('[data-scroll-copy]')].map(element => ({ element, words: [...element.querySelectorAll('[data-word]')], last: -1 }));
    const parallax = [...root.querySelectorAll('[data-parallax]')];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.dataset.in = 'true'; observer.unobserve(entry.target); }
      });
    }, { threshold: .12 });
    reveals.forEach(element => observer.observe(element));
    const ambientObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => { entry.target.dataset.motionActive = String(entry.isIntersecting); });
    });
    root.querySelectorAll('.h2-ticker').forEach(element => ambientObserver.observe(element));
    function visibility() { root.dataset.pageHidden = String(document.hidden); }
    document.addEventListener('visibilitychange', visibility);
    visibility();
    /*
     * Performance: geometry is measured only when layout can change (resize, content
     * height changes) and cached as document offsets. On scroll, positions come from
     * scrollY arithmetic, so no frame forces a layout (getBoundingClientRect used to
     * run for every element on every scroll frame).
     */
    let pageHeight = 0;
    let lineTops = [];
    let parallaxGeometry = [];
    let viewport = innerHeight;
    function measure() {
      const y = scrollY;
      viewport = innerHeight;
      pageHeight = document.documentElement.scrollHeight - viewport;
      lineTops = lines.map(({ element }) => element.getBoundingClientRect().top + y);
      parallaxGeometry = parallax.map(element => {
        const transformed = getComputedStyle(element).transform !== 'none';
        const applied = transformed ? parseFloat(element.style.getPropertyValue('--parallax')) || 0 : 0;
        const top = element.getBoundingClientRect().top + y - applied;
        const card = element.closest('.h2-service');
        if (!card || getComputedStyle(card).position !== 'sticky') return { top, transformed };

        // Sticky cards stop at their inset and then at the stack's bottom. Their
        // viewport positions cannot be calculated as documentTop - scrollY alone.
        // Measure the flow position from preceding siblings, even if already pinned.
        const stackBounds = card.parentElement.getBoundingClientRect();
        let flowTop = stackBounds.top + y;
        for (const sibling of card.parentElement.children) {
          if (sibling === card) break;
          const style = getComputedStyle(sibling);
          flowTop += sibling.getBoundingClientRect().height + parseFloat(style.marginBottom || 0) + parseFloat(style.marginTop || 0);
        }
        const style = getComputedStyle(card);
        const bounds = card.getBoundingClientRect();
        return {
          top: flowTop,
          transformed,
          inset: parseFloat(style.top) || 0,
          end: Math.max(flowTop, stackBounds.bottom + y - bounds.height - parseFloat(style.marginBottom || 0)),
          local: top - (bounds.top + y),
        };
      });
    }
    let frame = 0;
    let dirty = true;
    function paint() {
      frame = 0;
      if (dirty) { measure(); dirty = false; }
      const y = scrollY;
      root.style.setProperty('--page-progress', `${pageHeight > 0 ? y / pageHeight * 100 : 0}%`);
      lines.forEach((line, i) => {
        const top = lineTops[i] - y;
        const progress = motion.matches ? 1 : Math.max(0, Math.min(1, (viewport * .9 - top) / (viewport * .65)));
        if (line.last === progress) return;
        line.last = progress;
        const { words } = line;
        words.forEach((word, index) => {
          const local = Math.max(0, Math.min(1, (progress - index / words.length * .7) / .3));
          word.style.setProperty('--word-reveal', local);
        });
      });
      parallax.forEach((element, i) => {
        const geometry = parallaxGeometry[i];
        const top = geometry.inset === undefined ? geometry.top - y
          : Math.min(Math.max(geometry.top - y, geometry.inset), geometry.end - y) + geometry.local;
        // Preserve the original effect's small feedback from the applied transform.
        const applied = geometry.transformed ? parseFloat(element.style.getPropertyValue('--parallax')) || 0 : 0;
        const offset = motion.matches ? 0 : Math.max(-30, Math.min(30, (top + applied - viewport / 2) * .06));
        element.style.setProperty('--parallax', `${offset}px`);
      });
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(paint); }
    function remeasure() { dirty = true; schedule(); }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', remeasure); motion.addEventListener('change', remeasure);
    // Lazy sections, images and fonts change the page height: re-measure when they do.
    const resizeObserver = new ResizeObserver(remeasure);
    resizeObserver.observe(root);
    // Other sections can resize without changing this scope (e.g. lazy content
    // below it). Keep the document progress denominator in sync as well.
    resizeObserver.observe(document.body);
    paint();
    return () => {
      resizeObserver.disconnect();
      observer.disconnect(); ambientObserver.disconnect(); cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', visibility);
      window.removeEventListener('scroll', schedule); window.removeEventListener('resize', remeasure);
      motion.removeEventListener('change', remeasure);
    };
  }, [rootRef]);
}
