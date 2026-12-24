'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

type Screen = {id:string; name:string; w:number; h:number; page:1|4};
// Exact Figma exports from Page 1 and Page 4 only. Native aspect ratios preserved.
const screens: Screen[] = [
 {id:'225:286',name:'Onboarding 1 · Kintsugi',w:393,h:852,page:1},
 {id:'225:300',name:'Onboarding 2 · Wabi-Sabi',w:393,h:852,page:1},
 {id:'225:357',name:'Onboarding 3 · Aesthetic Merit',w:393,h:852,page:1},
 {id:'225:382',name:'Onboarding 4 · Character Earned',w:393,h:852,page:1},
 {id:'225:397',name:'Home',w:393,h:1378,page:1},
 {id:'225:560',name:'Repair AI',w:393,h:1307,page:1},
 {id:'225:618',name:'Kintsugi Lens',w:393,h:852,page:1},
 {id:'225:750',name:'Repair Step 1',w:393,h:1020,page:1},
 {id:'225:809',name:'Repair Step 2',w:393,h:852,page:1},
 {id:'225:855',name:'Repair Step 3',w:393,h:852,page:1},
 {id:'225:896',name:'Repair Step 4',w:393,h:852,page:1},
 {id:'225:938',name:'Repair Step 5',w:393,h:852,page:1},
 {id:'225:705',name:'Repair Complete',w:393,h:1002,page:1},
 {id:'160:4676',name:'Homepage · earlier iteration',w:232,h:517,page:4}
];
const path = (s:Screen)=>'/assets/work/kintsugi/'+s.id.replace(':','-')+'.png';
const flows = [
 {label:'Awareness',title:'Begin with a different way of seeing.',body:'The four onboarding screens introduce Kintsugi, Wabi-Sabi, aesthetic merit and character earned through care. The object becomes something worth keeping.',note:'UX decision: introduce the philosophy before asking for an action.',ids:[0,1,2,3]},
 {label:'Notice',title:'See the value in what you already own.',body:'The home screen brings repair, maintenance, the Heritage Registry and journeys together. Repair AI lets someone scan a damaged object and discover a possible repair.',note:'UX decision: make a specific object the starting point, rather than an abstract carbon target.',ids:[4,5,6]},
 {label:'Repair',title:'Make care a manageable act.',body:'The five illustrated steps show preparation, materials, progress and the repair process, turning a daunting task into a sequence of small actions.',note:'UX decision: show effort and progress explicitly to support confidence and ownership.',ids:[7,8,9,10,11]},
 {label:'Celebrate',title:'Let the repair become part of its story.',body:'The completed object is celebrated through aesthetic merit, achievements and an invitation to share its repair story. Recognition is designed to reinforce care.',note:'UX decision: reward the act of keeping, not the act of buying.',ids:[12]},
 {label:'Care',title:'Design for the relationship after repair.',body:'The earlier Page 4 Homepage explored an ecosystem of repair, heritage, maintenance and journeys. The evolved Page 1 dashboard brings that direction into a more expressive visual language.',note:'Iteration reference: Page 4 Homepage, shown unchanged alongside the newer Page 1 design.',ids:[13,4]}
];
const gaps = [
 ['Emotional translation','Knowing about climate change is not the same as feeling connected to it.'],
 ['Ownership & agency','People are more motivated when their choices feel like their own.'],
 ['Personal relevance','Sustainability struggles to enter everyday decisions when it feels abstract.'],
 ['Sufficiency ceiling','Even when people care, the effort required can make sustained action difficult.']
];
const palette = [
 ['Ink','#1A1A1A'],['Taupe','#7A6C5E'],['Gold','#C4A35A'],['Stone','#BAB4AC'],['Paper','#E8E3DB'],['Ivory','#F5F2EC']
];
function Seam({className=''}:{className?:string}){
 return <svg className={'k-seam '+className} viewBox="0 0 1200 100" fill="none" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M0 70L145 62 226 78 342 44 437 49 535 19 642 42 715 30 860 52 972 21 1200 34M342 44L365 8M642 42L669 79 714 98M972 21L950 0"/></svg>;
}
function Vessel(){return <svg viewBox="0 0 560 480" className="k-vessel" aria-hidden="true"><defs><linearGradient id="k-clay" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#E8E3DB"/><stop offset="1" stopColor="#BAB4AC"/></linearGradient></defs><circle cx="280" cy="240" r="225" fill="none" stroke="#C4A35A" strokeOpacity=".24"/><path d="M93 145 Q105 365 262 396 Q426 380 466 145Z" fill="url(#k-clay)"/><ellipse cx="280" cy="145" rx="187" ry="55" fill="#7A6C5E" stroke="#E8E3DB" strokeWidth="9"/><path d="M313 197l-26 49 24 29-38 36 18 81M287 246l-42 17-20 42M311 275l59 9 20 38M273 311l-37 4-18 29" fill="none" stroke="#C4A35A" strokeWidth="5" strokeLinejoin="round"/><path d="M313 197l-26 49 24 29-38 36 18 81" fill="none" stroke="#F5F2EC" strokeWidth="1.2"/></svg>}
function Device({screen,hero=false}:{screen:Screen;hero?:boolean}){
 return <div className="k-device" data-figma-node={screen.id} data-figma-page={screen.page}>
 {/* The exported Figma screen is mounted intact; no overlay, crop, UI reconstruction or color filter. */}
 <img src={path(screen)} alt={screen.name} width={screen.w} height={screen.h} loading={hero?'eager':'lazy'} decoding="async"/>
 </div>;
}
export default function KintsugiClient(){
 const root=useRef<HTMLDivElement>(null);
 const hero=useRef<HTMLElement>(null);
 const chapters=useRef<(HTMLElement|null)[]>([]);
 const [active,setActive]=useState(0);
 const [index,setIndex]=useState(0);
 const [copied,setCopied]=useState('');
 const current=flows[active].ids[index]??flows[active].ids[0];
 useEffect(()=>{
  const el=root.current;if(!el)return;
  const prefers=window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame=0,last=-1;
  function tick(){
   frame=0;
   if(!el)return;
   const rect=el.getBoundingClientRect(), max=Math.max(1,el.scrollHeight-window.innerHeight);
   el.style.setProperty('--k-progress',String(Math.max(0,Math.min(1,-rect.top/max))));
   if(!prefers.matches&&hero.current){
    const h=hero.current.getBoundingClientRect();
    if(h.bottom>0)el.style.setProperty('--k-scroll',String(Math.max(0,Math.min(850,-h.top))));
   }
   if(window.innerWidth>800){
    const target=window.innerHeight*.5;
    let closest=0,dist=Infinity;
    chapters.current.forEach((node,i)=>{if(node){const r=node.getBoundingClientRect();const d=Math.abs((r.top+r.bottom)/2-target);if(d<dist){closest=i;dist=d}}});
    if(closest!==last){last=closest;setActive(closest);setIndex(0)}
   }
  }
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(tick)};
  const reveal= new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('k-in');reveal.unobserve(e.target)}}),{threshold:.12});
  if(!prefers.matches){el.classList.add('k-motion');el.querySelectorAll('.k-reveal,.k-seam').forEach(node=>reveal.observe(node))}
  window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);schedule();
  return ()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);cancelAnimationFrame(frame);reveal.disconnect()};
 },[]);
 const change=(delta:number)=>setIndex(i=>(i+delta+flows[active].ids.length)%flows[active].ids.length);
 const select=(i:number)=>{setActive(i);setIndex(0);chapters.current[i]?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'})};
 return <div className="kintsugi" ref={root} id="k-top">
 <div className="k-progress" aria-hidden="true"/>
 <nav className="k-nav" aria-label="Portfolio navigation"><Link href="/#work">← Sananda Sengupta</Link><a href="#k-product">View the app ↓</a></nav>
 <header className="k-hero k-grain" ref={hero}>
  <div className="k-hero-copy"><p className="k-eyebrow">Behaviour design / Mobile app concept / 2026</p><h1>Kintsugi<span>.</span></h1><p className="k-value">A system that turns repair into identity.</p><p className="k-intro">An AI-powered repair ecosystem that makes sustainable choices feel personal, creative and rewarding.</p><a className="k-cta" href="#k-research">Explore the case study <span>↓</span></a></div>
  <div className="k-hero-art"><div className="k-halo"/><div className="k-hero-vessel"><Vessel/></div><div className="k-hero-screen k-hs-one"><Device screen={screens[0]} hero/></div><div className="k-hero-screen k-hs-two"><Device screen={screens[6]} hero/></div><div className="k-hero-screen k-hs-three"><Device screen={screens[12]} hero/></div><Seam className="k-hero-seam"/></div>
  <div className="k-meta"><div><span>Timeline</span><b>5 weeks</b></div><div><span>Focus area</span><b>UX design, AI integration, behaviour study</b></div><div><span>Role</span><b>Interaction designer</b></div><div><span>Tools</span><b>Figma</b></div></div>
 </header>
 <nav className="k-index" aria-label="Case study sections"><a href="#k-research">Research</a><a href="#k-direction">Direction</a><a href="#k-language">Visual language</a><a href="#k-product">Product</a><a href="#k-impact">Takeaways</a></nav>
 <main className="k-main">
  <section id="k-research" className="k-section k-research k-grain"><div className="k-inner"><p className="k-eyebrow">The awareness–action gap</p><div className="k-editorial k-reveal"><h2>People care.<br/>People know.<br/><em>People don't act.</em></h2><div><p className="k-lead">Despite growing awareness of climate change, environmentally aware young people still make unsustainable choices.</p><p>Why? I spoke to young adults about the everyday decisions that sit between what they believe and what they do.</p></div></div><div className="k-metrics k-reveal"><div><strong>7</strong><span>Participants</span></div><div><strong>5</strong><span>Countries</span></div><div><strong>19–22</strong><span>Years old</span></div></div><p className="k-small">Interviews across India, the UAE, UK, Poland and New Zealand. Research scope, not product outcome data.</p><Seam/><h3 className="k-subheading">Four gaps between intention and action.</h3><div className="k-gaps">{gaps.map(([title,body],i)=><article className={'k-gap k-reveal k-gap-'+i} key={title}><span className="k-gap-num">0{i+1}</span><h3>{title}</h3><p>{body}</p></article>)}</div></div></section>
  <section className="k-section k-insight k-grain"><div className="k-inner k-editorial k-reveal"><div><p className="k-eyebrow">The strongest barrier</p><h2>It wasn't denial.<br/>It was <em>irrelevance.</em></h2></div><div><Vessel/><p className="k-lead">People don't build relationships with sustainability. They build relationships with the things they own.</p></div></div><Seam/></section>
  <section id="k-direction" className="k-section k-grain k-direction"><div className="k-inner"><p className="k-eyebrow">Exploring directions</p><h2 className="k-reveal">One problem.<br/>Three ways in.</h2><div className="k-concepts">{[['Rooted','Identity creates relevance.'],['Ripple','Emotion creates connection.'],['Shift','Behaviour creates impact.']].map(([name,desc],i)=><article className="k-reveal" key={name}><div className={'k-symbol k-symbol-'+i} aria-hidden="true"><i/><i/><i/></div><h3>{name}</h3><p>{desc}</p></article>)}</div><p className="k-lead k-reveal">Each concept addressed an important part of the behaviour change puzzle. None addressed all four gaps together.</p><Seam/><div className="k-editorial k-reveal"><h2>Don't teach sustainability.<br/><em>Make it meaningful.</em></h2><p className="k-lead">Instead of designing for environmental duty, I designed for emotional value. Repair turns an abstract responsibility into a personal act of care, creativity and self-expression.</p></div></div></section>
  <section id="k-language" className="k-section k-language k-grain"><div className="k-inner"><p className="k-eyebrow">Visual language</p><div className="k-editorial k-reveal"><h2>Material.<br/>Meaning.<br/>Memory.</h2><div><p className="k-lead">The case-study palette draws from the attached presentation: soft stone, clay-like neutrals and a restrained gold highlight. The original app palette remains untouched inside the screens.</p><p className="k-small">Select a swatch to copy its hex value.</p></div></div><div className="k-swatches">{palette.map(([label,hex],i)=><button key={hex} type="button" className={'k-swatch k-sw-'+i} style={{backgroundColor:hex}} onClick={async()=>{try{await navigator.clipboard.writeText(hex);setCopied(hex)}catch{setCopied('Copy unavailable')}}}><span>{label}</span><b>{hex}</b></button>)}</div><p role="status" className="k-copy-status">{copied&& (copied.startsWith('#')?'Copied '+copied:copied)}</p><div className="k-type-sample k-reveal"><div><small>Editorial display / Instrument Sans</small><strong>Aa</strong></div><div><small>Body / Instrument Sans</small><p>Beauty in the broken.</p><p className="k-small">The web typography follows the portfolio's sans-serif convention. App typography is unchanged.</p></div><Vessel/></div><div className="k-principles">{['Aspirational','Creative','Rewarding','Personal','Habit forming'].map(x=><span key={x}>{x}</span>)}</div></div><Seam/></section>
  <section id="k-product" className="k-section k-product k-grain"><div className="k-inner"><p className="k-eyebrow">Core product walkthrough</p><h2 className="k-reveal">From awareness<br/>to <em>care.</em></h2><p className="k-lead">Behaviour change doesn't happen all at once. Kintsugi supports each stage of the journey.</p><div className="k-walk"><div className="k-chapters">{flows.map((flow,i)=><article key={flow.label} ref={node=>{chapters.current[i]=node}} className={'k-chapter '+(active===i?'k-selected':'')}><div className="k-stage-label">0{i+1} / {flow.label}</div><h3>{flow.title}</h3><p>{flow.body}</p><p className="k-note">{flow.note}</p><div className="k-mobile-gallery"><MobileGallery ids={flow.ids}/></div></article>)}</div><aside className="k-sticky" aria-label="Product screen viewer"><div className="k-tabs">{flows.map((f,i)=><button type="button" key={f.label} onClick={()=>select(i)} aria-current={active===i?'step':undefined}>{String(i+1).padStart(2,'0')}<span>{f.label}</span></button>)}</div><div className="k-stage" onKeyDown={e=>{if(e.key==='ArrowRight')change(1);if(e.key==='ArrowLeft')change(-1)}}>{screens.map((s,i)=><div className={'k-stage-slide '+(i===current?'k-show':'')} key={s.id} aria-hidden={i!==current}><Device screen={s}/></div>)}</div><div className="k-controls"><button type="button" onClick={()=>change(-1)} disabled={flows[active].ids.length===1} aria-label="Previous screen">←</button><div aria-live="polite"><strong>{screens[current].name}</strong><small>Page {screens[current].page} · {index+1} / {flows[active].ids.length}</small></div><button type="button" onClick={()=>change(1)} disabled={flows[active].ids.length===1} aria-label="Next screen">→</button></div><a className="k-full" href={path(screens[current])} target="_blank" rel="noreferrer">View full original screen ↗</a></aside></div></div></section>
  <section id="k-impact" className="k-section k-impact k-grain"><div className="k-inner"><p className="k-eyebrow">Reflection & next steps</p><h2 className="k-reveal">Behaviour changes when people <em>see themselves</em> in it.</h2><Seam/><div className="k-metrics k-reveal"><div><strong>4</strong><span>Behavioural gaps</span></div><div><strong>3</strong><span>Concept directions</span></div><div><strong>5</strong><span>Stages of care</span></div></div><div className="k-editorial k-reveal"><div><h3>What this project explored</h3><p>Repair as an act of identity rather than duty; a concept that connects attention, small actions, recognition and long-term care.</p></div><div><h3>What needs to happen next</h3><p>Test the prototype with participants, validate whether guidance builds confidence, and explore whether recognition encourages repeat repair over time. Product outcomes have not yet been measured.</p></div></div></div></section>
 </main>
 <footer className="k-footer"><Link href="/#work"><span>Continue exploring</span><strong>All case studies <b>↗</b></strong></Link><a href="#k-top">Back to top ↑</a></footer>
 </div>
}
function MobileGallery({ids}:{ids:number[]}){
 const [index,setIndex]=useState(0);const screen=screens[ids[index]];
 return <div className="k-mobile-view"><Device screen={screen}/><div className="k-controls"><button type="button" disabled={ids.length===1} onClick={()=>setIndex(i=>(i+ids.length-1)%ids.length)} aria-label="Previous screen">←</button><div aria-live="polite"><strong>{screen.name}</strong><small>Page {screen.page} · {index+1} / {ids.length}</small></div><button type="button" disabled={ids.length===1} onClick={()=>setIndex(i=>(i+1)%ids.length)} aria-label="Next screen">→</button></div><a className="k-full" href={path(screen)} target="_blank" rel="noreferrer">View full original screen ↗</a></div>
}
