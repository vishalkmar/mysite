import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Layers3, Code2, Check, Mouse } from 'lucide-react';
import Header from '../header';
import Footer from '../footer';
import AboutCharacter from './AboutCharacter';
import TypedText from './TypedText';
import './about.css';

const chapters = [
  { label: 'Hello, there' },
  { label: 'Our story' },
  { label: 'Our approach' },
  { label: 'Our culture' },
];

export default function About() {
  const journeyRef = useRef(null);
  const [chapter, setChapter] = useState(0);

  useEffect(() => {
    document.documentElement.classList.add('about-experience-active');
    const journey = journeyRef.current;
    const panels = [...journey.querySelectorAll('[data-about-chapter]')];
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!journey.isConnected) return;
      const mobile = window.innerWidth < 768;
      const focus = window.innerHeight * (mobile ? .85 : .5);
      let active = 0;
      panels.forEach((panel, index) => {
        if (panel.getBoundingClientRect().top < focus) active = index;
      });
      setChapter(active);
      journey.style.setProperty('--about-mobile-y', `${panels[active].offsetTop}px`);
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    update();
    return () => {
      document.documentElement.classList.remove('about-experience-active');
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, []);

  return <>
    <Header />
    <main className="nexa-about-page">
      <div className="about-ambient" aria-hidden="true" />
      <div className="about-shell">
        <div className="about-journey" ref={journeyRef} data-scene={chapter}>
          <aside className="about-guide" aria-label="Meet Mei, your NexaTech guide">
            <div className="about-guide-stage">
              <div className="about-guide-halo" aria-hidden="true" />
              <AboutCharacter chapter={chapter} />
            </div>
            <nav className="about-chapter-nav" aria-label="Our story chapters">
              {chapters.map((item, index) => <a key={item.label} href={`#about-chapter-${index}`} aria-current={chapter === index ? 'step' : undefined}><span />{item.label}</a>)}
            </nav>
          </aside>

          <div className="about-narrative">
            <section className="about-panel about-hero" id="about-chapter-0" data-about-chapter aria-labelledby="about-page-title">
              <TypedText as="p" className="about-eyebrow"><span className="about-eyebrow-mark" /> A HUMAN SIDE TO DIGITAL</TypedText>
              <TypedText as="h1" id="about-page-title">NexaTech{' '}<span className="about-title-accent">Innovation.</span></TypedText>
              <TypedText as="p" className="about-hero-tagline">Big ideas.<br /> Even better <em>together.</em></TypedText>
              <TypedText as="p" className="about-body">We’re designers, developers and curious thinkers turning your next big idea into a digital experience people love.</TypedText>
              <div className="about-actions"><Link className="about-button" to="/contact"><TypedText>Let’s build something</TypedText></Link><a className="about-text-link" href="#about-chapter-1"><TypedText>Get to know us</TypedText></a></div>
              <div className="about-disciplines"><TypedText>Strategy</TypedText><i /><TypedText>Design</TypedText><i /><TypedText>Development</TypedText></div>
              <a className="about-scroll" href="#about-chapter-1"><Mouse size={17} aria-hidden="true" /> <TypedText>Scroll a little. Meet us properly.</TypedText></a>
            </section>

            <section className="about-panel" id="about-chapter-1" data-about-chapter aria-labelledby="about-story-title">
              <TypedText as="p" className="about-eyebrow"><span className="about-eyebrow-mark" /> THE STUDIO</TypedText>
              <TypedText as="h2" id="about-story-title">Your ambition.<br /><em>Our shared mission.</em></TypedText>
              <TypedText as="blockquote" className="about-manifesto">“Technology should feel a little more <em>human.</em>”</TypedText>
              <TypedText as="p" className="about-body">Behind every great digital product is a team that cares. We bring strategy, design and engineering into the same conversation, with your business at the centre.</TypedText>
              <TypedText as="p" className="about-body">From your first website to your next product, we stay close to the details and closer to the people we’re building for.</TypedText>
              <div className="about-capabilities"><TypedText>Web experiences</TypedText><TypedText>Mobile apps</TypedText><TypedText>Custom software</TypedText><TypedText>Brand & growth</TypedText></div>
            </section>

            <section className="about-panel" id="about-chapter-2" data-about-chapter aria-labelledby="about-process-title">
              <TypedText as="p" className="about-eyebrow"><span className="about-eyebrow-mark" /> HOW WE MAKE IT HAPPEN</TypedText>
              <TypedText as="h2" id="about-process-title">Clear thinking.<br /><em>Careful making.</em></TypedText>
              <TypedText as="p" className="about-body">No mystery. No unnecessary complexity. Just a thoughtful process and an open conversation, all the way through.</TypedText>
              <div className="about-process">
                {[
                  { Icon: Compass, title: 'Understand the why', text: 'We listen, ask questions and find the real problem worth solving.' },
                  { Icon: Layers3, title: 'Shape the experience', text: 'We connect your strategy to intuitive journeys and a distinctive visual direction.' },
                  { Icon: Code2, title: 'Build. Refine. Launch.', text: 'We develop, test and fine-tune the details, then help you take the next step.' },
                ].map((step) => { const { Icon, title, text } = step; return <article key={title}><div className="about-process-icon"><Icon size={23} aria-hidden="true" /></div><div><TypedText as="h3">{title}</TypedText><TypedText as="p">{text}</TypedText></div></article>; })}
              </div>
            </section>

            <section className="about-panel" id="about-chapter-3" data-about-chapter aria-labelledby="about-culture-title">
              <TypedText as="p" className="about-eyebrow"><span className="about-eyebrow-mark" /> A LITTLE OF OUR DNA</TypedText>
              <TypedText as="h2" id="about-culture-title">Serious about craft.<br /><em>Human at heart.</em></TypedText>
              <TypedText as="p" className="about-body">The best work happens when people feel free to ask, explore and challenge an idea. We bring that energy to every collaboration.</TypedText>
              <ul className="about-values">
                <li><Check size={19} aria-hidden="true" /><div><TypedText as="strong">Honest conversations</TypedText><TypedText>You always know where things stand.</TypedText></div></li>
                <li><Check size={19} aria-hidden="true" /><div><TypedText as="strong">Care in the details</TypedText><TypedText>Every screen and interaction has a purpose.</TypedText></div></li>
                <li><Check size={19} aria-hidden="true" /><div><TypedText as="strong">A long-term mindset</TypedText><TypedText>We build for where your business is going.</TypedText></div></li>
              </ul>
              <Link className="about-text-link" to="/contact"><TypedText>Sound like your kind of team?</TypedText></Link>
            </section>
          </div>
        </div>
      </div>

      <section className="about-highlights" aria-label="NexaTech highlights"><div className="about-shell about-highlights-grid">
        <div><TypedText as="strong">50<span className="about-stat-plus">+</span></TypedText><TypedText as="p">Projects delivered</TypedText></div><div><TypedText as="strong">10<span className="about-stat-plus">+</span></TypedText><TypedText as="p">People across disciplines</TypedText></div><div><TypedText as="strong">3<span className="about-stat-plus">+</span></TypedText><TypedText as="p">Years of experience</TypedText></div>
      </div></section>
      <section className="about-outro about-shell"><TypedText as="p" className="about-eyebrow">GOOD THINGS START WITH A CONVERSATION</TypedText><TypedText as="h2">Your next chapter.<br /><em>Let’s create it.</em></TypedText><Link className="about-button" to="/contact"><TypedText>Say hello to NexaTech</TypedText></Link><TypedText as="p">Bring the idea. We’ll bring the curiosity.</TypedText></section>
    </main>
    <Footer />
  </>;
}
