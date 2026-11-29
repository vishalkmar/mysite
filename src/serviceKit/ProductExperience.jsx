import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, Check, Sparkles, Search, LayoutGrid, ShoppingBag, Headphones, Watch, Camera, MapPin, ShieldCheck, Layers, Monitor, Smartphone, SlidersHorizontal, Send, Plus } from 'lucide-react';
import { productPages } from './productContent';
import { byIds } from './projectData';
import './productExperience.css';

function Heading({eyebrow,title,accent,copy,id}) {
  return <div className="px-heading"><p className="px-eyebrow">{eyebrow}</p><h2 id={id}>{title}{accent&&<><br/><em>{accent}</em></>}</h2>{copy&&<p>{copy}</p>}</div>;
}

// HTML/CSS concepts stay crisp at any size and need no WebGL or video download.
function BrowserConcept({screen,compact}) {
  return <div className={`px-browser ${compact?'px-browser-mobile':''}`}>
    <div className="px-browser-chrome"><span><i/><i/><i/></span><small>nexa / product studio</small><ShieldCheck size={12}/></div>
    <div className={`px-demo px-demo-${screen}`} key={screen}>
      <div className="px-demo-nav"><b><Layers size={17}/> {screen==='ai'?'nexa.ai':screen==='commerce'?'FORM / STORE':screen==='booking'?'elsewhere.':screen==='editorial'?'STUDIO / 01':'workspace.'}</b><span>{screen==='editorial'?'Ideas into experiences':'Your next possibility'} <ArrowUpRight size={13}/></span></div>
      {screen==='ai'&&<div className="px-ai-demo"><div className="px-ai-orb"><Sparkles size={28}/></div><small>YOUR KNOWLEDGE, CONNECTED</small><h4>What will you<br/>create today?</h4><div className="px-prompt">Turn a big idea into a clear plan.<span><ArrowRight size={16}/></span></div><div className="px-demo-chips"><span>Explore an idea</span><span>Find an answer</span><span>Draft a brief</span></div><div className="px-ai-answer"><Sparkles size={15}/><div><b>A starting point, with context.</b><p>Connect your knowledge. Review the response.<br/>Decide what happens next.</p><small>2 sources · Ready for review</small></div></div></div>}
      {screen==='commerce'&&<div className="px-shop-demo"><div className="px-shop-heading"><div><small>EVERYDAY, RECONSIDERED.</small><h4>Objects with<br/>a point of view.</h4></div><ShoppingBag size={22}/></div><div className="px-products">{[[Headphones,'Studio headphones','Sound, redefined.'],[Watch,'Everyday watch','Time, simplified.'],[Camera,'Pocket camera','Keep the moment.']].map((item,i)=>{const [Icon,name,desc]=item;return <div key={name}><div className={`px-product-art px-product-art-${i}`}><Icon strokeWidth={1} size={64}/><span>0{i+1}</span></div><small>THE ESSENTIALS</small><b>{name}</b><p>{desc}</p></div>;})}</div><div className="px-demo-bottom">Thoughtfully selected. Beautifully simple.<ArrowRight size={16}/></div></div>}
      {screen==='booking'&&<div className="px-booking-demo"><div className="px-destination"><span>FIND YOUR SOMEWHERE</span><h4>A little further.<br/>A little freer.</h4><div className="px-mountain px-mountain-one"/><div className="px-mountain px-mountain-two"/><div className="px-sun"/></div><div className="px-search-demo"><MapPin size={15}/><span>Where to next?</span><span>Choose dates</span><Search size={18}/></div><div className="px-trip-options">{['Coastal escapes','Mountain mornings','City discoveries'].map((name,i)=><div key={name}><span>0{i+1} / EXPLORE</span><b>{name}</b><ArrowUpRight size={17}/></div>)}</div></div>}
      {screen==='editorial'&&<div className="px-editorial-demo"><small>INDEPENDENT THINKING. DISTINCTIVE EXPERIENCES.</small><h4>Good ideas.<br/><em>Unmistakable</em><br/>presence.</h4><div className="px-editorial-sculpture"><i/><i/><i/></div><div className="px-editorial-bottom"><p>We shape what comes next.<br/>With clarity. With character.</p><span>Explore the work <ArrowUpRight size={15}/></span></div></div>}
      {screen==='dashboard'&&<div className="px-dashboard-demo"><aside><LayoutGrid/><Layers/><SlidersHorizontal/><ShieldCheck/></aside><div className="px-dashboard-main"><div className="px-dashboard-title"><div><small>YOUR WORKSPACE</small><h4>A clearer overview.</h4></div><span>Today <Plus size={12}/></span></div><div className="px-metrics">{[['Open tasks','24'],['In progress','08'],['Ready to review','12']].map(([label,value])=><div key={label}><small>{label}</small><b>{value}</b><span>Workspace overview</span></div>)}</div><div className="px-chart"><div><b>Activity</b><small>This week</small></div><div className="px-chart-bars">{[35,58,46,80,62,94,74,88,68,96,82,100].map((h,i)=><i key={i} style={{height:`${h}%`}}/>)}</div></div><div className="px-task"><span><i/> Website launch review</span><small>In progress</small></div><div className="px-task"><span><i/> Partner onboarding</span><small>Ready for review</small></div></div></div>}
    </div>
    <div className="px-browser-foot"><span><i/> INTERFACE CONCEPT</span><span>{compact?'PHONE':'DESKTOP'} VIEW</span></div>
  </div>;
}

