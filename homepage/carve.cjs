// Generate resolution-independent block-print plates. Not shipped as runtime code.
let seed=2211
function r(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
const {sin,cos,PI}=Math, n=x=>Math.round(x*10)/10, pt=(x,y)=>n(x)+' '+n(y), pick=a=>a[Math.floor(r()*a.length)]
let s='',P='#f0ede2',A='#c98c4e',D='#082934',Y='#c6c353',G='#092918',B='#9fb6ba'
const path=(d,f)=>s+='<path fill="'+f+'" d="'+d+'"/>',line=(d,c,w=1)=>s+='<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>',group=(x=0,y=0,a=0,k=1,v=k)=>s+='<g transform="translate('+pt(x,y)+') rotate('+n(a)+') scale('+pt(k,v)+')">',end=()=>s+='</g>',use=(id,x,y,a=0,k=1,v=k)=>{group(x,y,a,k,v);s+='<use href="#'+id+'"/>';end()},symbol=(id,fn)=>{s+='<g id="'+id+'">';fn();end()},oval=(x,y,rx,ry,f)=>s+='<ellipse cx="'+n(x)+'" cy="'+n(y)+'" rx="'+n(rx)+'" ry="'+n(ry)+'" fill="'+f+'"/>'
function cut(x,y,cx,cy,u,v,w,f){
 const l=Math.hypot(v-y,u-x)||1,dx=(v-y)*w/l,dy=(x-u)*w/l
 path('M'+pt(x,y)+'Q'+pt(cx+dx,cy+dy)+' '+pt(u,v)+'Q'+pt(cx-dx,cy-dy)+' '+pt(x,y),f)
}
function defs(){
s+='<defs>'
for(let j=0;j<7;j++)symbol('grass'+j,()=>{
 const ink=[Y,'#6a8d3b','#4e7a38','#e0dbac','#b84f6f','#1e492b','#b9a044'][j]
 for(let i=0;i<15;i++){
 const l=42+50*sin(i*.2)+24*r()
 const x=i*5.3
 cut(x,0,x+9+10*r(),-l*.69,x+42+24*r(),-l,1.6+r()*4.9,ink)
 }
})
symbol('reed',()=>{
 for(let i=-2;i<=2;i++){
 group(i*8,0,i*12,.75+r()*.5)
 cut(0,0,-5,-57,4,-125,2,Y)
 for(let j=0;j<21;j++){const k=j%2?1:-1;cut(2,-87-j*2,k*9,-98-j*2,k*(9-j*.4),-107-j*2-r()*9,1.6,P)}
 end()
 }
})
symbol('boat',()=>{
 for(let a of [-1,1]){group(0,0,0,a,1);cut(8,22,17,58,51,96,1.7,'#d8cc92');cut(12,30,22,59,37,71,1,P);end()}
 path('M0 -61 Q-31 -1 0 62 Q30 2 0 -61','#ea542c')
 path('M0 -53 Q-23 2 0 53 Q23 -1 0 -53','#411b12')
 for(let i=-35;i<=35;i+=7)cut(-9+i*i*.004,i,0,i-2,9-i*i*.004,i+1,1.7,A)
 path('M-14 -15Q0 -23 14 -15L14 12Q0 8 -14 14Z','#d6361b')
 line('M-29 30L23 0',P,2)
})
symbol('pad',()=>{
 path('M0 0L-88 -32C-116 41 -54 98 23 84S131 -30 55 -75 Q-6 -111 -75 -55Z','#2e4f33')
 for(let i=0;i<32;i++){
 const a=3.84+i*5.86/32,l=82+r()*10
 cut(0,0,l*.47*cos(a+.25),l*.47*sin(a+.25),l*cos(a),l*.92*sin(a),1+r()*2,i%4?'#84933b':'#c0b347')
 }
 for(let i=0;i<11;i++)cut(-73+i*6,-55-i*2,-16,-113+i*4,59+i*2,-73+i*4,.6+r()*2,'#b4ad46')
})
symbol('petal',()=>{
 path('M0 0C-63 -43 -73 -113 -7 -198C-1 -155 59 -131 48 -75Q43 -30 0 0','#e89db2')
 path('M0 0Q-82 -84 -7 -198Q-96 -99 0 0 M0 0 Q63 -91 11 -156Q86 -69 0 0','#6d1f3e')
 for(let i=-12;i<=12;i++){
 let a=i/12
 cut(a*13,-9-r()*37,85*a-10,-100,-6+a*18,-186+Math.abs(a)*38+r()*12,.8+2*r(),i%3?'#b84f6f':'#80213e')
 }
 for(let i=0;i<8;i++)cut(-4,-178+i*6,24+i*3,-127,44-i,-93,1.7,'#ffe0ca')
 path('M0 0 Q-34 -35 -39 -88 Q-20 -57 -20 -78L-6 -35L6 -85L8 -29L32 -63Q27 -13 0 0','#922740')
})
symbol('lotus',()=>{
 for(let j=0;j<3;j++){
 let num=11-j*2
 for(let i=0;i<num;i++){
 const k=(1-j*.24)*(.91+r()*.18)
 use('petal',0,0,360*i/num+17*j+r()*7,k,k)
 }
 }
 oval(0,0,39,36,'#7c2032')
 for(let i=0;i<48;i++){group(0,0,i*7.5);cut(0,0,4,-28,0,-51,2.6,'#eabb68');oval(0,-38-r()*16,2,4,'#ffe3a6');end()}
 oval(0,0,23,23,'#d79842')
 for(let i=0;i<18;i++)oval(4.3*Math.sqrt(i)*cos(i*2.4),4.3*Math.sqrt(i)*sin(i*2.4),2,2,'#643526')
})
symbol('bud',()=>{use('petal',0,0,-14,.45);use('petal',0,0,10,.42);path('M0 5Q-25 -4 -26 -58L-7 -20L2 -43L8 -21L18 -48Q20 -10 0 5','#739245')})
symbol('rings',()=>{
 for(let i=0;i<26;i++){
 const a=r()*6.28,b=a+.3+r()*.95,k=142+61*r()
 cut(k*cos(a),k*sin(a),k*cos((a+b)/2)/cos((b-a)/2),k*sin((a+b)/2)/cos((b-a)/2),k*cos(b),k*sin(b),.65+r()*1.6,i%4?'#508082':'#e6dba5')
 }
})
for(let h=0;h<2;h++)symbol('fish'+h,()=>{
 const ink=h?A:P,shade=h?'#87482d':'#74959e'
 for(let side of [-1,1]){
 group(0,0,0,side,1)
 path('M9 10 Q44 28 39 -10 Q27 3 16 -5 M10 -32 Q26 -30 27 -52L10 -43Z',shade)
 for(let i=0;i<6;i++)cut(12,8-i*2,30,10-i*2,39,-8+i*3,1,ink)
 end()
 }
 path('M0 -64Q-14 -81 -30 -84Q-22 -59 -3 -56C-8 -16 -41 18 0 72C34 49 21 15 11 -11Q-1 -38 3 -57 Q24 -55 29 -86Q11 -80 0 -64Z',ink)
 cut(0,-59,-12,25,4,67,7,shade)
 for(let j=-1;j<=1;j+=2){
 group(0,0,0,j,1)
 for(let i=0;i<6;i++)cut(0,-62,i*3+5,-63,27,-83+i*3,1.4,D)
 for(let i=0;i<17;i++){
 const y=-42+i*4.7,w=5+13*sin(i*.118)
 cut(1,y+12,w*.8,y+8,w,y,1.6,i%2?D:shade)
 }
 cut(1,45,17,39,19,30,3,D);oval(12,50,3.7,4,D);oval(11,51,1,1,P)
 end()
 }
})
 // Connected masses of foliage, with cuts following each crown.
 for(let j=0;j<3;j++)symbol('grove'+j,()=>{
  const green=['#17442f','#235737','#32653b'][j]
  const light=['#32633b','#4e7a38','#779347'][j]
  path('M-80 12 Q-92 -31 -47 -44 Q-23 -83 20 -54 Q52 -61 60 -24 Q95 6 52 31 Q39 70 -1 49 Q-51 73 -59 32Z',green)
  for(let i=0;i<15;i++){
   const a=i*.41, l=42+r()*26
   cut(7*cos(a),5*sin(a),l*.6*cos(a+.34),l*.52*sin(a+.34),l*cos(a),l*.77*sin(a),2+5*r(),i%3?light:'#143e2e')
  }
 })
s+='</defs>'
}
const fs=require('fs')
function print(m,t=false){
 seed=1652;s=''
 const W=m?390:1440,k=m?.39:1
 const [hero,about,work,process,sea]=m&&t?[485,450,920,638,385]:m?[646,790,1430,940,560]:t?[930,840,1350,940,720]:[790,660,1030,660,575]
 const H=hero+about+work+process+sea,F=hero+about,T=F+work,O=T+process
 const L=m?[278,219,245,306,349,371,374,336,15]:[688,712,746,789,826,799,684,456,37]
 const R=m?[391,350,365,424,407,498,450,389,374]:[990,950,993,1066,1121,1133,1140,1240,1405]
 function bank(j,y){
  let a=j?R:L,u=y/hero*8,i=Math.floor(u),x
  if(i<8){
   const v=u-i,p=a[Math.max(i-1,0)],q=a[i],b=a[i+1],c=i===7?q:a[i+2]
   x=q+.5*v*((b-p)+v*((2*p-5*q+4*b-c)+v*(-p+3*q-3*b+c)))
  }
  else x=(j?W:0)+(j?-1:1)*k*(31+15*sin((y-hero)/(k*176)))
  if(y>O-200*k)x+=(j?1:-1)*((y-O+200*k)/(460*k))**2*340*k
  return x
 }
 s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMin meet">'
 defs()
 for(let j=0;j<2;j++){
  const sign=j?-1:1
  function contour(a,b,offset){
   let d='M'+pt(bank(j,a)+offset,a)
   for(let y=a+7;y<b;y+=7)d+='L'+pt(bank(j,y)+offset+r()*1.3,y)
   return d+'L'+pt(bank(j,b)+offset,b)
  }
  for(const [offset,color] of [[0,'#416e44'],[10,'#1e492b'],[43,'#133c2b'],[92,'#082c20']]){
   path(contour(0,O+320*k,-offset*k*sign)+'H'+(j?W+15:-15)+'V0Z',color)
  }
  for(let a=0;a<O+100*k;a+=k*152){
   line(contour(a,a+(91+r()*100)*k,sign*k*(8+r()*12)),a<hero?'#7bafa0':'#386466',n(k*1.8))
   if(a>hero+60*k && a<T-150*k && r()>.55)
    use('grass5',bank(j,a),a,-22*sign,sign*k*.4,k*.4)
  }
  for(let layer=0;layer<2;layer++){
   for(let a=0;a<hero*.99;a+=k*(55+r()*35)){
    const size=k*(layer?.57:.84)*(.84+r()*.31)
    const x=bank(j,a)-sign*k*(layer?18:65)
    if((!j && a>hero*.79) || (j && a<hero*.13))continue
    if(!j && (m ? x<192 && a<180 : x<682 && a<hero*.76))continue
    use('grove'+(layer?pick([1,1,2]):0),x,a,r()*60,size)
   }
  }
  if(!j && !m){
   for(let i=0;i<14;i++){
    const y=hero*(.803+i*.012)
    use('grove'+(i%3===0?1:0),bank(0,y),y-11,i*23,.52)
   }
  }
  for(let a=T-55*k;a<O-35*k;a+=k*187){
    use('grass2',bank(j,a)-sign*26*k,a,-25*sign,sign*k*.64,k*.64)
  }
 }
 const rush=m?'M335 -20 C167 155 454 233 400 517 Q383 609 227 649':'M887 -40 C648 266 1387 420 669 720 Q612 759 522 789'
 for(let i=0;i<5;i++){
  group(k*(i-2)*12,r()*25-12,0,1,t?m?.75:1.18:1)
  s+='<path d="'+rush+'" fill="none" stroke="'+(i===2?'#d3d8a5':'#84b8ab')+'" stroke-width="'+n(.8+r()*1.3)+'" stroke-dasharray="'+n(r()*133+32)+' '+n(r()*140+85)+'"/>'
  end()
 }
 use('boat',m?347:920,hero*.32,-30,m?.48:1.04)
 const ax=m?88:336,ay=hero+(m?45:245)
 for(let i=0;i<2;i++){
  const x=ax+(i?48:-32)*k
  line('M'+pt(x,ay)+'C'+pt(m?-31:x+146*k,ay+315*k)+' '+pt(m?11:k*56,F-154*k)+' '+pt(m?16:114*k,F+52*k),'#326369',n(k*2))
 }
 if(!m){
  for(const [x,y,b] of [[186,115,1.24],[122,349,.78],[365,454,1.06],[517,77,.61]])
   use('pad',x,hero+y,r()*360,b)
  use('bud',532,hero+122,18,.86)
 }else{
  use('pad',51,hero+14,35,.66);use('pad',137,hero+56,76,.65)
 }
 use('rings',ax,ay,23,1.45*k)
 use('lotus',ax,ay,-6,m?.39:1.02)
 // Small shoals separated by open water. Alternating margins on phones.
 const school=m?[
  [364,.01,5,.5],[25,.22,-5,.5],[26,.30,6,.39],
  [364,.52,2,.51],[365,.61,-6,.41],[24,.86,-5,.51]
 ]:[
  [681,.02,-14,.86],[756,.115,-21,.58],[716,.243,12,1],
  [659,.393,17,.66],[749,.469,-10,.92],[694,.59,-16,.56],
  [753,.70,16,.81],[695,.836,9,.95],[1070,.79,48,.94],[965,.872,63,.66]
 ]
 school.forEach(([x,p,a,size],i)=>use('fish'+(i===(m?3:4)?1:0),x,F+work*p,a,size))

 function spit(x,y,len,w,ang){
 group(x,y,ang)
 path('M0 0Q'+pt(w,-len*.28)+' '+pt(w*.45,-len*.65)+'L0 '+(-len)+'Q'+pt(-w,-len*.45)+' 0 0','#684933')
 for(let i=-5;i<=6;i++){
  let d=i*w*.12
  cut(d*.2,-r()*len*.27,d*1.17,-len*.43,d*.15,-len*(.78+r()*.19),w*.16,pick([A,'#d4a463','#9d693d','#e2bd7d']))
 }
 for(let i=0;i<2;i++)use('grass'+pick([2,5]),-w*.35,-len*(.24+r()*.39),-19,w/119)
 use('reed',0,-len*.35,-12,w/100)
 end()
 }
 if(!m){
 spit(698,T+process*.5,process*.56,77,-7);spit(744,T+process*.91,process*.44,59,12)
 
 }else for(let i=0;i<3;i++)spit(i%2?388:3,T+135+i*(process-100)/3,165,25,i%2?-6:3)
 // Keep the approved ocean and its incoming currents deterministic.
 seed=m?(t?384160507:2954910352):(t?4108252012:810377165)
 for(let i=-12;i<=12;i++){
 const sign=i>0?1:-1,x=m?(i>0?W:0):720
 const y=O+(r()-.5)*100*k,f=m?x-sign*14:720+i*11,start=T-90*k+r()*242*k
 const d='M'+pt(f,start)+'C'+pt(f-sign*64*k,T+254*k)+' '+pt(f+sign*67*k,y-230*k)+' '+pt(f,y-89*k)+' Q'+pt(f-sign*32*k,y+55*k)+' '+pt(x+sign*W*(.55+.04*Math.abs(i)),y+(138+11*Math.abs(i))*k)
 const branch='<path fill="none" d="'+d+'" stroke="'+pick(['#6c9b9e','#659ba1','#a59168','#4b8fa8'])+'" stroke-width="'+n(.5+r()*1.45)+'" stroke-dasharray="87 29 194 74"/>'
 if(i%2===0)s+=branch
 }
 // One open expanse. Long broken ridges run across the mouth of the river.
 const z=m?.58:1
 for(let i=0;i<4;i++){
  const water=['#185173','#246783','#1b5574','#113e59'][i]
  const ridge=x=>{
   const u=x/W
   const shelf=m?8:65
   return H-z*(78-24*i+12*sin(u*9+1.7*i)+7*sin(u*19+i)+shelf*(1-u)**4+19*u*u)
  }
  s+='<g class="swell">'
  let d='M-60 '+n(ridge(-60))
  for(let x=-56;x<W+65;x+=4)d+='L'+pt(x,ridge(x)+r()*z*2)
  path(d+'V'+(H+48)+'H-60Z',water)
  for(let l=0;l<5;l++){
   for(let x=-52;x<W+55;){
    const len=z*(26+134*r()), y=z*(l*5.5+r()*5)
    cut(x,ridge(x)+y,x+len*.5,ridge(x+len*.5)+y+z*(r()*6-5),x+len,ridge(x+len)+y,z*(1.5+4*r()),pick(l<2?['#83bac8','#cfe4ec','#a6cdd5']:['#4485a0','#306887','#73a7b8']))
    x+=len+z*(r()*26-14)
   }
  }
  for(let j=0;j<(m?5:9);j++){
   const a=W*r()
   for(let q=0;q<20;q++){
    const x=a+z*r()*65
    oval(x,ridge(x)-z*r()*r()*10,z*(.5+r()*2.4),z*(.5+r()*1.4),'#cfe4ec')
   }
  }
  end()
 }
 s+='</svg>'
 const file=m&&t?'compact':m?'phone':t?'tablet':'wide'
 fs.writeFileSync('public/assets/'+file+'.svg',s)
 console.log(file,H,s.length)
}
print(false);print(false,true);print(true);print(true,true)
