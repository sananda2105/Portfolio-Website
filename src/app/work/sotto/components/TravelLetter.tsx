'use client';
import {useState} from 'react';
import {chapters} from '../content';
import {Ticket,ResearchTickets} from './ResearchTicket';
import Findings from './GriceMaxims';
import ConversationDemo from './ConversationDemo';
import AppWalkthrough from './AppWalkthrough';

const micStates = [
 {name:'Idle', description:'Sotto waits. You choose when to ask.', detail:'No active listening until you tap.', color:'#1B2566', icon:'idle'},
 {name:'Listening', description:'Your question is being heard.', detail:'A gentle pulse confirms the microphone is active.', color:'#1651D9', icon:'live'},
 {name:'Unsure', description:'Sotto needs a little more context.', detail:'The open ring signals uncertainty rather than a confident guess.', color:'#7B5512', icon:'open'},
 {name:'Resolved', description:'Sotto has enough context to answer.', detail:'The ring closes when the landmark is recognised.', color:'#126840', icon:'resolved'},
] as const;
function MicConcept(){
 const [state,setState]=useState(1);
 const selected=micStates[state];
 return <><div className="mic-exhibit"><small>VOICE STATES / TRY EACH ONE</small>
 <div className="mic-choices" role="group" aria-label="Explore voice feedback states">{micStates.map((item,i)=><button type="button" key={item.name} aria-pressed={state===i} onClick={()=>setState(i)} className="mic-choice" style={{'--state-color':item.color} as React.CSSProperties}><i aria-hidden="true" className={item.icon}/><span>{item.name}</span><span className="mic-select" aria-hidden="true">{state===i?'Selected':'Explore ↗'}</span></button>)}</div>
 <div className="mic-explanation" aria-live="polite"><h3>{selected.description}</h3><p>{selected.detail}</p></div></div>
 <Ticket stub="CONCEPT" variant="map"><small>GIZA / SAMPLE ROUTE</small><h3>The Sphinx is just east of the second pyramid.</h3><div className="fg-travel-artifacts"><span className="chip">4 min walk</span> <span className="chip">East</span></div><svg viewBox="0 0 280 50" aria-hidden="true"><path d="M8 40H113L156 10H270" stroke="#93B4F5" fill="none" strokeWidth="2"/><circle cx="8" cy="40" r="6" fill="#E9E5DB"/><circle cx="270" cy="10" r="7" fill="none" stroke="#E9E5DB" strokeWidth="3"/></svg></Ticket></>
}
export default function TravelLetter(){
 return <div className="letter">
 <div className="meta"><span>INTERACTION DESIGN &nbsp; / &nbsp; AUG 2026</span><a href="#s2">Interviews</a><a href="#s3">Insights</a><a href="#s4">Grice</a><a href="#s6">Sotto</a></div>
 <div className="route" aria-hidden="true">{chapters.map(([tag],i)=><i key={tag} className="route-segment" data-stop={i+1} data-state="upcoming"/>)}</div>
 {chapters.map(([tag,title,p,q,last],i)=><section id={'s'+(i+1)} key={tag}>
 <div className="stop-rail"><aside><i aria-hidden="true"/><span className="stop">STOP 0{i+1}</span><small>{tag}</small></aside></div>
 <div className="mid-letter"><h2>{title}</h2><p>{p}</p><p>{q}</p><div className={i===6?'label':'pull'}>{last}</div>
 {[0,2,3].includes(i)&&<Findings index={i}/>}
 {i===0&&<><Ticket stub="ADMIT ONE" variant="name-ticket"><small>ACADEMIC PROJECT &nbsp; / &nbsp; AUG 2026</small><h3>Sananda Sengupta</h3><dl className="project-details">
 <div><dt>COURSE</dt><dd>Conversational Interfaces</dd></div>
 <div><dt>DURATION</dt><dd>3 weeks</dd></div>
 <div><dt>ROLE</dt><dd>Interaction Designer</dd></div>
 <div><dt>TOOLS</dt><dd>Figma, Claude &amp; Gemini</dd></div>
 <div className="project-deliverable"><dt>DELIVERABLES</dt><dd>Interface design in Figma + Gemini-powered web-based voice demo built with Claude</dd></div>
 </dl></Ticket><Ticket stub="OVERVIEW" variant="stats journey-overview"><h3>04<small>INTERVIEWS</small></h3><h3>05<small>SCRIPTED SCENARIOS</small></h3><h3>01<small>WIZARD OF OZ TEST</small></h3></Ticket></>}
 {i===1&&<ResearchTickets/>}{i===4&&<ConversationDemo/>}{i===6&&<MicConcept/>}
 {i===7&&<div className="sign">Sananda Sengupta</div>}
 </div>{i===5&&<AppWalkthrough/>}</section>)}
 </div>
}