function Showcase({config}) {
  const track=useRef(null), tabs=useRef(null);
  const [active,setActive]=useState(0),[compact,setCompact]=useState(false);
  const chapter=config.chapters[active];
  useEffect(()=>{
    const host=track.current, media=matchMedia('(prefers-reduced-motion: reduce), (max-height: 680px)');
    let frame=0,visible=false;
    const paint=()=>{
      frame=0;
      if(!visible||media.matches) return;
      const top=parseFloat(getComputedStyle(host).getPropertyValue('--px-top'))||100;
      const distance=Math.max(1,host.offsetHeight-(innerHeight-top));
      const progress=Math.max(0,Math.min(1,(top-host.getBoundingClientRect().top)/distance));
      setActive(Math.min(config.chapters.length-1,Math.floor(progress*config.chapters.length)));
    };
    const schedule=()=>{if(visible&&!frame) frame=requestAnimationFrame(paint);};
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule();});
    observer.observe(host);
    window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);media.addEventListener('change',schedule);
    return()=>{observer.disconnect();cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);media.removeEventListener('change',schedule);};
  },[config]);
  useEffect(()=>{
    const rail=tabs.current,selected=rail.querySelector('[aria-pressed="true"]');
    const left=selected.offsetLeft-rail.offsetLeft;
    if(left<rail.scrollLeft||left+selected.offsetWidth>rail.scrollLeft+rail.clientWidth) rail.scrollTo({left:left-(rail.clientWidth-selected.offsetWidth)/2,behavior:'instant'});
  },[active]);
  function select(index){
    setActive(index);
    if(matchMedia('(prefers-reduced-motion: reduce), (max-height: 680px)').matches)return;
    const host=track.current,top=parseFloat(getComputedStyle(host).getPropertyValue('--px-top'))||100;
    const distance=Math.max(1,host.offsetHeight-(innerHeight-top));
    window.scrollTo({top:scrollY+host.getBoundingClientRect().top-top+distance*((index+.2)/config.chapters.length),behavior:'instant'});
  }
  return <section className="px-showcase" aria-labelledby="product-experience-title">
    <div className="px-shell"><Heading eyebrow={`${config.label} / The experience`} title={config.title} accent={config.emphasis} copy={config.intro} id="product-experience-title"/></div>
    <div className="px-track" ref={track}><div className="px-sticky" style={{'--px-tone':chapter.color}}>
      <div className="px-shell"><div className="px-chapter-tabs" ref={tabs} aria-label="Choose a product experience">{config.chapters.map((item,i)=><button type="button" key={item.name} aria-pressed={i===active} aria-controls="product-preview" onClick={()=>select(i)}><span>0{i+1}</span>{item.name}</button>)}</div>
      <div className="px-stage" id="product-preview"><div className="px-stage-copy" key={active}><p className="px-eyebrow">EXPLORE / 0{active+1}</p><h3>{chapter.title}</h3><p>{chapter.copy}</p><ul>{chapter.points.map(point=><li key={point}><Check size={15}/>{point}</li>)}</ul><span className="px-scroll-cue">SCROLL TO EXPLORE <span>0{active+1} / 05</span></span></div>
      <div className="px-preview"><div className="px-view-toggle" aria-label="Preview viewport"><button type="button" aria-pressed={!compact} onClick={()=>setCompact(false)}><Monitor size={14}/>Desktop</button><button type="button" aria-pressed={compact} onClick={()=>setCompact(true)}><Smartphone size={14}/>Phone</button></div><BrowserConcept screen={chapter.screen} compact={compact}/><p className="px-concept-note">Illustrative UI concepts. Explore our actual work below.</p></div></div></div>
    </div></div>
  </section>;
}

