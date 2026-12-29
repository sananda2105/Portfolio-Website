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
 // One floodplain, cut by a widening trunk and smaller tidal channels.
 // The same artwork tucks into the margin of the heading on narrow screens.
 const ratio=m?(t?.144:.176):process/790
 group('delta',m?358:720,T+(m?(t?-18:-16):0),ratio,m?28:0)
 const water='#033a50', moss='#90a744', reed='#527f40', sand='#e4a34c'
 const shore='M890 -105 C619 -138 524 -75 385 9 C278 73 149 4 45 58 C-75 119 -128 203 -90 328 C-57 438 -144 462 -113 570 C-95 635 -126 700 -160 743 Q-135 742 -108 717 C-79 734 -92 765 -69 776 C-17 779 -26 741 3 749 Q54 800 84 765 Q111 721 154 732 C138 645 92 606 118 518 C139 412 31 393 59 296 C99 164 301 273 425 208 C567 133 745 258 890 155Z'
 s+='<defs><clipPath id="estuary"><path d="'+shore+'"/></clipPath></defs>'
 path(shore,moss)
 s+='<g clip-path="url(#estuary)">'
 path('M848 -56 C488 -114 527 128 244 121 S-94 190 -15 398 Q37 516 -102 552 L-70 809 H330 L350 302 L900 218Z',reed)
 path('M525 37 C426 92 385 169 238 155 Q379 188 525 37 M-7 406 Q-58 516 -180 514 L-166 405Z','#b6bd48')
 path('M-190 731 Q-50 668 -90 552 C-31 624 4 594 77 541 Q64 646 164 640 L205 816 H-190Z',sand)
 path('M-112 722 Q-52 689 -59 628 Q-27 647 6 614 Q2 681 -28 729Z M34 714 Q90 624 54 586 Q122 622 135 689Z',moss)
 end()
 // The channel widens towards the sea. The forks share their upstream endpoints.
 path('M890 -55 C629 -105 517 58 402 86 C280 116 194 53 73 124 C-24 181 -50 233 -23 321 C19 457 -112 465 -63 608 Q-38 695 -155 790 L-76 820 C28 672 -35 675 -24 564 C-16 482 67 436 12 313 C-34 209 74 108 228 125 C410 146 439 113 540 54 Q705 -43 890 -12Z',water)
 path('M378 91 C257 137 283 185 127 178 Q54 180 -11 249 L-5 292 Q59 187 147 199 C270 216 312 107 378 103Z',water)
 path('M-8 345 C-35 425 -107 425 -152 507 L-139 562 C-92 423 -21 457 7 390Z',water)
 path('M3 429 C18 521 111 485 71 613 Q52 679 184 763 L210 721 C69 649 116 617 115 546 C114 467 44 495 17 395Z',water)
 path('M-26 519 C-62 650 66 591 -17 812 L63 811 C106 621 -36 610 -9 506Z',water)
 path('M-58 574 Q-81 634 -156 650 L-155 672 Q-71 644 -44 599Z M-6 598 Q30 555 85 536 L91 548 Q44 561 9 625Z M26 665 Q95 700 94 793 L122 789 Q122 711 30 649Z',water)
 // A few drifting reflections on the main watercourse.
 const route='M802 -43 C577 -48 526 95 353 104 S201 81 91 128 C-8 172 -32 247 -6 318 C38 446 -74 491 -44 591 Q-19 693 -114 784'
 s+='<path class="current" d="'+route+'" fill="none" stroke="#73b2b4" stroke-linecap="round" stroke-width="3.6" stroke-dasharray="45 300 16 192"/>'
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
