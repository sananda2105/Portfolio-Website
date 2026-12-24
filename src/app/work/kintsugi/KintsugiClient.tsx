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
const mainPath=(id:string)=>'/assets/work/kintsugi/main/'+id.replace(':','-')+'.png';
function Art({id,x,y,w,h}:{id:string;x:number;y:number;w:number;h:number}){
 // Only decorative Page 4 artwork is cropped for narrow screens, never application frames.
 const frame=mainFrames.find(f=>f.id===id)!;
 return <div className="km-art" aria-hidden="true" style={{aspectRatio:w+'/'+h}}>
 <img src={mainPath(id)} width={1200} height={frame.height} alt="" loading="lazy" style={{width:(1200/w*100)+'%',left:(-x/w*100)+'%',top:(-y/h*100)+'%'}}/>
 </div>;
}
function ListGrid({items}:{items:[string,string][]}){
 return <div className="km-grid">{items.map(([heading,body])=><div key={heading}><h3>{heading}</h3><p>{body}</p></div>)}</div>
}
function MobileContent({i}:{i:number}){
 switch(i){
 case 0:return <><div className="km-title"><h1>Kintsugi</h1><div className="km-rule"/><p>A behaviour-design exploration into why environmentally aware young adults struggle to make sustainable choices</p><Art id="170:4842" x={850} y={40} w={300} h={486}/></div><ListGrid items={ [['Timeline','5 weeks'],['Role','Interaction Designer'],['Focus Area','UX Design, AI Integration, Behaviour Study'],['Type','Mobile App Concept Project'],['Team','Individual']] }/></>;
 case 1:return <><h2>People care.<br/>People know.<br/><em>People don't act.</em></h2><div className="km-rule"/><p>Despite growing awareness of climate change, environmentally aware young people still make unsustainable choices.</p><div className="km-stat"><strong>73%</strong><p>of Gen Z say they try to make sustainable choices but struggle with consistency.</p></div><Art id="160:4316" x={615} y={380} w={585} h={472}/></>;
 case 2:return <><h2>Why do environmentally aware people still make <em>unsustainable</em> choices?</h2><Art id="187:649" x={702} y={126} w={445} h={410}/><div className="km-numbers"><div><strong>7</strong><p>Participants</p></div><div><strong>5</strong><p>Countries</p></div><div><strong>19–22</strong><p>Years Old</p></div></div></>;
 case 3:return <><h2><em>Awareness</em><br/>is not enough.</h2><p>Research revealed four critical gaps that prevent awareness from translating into consistent sustainable action.</p><ListGrid items={ [['Emotional Translation Gap',"People understand environmental issues but don't feel them personally."],['Ownership & Agency Gap','Behaviour imposed through obligation never becomes an internal value.'],['Personal Relevance','Sustainability fails when disconnected from identity, aesthetics, health or lifestyle.'],['Sufficiency Ceiling','Doing the “basics” creates a false sense of completion and stops further change.']] }/></>;
 case 4:return <><h2>People protect<br/>what feels<br/><em>emotionally valuable.</em></h2><Art id="187:728" x={600} y={460} w={600} h={307}/></>;
 case 5:return <><h2>Exploring different directions.</h2><div className="km-rule"/><p>Three initial concepts were explored to bridge the awareness–action gap in meaningful ways.</p><Art id="178:20" x={800} y={86} w={400} h={404}/><ListGrid items={ [['ROOTED','Focuses on building sustainable habits through identity and values.'],['RIPPLE','Uses storytelling to create emotional proximity and resonance.'],['SHIFT','Focuses on building sustainable habits through identity and values.']] }/><blockquote>Each concept addressed an <em>important part</em> of the behaviour change puzzle. But none of them addressed <em>all four</em> behavioural gaps together.</blockquote><p>Identity creates relevance. Emotion creates connection. Behaviour creates impact.</p></>;
 case 6:return <><h2>What if sustainability felt like <em>identity</em> instead of obligation?</h2><ListGrid items={ [['Health','Supports wellbeing and a cleaner lifestyle.'],['Self Expression','Reflects values, identity and who you are.'],['Aesthetics','Beautiful, meaningful.'],['Convenience','Seamless, effortless and fits into daily life.']] }/></>;
 case 7:return <><h2>The strongest barrier wasn't denial.<br/>It was <em>irrelevance.</em></h2><div className="km-rule"/><p>Sustainability often feels too distant to enter everyday decisions.</p><h3>SUSTAINABILITY FEELS <em>ABSTRACT.</em></h3><p>Climate Change · Carbon Emissions · Environmental Impact · Global Crisis</p><h3>OBJECTS FEEL <em>PERSONAL.</em></h3><p>Mug · Jacket · Notebook · Guitar</p><blockquote>People don't build relationships with sustainability. They build relationships with the things they own.</blockquote><div className="km-steps"><span>Object</span><span>Repair</span><span>Care</span><span>Stewardship</span></div><ListGrid items={ [['Ownership','I chose to save it.'],['Emotional Attachment','It already mattered.'],['Visible Effort','I invested time.'],['Long-term Stewardship','I want it to last.']] }/><p>Repair transforms sustainability from an abstract responsibility into a personal act of <em>care, creativity and self-expression.</em></p></>;
 case 8:return <><h2>Don’t teach sustainability.<br/>Make it <em>meaningful.</em></h2><p>Sustainable behaviour isn’t driven by information. It’s driven by how a choice fits into a person’s life, values, and self-image.</p><Art id="160:4625" x={606} y={159} w={594} h={538}/><blockquote>So instead of designing for environmental duty, I designed for <em>emotional value.</em></blockquote><p>When sustainability aligns with what people care about, it becomes natural, effortless, and lasting.</p></>;
 case 9:return <><h2><em>Kintsugi.</em><br/><br/>A system that turns repair into identity</h2><div className="km-rule"/><p>AI-powered repair ecosystem that transforms maintenance into identity, creativity, and pride, making sustainable choices feel personal, effortless, and rewarding.</p><Art id="160:4644" x={655} y={135} w={545} h={619}/></>;
 case 10:return <><h2>Behaviour change doesn’t happen <em>all at once</em></h2><p>Kintsugi supports each stage of the journey</p><ListGrid items={ [['01 · AWARENESS',"Awareness exists, but doesn't create action."],['02 · NOTICE','A moment of attention creates relevance.'],['03 · REPAIR','Small actions build confidence and ownership.'],['04 · CELEBRATE','Recognition and meaning reinforce the behaviour.'],['05 · CARE','The behaviour becomes a habit and part of identity.']] }/></>;
 case 11:return <><h2><em>Experience.</em></h2><p>A seamless journey that makes repair meaningful, effortless, and rewarding.</p><Device screen={screens[13]}/><h3>1. Home</h3><p>Your progress. Your impact. Your next repair.</p></>;
 case 12:return <><h2>Designed to make <em>sustainable choices.</em></h2><p>These principles guided the design decisions in Kintsugi, shaping a system that builds habits through meaning, not more information.</p><ListGrid items={ [['Aspirational','Motivates through identity and pride.'],['Creative','Encourages expression in the repair process.'],['Rewarding','Reinforces positive behaviour loops.'],['Personal','Adapts to user, items, and context.'],['Habit Forming','Builds routines, not one-time actions.']] }/></>;
 default:return <><h2>Behaviour changes when people <em>see themselves</em> in it.</h2><Art id="160:4828" x={660} y={465} w={423} h={212}/></>;
 }
}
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
 <nav className="k-nav" aria-label="Portfolio navigation"><Link href="/#work">← Sananda Sengupta</Link><a href="#k-product">View the app ↓</a></nav>
 <main className="km-wall">
 {mainFrames.map((f,i)=><div key={f.id}><section className={'km-frame km-frame-'+i} id={f.anchor} data-figma-node={f.id} data-figma-page="4" data-figma-name={f.name}>
  <img className="km-original" src={mainPath(f.id)} width={1200} height={f.height} alt="" aria-hidden="true" loading={i===0?'eager':'lazy'} decoding="async"/>
  <div className="km-content"><MobileContent i={i}/></div>
 </section>{i===0&&<nav className="km-nav" aria-label="Case study sections"><a href="#k-research">Research</a><a href="#k-concepts">Concepts</a><a href="#k-barriers">Barriers</a><a href="#k-solution">Solution</a><a href="#k-product">Experience</a></nav>}
 {i===11&&<section id="k-product" className="k-section k-product km-product"><div className="k-inner"><h2>Explore the app.</h2><p className="k-lead">The final Page 1 screens, from awareness to care.</p>
<div className="k-walk"><div className="k-chapters">{flows.map((flow,i)=><article key={flow.label} ref={node=>{chapters.current[i]=node}} className={'k-chapter '+(active===i?'k-selected':'')}><div className="k-stage-label">0{i+1} / {flow.label}</div><h3>{flow.title}</h3><p>{flow.body}</p><p className="k-note">{flow.note}</p><div className="k-mobile-gallery"><MobileGallery ids={flow.ids}/></div></article>)}</div><aside className="k-sticky" aria-label="Product screen viewer"><div className="k-tabs">{flows.map((f,i)=><button type="button" key={f.label} onClick={()=>select(i)} aria-current={active===i?'step':undefined}>{String(i+1).padStart(2,'0')}<span>{f.label}</span></button>)}</div><div className="k-stage" onKeyDown={e=>{if(e.key==='ArrowRight')change(1);if(e.key==='ArrowLeft')change(-1)}}>{screens.map((s,i)=><div className={'k-stage-slide '+(i===current?'k-show':'')} key={s.id} aria-hidden={i!==current}><Device screen={s}/></div>)}</div><div className="k-controls"><button type="button" onClick={()=>change(-1)} disabled={flows[active].ids.length===1} aria-label="Previous screen">←</button><div aria-live="polite"><strong>{screens[current].name}</strong><small>Page {screens[current].page} · {index+1} / {flows[active].ids.length}</small></div><button type="button" onClick={()=>change(1)} disabled={flows[active].ids.length===1} aria-label="Next screen">→</button></div><a className="k-full" href={path(screens[current])} target="_blank" rel="noreferrer">View full original screen ↗</a></aside></div></div></section>}</div>)}
</main>
<footer className="k-footer"><Link href="/#work"><span>Continue exploring</span><strong>All case studies <b>↗</b></strong></Link><a href="#k-top">Back to top ↑</a></footer>
</div>
}
function MobileGallery({ids}:{ids:number[]}){
 const [index,setIndex]=useState(0);const screen=screens[ids[index]];
 return <div className="k-mobile-view"><Device screen={screen}/><div className="k-controls"><button type="button" disabled={ids.length===1} onClick={()=>setIndex(i=>(i+ids.length-1)%ids.length)} aria-label="Previous screen">←</button><div aria-live="polite"><strong>{screen.name}</strong><small>Page {screen.page} · {index+1} / {ids.length}</small></div><button type="button" disabled={ids.length===1} onClick={()=>setIndex(i=>(i+1)%ids.length)} aria-label="Next screen">→</button></div><a className="k-full" href={path(screen)} target="_blank" rel="noreferrer">View full original screen ↗</a></div>
}
