'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';

const asset = '/assets/work/echo-chambers/';
const tracks = [
  ['context', 'Context'], ['grooves', 'Grooves'], ['persona', 'Persona'], ['app', 'App'], ['system', 'System'],
] as const;
const themes = [
  ['Emotional infrastructure','Curated sound anchors feelings, soothes distress and reinforces memory.','Music can become a ritual of comfort rather than simply entertainment.','#546982'],
  ['Identity & boundaries','Headphones and playlists shape how we appear to others and when we want to be left alone.','Sound is both a form of belonging and a personal shield.','#C5AD8C'],
  ['Routine & functionality','Bespoke audio structures study, gaming, work, exercise and rest.','Listening becomes part of the architecture of the day.','#C95B20'],
  ['Dependence & fragility','When a familiar sound is absent, silence can feel uncomfortable.','The same habit that offers comfort can leave people vulnerable.','#9E1B22'],
];
const interviews = [
  'Music as comfort for sleep and dreams, tied to memories of an ex.',
  'Honey Singh playlists and headphones soften overwhelming surroundings.',
  'Bhajans at night help ground emotions when life feels chaotic.',
  'Audio accompanies study, gaming and work; earphones can stay in for 10+ hours.',
  'Headphones become a shield against unwanted interaction.',
  'Concerts shape identity; regional songs connect socially; silence helps at work.',
  'Hanuman Chalisa and exercise playlists energise and regulate mood.',
  'Playlists fill commutes and downtime; silence can feel awkward.',
  'Music validates feelings; silence makes room for reflection.',
  'Music matches happy, sad and calm moods and gives them structure.',
];
const screens = [
  ['check-in.png','Check in','Make listening visible. A daily counter and mood check-in invite reflection before the next track.'],
  ['discover.png','Discover','Human-curated, mood-matched playlists let people find sounds that feel right.'],
  ['playlist.png','Contribute','Shared playlists turn a solitary habit into a collective experience.'],
  ['connect.png','Connect','Small, anonymous notes about songs make emotional sharing less performative.'],
];
const palette = [['Paper','#EFEAE1'],['Ink','#111111'],['Deep navy','#1E2E6E'],['Crimson','#9E1B22'],['Burnt orange','#C95B20'],['Slate','#546982'],['Tan','#C5AD8C']];

function Record({className = ''}: {className?: string}) {
  return <div className={'ec-record '+className} aria-hidden="true"><div className="ec-record-label"><i/><b>E C</b><small>33⅓ RPM</small></div></div>;
}
function Turntable({playing = false}: {playing?: boolean}) {
  return <div className={'ec-turntable '+(playing?'is-playing':'')} aria-hidden="true">
    <div className="ec-deck-rim"><Record /></div>
    <div className="ec-arm-base"><div className="ec-arm"><span/><i/></div></div>
    <span className="ec-switch"/><span className="ec-slider"/><span className="ec-brand">ECHO / 01<br/>33⅓ · STEREO</span>
    <span className="ec-screw s1"/><span className="ec-screw s2"/><span className="ec-screw s3"/><span className="ec-screw s4"/>
  </div>;
}
function Chapter({id, number, children, dark=false}: {id:string;number:string;children:ReactNode;dark?:boolean}) {
  return <section id={id} className={'ec-chapter '+(dark?'ec-dark':'')}><aside className="ec-rail" aria-hidden="true">SIDE {Number(number)<3?'A':'B'} · TRACK {number} · 33⅓ RPM</aside><div className="ec-content">{children}</div></section>;
}
function Piano(){return <div className="ec-piano" aria-hidden="true">{Array.from({length:16},(_,i)=><i key={i} style={{height:(i%7===2||i%7===6?'85%':i%3===0?'45%':'65%')}}/>)}</div>}
function Label({children}: {children: ReactNode}) {return <p className="ec-label">{children}</p>}

