'use client';
import {useRef,useState,useEffect} from 'react';
const replies = [
  ['It says KV62.','That’s Tutankhamun’s tomb.'],
  ['I can’t see a sign.','I can’t tell from here. Would you like to show me the entrance with your camera?']
];
export default function ConversationDemo(){
 const [choice,setChoice]=useState<number|null>(null);
 const reset=useRef<HTMLButtonElement>(null),first=useRef<HTMLButtonElement>(null);
 const touched=useRef(false);
 useEffect(()=>{if(touched.current)(choice===null?first:reset).current?.focus({preventScroll:true})},[choice]);
 return <div className="demo"><small>REVISED DIALOGUE &nbsp; / &nbsp; SCRIPTED</small><p>Which tomb is this?</p><p className="ans">I’m not sure which entrance you’re at. Can you read the sign?</p>
 {choice===null?<div id="choices">{replies.map(([q],i)=><button type="button" ref={i===0?first:undefined} key={q} onClick={()=>{touched.current=true;setChoice(i)}}>{q}</button>)}</div>:<><p>{replies[choice][0]}</p><p className="ans" aria-live="polite">{replies[choice][1]}</p><button type="button" ref={reset} onClick={()=>setChoice(null)}>Try the other reply ↺</button></>}</div>
}
