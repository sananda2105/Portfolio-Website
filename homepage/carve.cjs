// Generate resolution-independent block-print plates. Not shipped as runtime code.
let seed=2211
function r(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
const {sin,cos,PI}=Math, n=x=>Math.round(x*10)/10, pt=(x,y)=>n(x)+' '+n(y), pick=a=>a[Math.floor(r()*a.length)]
let s=""
const path=(d,f)=>s+='<path fill="'+f+'" d="'+d+'"/>', end=()=>s+='</g>', oval=(x,y,rx,ry,f)=>s+='<ellipse cx="'+n(x)+'" cy="'+n(y)+'" rx="'+n(rx)+'" ry="'+n(ry)+'" fill="'+f+'"/>'
function cut(x,y,cx,cy,u,v,w,f){
 const l=Math.hypot(v-y,u-x)||1,dx=(v-y)*w/l,dy=(x-u)*w/l
 path('M'+pt(x,y)+'Q'+pt(cx+dx,cy+dy)+' '+pt(u,v)+'Q'+pt(cx-dx,cy-dy)+' '+pt(x,y),f)
}
const fs = require('fs')
function print(m,t=false){
 const file=m?(t?'compact':'phone'):(t?'tablet':'wide')
 const W=m?390:1440
 const [hero,about,work,process,sea]={
  wide:[1070,835,1140,790,615],tablet:[1110,930,1260,940,740],
  phone:[603,892,1440,995,560],compact:[489,543,960,684,410]
 }[file]
 const F=hero+about,T=F+work,O=T+process,H=O+sea
 const group=(name,x,y,k=1,a=0)=>s+='<g class="'+name+'" transform="translate('+pt(x,y)+') rotate('+a+') scale('+k+')">'
 s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMin meet">'
 // The blue field is the unprinted space between the two banks.
 const left=m?'M0 0H258C263 97 440 206 325 399C287 464 273 540 185 565C120 584 59 573 0 606Z':
 'M0 0H793C776 215 1332 379 1021 650C936 724 784 731 686 848C508 1060 217 986 0 1101Z'
 const right=m?'M293 0H390V560C327 528 350 475 373 413C448 207 314 129 293 0':
 'M892 0H1440V1064C1194 946 1201 877 1300 739C1554 387 965 237 892 0'
 const bar=m?'M345 200Q389 310 302 438Q406 323 345 200':
 'M1010 315C1189 515 1100 606 899 715C1114 637 1267 536 1010 315'
 s+='<g transform="scale(1 '+(hero/(m?603:1070))+')">'
 for(const [d,color] of [[right,'#103b21'],[left,'#c4c342'],[bar,'#efb95b']]){
  s+='<g class="bank" transform="translate(-9 -6) scale(1.014 1.012)">'
  path(d,color);end()
 }
 end()
 group('skiff',m?347:994,hero*(m?.689:.808),m?.49:1,m?26:31)
 s+='<g class="boat">'
 for(const side of [-1,1]){
   cut(side*7,19,side*13,62,side*27,117,2.6,'#4b8390')
   cut(side*9,14,side*21,57,side*34,94,1.3,'#63949a')
 }
 path('M0 -58 Q-24 0 0 58 Q24 0 0 -58','#ff561d')
 path('M0 -39 Q-16 -1 0 39 Q16 -1 0 -39','#5b1d0c')
 for(const y of [-21,-6,10,24])path('M-9 '+y+'h18v3h-18Z','#ff6523')
 end();end()
 // Overlapping translucent inks keep the folds of the flower graphic.
 group('pool',m?335:1332,hero+(m?24:405),m?.225:1)
 s+='<g class="lotus" style="isolation:isolate">'
 const colors=['#ffa5a1','#f88195','#ed486d','#ff969c','#ee6981','#fb99aa','#ff778a','#ffb5ab']
 colors.forEach((ink,i)=>{
  group('axis',0,0,1,-144+i*45)
  s+='<g class="petal" style="mix-blend-mode:multiply">'
  path('M0 0C-230 -101 -269 -420 0 -662 C264 -404 222 -106 0 0',ink)
  end();end()
 })
 oval(0,0,171,171,'#efa72c')
 end();end()
 // One abstract hilsa in the outer margin of the project index.
 group('school',m?369:1340,F+(m?72:653),m?.18:.8,-6)
 s+='<g class="fish">'
 path('M0 -278Q-144 -346 -217 -543Q-34 -480 0 -360Q57 -510 208 -537Q134 -343 0 -278','#ef9948')
 path('M0 -335Q-416 24 0 427Q398 24 0 -335','#f9e9c6')
 path('M0 -335Q-18 11 0 427Q397 24 0 -335','#8ebcbb')
 path('M-28 104 Q-93 13 -264 -10 Q-194 122 -28 104','#f07758')
 oval(-60,257,23,23,'#073c50')
 end();end()
 // Sparse distributaries between the columns fan out at the mouth.
 group('delta',m?391:720,T)
 for(const sign of [-1,1]){
   if(m && sign===1)continue
   s+='<g transform="scale('+sign+' 1)">'
   const h=process
   const island=m?30:96
   path('M0 0 Q'+pt(island*1.6,h*.27)+' '+pt(island*.55,h*.49)+' Q'+pt(island*.16,h*.67)+' '+pt(island*1.18,h*.91)+' Q'+pt(-island*.16,h*.65)+' '+pt(island*.32,h*.44)+' Q'+pt(island*.66,h*.25)+' 0 0',sign===1?'#dc9942':'#77964d')
   if(!m)for(let i=0;i<4;i++){
    const x=i*18+42
    const d='M'+pt(x,-45)+' Q'+pt(x+104,h*.26)+' '+pt(x,h*.55)+' Q'+pt(x-68,h*1.025)+' '+pt(845,h+60+i*23)
    s+='<path d="'+d+'" fill="none" stroke="#62989e" stroke-width="1.6" stroke-dasharray="157 43 102 65"/>'
   }
   end()
 }
 end()
 seed=m?(t?2240609471:4007656100):(t?1272765760:1591097521)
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
 fs.writeFileSync('public/assets/'+file+'.svg',s)
 console.log(file,H,s.length)
}
print(false);print(false,true);print(true);print(true,true)
