'use client';
import {useState} from 'react';
import {chapters} from '../content';
import {Ticket,ResearchTickets} from './ResearchTicket';
import Findings from './GriceMaxims';
import ConversationDemo from './ConversationDemo';
import AppWalkthrough from './AppWalkthrough';

function MicConcept(){
 const [state,setState]=useState(0);
 return <><div className="mic"><i aria-hidden="true" className={['live','open',''][state]} style={{color:['#1651D9','#7B5512','#126840'][state]}}/><button onClick={()=>setState((state+1)%3)} type="button">{['Listening','Unsure','Resolved'][state]} · Change state ↻</button></div>
 <Ticket stub="CONCEPT" variant="map"><small>GIZA / SAMPLE ROUTE</small><h3>The Sphinx is just east of the second pyramid.</h3><div className="fg-travel-artifacts"><span className="chip">4 min walk</span> <span className="chip">East</span></div><svg viewBox="0 0 280 50" aria-hidden="true"><path d="M8 40H113L156 10H270" stroke="#93B4F5" fill="none" strokeWidth="2"/><circle cx="8" cy="40" r="6" fill="#E9E5DB"/><circle cx="270" cy="10" r="7" fill="none" stroke="#E9E5DB" strokeWidth="3"/></svg></Ticket></>
}
export default function TravelLetter(){
 return <div className="letter">
 <div className="meta"><span>INTERACTION DESIGN &nbsp; / &nbsp; AUG 2026</span><a href="#s2">Interviews</a><a href="#s3">Insights</a><a href="#s4">Grice</a><a href="#s6">Sotto</a></div>
 <div className="route" aria-hidden="true">{chapters.map(([tag],i)=><i key={tag} className="route-segment" data-stop={i+1} data-state="upcoming"/>)}</div>
 {chapters.map(([tag,title,p,q,last],i)=><section id={'s'+(i+1)} key={tag}>
 <aside><i aria-hidden="true"/><span className="stop">STOP 0{i+1}</span><small>{tag}</small></aside>
 <div className="mid-letter"><h2>{title}</h2><p>{p}</p><p>{q}</p><div className={i===6?'label':'pull'}>{last}</div>
 {[0,2,3].includes(i)&&<Findings index={i}/>}
 {i===0&&<><Ticket stub="ADMIT ONE" variant="name-ticket"><small>PROJECT &nbsp; / &nbsp; AUG 2026</small><h3>Sananda Sengupta</h3><p>Interaction designer · Figma, FigJam &amp; Gemini</p></Ticket><Ticket stub="OVERVIEW" variant="stats journey-overview"><h3>04<small>INTERVIEWS</small></h3><h3>01<small>LIVE TEST</small></h3><h3>06<small>ITERATIONS</small></h3></Ticket></>}
 {i===1&&<ResearchTickets/>}{i===4&&<ConversationDemo/>}{i===6&&<MicConcept/>}
 {i===7&&<div className="sign">Sananda Sengupta</div>}
 </div>{i===5&&<AppWalkthrough/>}</section>)}
 </div>
}
