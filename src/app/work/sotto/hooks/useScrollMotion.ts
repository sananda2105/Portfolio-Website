'use client';
import {useEffect,type RefObject} from 'react';

export default function useScrollMotion(ref:RefObject<HTMLDivElement|null>){
 useEffect(()=>{
  const root=ref.current;if(!root)return;
  const get=(s:string)=>root.querySelector<HTMLElement>(s)!;
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=(n:number,min:number,max:number)=>Math.min(max,Math.max(min,n));
  let frame=0,active=true;
  const paint=()=>{
   frame=0;if(!active)return;
   const h=innerHeight,y=scrollY,m=motion.matches?0:innerWidth<641?.38:1,t=clamp(y/(get('.postcard').offsetHeight*.78),0,1)*m;
   get('.postcard').style.transform='translateY('+(-t*24)+'px) scale('+(1-t*.055)+')';
   const fold=(1-clamp(y/300,0,1))*m;
   get('.letter').style.setProperty('--fold',String(fold));
   get('.letter').style.transform='translateY('+(-t*52)+'px) scaleY('+(1-fold*.055)+')';
   get('.stamp').style.translate='0 '+(-m*clamp(y*.2,0,32))+'px';
   get('.bg-parallax').style.transform='translateY('+(-clamp(y*.30,0,h*.14)*m)+'px)';
   const r=get('.route').getBoundingClientRect();get('.route i').style.height=clamp(h*.43-r.top,0,r.height)+'px';
   let curr='';
   root.querySelectorAll<HTMLElement>('section').forEach(n=>{
    const b=n.getBoundingClientRect(),x=n.querySelector<HTMLElement>('.mid-letter')!,enter=clamp((b.top-h*.50)/(h*.5),0,1),exit=clamp((-b.top-b.height+h*.38)/(h*.38),0,1);
    x.style.transform='translateY('+m*(enter*44-exit*24)+'px) scale('+(1-.035*exit*m)+')';
    if(b.top<h*.45)curr=n.id;n.classList.toggle('current',b.top<h*.45&&b.bottom>h*.45)
   });
   root.querySelectorAll<HTMLAnchorElement>('.meta a').forEach(n=>{const on=n.hash==='#'+curr;n.classList.toggle('on',on);if(on)n.setAttribute('aria-current','location');else n.removeAttribute('aria-current')});
   root.querySelectorAll<HTMLElement>('.fg-travel-artifacts').forEach(n=>{let b=n.parentElement!.getBoundingClientRect();const chosen=root.querySelector('.step.active');if(n.id==='screen'&&chosen)b=chosen.getBoundingClientRect();n.style.translate='0 '+m*clamp((b.top+b.height/2-h/2)*.2,-27,27)+'px'});
  };
  const queue=()=>{if(active&&!frame)frame=requestAnimationFrame(paint)};
  window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);motion.addEventListener('change',queue);document.fonts.ready.then(queue);queue();
  return()=>{active=false;cancelAnimationFrame(frame);window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue);motion.removeEventListener('change',queue)};
 },[ref]);
}