function Categories({config}) {
  const [group,setGroup]=useState('All'),[selected,setSelected]=useState(config.categories[0]);
  const groups=['All',...new Set(config.categories.map(item=>item[1]))];
  const visible=config.categories.filter(item=>group==='All'||item[1]===group);
  return <section className="px-section px-shell" aria-labelledby="product-categories-title">
    <Heading eyebrow="24 possibilities / and more" title={config.categoryTitle} copy={config.categoryCopy} id="product-categories-title"/>
    <div className="px-filters" aria-label="Filter solution categories">{groups.map(item=><button type="button" key={item} aria-pressed={group===item} onClick={()=>{setGroup(item);const first=config.categories.find(row=>item==='All'||row[1]===item);setSelected(first);}}>{item}</button>)}</div>
    <div className="px-category-layout"><div className="px-category-grid">{visible.map(item=><button type="button" key={item[0]} aria-pressed={selected[0]===item[0]} aria-controls="solution-detail" onClick={()=>setSelected(item)}><span>{String(config.categories.indexOf(item)+1).padStart(2,'0')}</span>{item[0]}<ArrowUpRight size={16}/></button>)}</div>
      <aside className="px-category-detail" id="solution-detail"><span className="px-detail-icon"><Layers size={28}/></span><p className="px-eyebrow">{selected[1]} / {config.label}</p><h3>{selected[0]}</h3><p>{selected[2]}</p><div className="px-detail-delivery"><Check size={16}/><span>{config.label==='Web design'?'Audience, content, visual direction and responsive journeys.':config.label==='Software development'?'Workflows, roles, integrations and a focused first release.':'Responsive experience, connected features and maintainable delivery.'}</span></div><Link to="/contact" className="px-text-link">Discuss this idea <ArrowUpRight size={17}/></Link></aside>
    </div>
  </section>;
}

function Technology({config}) {
  const [active,setActive]=useState(0),item=config.stacks[active];
  return <section className="px-tech-section"><div className="px-shell px-section"><Heading eyebrow="The toolkit / built around the brief" title="The right tools." accent="For the right reasons." copy="Explore the technologies and practices we work with. We agree the actual stack around your requirements, existing systems and team."/>
    <div className="px-tech-layout"><div className="px-tech-tabs" aria-label="Explore the technology stack">{config.stacks.map((stack,i)=><button type="button" key={stack.name} aria-pressed={active===i} aria-controls="technology-detail" onClick={()=>setActive(i)}><span>0{i+1}</span><b>{stack.name}</b><ArrowUpRight size={18}/></button>)}</div><div className="px-tech-detail" id="technology-detail"><p className="px-eyebrow">{item.name}</p><h3>{item.title}</h3><p>{item.copy}</p><div className="px-tool-grid">{item.tools.map((tool,i)=><div key={tool}><span>{['{ }','</>','[ ]','//'][i%4]}</span>{tool}</div>)}</div><div className="px-tech-output"><ShieldCheck size={20}/><p><small>WHAT THIS ENABLES</small>{item.deliverable}</p></div></div></div>
  </div></section>;
}

function Work({config}) {
  const projects=byIds(config.workIds);
  return <section className="px-shell px-section" aria-labelledby="product-work-title"><Heading eyebrow="Selected work / existing portfolio" title={config.workTitle} copy={config.workCopy} id="product-work-title"/>
    <div className="px-work-grid">{projects.map((project,i)=><article className="px-work-card" key={project.id} style={{'--work-accent':project.accent}}><div className="px-work-bar"><span><i/><i/><i/></span><small>{project.name} / WEBSITE</small><ArrowUpRight size={14}/></div><div className="px-work-image"><img src={project.image} alt={`${project.name} — existing NexaTech Innovation portfolio website`} loading="lazy" decoding="async" width="1440" height="1000"/></div><div className="px-work-info"><small>{String(i+1).padStart(2,'0')} / {project.category}</small><h3>{project.name}</h3><div>{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div></article>)}</div>
    <div className="px-more-work"><span>Different businesses. More possibilities.</span><Link to="/contact">Have something else in mind? <ArrowUpRight size={17}/></Link></div>
  </section>;
}

export default function ProductExperience({kind}) {
  const config=productPages[kind];
  useEffect(()=>{
    document.documentElement.classList.add('product-experience-active');
    const previous=document.title;document.title=`${config.label} | NexaTech Innovation`;
    return()=>{document.documentElement.classList.remove('product-experience-active');document.title=previous;};
  },[config]);
  return <main className="px-page" style={{'--px-accent':config.accent}}>
    <Showcase config={config}/><Categories config={config}/><Technology config={config}/><Work config={config}/>
    <section className="px-shell px-section"><Heading eyebrow="From the brief to the next release" title="A clear way forward."/><div className="px-process">{config.steps.map(([title,copy],i)=><article key={title}><span>0{i+1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
    <section className="px-shell px-section px-faq-layout"><Heading eyebrow="Before we begin" title="Good questions." accent="Clear answers."/><div className="px-faqs">{config.faqs.map(([question,answer])=><details key={question}><summary>{question}<Plus size={19}/></summary><p>{answer}</p></details>)}</div></section>
    <section className="px-shell px-section"><div className="px-cta"><p className="px-eyebrow">YOUR NEXT CHAPTER</p><h2>{config.cta}</h2><p>{config.ctaCopy}</p><Link to="/contact">Let’s talk about it <Send size={17}/></Link></div></section>
  </main>;
}
