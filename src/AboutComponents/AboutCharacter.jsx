import { useCallback, useEffect, useRef, useState } from 'react';

// What Mei says. `say` is what the voice speaks, `card` is what the tooltip shows
// beside her hand while she says it. `side`: which side of the screen she points to.
const SCRIPT = [
  { say: "Hi, I'm Mei from NexaTech Innovation. Here's how you can reach us.", wave: true },
  { say: 'Write to us at info at nexatech innovation dot in.', side: 1, card: { label: 'Email', value: 'info@nexatechinnovation.in', href: 'mailto:info@nexatechinnovation.in' } },
  { say: 'Or give us a call on plus nine one, nine five four zero seven, nine two four two seven.', side: -1, card: { label: 'Call us', value: '+91 95407 92427', href: 'tel:+919540792427' } },
  { say: 'Our office is at R 11, Welcome, Shahdara, North East Delhi, 1 1 0 0 5 3, India.', side: 1, card: { label: 'Visit us', value: 'R-11 Welcome Shahdara, North East Delhi-110053, India' } },
  { say: "We'd love to hear from you!" },
];

const MS_PER_CHAR = 62; // estimate when the browser has no speech or no word events

function pickVoice() {
  const voices = window.speechSynthesis?.getVoices() || [];
  const english = voices.filter(v => /^en(-|_|$)/i.test(v.lang));
  const female = /female|zira|heera|veena|samantha|susan|hazel|libby|sonia|aria|jenny|natasha|google uk english female|google us english/i;
  return english.find(v => /en-IN/i.test(v.lang) && female.test(v.name))
    || english.find(v => female.test(v.name))
    || english.find(v => /en-IN/i.test(v.lang))
    || english[0] || null;
}

