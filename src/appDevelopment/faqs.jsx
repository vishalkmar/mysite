import { Link } from 'react-router-dom';
import { Plus, Sparkles } from 'lucide-react';
import { appFaqs } from '../seo/pageFaqs';
const faqs=appFaqs;
export default function AppDevelopmentFAQ(){
  return <><section className="ap-faq ap-shell" aria-labelledby="app-faq-title"><div className="ap-section-heading"><p className="ap-eyebrow">BEFORE WE BUILD</p><h2 id="app-faq-title">Good questions.<br/><em>Clear answers.</em></h2></div><div className="ap-faq-list">{faqs.map(([question,answer])=><details key={question}><summary>{question}<Plus size={20}/></summary><p>{answer}</p></details>)}</div><p className="ap-platform-docs">Platform details: <a href="https://developer.android.com/guide/app-bundle/faq" target="_blank" rel="noreferrer">Android distribution</a><span> · </span><a href="https://web.dev/learn/pwa/installation" target="_blank" rel="noreferrer">PWA installation</a></p></section><section className="ap-closing ap-shell"><Sparkles size={31}/><p className="ap-eyebrow">YOUR NEXT CHAPTER</p><h2>From “what if”<br/>to <em>“it's live.”</em></h2><p>Tell us the idea. Let's shape the experience together.</p><Link className="ap-button" to="/contact">Let's make it happen <Sparkles size={17}/></Link></section></>;
}
