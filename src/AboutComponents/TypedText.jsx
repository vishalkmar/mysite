import { Children, cloneElement, isValidElement, useLayoutEffect, useMemo, useRef, useState } from 'react';

function readableText(children) {
  return Children.toArray(children).map(child => {
    if (typeof child === 'string' || typeof child === 'number') return String(child);
    if (!isValidElement(child)) return '';
    return child.type === 'br' ? ' ' : readableText(child.props.children);
  }).join('');
}

// Reserve the complete text layout, then reveal letters in place. Words stay intact
// on narrow screens, and assistive technology receives one complete sentence.
export default function TypedText({ as: Tag = 'span', children, className = '', delay = 0, ...props }) {
  const root = useRef(null);
  const [phase, setPhase] = useState('static');
  const text = readableText(children);
  const duration = Math.min(1900, Math.max(650, text.length * (/^h[1-3]$/.test(Tag) ? 48 : 16)));
  const content = useMemo(() => {
    let index = 0;
    const split = nodes => Children.map(nodes, child => {
      if (typeof child === 'string' || typeof child === 'number') {
        return String(child).split(/(\s+)/).map((word, wordIndex) => {
          if (/^\s+$/.test(word)) { index += word.length; return word; }
          return <span className="about-type-word" key={wordIndex}>{Array.from(word).map(letter => {
            const position = index++;
            return <span className="about-type-letter" key={position} style={{ '--type-position': position }}>{letter}</span>;
          })}</span>;
        });
      }
      if (!isValidElement(child) || !child.props.children) return child;
      return cloneElement(child, {}, split(child.props.children));
    });
    return split(children);
  }, [children]);

  useLayoutEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let observer, timer;
    if (window.__NEXA_PRERENDER__ || motion.matches || !window.IntersectionObserver) return;
    setPhase('pending');
    observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setPhase('typing');
      timer = setTimeout(() => setPhase('complete'), duration + delay + 80);
    }, { threshold: .08, rootMargin: '0px 0px -24px 0px' });
    observer.observe(root.current);
    const finish = () => {
      if (!motion.matches) return;
      observer.disconnect();
      clearTimeout(timer);
      setPhase('complete');
    };
    motion.addEventListener('change', finish);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
      motion.removeEventListener('change', finish);
    };
  }, [text, duration, delay]);

  return <Tag {...props} ref={root} className={`about-typed ${className}`} data-type-state={phase} style={{ ...props.style, '--type-step': `${duration / Math.max(text.length, 1)}ms`, '--type-delay': `${delay}ms` }}>
    <span className="about-type-readable">{text}</span>
    <span className="about-type-visual" aria-hidden="true">{content}</span>
  </Tag>;
}
