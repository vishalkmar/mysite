import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Layers3, Code2, ArrowRight, MessagesSquare, ScanEye, Sprout } from 'lucide-react';
import Header from '../header';
import Footer from '../footer';
import AboutCharacter from './AboutCharacter';
import TypedText from './TypedText';
import './about.css';

const steps = [
  { Icon: Compass, title: 'Understand', text: 'We listen first and find the real problem worth solving.' },
  { Icon: Layers3, title: 'Design', text: 'Clear journeys and a visual direction that fits your brand.' },
  { Icon: Code2, title: 'Build & launch', text: 'We develop, test the details and help you go live.' },
];
const values = [
  { Icon: MessagesSquare, title: 'Honest conversations', text: 'You always know where things stand.' },
  { Icon: ScanEye, title: 'Care in the details', text: 'Every screen has a purpose.' },
  { Icon: Sprout, title: 'Long-term thinking', text: 'We build for where you are going.' },
];
const stats = [['50', 'Projects delivered'], ['10', 'People across disciplines'], ['3', 'Years of experience']];

export default function About() {
  useEffect(() => {
    document.documentElement.classList.add('about-experience-active');
    return () => document.documentElement.classList.remove('about-experience-active');
  }, []);

  return <>
    <Header />
    <main className="nexa-about-page ab">
      {/* Hero: Mei greets the visitor; the copy stays short. */}
      <section className="ab-hero" aria-labelledby="about-page-title">
        <div className="ab-hero-stage">
          <div className="ab-hero-halo" aria-hidden="true" />
          <AboutCharacter chapter={0} />
        </div>
        <div className="ab-hero-copy">
          <p className="ab-kicker">About NexaTech</p>
          <TypedText as="h1" id="about-page-title">NexaTech <span className="ab-accent">Innovation.</span></TypedText>
          <p className="ab-lead">Designers and developers turning big ideas into digital products people love.</p>
          <div className="ab-actions">
            <Link className="ab-button" to="/contact">Let’s build something <ArrowRight size={17} aria-hidden="true" /></Link>
            <a className="ab-link" href="#about-story">Get to know us</a>
          </div>
        </div>
      </section>

      {/* Who we are + numbers */}
      <section className="ab-wrap ab-story" id="about-story" aria-labelledby="about-story-title">
        <div className="ab-story-text">
          <p className="ab-kicker">Who we are</p>
          <h2 id="about-story-title">Technology should feel a little more <em>human.</em></h2>
          <p>Strategy, design and engineering in one team — with your business at the centre, from your first website to your next product.</p>
        </div>
        <ul className="ab-stats">
          {stats.map(([value, label]) => <li key={label}><strong>{value}<span>+</span></strong><small>{label}</small></li>)}
        </ul>
      </section>

      {/* How we work */}
      <section className="ab-wrap ab-steps" aria-labelledby="about-steps-title">
        <p className="ab-kicker">How we work</p>
        <h2 id="about-steps-title">Clear thinking. <em>Careful making.</em></h2>
        <ol>
          {steps.map((step, index) => {
            const { Icon, title, text } = step;
            return <li key={title}><span className="ab-step-no">0{index + 1}</span><Icon size={24} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></li>;
          })}
        </ol>
      </section>

      {/* Values */}
      <section className="ab-wrap ab-values" aria-labelledby="about-values-title">
        <h2 id="about-values-title" className="ab-values-title">What you can <em>count on.</em></h2>
        <ul>
          {values.map((value) => {
            const { Icon, title, text } = value;
            return <li key={title}><Icon size={22} aria-hidden="true" /><div><h3>{title}</h3><p>{text}</p></div></li>;
          })}
        </ul>
      </section>

      <section className="ab-wrap ab-cta" aria-labelledby="about-cta-title">
        <h2 id="about-cta-title">Your next chapter. <em>Let’s create it.</em></h2>
        <Link className="ab-button" to="/contact">Say hello to NexaTech <ArrowRight size={17} aria-hidden="true" /></Link>
      </section>
    </main>
    <Footer />
  </>;
}