export default function AboutCharacter({ chapter = 0 }) {
  const hostRef = useRef(null);
  const rootRef = useRef(null);
  const controller = useRef(null);
  const chapterRef = useRef(chapter);
  const runRef = useRef(0); // increments to cancel a running script
  const [status, setStatus] = useState('loading');
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [talking, setTalking] = useState(false);
  const [line, setLine] = useState(-1);
  const [reveal, setReveal] = useState(0); // 0..1 of the current card's text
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
      runRef.current++;
      window.speechSynthesis?.cancel();
      media.removeEventListener('change', onMotion);
      controller.current?.dispose();
      controller.current = null;
    };
  }, []);

  const stopTalking = useCallback(() => {
    runRef.current++;
    window.speechSynthesis?.cancel();
    controller.current?.gesture(0);
    controller.current?.setSpeaking(false);
    setTalking(false);
    setLine(-1);
  }, []);

  // Speak one line; resolves when it ends. `onProgress` gets 0..1 as the words go by.
  const speakLine = useCallback((text, run, onProgress) => new Promise(resolve => {
    const estimate = text.length * MS_PER_CHAR;
    const started = performance.now();
    let spoken = 0, finished = false;
    const timer = setInterval(() => {
      if (run !== runRef.current) return finish();
      onProgress(Math.min(1, Math.max(spoken, (performance.now() - started) / estimate)));
    }, 50);
    // Safety net: some browsers occasionally never fire `end`.
    const fallback = setTimeout(() => finish(), estimate * 2 + 2500);
    function finish() {
      if (finished) return;
      finished = true;
      clearInterval(timer);
      clearTimeout(fallback);
      onProgress(1);
      resolve();
    }
    const synth = window.speechSynthesis;
    if (!synth || typeof SpeechSynthesisUtterance === 'undefined') {
      setTimeout(finish, estimate); // no voice: still show the cards in time
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    const voice = pickVoice();
    if (voice) { utterance.voice = voice; utterance.lang = voice.lang; } else utterance.lang = 'en-IN';
    utterance.rate = 1;
    utterance.pitch = 1.08;
    utterance.onboundary = event => { spoken = Math.min(1, (event.charIndex + (event.charLength || 0)) / text.length); };
    utterance.onend = finish;
    utterance.onerror = finish;
    synth.speak(utterance);
  }), []);

  const startTalking = useCallback(async () => {
    const run = ++runRef.current;
    window.speechSynthesis?.cancel();
    setTalking(true);
    for (let i = 0; i < SCRIPT.length; i++) {
      if (run !== runRef.current) return;
      const step = SCRIPT[i];
      setLine(i);
      setReveal(0);
      if (step.wave) controller.current?.wave();
      controller.current?.gesture(step.side || 0);
      controller.current?.setSpeaking(true);
      await speakLine(step.say, run, value => { if (run === runRef.current) setReveal(value); });
      if (run !== runRef.current) return;
      controller.current?.setSpeaking(false);
      // Let the card sit fully written for a moment before the next one.
      await new Promise(r => setTimeout(r, step.card ? 700 : 250));
    }
    if (run !== runRef.current) return;
    controller.current?.gesture(0);
    setTalking(false);
    setLine(-1);
  }, [speakLine]);

  // Browsers only allow speech after the visitor interacts with the page:
  // start on the first click, tap or key press while Mei is on screen.
  useEffect(() => {
    if (status !== 'ready') return undefined;
    const onFirst = event => {
      if (event.target.closest?.('.about-character-controls, a, button, input, textarea, select')) return;
      const box = rootRef.current?.getBoundingClientRect();
      if (!box || box.bottom < 0 || box.top > window.innerHeight) return;
      remove();
      startTalking();
    };
    const remove = () => {
      window.removeEventListener('pointerdown', onFirst);
      window.removeEventListener('keydown', onFirst);
    };
    window.addEventListener('pointerdown', onFirst);
    window.addEventListener('keydown', onFirst);
    return remove;
  }, [status, startTalking]);

  // Wait for the browser's voice list (it loads asynchronously in Chrome).
  useEffect(() => {
    const synth = window.speechSynthesis;
    if (!synth) return undefined;
    const warm = () => synth.getVoices();
    warm();
    synth.addEventListener?.('voiceschanged', warm);
    return () => synth.removeEventListener?.('voiceschanged', warm);
  }, []);

  const step = SCRIPT[line];
  const card = step?.card;
  const shown = card ? Math.ceil(card.value.length * reveal) : 0;

  return <div className="about-character" data-status={status} ref={rootRef}>
    <div className="about-character-canvas" ref={hostRef} aria-hidden="true" />
    {status !== 'ready' && <div className="about-character-fallback" role="status"><span className="about-fallback-monogram">N<span>✦</span></span><strong>{status === 'error' ? 'A big hello from NexaTech.' : 'Mei is on her way…'}</strong><span>{status === 'error' ? 'Explore our story below.' : 'Getting ready to say hello.'}</span></div>}
    {card && <div key={line} className={`about-contact-tip is-${step.side > 0 ? 'right' : 'left'}`} role="status" aria-live="polite">
      <small>{card.label}</small>
      {/* The text types in as Mei says it; the hidden "ghost" keeps the card's size steady. */}
      {card.href
        ? <a href={card.href}><span className="visually-hidden">{card.value}</span><span aria-hidden="true">{card.value.slice(0, shown)}</span><span className="about-contact-ghost" aria-hidden="true">{card.value.slice(shown)}</span></a>
        : <p><span className="visually-hidden">{card.value}</span><span aria-hidden="true">{card.value.slice(0, shown)}</span><span className="about-contact-ghost" aria-hidden="true">{card.value.slice(shown)}</span></p>}
    </div>}
    {status === 'ready' && <div className="about-character-controls">
      <button type="button" disabled={paused && !talking} onClick={() => (talking ? stopTalking() : startTalking())}>
        <span aria-hidden="true">{talking ? '■' : '✦'}</span> {talking ? 'Stop' : 'Say hello'}
      </button>
      {!reduced && <button type="button" aria-pressed={paused} onClick={() => { const next = !paused; setPaused(next); controller.current?.pause(next); }}>{paused ? 'Resume motion' : 'Pause motion'}</button>}
    </div>}
  </div>;
}
