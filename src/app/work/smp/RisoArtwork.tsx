type Motif = 'bloom' | 'cycle' | 'roots' | 'question' | 'weave' | 'poster' | 'care' | 'fold' | 'shift' | 'dignity';

const ink = '#1a1a1a';
const red = '#cf2726';
const blush = '#e8c8b8';
const muted = '#a45857';
const paper = '#fefefe';
const cream = '#f0eae2';

function Bloom({x=300,y=300,scale=1,petals=12,color=red}: {x?:number;y?:number;scale?:number;petals?:number;color?:string}) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {Array.from({length:petals},(_,i)=><path key={i} d="M0 4 C-55 -36 -88 -135 -22 -219 C-5 -240 14 -249 23 -220 C53 -146 66 -62 0 4Z" fill={color} opacity=".82" transform={`rotate(${i*360/petals})`}/>)}
    <circle r="60" fill={cream} opacity=".9"/><circle r="46" fill={color}/><circle r="25" fill={blush}/>
  </g>;
}
function Branch({color=ink}: {color?:string}) {
  return <g fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M88 555 C155 443 218 401 324 274 C394 188 411 123 418 46"/>
    <path d="M173 451 C111 402 58 402 23 327 C95 330 152 350 173 451Z"/>
    <path d="M223 400 C245 320 307 285 380 294 C323 352 280 392 223 400Z"/>
    <path d="M286 325 C225 302 191 264 175 205 C246 219 285 253 286 325Z"/>
    <path d="M343 250 C361 186 411 163 487 174 C434 228 391 249 343 250Z"/>
    <path d="M385 185 C325 153 317 113 328 57 C379 92 399 134 385 185Z"/>
    <path d="M416 86 C393 69 380 36 386 12 C412 26 427 41 416 86Z"/>
    <path d="M418 97 C426 53 457 38 486 38 C481 65 453 88 418 97Z"/>
    <path d="M138 481 C164 448 229 441 274 458 C228 491 181 508 138 481Z"/>
  </g>;
}

function WaveLines({color=red,count=8}: {color?:string;count?:number}) {
  return <g fill="none" stroke={color} strokeWidth="2.8" opacity=".8">
    {Array.from({length:count},(_,i)=><path key={i} d={`M-25 ${170+i*22} C126 ${-20+i*22} 202 ${360+i*22} 354 ${166+i*22} S536 ${57+i*22} 630 ${130+i*22}`}/>)}
  </g>;
}

