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
// Screen-by-screen explanation and design intent, adapted from the original walkthrough.
const stories = [
 {title:'Begin with a different way of seeing.',body:'Introduce the art of Kintsugi before asking people to change their behaviour.',why:'Make imperfection feel valuable, not disposable.'},
 {title:'Find beauty in imperfection.',body:'Wabi-Sabi reframes ageing and wear as natural parts of an object’s life.',why:'Build emotional connection before introducing repair.'},
 {title:'Recognise what makes an object valuable.',body:'Aesthetic merit considers durability, repairability and natural aesthetics.',why:'Shift attention from newness to the qualities worth preserving.'},
 {title:'Character is earned through care.',body:'An object’s story grows through use, maintenance and repair.',why:'Make care a form of personal expression.'},
 {title:'See the value in what you already own.',body:'Home brings repair, maintenance, the Heritage Registry and journeys into one place.',why:'Connect sustainable choices to everyday objects rather than abstract targets.'},
 {title:'Start with a damaged object.',body:'Repair AI helps identify the object and explore possible ways to repair it.',why:'Reduce the uncertainty of figuring out where to begin.'},
 {title:'Bring the repair into focus.',body:'The Kintsugi Lens guides attention toward the damaged area.',why:'Make the next action specific and approachable.'},
 {title:'Prepare for repair.',body:'The first illustrated step introduces the damaged area and materials needed.',why:'Make the effort visible before the task begins.'},
 {title:'Prepare the adhesive.',body:'The process breaks material preparation into an individual step.',why:'Reduce cognitive load by showing one task at a time.'},
 {title:'Put the pieces together.',body:'The next instruction guides the application of adhesive.',why:'Turn a daunting repair into a manageable act of care.'},
 {title:'Make the repair beautiful.',body:'Gold powder highlights the repair rather than concealing it.',why:'Make the evidence of care part of the object’s aesthetic merit.'},
 {title:'Give the repair time.',body:'The final step allows the repair to cure before completion.',why:'Set expectations for the time and care the process requires.'},
 {title:'Let the repair become part of its story.',body:'The completed object is celebrated through aesthetic merit, achievements and sharing its repair story.',why:'Reward the act of keeping, not the act of buying.'}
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
// Integrated scroll narrative inside Page 4 / MAIN Experience (160:4664).
function ExperienceViewer(){
 const viewer=useRef<HTMLDivElement>(null);
 const [index,setIndex]=useState(0);
 const current=useRef(0);
 const screen=screens[index];
 const story=stories[index];
 const currentStage=stages.findIndex(s=>index>=s.start&&index<=s.end);
 function choose(next:number){
  current.current=next;
  setIndex(next);
 }
 function geometry(){
  const section=viewer.current?.closest<HTMLElement>('#k-experience');
  const pinned=viewer.current?.closest<HTMLElement>('.kd-experience');
  if(!section||!pinned)return null;
  const r=section.getBoundingClientRect();
  return {top:r.top,range:Math.max(0,r.height-pinned.getBoundingClientRect().height)};
 }
 useEffect(()=>{
  let frame=0;
  const sync=()=>{
   frame=0;
   const bounds=geometry();
   if(!bounds||bounds.range<1)return; // Short viewports retain manual navigation.
   const next=Math.max(0,Math.min(screens.length-1,Math.round(-bounds.top/bounds.range*(screens.length-1))));
   if(next!==current.current){current.current=next;setIndex(next)}
  };
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(sync)};
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  schedule();
  return()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);cancelAnimationFrame(frame)};
 },[]);
 useEffect(()=>{
  [index-1,index+1].filter(i=>i>=0&&i<screens.length).forEach(i=>{const img=new Image();img.src=path(screens[i])});
 },[index]);
 function select(next:number){
  choose(next);
  const bounds=geometry();
  if(bounds&&bounds.range>0){
   window.scrollTo({top:window.scrollY+bounds.top+bounds.range*next/(screens.length-1),behavior:'instant' as ScrollBehavior});
  }
 }
 const go=(delta:number)=>select(Math.max(0,Math.min(screens.length-1,index+delta)));
 return <div ref={viewer} className="kd-guided" aria-label="Interactive Kintsugi app walkthrough"
 onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(e.key==='ArrowLeft'?-1:1)}}}>
 <div className="kd-guide-intro"><h2>Experience.</h2><p>A seamless journey that makes repair meaningful, effortless, and rewarding.</p></div>
 <div className="kd-guide-story" aria-live="polite">
  <div className="kd-story-count"><span>{stages[currentStage].label}</span><span>{String(index+1).padStart(2,'0')} / {screens.length}</span></div>
  <div className="kd-story-line" aria-hidden="true"><span style={{transform:'scaleX('+((index+1)/screens.length)+')'}}/></div>
  <div className="kd-story-copy" key={screen.id}><h3>{story.title}</h3><p>{story.body}</p><p className="kd-story-why"><b>Design intent</b> {story.why}</p></div>
 </div>
 <div className="kd-experience-view kd-guide-device">
  <div className="kd-flow-tabs" aria-label="App flow">{stages.map((stage,i)=><button type="button" key={stage.label} aria-current={currentStage===i?'step':undefined} onClick={()=>select(stage.start)}>{stage.label}</button>)}</div>
  <div className="kd-screen-stage">
   <button type="button" className="kd-screen-tap" aria-label={index===screens.length-1?'Final screen: '+screen.name:'Next screen from '+screen.name} onClick={()=>go(1)} disabled={index===screens.length-1}>
    <div className="kd-screen-layer" key={screen.id}><Device screen={screen} hero/></div>
   </button>
  </div>
  <div className="kd-exp-controls">
   <button type="button" className="kd-exp-arrow" aria-label="Previous screen" disabled={index===0} onClick={()=>go(-1)}>←</button>
   <div className="kd-exp-caption"><h3>{screen.name}</h3></div>
   <button type="button" className="kd-exp-arrow" aria-label="Next screen" disabled={index===screens.length-1} onClick={()=>go(1)}>→</button>
  </div>
  <div className="kd-exp-footer"><span>Scroll or tap to continue</span><a href={path(screen)} target="_blank" rel="noreferrer">Full screen ↗</a></div>
 </div>
 <a className="kd-guide-skip" href="#k-principles">Skip walkthrough ↓</a>
 </div>
}
