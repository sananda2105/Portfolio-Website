'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import MainDesign from './MainDesign';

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
function Device({screen,hero=false}:{screen:Screen;hero?:boolean}){
 return <div className="k-device" data-figma-node={screen.id} data-figma-page={screen.page}>
 {/* The exported Figma screen is mounted intact; no overlay, crop, UI reconstruction or color filter. */}
 <img src={path(screen)} alt={screen.name} width={screen.w} height={screen.h} loading={hero?'eager':'lazy'} decoding="async"/>
 </div>;
}

// Page 4 / MAIN (160:4315): exact original section names, order and frame sizes.
// Desktop preserves the original Figma compositions; mobile reflows their content.
const mainFrames = [
 {id:'170:4842',name:'title',height:786,anchor:'k-title'},
 {id:'160:4316',name:'introduction',height:852,anchor:'k-research'},
 {id:'187:649',name:'research question',height:866,anchor:'k-question'},
 {id:'187:687',name:'awareness',height:911,anchor:'k-awareness'},
 {id:'187:728',name:'statement 1',height:767,anchor:'k-statement'},
 {id:'178:20',name:'concepts',height:1086,anchor:'k-concepts'},
 {id:'160:4578',name:'question 2',height:955,anchor:'k-identity'},
 {id:'187:893',name:'barriers',height:1168,anchor:'k-barriers'},
 {id:'160:4625',name:'moving direction',height:1199,anchor:'k-direction'},
 {id:'160:4644',name:'solution',height:754,anchor:'k-solution'},
 {id:'180:591',name:'solution explanation',height:980,anchor:'k-stages'},
 {id:'160:4664',name:'experience',height:911,anchor:'k-experience'},
 {id:'187:1045',name:'elements/principles',height:809,anchor:'k-principles'},
 {id:'160:4828',name:'conclusion',height:750,anchor:'k-impact'}
];
export default function KintsugiClient(){
 const root=useRef<HTMLDivElement>(null);
 const chapters=useRef<(HTMLElement|null)[]>([]);
 const [active,setActive]=useState(0);
 const [index,setIndex]=useState(0);
 const current=flows[active].ids[index]??flows[active].ids[0];
 useEffect(()=>{
  const el=root.current;if(!el)return;
  let frame=0,last=-1;
  function tick(){frame=0;if(!el)return;
   const rect=el.getBoundingClientRect(),max=Math.max(1,el.scrollHeight-window.innerHeight);
   el.style.setProperty('--k-progress',String(Math.max(0,Math.min(1,-rect.top/max))));
   if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    el.querySelectorAll<HTMLElement>('.kd-graphic').forEach(g=>{const r=g.getBoundingClientRect();if(r.bottom>0&&r.top<window.innerHeight){const v=Math.max(-18,Math.min(18,(window.innerHeight/2-(r.top+r.height/2))*.055));g.style.setProperty('--art-y',v+'px')}});
   }
   if(window.innerWidth>800){
    const target=window.innerHeight*.5;let closest=0,dist=Infinity;
    chapters.current.forEach((node,i)=>{if(node){const r=node.getBoundingClientRect();const d=Math.abs((r.top+r.bottom)/2-target);if(d<dist){closest=i;dist=d}}});
    if(closest!==last){last=closest;setActive(closest);setIndex(0)}
   }
  }
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(tick)};
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const observe=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('km-visible');observe.unobserve(e.target)}}),{threshold:.05});
  if(!reduce){el.querySelectorAll('.km-frame').forEach(node=>observe.observe(node))}
  window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);schedule();
  return()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);cancelAnimationFrame(frame);observe.disconnect()};
 },[]);
 const change=(delta:number)=>setIndex(i=>(i+delta+flows[active].ids.length)%flows[active].ids.length);
 const select=(i:number)=>{setActive(i);setIndex(0);chapters.current[i]?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'})};
 return <div className="kintsugi km-main" ref={root} id="k-top">
 <div className="k-progress" aria-hidden="true"/>
 <nav className="k-nav" aria-label="Portfolio navigation"><Link href="/#work">← Sananda Sengupta</Link><a href="#k-walk">View the app ↓</a></nav>
 <main className="km-wall">
 {mainFrames.map((f,i)=><div key={f.id}><section className={'km-frame km-frame-'+i} id={f.anchor} data-figma-node={f.id} data-figma-page="4" data-figma-name={f.name}>
  <MainDesign index={i} earlierHome={<Device screen={screens[13]}/>}/>
 </section>{i===0&&<nav className="km-nav" aria-label="Case study sections"><a href="#k-research">Research</a><a href="#k-concepts">Concepts</a><a href="#k-barriers">Barriers</a><a href="#k-solution">Solution</a><a href="#k-walk">Experience</a></nav>}
 {i===11&&<section id="k-product" className="k-section k-product km-product"><div className="k-inner"><h2>Explore the app.</h2><p className="k-lead">The final Page 1 screens, from awareness to care.</p>
<div className="k-walk" id="k-walk"><div className="k-chapters">{flows.map((flow,i)=><article key={flow.label} ref={node=>{chapters.current[i]=node}} className={'k-chapter '+(active===i?'k-selected':'')}><div className="k-stage-label">0{i+1} / {flow.label}</div><h3>{flow.title}</h3><p>{flow.body}</p><p className="k-note">{flow.note}</p><div className="k-mobile-gallery"><MobileGallery ids={flow.ids}/></div></article>)}</div><aside className="k-sticky" aria-label="Product screen viewer"><div className="k-tabs">{flows.map((f,i)=><button type="button" key={f.label} onClick={()=>select(i)} aria-current={active===i?'step':undefined}>{String(i+1).padStart(2,'0')}<span>{f.label}</span></button>)}</div><div className="k-stage" onKeyDown={e=>{if(e.key==='ArrowRight')change(1);if(e.key==='ArrowLeft')change(-1)}}>{screens.map((s,i)=><div className={'k-stage-slide '+(i===current?'k-show':'')} key={s.id} aria-hidden={i!==current}><Device screen={s}/></div>)}</div><div className="k-controls"><button type="button" onClick={()=>change(-1)} disabled={flows[active].ids.length===1} aria-label="Previous screen">←</button><div aria-live="polite"><strong>{screens[current].name}</strong><small>Page {screens[current].page} · {index+1} / {flows[active].ids.length}</small></div><button type="button" onClick={()=>change(1)} disabled={flows[active].ids.length===1} aria-label="Next screen">→</button></div><a className="k-full" href={path(screens[current])} target="_blank" rel="noreferrer">View full original screen ↗</a></aside></div></div></section>}</div>)}
</main>
<footer className="k-footer"><Link href="/#work"><span>Continue exploring</span><strong>All case studies <b>↗</b></strong></Link><a href="#k-top">Back to top ↑</a></footer>
</div>
}
function MobileGallery({ids}:{ids:number[]}){
 const [index,setIndex]=useState(0);const screen=screens[ids[index]];
 return <div className="k-mobile-view"><Device screen={screen}/><div className="k-controls"><button type="button" disabled={ids.length===1} onClick={()=>setIndex(i=>(i+ids.length-1)%ids.length)} aria-label="Previous screen">←</button><div aria-live="polite"><strong>{screen.name}</strong><small>Page {screen.page} · {index+1} / {ids.length}</small></div><button type="button" disabled={ids.length===1} onClick={()=>setIndex(i=>(i+1)%ids.length)} aria-label="Next screen">→</button></div><a className="k-full" href={path(screen)} target="_blank" rel="noreferrer">View full original screen ↗</a></div>
}