export default function RisoArtwork({motif, className=''}: {motif:Motif;className?:string}) {
  const id = 'riso-'+motif;
  return <div className={`smp-art smp-art-${motif} ${className}`} aria-hidden="true">
    <svg viewBox="0 0 600 600" role="presentation" focusable="false" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id={id+'-dots'} width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="2.4" fill={red}/></pattern>
        <pattern id={id+'-grid'} width="31" height="31" patternUnits="userSpaceOnUse"><path d="M0 0H31V31" fill="none" stroke={muted} strokeWidth="5" opacity=".65"/><path d="M0 15.5H31M15.5 0V31" stroke={red} strokeWidth="1" opacity=".7"/></pattern>
        <linearGradient id={id+'-fade'} x1="0" y1="0" x2="1" y2="1"><stop stopColor={red}/><stop offset="1" stopColor={blush} stopOpacity=".32"/></linearGradient>
        <radialGradient id={id+'-radial'}><stop offset=".1" stopColor={blush}/><stop offset=".47" stopColor={red}/><stop offset="1" stopColor={muted} stopOpacity=".16"/></radialGradient>
        <filter id={id+'-ink'} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".66" numOctaves="3" stitchTiles="stitch" result="noise"/>
          <feColorMatrix in="noise" type="saturate" values="0" result="mono"/>
          <feComposite in="mono" in2="SourceGraphic" operator="in" result="clipped"/>
          <feBlend in="SourceGraphic" in2="clipped" mode="multiply"/>
        </filter>
      </defs>
      {motif==='bloom' && <>
        <g data-parallax="-36" opacity=".84"><path d="M25 585V255C25 94 142 24 285 24S545 94 545 255V585Z" fill={blush}/><path d="M44 586V290C44 127 157 65 291 65S531 127 531 290V586Z" fill={`url(#${id}-grid)`} opacity=".45"/></g>
        <g data-parallax="26" className="smp-overprint" filter={`url(#${id}-ink)`}><Bloom x={340} y={293} scale={1.04}/><circle cx="341" cy="292" r="126" fill={`url(#${id}-radial)`} opacity=".68"/><path d="M26 540Q170 359 579 412V580H26Z" fill={muted} opacity=".55"/></g>
        <g data-parallax="-17"><Branch color={ink}/><path d="M78 556C217 483 362 530 568 474" fill="none" stroke={cream} strokeWidth="5"/></g>
      </>}
      {motif==='cycle' && <>
        <g data-parallax="25" className="smp-overprint"><circle cx="330" cy="310" r="235" fill={blush}/><circle cx="280" cy="255" r="210" fill={`url(#${id}-dots)`} opacity=".8"/><path d="M49 463C80 172 339 39 551 177C590 266 487 494 251 555Z" fill={muted} opacity=".45"/></g>
        <g data-parallax="-23"><WaveLines count={11}/><circle cx="330" cy="310" r="187" fill="none" stroke={red} strokeWidth="3"/></g>
      </>}
      {motif==='roots' && <>
        <g data-parallax="-24"><ellipse cx="340" cy="306" rx="210" ry="257" fill={blush}/><ellipse cx="250" cy="320" rx="205" ry="210" fill={`url(#${id}-dots)`} opacity=".7"/></g>
        <g data-parallax="18"><g transform="translate(5 3)" opacity=".6"><Branch color={red}/></g><Branch color={ink}/></g>
      </>}
      {motif==='question' && <>
        <g data-parallax="-20"><path d="M44 580V261A256 256 0 01556 261V580Z" fill={muted} opacity=".8"/><path d="M114 580V264A186 186 0 01486 264V580Z" fill={red}/><path d="M178 580V277A122 122 0 01422 277V580Z" fill={ink}/><path d="M43 581V262A258 258 0 01559 262V581" fill="none" stroke={blush} strokeWidth="2"/></g>
        <g data-parallax="29" filter={`url(#${id}-ink)`}><Bloom x={300} y={291} scale={.69} color={blush} petals={10}/></g>
        <g data-parallax="12"><WaveLines color={blush} count={5}/></g>
      </>}
      {motif==='weave' && <>
        <g data-parallax="-30" opacity=".75"><rect x="21" y="20" width="558" height="560" fill={`url(#${id}-grid)`}/></g>
        <g data-parallax="28"><path d="M-2 42L599 300V430L-2 174Z" fill={red} opacity=".68"/><path d="M-2 334L598 92V203L-2 445Z" fill={blush} opacity=".62"/><path d="M0 480L600 280V349L0 549Z" fill={muted} opacity=".8"/></g>
      </>}
      {motif==='poster' && <>
        <g data-parallax="20" opacity=".95"><path d="M24 105L479 11L573 466L118 560Z" fill={blush}/><path d="M83 54L564 116L506 568L25 506Z" fill={`url(#${id}-dots)`} opacity=".8"/></g>
        <g data-parallax="-20"><path d="M15 526L555 45M32 570L580 93" stroke={red} strokeWidth="25" opacity=".5"/></g>
      </>}
      {motif==='care' && <>
        <g data-parallax="-28"><path d="M72 586V264C72 95 179 20 300 20S528 95 528 264V586Z" fill={muted} opacity=".75"/><path d="M106 585V273C106 144 193 67 300 67S494 144 494 273V585Z" fill={blush}/><path d="M145 585V279C145 177 215 112 300 112S455 177 455 279V585Z" fill={red}/></g>
        <g data-parallax="26" filter={`url(#${id}-ink)`}><path d="M300 527C183 461 148 370 198 293C224 253 277 245 300 285C323 245 376 253 402 293C452 370 417 461 300 527Z" fill={blush}/><Bloom x={300} y={250} scale={.57} color={cream} petals={9}/></g>
        <g data-parallax="14"><path d="M76 584C129 471 128 332 192 230C235 162 271 131 300 94C329 131 365 162 408 230C472 332 471 471 524 584" stroke={cream} strokeWidth="3" fill="none"/><path d="M300 300C284 358 287 432 300 527" fill="none" stroke={red} strokeWidth="3"/></g>
      </>}
      {motif==='fold' && <>
        <g data-parallax="-25" className="smp-overprint"><path d="M45 75L269 18V525L45 580Z" fill={blush}/><path d="M269 18L535 111V565L269 525Z" fill={muted} opacity=".6"/><path d="M144 62L377 171V565L144 456Z" fill={`url(#${id}-dots)`} opacity=".7"/></g>
        <g data-parallax="16"><Branch color={red}/></g>
      </>}
      {motif==='shift' && <>
        <g data-parallax="-34" className="smp-overprint"><circle cx="300" cy="300" r="260" fill={blush}/><circle cx="300" cy="300" r="240" fill={`url(#${id}-dots)`}/></g>
        <g data-parallax="25" filter={`url(#${id}-ink)`}><Bloom scale={1.02} petals={16}/><circle cx="300" cy="300" r="92" fill={`url(#${id}-radial)`}/></g>
        <g data-parallax="-12" stroke={ink} fill="none" strokeWidth="2"><circle cx="300" cy="300" r="272"/><circle cx="300" cy="300" r="281" strokeDasharray="2 8"/></g>
      </>}
      {motif==='dignity' && <>
        <g data-parallax="-28"><ellipse cx="300" cy="300" rx="248" ry="272" fill={red}/><ellipse cx="320" cy="301" rx="188" ry="237" fill={muted} opacity=".8"/><path d="M57 433C155 373 405 367 553 478V555H57Z" fill={blush} opacity=".8"/></g>
        <g data-parallax="20"><Bloom x={300} y={150} scale={.39} color={blush} petals={10}/><path d="M300 197C256 194 227 225 231 277C235 325 199 341 159 368C122 393 117 459 160 505C207 551 265 540 300 505C335 540 393 551 440 505C483 459 478 393 441 368C401 341 365 325 369 277C373 225 344 194 300 197Z" fill={blush}/></g>
        <g data-parallax="-14" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round"><path d="M300 210C267 234 251 278 265 318C282 368 241 405 216 432C185 468 220 508 264 485C306 463 330 404 318 365C307 327 318 292 344 267"/><path d="M300 210C332 234 349 278 335 318C318 368 359 405 384 432C415 468 380 508 336 485C294 463 270 404 282 365C293 327 282 292 256 267"/></g>
      </>}
    </svg>
  </div>;
}
