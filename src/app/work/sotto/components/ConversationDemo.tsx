'use client';
import {useState} from 'react';
type Route = 'sign'|'camera'|'decline';
const paths: {id:Route; label:string; hint:string}[]=[
 {id:'sign',label:'I can read the sign',hint:'Use the written clue'},
 {id:'camera',label:'I can show the entrance',hint:'Offer camera access'},
 {id:'decline',label:'I’d rather not use the camera',hint:'Continue without it'},
];
function Maxim({children}:{children:string}){return <span className="flow-maxim">{children}</span>}
export default function ConversationDemo(){
 const [choice,setChoice]=useState<Route>('sign');
 return <div className="demo call-flow">
 <div className="flow-heading"><small>REVISED CALL FLOW / SCRIPTED</small><h3>When the first clue isn’t enough.</h3><p>One question, three possible paths. Select a route to see how Sotto keeps the conversation going without guessing.</p></div>
 <div className="flow-thread">
 <div className="flow-turn traveller"><small>01 / TRAVELLER</small><p>“Which tomb is this?”</p></div>
 <div className="flow-turn guide"><small>02 / SOTTO</small><p>“I’m not sure which entrance you’re at. Can you read the sign?”</p><div className="flow-maxims"><Maxim>Quality</Maxim><Maxim>Relation</Maxim><Maxim>Manner</Maxim></div><p className="flow-note">Admit uncertainty and ask for one specific, useful clue.</p></div>
 </div>
 <div className="flow-fork"><small>03 / CHOOSE A ROUTE</small><div className="flow-options" role="group" aria-label="Choose a conversation route">{paths.map(p=><button type="button" key={p.id} aria-pressed={choice===p.id} onClick={()=>setChoice(p.id)}><span>{p.label}</span><span>{p.hint}</span></button>)}</div></div>
 <div className="flow-thread flow-result" aria-live="polite">
 {choice==='sign'?<>
 <div className="flow-turn traveller"><small>04 / TRAVELLER</small><p>“It says KV62.”</p></div>
 <div className="flow-turn guide"><small>05 / SOTTO</small><p>“That’s Tutankhamun’s tomb.”</p><div className="flow-maxims"><Maxim>Quality</Maxim><Maxim>Quantity</Maxim></div><p className="flow-note">Use the clue to answer directly, without an unrelated history lesson.</p></div>
 </>:<>
 <div className="flow-turn traveller"><small>04 / TRAVELLER</small><p>“I can’t see a sign.”</p></div>
 <div className="flow-turn guide"><small>05 / SOTTO</small><p>“I can’t tell from here. Would you like to show me the entrance with your camera?”</p><div className="flow-maxims"><Maxim>Quality</Maxim><Maxim>Relation</Maxim></div><p className="flow-note">Ask permission only when visual context would help.</p></div>
 <div className="flow-turn traveller"><small>06 / TRAVELLER</small><p>{choice==='camera'?'“Yes, I can show you.”':'“No, I’d rather not.”'}</p></div>
 <div className="flow-turn guide"><small>07 / SOTTO</small><p>{choice==='camera'?'“Show me the entrance or its number. If I can identify it, I’ll let you know.”':'“No problem. You can tell me the number later, or ask about the Valley of the Kings itself.”'}</p><div className="flow-maxims"><Maxim>Quality</Maxim><Maxim>Manner</Maxim>{choice==='decline'&&<Maxim>Relation</Maxim>}</div><p className="flow-note">{choice==='camera'?'Don’t imply a match until the landmark can be identified.':'Respect the refusal and leave a useful way to continue.'}</p></div>
 </>}
 <div className="flow-end"><small>RETURN TO LISTENING</small><p>Leave the next question to the traveller.</p><Maxim>Quantity</Maxim></div>
 </div>
 </div>
}
