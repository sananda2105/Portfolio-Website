(()=>{
'use strict';
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)];
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),mix=(a,b,p)=>a+(b-a)*p;
const tau=Math.PI*2,{sin,cos}=Math;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),short=matchMedia('(max-height:630px),(max-width:350px),(max-width:768px) and (max-height:760px)');
const canvas=$('#water'),ctx=canvas.getContext('2d'),pool=$('#pool'),copy=$('#about'),lotus=$('#lotus'),works=all('article');
const photo=$('.portrait img');
photo.onload=()=>photo.hidden=false;
photo.src=photo.dataset.src;
$('#copy').onclick=async function(){
 const email=$('.email').textContent;
 try{await navigator.clipboard.writeText(email);this.textContent='Copied!'}
 catch{const r=document.createRange();r.selectNodeContents($('.email'));getSelection().removeAllRanges();getSelection().addRange(r);this.textContent='Email selected'}
 setTimeout(()=>this.textContent='Copy Email',1900);
};
function entrance(){
 const b=$('#intro'),c=b.firstElementChild,g=c.getContext('2d');
 if(reduced.matches||location.hash||scrollY)return b.remove();
 b.hidden=false;
 const x=c.width=innerWidth,y=c.height=innerHeight,start=performance.now();
 function finish(){b.style.opacity='0';setTimeout(()=>b.remove(),350)}
 b.onclick=finish;
 function ripple(t){
  if(!b.isConnected||b.style.opacity)return;
  const p=clamp((t-start)/1400);
  g.fillStyle='#152d38';g.fillRect(0,0,x,y);
  for(let i=0;i<4;i++){
   const u=clamp(p-i*.105);if(!u)continue;
   g.beginPath();g.arc(x/2,y/2,Math.hypot(x,y)*.5*u**.86,0,tau);
   g.lineWidth=2-u;g.strokeStyle=i%2?'#9fc8c2':'#f1f0e6';g.globalAlpha=.94-.69*u;g.stroke();g.globalAlpha=1;
  }
  if(p===1)finish();else requestAnimationFrame(ripple)
 }
 requestAnimationFrame(ripple)
}
entrance();
// Petals are individually hinged at the centre of the flower.
const svg=(parent,name,attrs)=>{
 const e=document.createElementNS('http://www.w3.org/2000/svg',name);
 for(const [key,value] of Object.entries(attrs))e.setAttribute(key,value);
 parent.append(e);return e
};
for(let i=-14;i<=14;i++){
 const dx=i*8;
 svg($('#veins'),'path',{d:'M0 0 Q'+dx+' -147 '+dx*.32+' '+(-293+Math.abs(i)*3)+' Q'+(dx+1.5+i%3)+' -143 0 0',fill:i%3?'#8e2d4c':'#fff0d4',opacity:.46})
}
const petals=[],bloom=$('#bloom');
[15,12,9].forEach((count,layer)=>{
 for(let i=0;i<count;i++){
  const angle=360*i/count-180+layer*11;
  const el=svg(bloom,'g',{});
  const shape=svg(el,'g',{transform:'scale('+(1-layer*.24)+' '+((1-layer*.24)*(.96+.04*sin(i*8)))+')'});
  svg(shape,'use',{href:'#petal',fill:[['#e89db2','#efb0b5'],['#c95d7e','#dc8094'],['#8e2d4c','#af4162']][layer][i%2],stroke:'#782439','stroke-width':1.6});
  svg(shape,'use',{href:'#veins'});
  svg(shape,'path',{d:'M-13 -21Q-140 -177 0 -319Q-117 -175 -13 -21',fill:'#fff0d4',opacity:.63});
  petals.push({el,angle,layer,i})
 }
});
const core=svg(bloom,'g',{});
svg(core,'circle',{r:47,fill:'#d9af5b'});
for(let i=0;i<54;i++){
 const a=i*tau/54,l=65+12*sin(i*9);
 svg(core,'path',{d:'M0 0 L'+l*cos(a)+' '+l*sin(a),stroke:'#e4a346','stroke-width':3});
 svg(core,'circle',{cx:l*cos(a),cy:l*sin(a),r:4,fill:'#ffe596'})
}
for(let i=0;i<19;i++)svg(core,'circle',{cx:cos(i*2.4)*Math.sqrt(i)*8,cy:sin(i*2.4)*Math.sqrt(i)*8,r:3,fill:'#80452e'});
let previous=-1;
function blossom(p){
 const fixed=short.matches||reduced.matches;
 p=fixed?1:clamp(p);
 if(p===previous)return;previous=p;
 const open=clamp((p-.25)/.33),side=ease((p-.58)/.22),show=ease((p-.8)/.18);
 for(const {el,angle,layer,i} of petals){
  const u=ease((open-layer*.135)/.72);
  el.setAttribute('transform','rotate('+mix(sin(i*19)*14,angle,u)+') scale('+mix(.68,1,u)+' '+mix(.81,1,u)+')')
 }
 core.setAttribute('transform','scale('+ease((open-.74)/.26)+')');
 if(fixed){lotus.style.transform='';copy.style.transform='';copy.style.opacity=1;return}
 const mobile=W<=768;
 const dy=(1-ease(p/.25))*(mobile ? .12:.32)*H-(mobile?side*(.5*H-79):0);
 const dx=mobile?0:-.49*W*side;
 const scale=mix(.84,1,open)*(1+side*(mobile?-.32:.14));
 lotus.style.transform='translate(-50%,-50%) translate3d('+dx+'px,'+dy+'px,0) scale('+scale+')';
 copy.style.opacity=show;
 copy.style.transform='translateY('+(1-show)*30+'px)'
}
// An unrolled river, sampled in world coordinates. Cache the detailed banks.
let W,H,dpr,span,target=0,pos=0,raf=0,then=0,stops=[],hover=null;
const tiles=new Map(),tileH=480;
function rng(seed){return ()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}}
function oval(g,x,y,rx,ry,color,a=0){
 g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,a,0,tau);g.fill()
}
function line(g,x,y,cx,cy,ex,ey,col,w=1){
 g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(cx,cy,ex,ey);g.stroke()
}
function river(y){
 const u=y/H;
 const center=.5+.16*cos(u*3.36-1.1)+.05*sin(6*u);
 const half=(W<=768 ? .235:.16)+.22*ease(u/3)+.12*ease((u-2.5)/1.2)+.55*ease((u-4.25)/.94);
 return [(center-half+.021*sin(19*u))*W,(center+half+.016*cos(21*u))*W]
}
function leaf(g,x,y,len,ang,color){
 g.save();g.translate(x,y);g.rotate(ang);g.scale(len,len);
 g.fillStyle=color;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(.19,-.32,.63,-.33,1,0);g.quadraticCurveTo(.49,.38,0,0);g.fill();
 line(g,0,0,.53,-.06,1,0,'#f3eaa570',.012);
 for(let k=1;k<7;k++){const v=k*.12;line(g,v,0,v+.14,-.08,v+.18,-.17*sin(v*3.14),'#e6eb9b55',.008)}
 g.restore()
}
function tile(index,front){
 const key=index+':'+front;
 if(tiles.has(key))return tiles.get(key);
 const c=document.createElement('canvas'),g=c.getContext('2d'),r=rng(420+index*127+front);
 const scale=Math.min(1.5,dpr),s=Math.min(1.3,W/980+.29),base=index*tileH;
 c.width=Math.ceil(W*scale);c.height=Math.ceil(tileH*scale);g.scale(scale,scale);
 const colors=['#1e492b','#729b34','#446b28','#285931','#a8c27a','#537b2e','#1f522d'];
 for(let side=0;side<2;side++){
  const sign=side?-1:1;
  if(!front){
   g.fillStyle='#143d29';g.beginPath();g.moveTo(side*W,-5);
   for(let y=-5;y<tileH+12;y+=5)g.lineTo(river(base+y)[side],y);
   g.lineTo(side*W,tileH+12);g.fill()
  }
  for(let j=Math.floor((base-120)/14);j<=(base+tileH+120)/14;j++){
   const world=j*14,y=world-base,edge=river(world)[side],rr=rng(997*j+side*271+front*911+150045);
   if(world>H*5.14)continue;
   const count=front?2:Math.ceil(Math.abs(side*W-edge)/(38*s))+1;
   for(let k=0;k<count;k++){
    const x=edge-sign*(k*38*s+rr()*31*s),a=y+(rr()-.5)*25;
    if(x< -90||x>W+90)continue;
    const radius=(18+rr()*36)*s;
    if(!front){
     oval(g,x,a,radius*1.2,radius,'#092d22');
     for(let h=0;h<13;h++){
      const f=rr()*tau,d=rr()*radius;
      oval(g,x+d*cos(f),a+d*sin(f),radius*(.21+.34*rr()),radius*.28,colors[Math.floor(rr()*7)],f)
     }
    }else{
     for(let h=0;h<7;h++)leaf(g,x,a,(22+rr()*56)*s,rr()*tau,colors[Math.floor(rr()*7)])
    }
   }
  }
 }
 if(!front)for(let i=0;i<320;i++)oval(g,r()*W,r()*tileH,r()*7+1,r()*9+1,'#e7e98c12');
 tiles.set(key,c);return c
}
function banks(offset,front){
 const start=Math.floor(offset/tileH);
 for(let n=start;n<=(offset+H)/tileH;n++){
  if(n*tileH>5.15*H)continue;
  ctx.drawImage(tile(n,front),0,Math.floor(n*tileH-offset),W,tileH+1)
 }
 for(const k of tiles.keys())if(Math.abs(parseInt(k)-start)>Math.ceil(H/tileH)+1)tiles.delete(k)
}
function reeds(scroll,t){
 const first=Math.floor(scroll/84);
 for(let n=first;n<(scroll+H+170)/84;n++){
  const y=n*84-scroll;if(n*84>H*3.85)continue;
  const r=rng(391*n+661);
  for(let side=0;side<2;side++){
   const dir=side?-1:1,edge=river(scroll+y)[side];
   for(let j=0;j<18;j++){
    const x=edge-dir*r()*76,h=(46+r()*87)*Math.min(1,W/720+.35);
    const end=x+dir*(r()*44+14)+sin(t*.84+n+j*.08)*10;
    line(ctx,x,y+22,x,y-h*.48,end,y-h,j%3?'#92ab54':'#e0ce7b',1.4);
    if(j%4===0){
     ctx.save();ctx.translate(end,y-h);ctx.rotate(.59*dir+.14*sin(t+n));
     for(let l=0;l<19;l++){
      const v=l*1.7;
      line(ctx,0,-v,3*dir,-v-6,dir*r()*6,-v-12,'#ebe8dcba',1.38)
     }
     ctx.restore()
    }
   }
  }
 }
}
function boat(x,y,a,k){
 ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(k,k);
 for(const d of [-1,1])for(let j=0;j<3;j++)line(ctx,7*d,-15,14*d,-55,(34+j*8)*d,-104,'#f1f0e659',1.1);
 const hull=new Path2D('M0 -55 Q-23 0 0 55 Q23 0 0 -55Z');
 ctx.fillStyle='#3b281e';ctx.fill(hull);ctx.lineWidth=2;ctx.strokeStyle='#d0a165';ctx.stroke(hull);
 for(let l=-32;l<=32;l+=7){const w=9-l*l/235;line(ctx,-w,l,0,l+1,w,l,'#926740',2)}
 ctx.fillStyle='#9e2822';ctx.fillRect(-10,-14,20,22);
 for(let l=-13;l<9;l+=5)line(ctx,-10,l,0,l-3,10,l,'#dfa760',1);
 line(ctx,-17,-7,0,8,22,27,'#dcad69',2);ctx.restore()
}
function fish(x,y,angle,k,t){
 ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(k,k);
 ctx.globalAlpha=.47;ctx.shadowColor='#061f31';ctx.shadowBlur=4;ctx.shadowOffsetY=7;
 oval(ctx,0,0,5,23,'#cfdce0');
 ctx.shadowBlur=0;ctx.shadowOffsetY=0;
 ctx.fillStyle='#94b8c2';ctx.beginPath();ctx.moveTo(0,-15);ctx.lineTo(-8+sin(t)*6,-30);ctx.lineTo(7+sin(t)*6,-30);ctx.fill();
 line(ctx,1,17,4,3,0,-17,'#214b56',2);ctx.restore()
}
function tint(a,b,p){return 'rgb('+a.map((v,i)=>Math.round(mix(v,b[i],clamp(p)))).join(',')+')'}
const palette=[[94,156,150],[33,75,86],[21,45,56],[14,48,69]];
let fishTarget=-1,pull=0;
function paint(t){
 const g=ctx,[work,about,exit,end]=stops;
 const phase=pos<about?2*pos/about:pos<exit?2:2+clamp((pos-exit)/Math.max(1,end-exit));
 const idx=Math.min(2,Math.floor(phase)),sea=ease(phase-2);
 const hue=tint(palette[idx],palette[idx+1],phase-idx);
 const scroll=H*(pos<work?pos/work:pos<about?1+2.58*(pos-work)/(about-work):pos<exit?3.58+.38*clamp((pos-about)/(exit-about)):3.96+1.35*sea);
 const dusk=Math.exp(-((phase-1.24)**2)/.23);
 document.documentElement.style.setProperty('--river',hue);
 document.documentElement.style.setProperty('--accent',tint([255,232,162],[255,203,163],dusk));
 const fill=g.createLinearGradient(0,0,W,H);
 fill.addColorStop(0,hue);fill.addColorStop(.59,tint([37,97,94],[21,45,56],ease(phase/2)));
 fill.addColorStop(1,tint([74,146,137],[21,73,101],clamp(phase)));
 g.fillStyle=fill;g.fillRect(0,0,W,H);
 if(dusk>.01){
  const light=g.createRadialGradient(W*.55,H*.29,0,W*.5,H*.32,W*.49);
  light.addColorStop(0,'rgba(223,156,82,'+.64*dusk+')');light.addColorStop(1,'rgba(223,156,82,0)');
  g.fillStyle=light;g.fillRect(0,0,W,H)
 }
 const positions=Array.from({length:6},(_,i)=>{
  const y=((i*.184+t*.017+1-scroll*.24/H)%1+1)%1*H;
  const [a,b]=river(y+scroll);
  return [mix(a,b,.5+.29*sin(t*.42+i*7.3)),y]
 });
 if(hover){
  const box=hover.getBoundingClientRect();hover.x=box.left+box.width*.5;hover.y=box.top+box.height*.5;
  if(fishTarget<0){const distances=positions.map(([x,y])=>Math.hypot(x-hover.x,y-hover.y));fishTarget=distances.indexOf(Math.min(...distances))}
 }
 pull=mix(pull,hover?1:0,.055);
 positions.forEach(([x,y],i)=>{
  const p=i===fishTarget&&hover?pull:0;
  fish(mix(x,hover?.x??x,p*.23),mix(y,hover?.y??y,p*.19),.48*sin(t*1.4+i)+p*.48,.55+.24*cos(i),t*5+i)
 });
 // Refracted light travels over the fish, below the boats.
 for(let i=0;i<105;i++){
  const y=(i*73+t*10+60000-scroll*.4)%H;
  const x=W*(.5+.46*sin(i*13.21)+.025*cos(i+t*.33));
  const d=10+22*(1+sin(i*.7));
  line(g,x,y,x+sin(t+i)*16,y+d,x+4,y+d*1.6,'rgba(221,249,218,'+(.05+.09*(1-sea))+')',i%7===0?2:.7);
  if(dusk>.04)line(g,W*.51+(x-W*.5)*.3,y,W*.52+(x-W*.5)*.3,y+sin(t+i)*6,W*.51+(x-W*.5)*.3+d,y,'rgba(252,192,113,'+dusk*.5+')',1.4)
 }
 for(let j=0;j<3;j++){
  const y=((.68+j*.37+t*.009-scroll*.12/H+1)%1)*H;
  const [a,b]=river(scroll+y),[c,d]=river(scroll+y+30),v=.36+.19*sin(t*.21+j*3);
  const x=mix(a,b,v);
  g.globalAlpha=(1-sea)*(1-.80*ease((phase-1.48)/.45));boat(x,y,-Math.atan2(mix(c,d,v)-x,30)*.72,Math.min(W/760,1.2)*(1-j*.14));g.globalAlpha=1
 }
 g.globalAlpha=(1-.46*ease((phase-1.4)/.6))*(1-sea);
 banks(scroll,0);banks(scroll*1.019,1);reeds(scroll*1.03,t);g.globalAlpha=1;
 if(phase<1.7){
  for(let i=0;i<47;i++){
   const x=W*(.51+.54*cos(5.7*i+t*.015)),y=(H*4-scroll*.36+91*i)%H,r=8+24*(1+sin(i*3));
   const sun=g.createRadialGradient(x,y,0,x,y,r);
   sun.addColorStop(0,'#f0f79b38');sun.addColorStop(1,'#a8c27a00');g.fillStyle=sun;g.fillRect(x-r,y-r,r*2,r*2)
  }
 }
 if(phase>1.4){
  g.globalAlpha=ease((phase-1.4)/.5)*(1-sea);
  for(let i=0;i<12;i++){
   const x=W*(.49+.47*sin(i*4.33)),y=(H*5+i*277-scroll*.71+4*sin(t+i))%H;
   g.save();g.translate(x,y);g.rotate(i*.86);g.scale(1,.84);
   const r=18+i%4*16;
   g.beginPath();g.moveTo(0,0);g.arc(0,0,r,.21,6.07);g.closePath();g.fillStyle='#2e4f33ac';g.fill();
   for(let k=.24;k<6;k+=.43)line(g,0,0,r*.62*cos(k+.12),r*.62*sin(k+.12),r*cos(k),r*sin(k),'#a8c27a40');
   g.restore()
  }
  g.globalAlpha=1
 }
 if(sea){
  g.globalAlpha=sea;
  for(let n=0;n<9;n++){
   const y=(n*H/9+t*12)%H;
   for(let j=0;j<7;j++){
    g.beginPath();
    for(let x=-8;x<W+12;x+=8){
     const height=y+17*sin(x*.009+t*.45+n)+8*cos(x*.023+n+t*.7)+j*4+sin(x*.065+j+t)*j;
     g.lineTo(x,height)
    }
    g.strokeStyle=j===0?'#cfe4ec85':'#4b8fa84a';g.lineWidth=j===0?2:1.4;g.stroke()
   }
  }
  g.globalAlpha=1
 }
}
function measure(){
 W=document.documentElement.clientWidth;H=innerHeight;
 dpr=Math.min(W>900?1.35:1.7,devicePixelRatio||1);
 canvas.width=W*dpr;canvas.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
 tiles.clear();previous=-1;
 span=Math.max(1,document.documentElement.scrollHeight-H);
 const start=pool.offsetTop,finish=start+Math.max(1,pool.offsetHeight-$('.stage').offsetHeight);
 stops=[$('#work').offsetTop,start,finish,span];
 target=pos=scrollY;
 schedule();
}
function frame(time){
 raf=0;
 const dt=Math.min(100,time-then);then=time;
 target=Math.min(span,Math.max(0,scrollY));
 pos=reduced.matches?target:mix(pos,target,1-Math.exp(-dt/68));
 const [work,start,finish]=stops;
 blossom((target-start)/(finish-start));
 for(const item of works){
  const offset=innerHeight*.5-(item.offsetTop+item.offsetHeight*.5-target);
  item.style.transform=reduced.matches?'none':'translate3d(0,'+Math.max(-22,Math.min(22,-offset*.048))+'px,0)';
 }
 paint(reduced.matches?0:time/1000);
 if(!reduced.matches&&!document.hidden)schedule()
}
function schedule(){if(!raf)raf=requestAnimationFrame(frame)}
for(const el of works){
 el.onpointerenter=el.onfocusin=()=>{hover=el;fishTarget=-1};
 el.onpointerleave=el.onfocusout=()=>{hover=null;fishTarget=-1}
}
function goAbout(instant){
 const [,start,finish]=stops;
 scrollTo({top:short.matches||reduced.matches?start-72:finish-3,behavior:instant||reduced.matches?'instant':'smooth'})
}
$('a[href="#about"]').addEventListener('click',e=>{
 e.preventDefault();history.pushState(null,'','#about');goAbout(false)
});
function goHash(instant){
 if(location.hash==='#about')goAbout(instant);
 if(location.hash==='#process')$('#process').open=true;
}
addEventListener('hashchange',()=>goHash(false));
addEventListener('scroll',schedule,{passive:true});
addEventListener('resize',measure);
document.addEventListener('visibilitychange',schedule);
reduced.addEventListener('change',measure);
new ResizeObserver(measure).observe(document.body);
measure();
document.fonts.ready.then(()=>{measure();if(!scrollY||location.hash==='#about')goHash(true)});
})();
