'use client';
import { useEffect, useRef, useState, type CSSProperties } from 'react';

const base='/assets/work/echo-chambers/';
const nav=[['context','01 Context'],['interviews','02 Interviews'],['persona','03 User Persona'],['app','04 The App'],['visual','05 Colors & Type']];
const themes=[
 {name:'Emotional Infrastructure',quote:'Bhajans at night ground my emotions when everything around feels chaotic.',text:'Music anchors feelings, soothes distress and provides a sense of control.',color:'#ffe98f'},
 {name:'Identity & Boundaries',quote:'Headphones act as a protective shield against unwanted interaction.',text:'Sound acts as a personal boundary, and shared taste becomes a social identity.',color:'#b5e8cf'},
 {name:'Routine & Functionality',quote:'Playlists structure my whole day—without morning tracks, I feel off.',text:'Listening creates a rhythm for studying, working, commuting and resting.',color:'#afd6ff'},
 {name:'Dependence & Fragility',quote:'Silence helps me focus, yet it feels uncomfortable and awkward.',text:'When sound becomes the first response to discomfort, quiet can feel unfamiliar.',color:'#ffb8a3'}
];
const interviews=[
 ['01','Music as a comfort for sleep and an emotional anchor tied to memory.','Emotional infrastructure'],
 ['02','Curated playlists and headphones help manage overwhelming noise.','Emotional infrastructure'],
 ['03','Bhajans at night offer stability during chaos.','Emotional infrastructure'],
 ['04','Listens while studying, gaming and working; reported 10+ hours in earphones.','Routine & functionality'],
 ['05','Headphones create a boundary against unwanted interaction.','Identity & boundaries'],
 ['06','Concerts and regional songs shape identity and social connection.','Identity & boundaries'],
 ['07','Devotional music and exercise playlists energize the morning.','Emotional infrastructure'],
 ['08','Commute and downtime playlists regulate mood; silence feels awkward.','Emotional infrastructure'],
 ['09','Music validates feelings; silence is used for reflection.','Emotional infrastructure'],
 ['10','Mood-matched playlists reinforce rather than necessarily change emotions.','Emotional infrastructure']
];
const palette=[['Ink','#1B2559'],['Navy','#2B3A9B'],['Happy','#FFE98F'],['Calm','#B5E8CF'],['Sad','#AFD6FF'],['Angry','#FFB8A3']];
const older=[['Blue','#1E3A8A'],['Rose','#FFE8F7'],['Lilac','#E0E0FF'],['Ice','#F8FBFF'],['Amber','#FFD35C'],['Slate','#4B5563']];
function Disc({color='#ffe98f',label,spinning=false}:{color?:string;label?:string;spinning?:boolean}){return <div className={'ec-disc '+(spinning?'ec-spin':'')} aria-hidden="true"><div className="ec-label" style={{backgroundColor:color}}><span>{label}</span><i/></div></div>}
function SectionHeading({n,title,sub}:{n:string;title:string;sub?:string}){return <header className="ec-section-head"><div className="ec-kicker"><span>{n}</span></div><h2>{title}</h2>{sub&&<p>{sub}</p>}</header>}
function Phone({name,alt}:{name:string;alt:string}){return <figure className="ec-phone"><div><img src={base+name+'.png'} alt={alt} width="390" height="844" loading="lazy"/></div><figcaption>{alt}</figcaption></figure>}
export default function EchoClient(){
 const [progress,setProgress]=useState(0),[active,setActive]=useState('context'),[sleeveOpen,setSleeveOpen]=useState(false),[themeIndex,setThemeIndex]=useState(0);
 const trackRef=useRef<HTMLDivElement>(null);
 const pinStage=useRef<HTMLDivElement>(null), pinSticky=useRef<HTMLDivElement>(null);
 const [isPinned,setIsPinned]=useState(true);
 const thumbRef=useRef<HTMLSpanElement>(null);
 const dragRef=useRef<{pointer:number;x:number;left:number}|null>(null);
 useEffect(()=>{
  const track=trackRef.current,stage=pinStage.current,sticky=pinSticky.current;
  if(!track||!stage||!sticky)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  let raf=0, distance=0, top=0, pinned=false;
  const update=()=>{
   const max=Math.max(1,track.scrollWidth-track.clientWidth);
   if(pinned){
    const ratio=Math.max(0,Math.min(1,(top-stage.getBoundingClientRect().top)/Math.max(1,distance)));
    track.scrollLeft=ratio*max;
   }
   const ratio=Math.max(0,Math.min(1,track.scrollLeft/max));
   if(thumbRef.current)thumbRef.current.style.transform='translateX('+ratio*300+'%)';
   const cards=Array.from(track.querySelectorAll<HTMLElement>('.ec-carousel-slide'));
   const left=track.getBoundingClientRect().left;
   let closest=0,nearest=Infinity;
   cards.forEach((card,i)=>{
    const delta=card.getBoundingClientRect().left-left;
    if(Math.abs(delta)<nearest){nearest=Math.abs(delta);closest=i;}
    const depth=Math.max(-1,Math.min(1,delta/Math.max(1,track.clientWidth)));
    card.style.setProperty('--record-x',(depth*24)+'px');
    card.style.setProperty('--record-angle',(-12-depth*26)+'deg');
   });
   setThemeIndex(ratio>.995?themes.length-1:closest);
  };
  const schedule=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(update)};
  const measure=()=>{
   const nav=document.querySelector('.ec-nav');
   top=nav?.getBoundingClientRect().height??62;
   stage.style.setProperty('--pin-top',top+'px');
   const available=window.innerHeight-top;
   const max=Math.max(0,track.scrollWidth-track.clientWidth);
   pinned=!reduced.matches&&sticky.offsetHeight<=available+4&&available>=480&&max>0;
   distance=pinned?Math.max(600,Math.min(max,window.innerHeight*2.15)):0;
   stage.dataset.pinned=String(pinned);
   stage.style.setProperty('--pin-distance',distance+'px');
   setIsPinned(pinned);
   schedule();
  };
  const observer=new ResizeObserver(measure);
  observer.observe(sticky);observer.observe(track);
  track.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',measure);
  reduced.addEventListener('change',measure);
  measure();
  return()=>{cancelAnimationFrame(raf);observer.disconnect();track.removeEventListener('scroll',schedule);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',measure);reduced.removeEventListener('change',measure)};
 },[]);
 const root=useRef<HTMLDivElement>(null);
 useEffect(()=>{let raf=0;const update=()=>{const el=root.current;if(!el)return;const rect=el.getBoundingClientRect();const max=Math.max(1,el.scrollHeight-window.innerHeight);const value=Math.min(1,Math.max(0,-rect.top/max));setProgress(Math.round(value*180));let s='context';for(const [id] of nav){const section=document.getElementById(id);if(section&&section.getBoundingClientRect().top<=window.innerHeight*.36)s=id;}setActive(s);el.style.setProperty('--ec-shift',Math.max(0,Math.min(110,-rect.top*.11))+'px');};const onScroll=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(update);};update();window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);return()=>{cancelAnimationFrame(raf);window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);};},[]);
 return <div className="ec" ref={root} id="echo-top">
  <nav className="ec-nav" aria-label="Case study sections"><div className="ec-nav-inner"><a className="ec-home" href="/" aria-label="Back to portfolio">↖ Portfolio</a><div className="ec-links">{nav.map(([id,text])=><a key={id} href={'#'+id} aria-current={active===id?'location':undefined}>{text}</a>)}</div><div className="ec-meter"><span>{progress} / 180 MINS</span><div className="ec-meter-track" role="progressbar" aria-label="Case study reading progress" aria-valuemin={0} aria-valuemax={180} aria-valuenow={progress}><i style={{width:(progress/180*100)+'%'}}/></div></div></div></nav>
  <main>
   <section className="ec-hero">
    <div className="ec-wrap">
     <div className="ec-issue"><span>Echo Chambers / Sound Masks</span><span>Product design · 2025</span></div>
     <div className="ec-hero-grid">
      <div className="ec-hero-copy"><h1>echo<br/><em>chambers.</em></h1><p>Earphones stay in during commutes, showers, and late nights—less for the songs themselves, and more to keep silence from feeling awkward.</p><a href="#context" className="ec-start">Explore the case study <span>↓</span></a></div>
      <div className="ec-hero-art ec-sleeve-hero">
       <button type="button" className={'ec-sleeve-trigger '+(sleeveOpen?'ec-sleeve-open':'')} aria-expanded={sleeveOpen} aria-controls="echo-liner" onClick={()=>setSleeveOpen(v=>!v)}>
        <div className="ec-sleeve-stage">
         <div className="ec-hero-record"><Disc color="#ffe98f" label="ECHO CHAMBERS"/></div>
         <div className="ec-jacket"><div className="ec-jacket-ink"><div className="ec-jacket-top"><span>EC / 2025</span><span>STEREO</span></div><div className="ec-jacket-grooves" aria-hidden="true"/><div className="ec-jacket-name"><span>echo</span><span>chambers.</span></div><div className="ec-jacket-bottom"><span>Sound Masks</span><span>33⅓ RPM</span></div></div><span className="ec-jacket-spine">ECHO CHAMBERS · SANANDA SENGUPTA</span></div>
        </div>
        <span className="ec-sleeve-action"><span>{sleeveOpen?'Slide record back in':'Pull record'}</span><span aria-hidden="true">{sleeveOpen?'←':'→'}</span></span>
       </button>
       <div id="echo-liner" className={'ec-liner '+(sleeveOpen?'ec-liner-open':'')} aria-hidden={!sleeveOpen}><div className="ec-liner-clip"><div className="ec-liner-paper"><small>LINER NOTES</small><h3>What happens when the music stops?</h3><p>Echo Chambers began with a question about the sound we never turn off. Not every listen is for entertainment. Sometimes music gives structure, comfort or a way to move through the day. This case study explores how a listening experience can support emotional regulation without becoming the only way to cope.</p></div></div></div>
      </div>
     </div>
     <div className="ec-meta">{[['Designer','Sananda Sengupta'],['Research','10 interviews'],['Synthesis','04 themes'],['Outcome','01 prototype']].map(([k,v])=><div key={k}><small>{k}</small><strong>{v}</strong></div>)}</div>
    </div>
   </section>
   <section id="context" className="ec-section ec-wrap">
    <SectionHeading n="01 / Context & research" title="Killing silence." sub="When music is more than entertainment, listening can become an emotional infrastructure."/>
    <div className="ec-editorial-intro"><span className="ec-big-quote">A habit.<br/>A coping tool.<br/><em>A vulnerability.</em></span><div><p>In the shower. On the commute. Mid-thought. There is almost always something playing. Music can soothe anxiety, regulate mood and create a moment of control. Yet platforms are designed around keeping users listening, not necessarily helping them notice how they feel.</p><p>My research investigated how people use curated sound, when that behavior becomes fragile, and whether a music experience could make room for emotional awareness and connection.</p></div></div>
    <div className="ec-stats"><article><strong>73<span>%</span></strong><h3>Music for emotional regulation</h3><p>Daily use among Gen Z and millennials, as reported in the project’s secondary-research summary.</p><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7907216/" target="_blank" rel="noreferrer">Research referenced in deck ↗</a></article><article><strong>+35<span>%</span></strong><h3>Collaborative playlists</h3><p>Engagement increase reported for collaborative mood-based playlists in the secondary research.</p><a href="https://papers.iafor.org/submission73224/" target="_blank" rel="noreferrer">Research referenced in deck ↗</a></article><article><strong>10+<span> hr</span></strong><h3>Earphone use</h3><p>Daily use reported by one primary interview participant, across work, study and gaming.</p><small>Primary interview 04</small></article></div>
    <div className="ec-chain"><div><small>Behavior</small><b>Solitary listening</b></div><span>→</span><div><small>Function</small><b>Regulates emotion</b></div><span>→</span><div><small>Risk</small><b>Primary coping mechanism</b></div></div><p className="ec-footnote">Secondary figures are from the original project presentation; the primary finding describes one participant, not an average across all ten.</p>
   </section>
   <section id="interviews" className="ec-section ec-interviews"><div className="ec-pin-stage" ref={pinStage}><div className="ec-pin-sticky" ref={pinSticky}><div className="ec-wrap"><SectionHeading n="02 / 10 primary interviews" title="What We Heard in the Noise" sub="Across ten interviews, playlists were chosen less to change a mood and more to anchor it."/>
    <div className="ec-carousel" aria-label="Interview theme sleeves">
     <div className="ec-track-signifier"><div className="ec-track-caption" id="ec-track-instructions"><span>{isPinned?'Scroll to slide 01–04':'Swipe / scroll to slide 01–04'} <span aria-hidden="true">→</span></span><span className="ec-carousel-count" aria-live="polite" aria-atomic="true">0{themeIndex+1} / 04</span></div><div className="ec-track-line" aria-hidden="true"><span ref={thumbRef}/></div></div>
     <div className="ec-carousel-window" ref={trackRef} tabIndex={0} role="region" aria-label="Four interview themes, horizontally scrollable" aria-describedby="ec-track-instructions"
      onPointerDown={e=>{if(isPinned||e.pointerType!=='mouse'||e.button!==0)return;const el=e.currentTarget;dragRef.current={pointer:e.pointerId,x:e.clientX,left:el.scrollLeft};el.dataset.dragging='true';el.setPointerCapture(e.pointerId);e.preventDefault();el.focus({preventScroll:true});}}
      onPointerMove={e=>{const drag=dragRef.current;if(drag?.pointer===e.pointerId)e.currentTarget.scrollLeft=drag.left+drag.x-e.clientX;}}
      onLostPointerCapture={()=>{dragRef.current=null;if(trackRef.current)delete trackRef.current.dataset.dragging;}}
      onPointerUp={e=>{if(dragRef.current?.pointer===e.pointerId){dragRef.current=null;delete e.currentTarget.dataset.dragging;if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);}}}
      onPointerCancel={e=>{dragRef.current=null;delete e.currentTarget.dataset.dragging;}}
      onKeyDown={e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const el=e.currentTarget;const cards=Array.from(el.querySelectorAll<HTMLElement>('.ec-carousel-slide'));const next=e.key==='Home'?0:e.key==='End'?3:Math.max(0,Math.min(3,themeIndex+(e.key==='ArrowRight'?1:-1)));const card=cards[next];if(card){const left=el.scrollLeft+card.getBoundingClientRect().left-el.getBoundingClientRect().left;if(isPinned&&pinStage.current){const stage=pinStage.current;const top=parseFloat(stage.style.getPropertyValue('--pin-top'))||0;const distance=parseFloat(stage.style.getPropertyValue('--pin-distance'))||0;window.scrollTo({top:window.scrollY+stage.getBoundingClientRect().top-top+Math.max(0,Math.min(1,left/Math.max(1,el.scrollWidth-el.clientWidth)))*distance,behavior:'smooth'});}else el.scrollTo({left,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}}}>
      <div className="ec-carousel-track">
      {themes.map((theme,i)=><article key={theme.name} className="ec-carousel-slide" style={{'--theme-color':theme.color} as CSSProperties}>
       <div className="ec-theme-disc"><Disc color={theme.color} label={'0'+(i+1)+' / 04'}/></div>
       <div className="ec-theme-sleeve"><div className="ec-theme-top"><small>THEME 0{i+1} / 04</small></div><h3>{theme.name}</h3><blockquote>“{theme.quote}”</blockquote><p>{theme.text}</p><div className="ec-theme-bottom"><small>Echo Chambers / Primary research</small><span aria-hidden="true">◉</span></div></div>
      </article>)}
     </div></div>
    </div></div></div></div><div className="ec-wrap ec-interview-extra"><details className="ec-interview-notes"><summary>Read the 10 interview summaries <span aria-hidden="true">⌄</span></summary><div className="ec-note-table">{interviews.map(([num,statement,theme])=><div key={num}><b>{num}</b><p>{statement}</p><small>{theme}</small></div>)}</div></details></div></section>
   <div className="ec-burst"><div className="ec-burst-rays"/><h2>Meet the Listener <span>· Arjun</span></h2></div>
   <section id="persona" className="ec-section ec-dark"><div className="ec-wrap"><SectionHeading n="03 / User persona" title="The music holds him up."/><div className="ec-persona-grid"><div className="ec-persona-record"><Disc color="#ffb9da" label="ARJUN / 20" spinning/><div className="ec-obi"><h3>Arjun</h3><p>20 · Student & intern<br/>South India</p><strong>10+ hrs/day</strong><small>Heavy-listening persona</small></div></div><div className="ec-persona-facts"><article><small>01 / Goals</small><h3>Energy & balance</h3><p>Start mornings energized, use music as a reward, stay productive and connect with friends through shared tracks.</p></article><article><small>02 / Behaviors</small><h3>Always a rhythm</h3><p>Gets absorbed in beats and regional songs. Alternates continuous sound with silence for study and focus.</p></article><article><small>03 / Frustrations</small><h3>Lost in the loop</h3><p>Over-immersion can lead to lost time or missed classes. Silence is necessary but feels less enjoyable.</p></article><article><small>04 / Core quote</small><h3>“Silence helps me focus, but it’s uncomfortable.”</h3></article></div></div><div className="ec-hmw"><small>Selected How Might We</small><h3>How might we support users in regulating emotions without turning music into a primary coping mechanism?</h3></div></div></section>
   <section id="app" className="ec-section ec-wrap"><SectionHeading n="04 / The app" title="For people, by people." sub="Echo Chambers is a mobile experience for mood-matched music, intentional listening and safe connection."/>
    <div className="ec-app-feature"><div className="ec-feature-copy"><small>01 / Mood check-in</small><h3>Start with how you feel.</h3><p>Invite listeners to pause, name their mood and choose a playlist that fits how they feel. Reflection comes before recommendation.</p><small className="ec-feature-tag">Mood → music</small></div><div className="ec-screen-group"><span className="ec-swipe-cue">Swipe screens →</span><div className="ec-screens ec-two" tabIndex={0} aria-label="App screens"><Phone name="splash" alt="Splash screen"/><Phone name="mood" alt="Mood check-in"/></div></div></div>
    <div className="ec-app-feature ec-feature-reverse"><div className="ec-feature-copy"><small>02 / 180-minute listening meter</small><h3>Make listening time visible.</h3><p>A configurable daily listening goal gently prompts awareness. The Echo companion and battery-style meter show time remaining without shaming the listener.</p><small className="ec-feature-tag">Awareness → agency</small></div><div className="ec-screen-group"><span className="ec-swipe-cue">Swipe screens →</span><div className="ec-screens ec-two" tabIndex={0} aria-label="App screens"><Phone name="daily-limit" alt="Set your daily limit"/><Phone name="home" alt="Home and listening meter"/></div></div></div>
    <div className="ec-app-feature"><div className="ec-feature-copy"><small>03 / Human curation over algorithms</small><h3>Find someone who felt it too.</h3><p>Human-contributed mood playlists and an anonymous community create a space for emotional discovery without the pressure of public identity.</p><small className="ec-feature-tag">Shared feelings → connection</small></div><div className="ec-screen-group"><span className="ec-swipe-cue">Swipe screens →</span><div className="ec-screens ec-three" tabIndex={0} aria-label="App screens"><Phone name="playlist" alt="Mood-matched playlist"/><Phone name="song" alt="Song details"/><Phone name="community" alt="Community"/></div></div></div>
    <div className="ec-design-note"><p>The listening goal is a product design choice, not a clinical recommendation. The prototype explores reflection and balance, not treatment for emotional distress.</p><a href="https://www.figma.com/design/n6ZDciMuepSLNnwhVkCvVO/Sound-Masks--Sananda?node-id=374-2700" target="_blank" rel="noreferrer">View original app design ↗</a></div>
   </section>
   <section id="visual" className="ec-section ec-visual"><div className="ec-wrap"><SectionHeading n="05 / Colors & type" title="A new frequency." sub="Bold editorial typography frames the case study; the app screens retain their original visual language."/>
    <div className="ec-visual-row">
     <div className="ec-type"><article><small>Display / Space Grotesk</small><b>Aa</b><p>Headlines, stats and labels</p></article><article><small>Body / Mulish</small><b>Aa</b><p>Body copy and interview quotes</p></article></div>
     <div className="ec-palette-groups">{[['Rebrand palette',palette],['Earlier interface palette',older]].map(([label,colors])=><div className="ec-palette-group" key={label as string}><h3>{label as string}</h3><div className="ec-swatches">{(colors as string[][]).map(([name,color])=><div key={name}><div style={{background:color}}/><b>{name}</b><small>{color}</small></div>)}</div></div>)}</div>
    </div>
    <figure className="ec-wireframe"><small>Early wireframes / initial user flow</small><span className="ec-swipe-cue">Swipe screens →</span><div className="ec-wireframe-track" tabIndex={0} aria-label="Original early wireframes"><a href={base+"wireframes.png"} target="_blank" rel="noreferrer"><img src={base+"wireframes.png"} width="1493" height="430" alt="Six original early wireframes: home, search, loading, recommendations, song and playlist" loading="lazy"/></a></div><figcaption>Original wireframes from the project presentation. <a href={base+"wireframes.png"} target="_blank" rel="noreferrer">View full-size ↗</a></figcaption></figure>
    <div className="ec-iteration"><div className="ec-iteration-visual"><span className="ec-swipe-cue">Swipe screens →</span><div className="ec-iteration-track" tabIndex={0} aria-label="Before and after comparison"><div><small>Before / earlier interface</small><Phone name="previous-home" alt="Earlier home interface"/></div><span aria-hidden="true">→</span><div><small>After / rebrand</small><Phone name="home" alt="Rebranded home interface"/></div></div></div><article><h3>From listening tracker to listening companion.</h3><p>The earlier screen organized time and mood in separate cards. The rebrand brings the listening buddy, visual battery and mood check-in into a more cohesive, expressive experience.</p><p>The visual system keeps the same core tasks but makes the experience feel more personal and approachable.</p></article></div>
   </div></section>
   <footer className="ec-footer"><div className="ec-wrap"><div className="ec-summary"><span>10 interviews</span><span>04 themes</span><span>01 prototype</span></div><h2>Make room<br/>for <em>silence.</em></h2><p>Designing for audio habits challenged me to look beyond engagement and consider how an interface can support awareness, agency and connection. The next step is testing whether these choices feel supportive in everyday listening routines.</p><div className="ec-footer-bottom"><a href="/">↖ Portfolio</a><a href="#echo-top">Back to top ↑</a><span>Sananda Sengupta · 2025</span></div></div></footer>
  </main>
 </div>;
}
