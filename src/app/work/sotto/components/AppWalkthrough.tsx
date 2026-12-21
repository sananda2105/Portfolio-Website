'use client';
import {phones} from '../content';
import {useState,useEffect,useRef} from 'react';

const screen=(id:string|number)=>'/assets/work/sotto/screens/'+id+'.png';
export default function AppWalkthrough() {
 const [current,setCurrent]=useState(0); const tour=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const el=tour.current;if(!el)return;
  let frame=0;
  const update=()=>{frame=0;let i=0;el.querySelectorAll<HTMLElement>('.step').forEach((n,j)=>{if(n.getBoundingClientRect().top<innerHeight*.53)i=j});setCurrent(i)};
  const queue=()=>{if(!frame)frame=requestAnimationFrame(update)};
  window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);queue();
  return()=>{window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue);cancelAnimationFrame(frame)};
 },[]);
 return <div className="tour" ref={tour}>
 <div className="device"><img id="screen" className="fg-travel-artifacts" src={screen(phones[current][0])} alt={String(phones[current][2])}/></div>
 <div>{phones.map(([id,tag,h,p],i)=><div key={id} className={'step'+(i===current?' active':'')}><button type="button" aria-pressed={i===current} onClick={e=>{setCurrent(i);e.currentTarget.closest('.step')?.scrollIntoView({block:'center',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}}>View {String(tag).toLowerCase()} ↘</button><h3>{h}</h3><p>{p}</p><img src={screen(id)} alt={String(h)} loading="lazy"/></div>)}</div>
 </div>
}
