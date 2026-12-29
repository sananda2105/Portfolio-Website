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
s+='</defs>'
}
const fs=require('fs')
function print(m,t=false){
 seed=1652;s=''
 const W=m?390:1440,k=m?.39:1
 const [hero,about,work,process,sea]=m&&t?[485,450,920,638,385]:m?[646,790,1430,940,560]:t?[930,840,1350,940,720]:[790,660,1030,660,575]
 const H=hero+about+work+process+sea,F=hero+about,T=F+work,O=T+process
 const L=m?[305,195,225,319,366,386,390,339,15]:[652,747,795,764,803,864,733,470,37]
 const R=m?[391,350,365,424,407,498,450,389,374]:[983,942,994,1066,1114,1215,1075,1266,1405]
 function bank(j,y){
  let a=j?R:L,u=y/hero*8,i=Math.floor(u),x
  if(i<8)x=a[i]+(a[i+1]-a[i])*(1-cos(PI*(u-i)))*.5
  else x=(j?W:0)+(j?-1:1)*k*(35+16*sin((y-hero)/(k*91))+8*sin((y-hero)/(k*32)))
  if(y>O-200*k)x+=(j?1:-1)*((y-O+200*k)/(460*k))**2*340*k
  return x
 }
 s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMin meet">'
 defs()
 for(let j=0;j<2;j++){
  const sign=j?-1:1
  function contour(a,b,offset){
   let d='M'+pt(bank(j,a)+offset,a)
   for(let y=a+7;y<b;y+=7)d+='L'+pt(bank(j,y)+offset+r()*1.6,y)
   return d+'L'+pt(bank(j,b)+offset,b)
  }
  path(contour(0,O+320*k,0)+'H'+(j?W+15:-15)+'V0Z','#082c20')
  for(let a=0;a<O+160*k;a+=k*68){
   let x=bank(j,a),dark=a>hero+110*k&&a<T
   for(let l=0;l<2;l++)line(contour(a,a+(75+r()*123)*k,k*sign*(2+r()*28)),pick(['#317275','#32676b','#5c9692','#538984']),n(.6+r()*1.3))
   const scale=k*(dark?.46:1)
   for(let l=0;l<(dark?1:4);l++){
    const q=pick(dark?[2,5,5]:[0,1,1,2,3,5,0,2,4]),f=scale*(.5+r()*.74)
    use('grass'+q,x-sign*(l*30*k)+sign*8*k,a+r()*50*k+(!m&&!j&&a>hero*.84&&a<hero?49:0),-22*sign,sign*f,f)
   }
   if(a>T-125*k&&r()>.56)use('reed',x,a,-sign*12,k*.97)
  }
 }
 const rush=m?'M345 -20 C168 161 458 246 387 536 S127 598 35 776':'M913 -40 C634 319 1455 494 621 709 S128 942 74 1113'
 for(let i=0;i<15;i++){
  group(k*(i-8)*7,r()*38-12,0,1,t?m?.75:1.18:1)
  s+='<path d="'+rush+'" fill="none" stroke="'+pick(['#aed5bb','#83bfb1','#dfd88e','#387276'])+'" stroke-width="'+n(.5+r()*1.6)+'" stroke-dasharray="'+n(r()*146+12)+' '+n(r()*210+35)+'"/>'
  end()
 }
 if(!m)for(let i=0;i<16;i++)use('grass'+pick([0,1,1,2,3,5]),40*i,hero+22-i*3,39,.83)
 use('boat',m?351:944,hero*.32,-30,m?.48:.94)
 const ax=m?88:336,ay=hero+(m?45:245)
 for(let i=0;i<9;i++){
  const x=ax+(r()-.5)*k*400
  line('M'+pt(x,ay)+'C'+pt(m?-31:x+146*k,ay+315*k)+' '+pt(m?11:k*56,F-154*k)+' '+pt(m?16:186*k,F+95*k),'#367474',n(k*(1+r()*3)))
 }
 if(!m){
 for(const [x,y,b] of [[275,-5,1.1],[107,90,.84],[545,41,.82],[150,382,1.35],[471,470,1.04],[276,512,.73],[101,590,.5],[1375,49,.62]]){
  use('rings',x,hero+y,r()*360,b*.83);use('pad',x,hero+y,r()*360,b)
 }
 use('bud',590,hero+225,23,1.18);use('bud',98,hero+291,-22,.95)
 use('lotus',545,hero+22,14,.38)
 }else{
 use('pad',32,hero-16,35,.66);use('pad',137,hero+56,76,.65)
 use('bud',171,hero+39,13,.6)
 use('pad',379,F-57,96,.62);use('bud',345,F-46,-20,.49)
 }
 use('rings',ax,ay,23,1.45*k)
 use('lotus',ax,ay,-6,m?.39:1.02)
 for(let j=0;j<(m?6:9);j++){
 const y=F-68*k+(work+20*k)*j/(m?6:9)
 const x=m?(j%2?26:W-28):W*.5+33*sin((y-F)*.012)
 for(let q=0;q<(m?2:3);q++){
 let px=x+(q-1)*(m?9:49),py=y+q*(m?54:31)
 let a=m?8*sin(j):cos(j*1.45)*21+q*5-5,f=m?.36:(q===1?.69:.37)
 use('fish'+(j%4===1&&q===0?1:0),px,py,a,f)
 for(let l=0;l<4;l++){
 const d=(l%2?1:-1)*(28+l*7)*f
 cut(px+d,py-117*f,px+d*2,py,px+d,py+76*f,.6+r(),l===2?'#6e9292':'#395d66')
 }
 }
 }
 if(!m)for(let i=0;i<7;i++)use('fish'+(i%5===0?1:0),891+i*54,T-200+sin(i*.82)*60,46-i*6,.48+.32*r())

 function spit(x,y,len,w,ang){
 group(x,y,ang)
 path('M0 0Q'+pt(w,-len*.28)+' '+pt(w*.45,-len*.65)+'L0 '+(-len)+'Q'+pt(-w,-len*.45)+' 0 0','#684933')
 for(let i=-6;i<=8;i++){
  let d=i*w*.115
  cut(d*.2,-r()*len*.27,d*1.17,-len*.43,d*.15,-len*(.78+r()*.19),w*.092,pick([A,'#d4a463','#9d693d','#e2bd7d']))
 }
 for(let i=0;i<5;i++)use('grass'+pick([0,1,2,5]),-w*.35,-len*(.24+r()*.39),-19,w/119)
 use('reed',0,-len*.35,-12,w/78)
 end()
 }
 if(!m){
 spit(696,T+274,299,74,-6);spit(762,T+470,238,60,-14);spit(684,T+626,247,52,10)
 spit(1346,T+185,342,65,13);spit(81,T+368,354,58,4)
 }else for(let i=0;i<5;i++)spit(i%2?388:3,T+145+i*(process-90)/5,170,29,i%2?-6:3)
 for(let i=-12;i<=12;i++){
 const sign=i>0?1:-1,x=m?(i>0?W:0):720
 const y=O+(r()-.5)*100*k,f=m?x-sign*14:720+i*11,start=T-90*k+r()*242*k
 const d='M'+pt(f,start)+'C'+pt(f-sign*64*k,T+254*k)+' '+pt(f+sign*67*k,y-230*k)+' '+pt(f,y-89*k)+' Q'+pt(f-sign*32*k,y+55*k)+' '+pt(x+sign*W*(.55+.04*Math.abs(i)),y+(138+11*Math.abs(i))*k)
 s+='<path fill="none" d="'+d+'" stroke="'+pick(['#6c9b9e','#659ba1','#a59168','#4b8fa8'])+'" stroke-width="'+n(.5+r()*1.45)+'" stroke-dasharray="87 29 194 74"/>'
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
