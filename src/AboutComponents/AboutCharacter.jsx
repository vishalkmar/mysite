import { useEffect, useRef, useState } from 'react';

export default function AboutCharacter({ chapter = 0 }) {
  const hostRef = useRef(null);
  const controller = useRef(null);
  const chapterRef = useRef(chapter);
  const [status, setStatus] = useState('loading');
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  chapterRef.current = chapter;

  useEffect(() => {
    controller.current?.refresh?.();
  }, [chapter]);

  useEffect(() => {
    let disposed = false;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const onMotion = () => setReduced(media.matches);
    onMotion();
    media.addEventListener('change', onMotion);
    import('./aboutCharacterScene').then(({ createAboutCharacter }) => {
      if (disposed) return;
      controller.current = createAboutCharacter(hostRef.current, {
        getChapter: () => chapterRef.current,
        onStatus: value => { if (!disposed) setStatus(value); },
      });
    }).catch(() => { if (!disposed) setStatus('error'); });
    return () => {
      disposed = true;
      media.removeEventListener('change', onMotion);
      controller.current?.dispose();
      controller.current = null;
    };
  }, []);

  return <div className="about-character" data-status={status}>
    <div className="about-character-canvas" ref={hostRef} aria-hidden="true" />
    {status !== 'ready' && <div className="about-character-fallback" role="status"><span className="about-fallback-monogram">N<span>✦</span></span><strong>{status === 'error' ? 'A big hello from NexaTech.' : 'Mei is on her way…'}</strong><span>{status === 'error' ? 'Explore our story below.' : 'Getting ready to say hello.'}</span></div>}
    {status === 'ready' && <div className="about-character-controls">
      <button type="button" disabled={paused || reduced} onClick={() => controller.current?.wave()}><span aria-hidden="true">✦</span> Say hello</button>
      {!reduced && <button type="button" aria-pressed={paused} onClick={() => { const next = !paused; setPaused(next); controller.current?.pause(next); }}>{paused ? 'Resume motion' : 'Pause motion'}</button>}
    </div>}
  </div>;
}
