'use client';
import {useEffect,type RefObject} from 'react';

export default function useScrollMotion(ref:RefObject<HTMLDivElement|null>){
 useEffect(()=>{
  const root=ref.current;if(!root)return;
  const get=(s:string)=>root.querySelector<HTMLElement>(s)!;
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=(n:number,min:number,max:number)=>Math.min(max,Math.max(min,n));
  let frame=0,active=true;
  const ticket=get('.name-ticket'), anchor=get('.stop-anchor');
  let displayedStop='';
  root.classList.add('motion-enabled');
  const entrance=new IntersectionObserver(entries=>{
   if(entries.some(e=>e.isIntersecting && e.intersectionRatio>=.35)){
    ticket.classList.add('ticket-arrived'); entrance.disconnect();
   }
  },{threshold:.35});
  if(motion.matches)ticket.classList.add('ticket-arrived'); else entrance.observe(ticket);
  const paint=()=>{
   frame=0;if(!active)return;
   const h=innerHeight,y=scrollY,m=motion.matches?0:innerWidth<641?.38:1,t=clamp(y/(get('.postcard').offsetHeight*.78),0,1)*m;
   get('.postcard').style.transform='translateY('+(-t*24)+'px) scale('+(1-t*.055)+')';
   const fold=(1-clamp(y/300,0,1))*m;
   get('.letter').style.setProperty('--fold',String(fold));
   root.style.setProperty('--letter-shift',(t*52)+'px');
   get('.letter').style.transform='translateY('+(-t*52)+'px) scaleY('+(1-fold*.055)+')';
   get('.stamp').style.translate='0 '+(-m*clamp(y*.2,0,32))+'px';
   get('.bg-parallax').style.transform='translateY('+(-clamp(y*.30,0,h*.14)*m)+'px)';
   const route=get('.route'),r=route.getBoundingClientRect();
   const stops=Array.from(root.querySelectorAll<HTMLElement>('section[id]'));
   const segments=Array.from(route.querySelectorAll<HTMLElement>('.route-segment'));
   const boxes=stops.map(n=>n.getBoundingClientRect());
   const line=innerWidth>990?100:96, atEnd=y+h>=document.documentElement.scrollHeight-4;
   const activeIndex=atEnd?stops.length-1:boxes.reduce((index,b,i)=>b.top<=line?i:index,-1);
   const showAnchor=activeIndex>=0&&get('.letter').getBoundingClientRect().bottom>line;
   anchor.hidden=!showAnchor;root.classList.toggle('anchor-visible',showAnchor);
   if(showAnchor){
    const current=stops[activeIndex],aside=current.querySelector<HTMLElement>('aside')!,ab=aside.getBoundingClientRect();
    anchor.style.setProperty('--anchor-left',ab.left+'px');
    anchor.style.setProperty('--anchor-width',ab.width+'px');
    anchor.style.setProperty('--anchor-marker-left',(r.left+r.width/2-ab.left)+'px');
    if(displayedStop!==current.id){
     anchor.querySelector<HTMLElement>('.anchor-number')!.textContent=aside.querySelector('.stop')!.textContent;
     anchor.querySelector<HTMLElement>('.anchor-name')!.textContent=aside.querySelector('small')!.textContent;
     displayedStop=current.id;
    }
   }
   stops.forEach((n,i)=>{
    const b=boxes[i],start=clamp(b.top-r.top+parseFloat(getComputedStyle(n).paddingTop),0,r.height);
    const next=stops[i+1],end=next?clamp(boxes[i+1].top-r.top+parseFloat(getComputedStyle(next).paddingTop),start,r.height):r.height;
    const status=b.bottom<=line||(atEnd&&i===stops.length-1)?'completed':b.top<=line?'active':'upcoming';
    n.dataset.routeState=status;segments[i].dataset.state=status;
    segments[i].style.top=start+'px';segments[i].style.height=Math.max(0,end-start)+'px';
   });
   const curr=activeIndex>=0?stops[activeIndex].id:'';
   root.querySelectorAll<HTMLElement>('section').forEach(n=>{
    const b=n.getBoundingClientRect(),x=n.querySelector<HTMLElement>('.mid-letter')!,enter=clamp((b.top-h*.50)/(h*.5),0,1),exit=clamp((-b.top-b.height+h*.38)/(h*.38),0,1);
    x.style.transform='translateY('+m*(enter*44-exit*24)+'px) scale('+(1-.035*exit*m)+')';
    n.classList.toggle('current',n.id===curr)
   });
   root.querySelectorAll<HTMLAnchorElement>('.meta a').forEach(n=>{const on=n.hash==='#'+curr;n.classList.toggle('on',on);if(on)n.setAttribute('aria-current','location');else n.removeAttribute('aria-current')});
   root.querySelectorAll<HTMLElement>('.fg-travel-artifacts').forEach(n=>{const b=n.parentElement!.getBoundingClientRect();n.style.translate='0 '+m*clamp((b.top+b.height/2-h/2)*.2,-27,27)+'px'});
  };
  const queue=()=>{if(active&&!frame)frame=requestAnimationFrame(paint)};
  const reflow=new ResizeObserver(queue);reflow.observe(get('.letter'));
  window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);motion.addEventListener('change',queue);document.fonts.ready.then(queue);queue();
  return()=>{active=false;entrance.disconnect();reflow.disconnect();root.classList.remove('motion-enabled');cancelAnimationFrame(frame);window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue);motion.removeEventListener('change',queue)};
 },[ref]);
}