export default function EchoClient(){
  const [opened,setOpened]=useState(false),[playing,setPlaying]=useState(false);
  const [active,setActive]=useState('context'),[minutes,setMinutes]=useState(0);
  const root=useRef<HTMLDivElement>(null), title=useRef<HTMLHeadingElement>(null), timer=useRef<ReturnType<typeof setTimeout>|null>(null);
  function open(skip=false){
    if(playing || opened)return;
    setPlaying(true);
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    timer.current=setTimeout(()=>{setOpened(true);window.scrollTo({top:0,behavior:'instant'});},skip||reduced?0:760);
  }
  useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[]);
  useEffect(()=>{
    if(!opened)return;
    title.current?.focus({preventScroll:true});
    const el=root.current;if(!el)return;
    let raf=0;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const update=()=>{
      raf=0;
      const rect=el.getBoundingClientRect();
      const length=Math.max(1,el.scrollHeight-window.innerHeight);
      const fraction=Math.min(1,Math.max(0,-rect.top/length));
      el.style.setProperty('--ec-progress',String(fraction));
      setMinutes(Math.round(fraction*180));
      let current:string='context';
      for(const [id] of tracks){const node=document.getElementById(id);if(node && node.getBoundingClientRect().top<=Math.min(250,window.innerHeight*.3))current=id;}
      setActive(current);
      if(!reduced && window.innerWidth>700){
        el.querySelectorAll<HTMLElement>('[data-ec-depth]').forEach(node=>{
          const parent=node.parentElement;if(!parent)return;
          const r=parent.getBoundingClientRect();
          if(r.bottom<0||r.top>window.innerHeight)return;
          node.style.setProperty('--ec-shift',Math.max(-42,Math.min(42,(window.innerHeight/2-(r.top+r.height/2))*Number(node.dataset.ecDepth||0)))+'px');
        });
      }
    };
    const queue=()=>{if(!raf)raf=requestAnimationFrame(update)};
    update();window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);
    return()=>{cancelAnimationFrame(raf);window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue)};
  },[opened]);

  return <div className="ec-page" ref={root}>
    {!opened ? <div className="ec-gate">
      <Link href="/#work" className="ec-back">← Portfolio</Link>
      <div className="ec-gate-content"><Turntable playing={playing}/><button className="ec-needle-button" disabled={playing} onClick={()=>open()}>{playing?'Dropping the needle…':'Drop the needle'} <span>↗</span></button><button className="ec-skip" onClick={()=>open(true)} disabled={playing}>Skip intro</button></div>
    </div> : <>
      <nav className="ec-nav" aria-label="Case study tracks">
        <div className="ec-nav-row"><Link className="ec-nav-back" href="/#work" aria-label="Return to portfolio">← <span>Work</span></Link><div className="ec-track-links">{tracks.map(([id,label],i)=><a key={id} href={'#'+id} aria-current={active===id?'location':undefined}><span>0{i+1}</span> {label}</a>)}</div></div>
        <div className="ec-progress" aria-hidden="true"><div/></div><div className="ec-progress-caption"><span>{minutes} / 180 mins</span><span>READING PROGRESS</span></div>
      </nav>
      <main>
      <header className="ec-hero">
        <div className="ec-hero-top"><Label>Echo Chambers — Sound Masks</Label><Label>UX Case Study · 2025</Label></div>
        <div className="ec-cover">
          <div className="ec-cover-art" data-ec-depth=".045"><Record/><span>SEPT.<br/>2025</span></div>
          <h1 ref={title} tabIndex={-1}>echo<span>chambers</span></h1>
          <p className="ec-cover-description">Every feeling on a loop — the <strong>chamber we hide inside</strong>, and the app built to open the door.</p>
        </div>
        <dl className="ec-meta">{[['Designer','Sananda Sengupta'],['Role','Research & UX/UI'],['Product','Echo Chambers'],['Scope','Mobile app']].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </header>
      <Chapter id="context" number="01">
        <div className="ec-hook"><div className="ec-art-square" aria-hidden="true"><div className="ec-wave" data-ec-depth=".08">{Array.from({length:30},(_,i)=><i key={i} style={{height:Math.round(14+70*Math.abs(Math.sin(i*1.64)*Math.sin(i*.23)))+'%'}}/>)}</div></div><div><Label>01 / Context</Label><h2>killing <em>silence.</em></h2><p className="ec-lead">Earphones stay in during commutes, showers, and late nights—less for the songs themselves, and more to keep silence from feeling awkward.</p><p>Music slipped from entertainment into emotional infrastructure. The constant hum can keep anxiety, boredom and loneliness at arm’s length. That is where this project starts.</p></div></div>
        <div className="ec-loop"><div className="ec-loop-art" data-ec-depth=".075"><div className="ec-loop-circle"/><Label>The chain</Label><strong>habit → coping → risk</strong></div><h2>music<br/><span>the loop.</span></h2><p className="ec-lead">A crutch that works this well never asks to be put down.</p><p>When solitary listening is the only way someone regulates emotions, the habit turns fragile.</p></div>
        <div className="ec-chain"><div><Label>Behaviour</Label>Solitary listening becomes routine.</div><div><Label>Function</Label>It regulates feelings and mood.</div><div><Label>Risk</Label>It becomes the primary coping mechanism.</div></div>
        <h3 className="ec-subhead">research begins with <em>questions.</em></h3>
        <div className="ec-questions">{['How do people use music to manage emotion?','Why does it tip over into dependency?','Which moods get paired with which sounds?','Could an app adapt to a mood?','What makes someone share a playlist?','How do we keep emotional sharing safe and private?'].map((q,i)=><div key={q}><Label>Q0{i+1}</Label>{q}</div>)}</div>
        <div className="ec-stats"><div><strong>73%</strong><p>Daily emotional regulation through music, as reported in the project’s secondary research.</p></div><div><strong>+35%</strong><p>Collaborative mood-playlist engagement, as cited in the project deck.</p></div><div><strong>10+ hr</strong><p>Daily earphone use described by one interview participant.</p></div></div>
        <p className="ec-source">Secondary figures are reproduced from the project deck, not independently validated here. Related reading: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7907216/" target="_blank" rel="noreferrer">music and emotion during lockdown</a> · <a href="https://papers.iafor.org/submission73224/" target="_blank" rel="noreferrer">collaborative playlists</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9132132/" target="_blank" rel="noreferrer">virtual social spaces</a>.</p>
      </Chapter>
      <Piano/>
      <Chapter id="grooves" number="02">
        <Label>02 / Primary research · 10 interviews</Label>
        <div className="ec-split-heading"><h2>ten people.<br/>one <em>confession</em> each.</h2><p className="ec-lead">What came back wasn’t simply “I like music”. It was comfort, boundary-setting, identity and routine—with fragility underneath.</p></div>
        <div className="ec-tracklist">{themes.map(([name,desc,insight,color],i)=><article key={name}><b className="ec-track-number">0{i+1}</b><div className="ec-mini-record" style={{'--disc-color':color} as React.CSSProperties}><i/></div><div><h3>{name}</h3><p>{desc}</p></div><p className="ec-insight">{insight}</p></article>)}</div>
        <details className="ec-interviews"><summary>Read all ten listening accounts <span>＋</span></summary><ol>{interviews.map((s,i)=><li key={s}><span>{String(i+1).padStart(2,'0')}</span>{s}</li>)}</ol><p>Interview accounts paraphrased from the research material.</p></details>
        <div className="ec-discovery"><div className="ec-four-orbits" aria-hidden="true" data-ec-depth=".09"><b/><b/><b/><b/></div><h3>they were<br/> <em>hiding.</em></h3><p>People cope alone, but social connection may feel possible when it stays safe.</p></div>
        <div className="ec-opps">{[['Shared coping','Collective rather than isolated listening.'],['Human curation','Real people guide discovery.'],['Anonymity','Share feelings without social pressure.'],['Small connections','Brief exchanges can support belonging.']].map(([k,v],i)=><div key={k}><Label>Theme 0{i+1}</Label><h3>{k}</h3><p>{v}</p></div>)}</div>
      </Chapter>
      <Chapter id="persona" number="03" dark>
        <Label>03 / Side B · Persona & framing</Label><div className="ec-persona-heading"><div><h2>arjun can’t start the day without <em>a song.</em></h2><p className="ec-lead">Arjun · 20</p><p>South Indian student and intern. An early concert shaped his musical identity. He alternates between continuous sound and complete silence to focus.</p></div><div className="ec-persona-disc" data-ec-depth=".08"><Record/><span>Sound / silence</span></div></div>
        <div className="ec-persona-notes"><div><Label>Goals</Label><p>Energised mornings, music as a reward, balance immersion with focus, and connect through shared tracks.</p></div><div><Label>Frustrations</Label><p>Loses control and misses classes; over-immersion costs time; silence feels necessary but less enjoyable.</p></div><div><Label>Says / thinks</Label><p>“I need music to kickstart my day.”<br/>“I wish I could balance music and productivity better.”</p></div><div><Label>Does / feels</Label><p>Shares favourite bundles with friends, switches to silence for study, and feels torn between craving sound and needing quiet.</p></div></div>
        <div className="ec-hmw"><Label>Selected How Might We</Label><h3>one question, <em>loud</em> enough to build on.</h3><blockquote>How might we support users in regulating emotions without turning music into a primary coping mechanism?</blockquote></div>
        <p className="ec-lead">Design has to interrupt that loop <em>without cutting the sound.</em></p>
      </Chapter>
      <Piano/>
      <Chapter id="app" number="04">
        <Label>04 / The product</Label><div className="ec-split-heading"><h2>sound, with<br/><em>room to breathe.</em></h2><p className="ec-lead">A mobile app that brings mood check-ins, human-curated playlists and safe emotional sharing together. For people, by people.</p></div>
        <div className="ec-screen-spread"><div className="ec-groove-art" aria-hidden="true" data-ec-depth=".08"/>{screens.map(([img,heading,desc],i)=><figure key={img}><img src={asset+img} alt={'Original Echo Chambers app screen: '+heading} width={390} height={844} loading="lazy"/><figcaption><Label>0{i+1} / {heading}</Label><p>{desc}</p></figcaption></figure>)}</div>
        <div className="ec-path"><Label>Core experience</Label><ol>{['Check your mood','Find a playlist','Listen or contribute','Leave an anonymous note'].map((t,i)=><li key={t}><span>0{i+1}</span>{t}</li>)}</ol></div>
        <a className="ec-outline-link" href="https://www.figma.com/proto/n6ZDciMuepSLNnwhVkCvVO/Sound-Masks--Sananda?node-id=0-1" target="_blank" rel="noreferrer">Explore original prototype ↗</a>
      </Chapter>
      <Chapter id="system" number="05">
        <Label>05 / Visual system & iteration</Label><h2>made of <em>rhythm.</em></h2><p className="ec-lead">The case study references record sleeves and screenprint. The original UI keeps its own navy-led visual language, pixel-art mood marks and friendly rounded lines.</p>
        <div className="ec-type"><div><Label>Display / Space Grotesk</Label><strong>Echo<br/>Chambers</strong></div><div><Label>Body / Mulish</Label><p>Sound as an emotional language. A clear, soft rhythm for moments of reflection and discovery.</p><span>Aa Bb Cc · 0123456789</span></div></div>
        <div className="ec-swatches">{palette.map(([k,v])=><div key={k}><i style={{background:v}}/><span>{k}<br/>{v}</span></div>)}</div>
        <div className="ec-iteration"><h3 className="ec-subhead">before → <em>after.</em></h3><div className="ec-before"><Label>Early wireframes · deck</Label><img src={asset+'wireframes.png'} alt="Early Echo Chambers low fidelity wireframes from the presentation" width={1493} height={430} loading="lazy"/></div><div className="ec-after"><Label>Final interface · exact Figma screens</Label><div>{screens.slice(0,3).map(([img,title])=><img key={img} src={asset+img} alt={title+' final design'} width={390} height={844} loading="lazy"/>)}</div></div><p>The prototype evolved from essential task flows into clearer mood discovery, visible listening-time awareness, and emotionally meaningful contributions.</p></div>
      </Chapter>
      <footer className="ec-end"><Label>Run-out groove / reflection</Label><h2>let the record<br/><em>rest.</em></h2><p className="ec-lead">The goal isn’t to make people stop listening. It’s to leave room for awareness, connection, and silence.</p><p>Next, I would test whether listening-time cues feel supportive rather than restrictive, and whether anonymous exchanges actually create the sense of safety the research calls for.</p><div className="ec-closing-art"><Turntable/></div><div className="ec-summary">10 interviews <span>·</span> 04 themes <span>·</span> 01 prototype</div><div className="ec-footer-links"><Link href="/#work">← Back to portfolio</Link><button onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}>Back to top ↑</button></div></footer>
      </main>
    </>}
  </div>;
}
