'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import MainDesign from './MainDesign';

type Screen = {id:string; name:string; w:number; h:number; page:1};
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
 {id:'225:705',name:'Repair Complete',w:393,h:1002,page:1}
];
const path = (s:Screen)=>'/assets/work/kintsugi/'+s.id.replace(':','-')+'.png';
// Page 1 final product screens only, in their original flow order.
const stages = [
 {label:'Onboarding',start:0,end:3},
 {label:'Home & scan',start:4,end:6},
 {label:'Repair',start:7,end:11},
 {label:'Complete',start:12,end:12}
];
const captions = [
 'The art of embracing imperfection.',
 'Appreciating the passage of time.',
 'Recognising durability, repairability and natural aesthetics.',
 'Character earned through care.',
 'Your progress. Your impact. Your next repair.',
 'Identify a damaged object and explore repair options.',
 'Use the Kintsugi Lens to locate the damaged area.',
 'Prepare the damaged area and gather materials.',
 'Prepare the adhesive.',
 'Apply the adhesive with care.',
 'Apply gold powder to celebrate the repair.',
 'Allow the repair to cure.',
 'Celebrate the completed repair.'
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
 useEffect(()=>{
  const el=root.current;if(!el)return;
  let frame=0;
  function tick(){frame=0;if(!el)return;
   const rect=el.getBoundingClientRect(),max=Math.max(1,el.scrollHeight-window.innerHeight);
   el.style.setProperty('--k-progress',String(Math.max(0,Math.min(1,-rect.top/max))));
   if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    el.querySelectorAll<HTMLElement>('.kd-graphic').forEach(g=>{const r=g.getBoundingClientRect();if(r.bottom>0&&r.top<window.innerHeight){const v=Math.max(-18,Math.min(18,(window.innerHeight/2-(r.top+r.height/2))*.055));g.style.setProperty('--art-y',v+'px')}});
   }

  }
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(tick)};
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const observe=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('km-visible');observe.unobserve(e.target)}}),{threshold:.05});
  if(!reduce){el.querySelectorAll('.km-frame').forEach(node=>observe.observe(node))}
  window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);schedule();
  return()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);cancelAnimationFrame(frame);observe.disconnect()};
 },[]);
 return <div className="kintsugi km-main" ref={root} id="k-top">
 <div className="k-progress" aria-hidden="true"/>
 <nav className="k-nav" aria-label="Portfolio navigation"><Link href="/#work">← Sananda Sengupta</Link><a href="#k-experience">View the app ↓</a></nav>
 <main className="km-wall">
 {mainFrames.map((f,i)=><div key={f.id}><section className={'km-frame km-frame-'+i} id={f.anchor} data-figma-node={f.id} data-figma-page="4" data-figma-name={f.name}>
  <MainDesign index={i} experienceViewer={i===11?<ExperienceViewer/>:null}/>
 </section>{i===0&&<nav className="km-nav" aria-label="Case study sections"><a href="#k-research">Research</a><a href="#k-concepts">Concepts</a><a href="#k-barriers">Barriers</a><a href="#k-solution">Solution</a><a href="#k-experience">Experience</a></nav>}
</div>)}
</main>
<footer className="k-footer"><Link href="/#work"><span>Continue exploring</span><strong>All case studies <b>↗</b></strong></Link><a href="#k-top">Back to top ↑</a></footer>
</div>
}
// One click-through inside the original Experience frame (Page 4 / 160:4664).
function ExperienceViewer(){
 const [index,setIndex]=useState(4); // Start on the final Home, replacing Page 4's earlier homepage.
 const screen=screens[index];
 const currentStage=stages.findIndex(s=>index>=s.start&&index<=s.end);
 const go=(delta:number)=>setIndex(i=>(i+delta+screens.length)%screens.length);
 return <div className="kd-clickthrough" aria-label="Interactive Kintsugi app walkthrough"
 onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(e.key==='ArrowLeft'?-1:1)}}}>
 <div className="kd-flow-tabs" aria-label="App flow">{stages.map((stage,i)=><button type="button" key={stage.label} aria-current={currentStage===i?'step':undefined} onClick={()=>setIndex(stage.start)}>{stage.label}</button>)}</div>
 <div className="kd-screen-stage">
 <button type="button" className="kd-screen-tap" aria-label={'Next screen from '+screen.name} onClick={()=>go(1)}>
 <div className="kd-screen-layer" key={screen.id}><Device screen={screen} hero/></div>
 </button>
 </div>
 <div className="kd-exp-controls">
 <button type="button" className="kd-exp-arrow" aria-label="Previous screen" onClick={()=>go(-1)}>←</button>
 <div className="kd-exp-caption" aria-live="polite"><small>{String(index+1).padStart(2,'0')} / {screens.length}</small><h3>{screen.name}</h3><p>{captions[index]}</p></div>
 <button type="button" className="kd-exp-arrow" aria-label="Next screen" onClick={()=>go(1)}>→</button>
 </div>
 <div className="kd-exp-footer"><span>Tap the screen or use the arrows</span><a href={path(screen)} target="_blank" rel="noreferrer">View full screen ↗</a></div>
 </div>
}
