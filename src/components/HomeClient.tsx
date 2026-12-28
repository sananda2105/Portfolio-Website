'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { CASE_STUDIES as projects, PROCESS_STEPS } from '@/data/portfolio';
import { HERO_COPY } from '@/config/ecosystem';
import { useAmbientRiverAudio } from '@/hooks/useAmbientRiverAudio';


// Separate carved petals pivot at the calyx. Drawing order keeps the cup
// in front of the stamens and the tall petals behind them.
const petals = [
  [-15,-42,285,76,0], [14,40,282,77,1], [1,-4,303,80,0],
  [-18,-80,319,70,1], [17,78,315,71,0],
  [-8,-57,251,79,0], [8,55,248,76,1],
  [-6,-25,210,70,1], [6,26,214,70,0],
  [-21,-98,259,61,2], [22,96,265,64,1],
  [-11,-63,191,65,1], [10,62,188,65,0], [0,3,146,72,2]
];
function PondLotus(){
  return <div className="dh-flower" aria-hidden="true">
    <svg viewBox="0 0 760 580" width="760" height="580">
      <defs>
        <path id="carved-petal" d="M0 0 C-87 -46 -114 -198 0 -300 C39 -237 104 -190 87 -104 Q71 -24 0 0Z"/>
        <clipPath id="inside-petal"><use href="#carved-petal"/></clipPath>
        <g id="veins" fill="#76152c">
          <path d="M0 0 Q-141 -147 0 -300 Q-111 -155 0 0 M-10 -7 Q48 -72 56 -161 Q68 -77 20 -9Z"/>
          {Array.from({length:23},(_,i)=>{
            const x=(i-11)*9, y=-283+(i*37%93);
            return <path key={i} d={`M${x*.36} ${y} Q${x*1.48} ${-136-i%4*5} ${x*.15} ${-4-i*17%62} Q${x*1.48+1+i%5} -140 ${x*.36} ${y}`}/>
          })}
          <path fill="#ffb399" d="M-64 -93 Q-84 -201 -10 -278 Q-70 -203 -64 -93 M18 -52 Q53 -163 12 -255 Q63 -152 18 -52"/>
        </g>
        <g id="leaf-print">
          <path fill="#a2ab1e" d="M0 0Q-190 -100 -320 4 Q-183 36 0 0"/>
          {Array.from({length:18},(_,i)=><path key={i} fill="#143b22" d={`M${-24-i*15} 0 q-14 ${-38+i*.85} -45 ${-24+i*.8} q23 0 45 ${24-i*.8}`}/>)}
        </g>
      </defs>
      <g fill="none" stroke="#efce87" strokeWidth="1.8">
        <path d="M52 440 Q-30 505 415 501 M473 499 Q798 475 686 439 M91 473 Q160 488 255 483 M173 515 Q511 548 655 498 M135 421 Q45 434 96 453"/>
      </g>
      <use href="#leaf-print" transform="translate(391 436) rotate(5)"/>
      <use href="#leaf-print" transform="translate(363 450) scale(-.91 1) rotate(4)"/>
      <g transform="translate(380 400)">
        {petals.map(([,open,length,breadth,tone],i)=><g key={i}>
          {i===9 && <g className="dh-seeds">{Array.from({length:19},(_,j)=><g key={j} transform={'rotate('+((j-9)*4.6)+')'}>
            <path d={'M0 0 Q-16 -78 0 '+(-159+j*19%31)} stroke="#efac34" strokeWidth="4" fill="none"/>
            <ellipse cy={-159+j*19%31} rx="5" ry="11" fill="#ffdb75"/>
          </g>)}</g>}
          <g className="dh-petal" style={{transform:'rotate('+open+'deg)'}}>
            <g transform={'scale('+(breadth/90*(i%2?1:-1))+' '+length/300+')'}>
              <use href="#carved-petal" fill={['#ed7079','#ff8988','#e45868'][tone]} stroke="#58192b" strokeWidth="3"/>
              <g clipPath="url(#inside-petal)"><use href="#veins"/></g>
            </g>
          </g>
        </g>)}
      </g>
    </svg>
  </div>;
}

export default function HomeClient() {
  const journey = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const [notice,setNotice] = useState('');
  const [stepOpen,setStepOpen] = useState<string | null>(null);
  const [menu,setMenu] = useState(false);
  const {sndOn,toggleSound} = useAmbientRiverAudio(setNotice);
  const [current, setCurrent] = useState(0);
  const [copied, setCopied] = useState(false);
  const [motion, setMotion] = useState(true);

  useEffect(() => {
    const grain = document.createElement('canvas');
    grain.width = grain.height = 180;
    const ctx = grain.getContext('2d');
    if (ctx) {
      for(let n=0;n<15000;n++){
        ctx.fillStyle = Math.random()>.5 ? 'rgba(255,240,190,.065)' : 'rgba(0,0,0,.14)';
        ctx.fillRect(Math.random()*180,Math.random()*180,1.3,1.2);
      }
      root.current?.style.setProperty('--grain','url('+grain.toDataURL()+')');
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setMotion(!mq.matches);
    updatePreference();
    mq.addEventListener('change', updatePreference);
    return () => mq.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    const el = journey.current, row = track.current, page = root.current;
    if (!el || !row || !page) return;
    const flower = page.querySelector<HTMLElement>('.dh-flower')!;
    const layers = flower.querySelectorAll<SVGGElement>('.dh-petal');
    const seeds = flower.querySelector<SVGGElement>('.dh-seeds')!;
    let frame = 0;
    let range = 0;
    const clamp = (v: number) => Math.max(0, Math.min(1, v));
    const ease = (v:number)=>v*v*(3-2*v);
    const mix = (a:number,b:number,k:number)=>a+(b-a)*k;
    function animatePetals(opening:number) {
        layers.forEach((layer,i)=>{
          const [closed,open] = petals[i];
          const stage = ease(clamp((opening-(i>=9 ? 0 : i>=5 ? .12 : .23))/.77));
          const cup = i===13 ? 1-.46*stage : 1;
          layer.style.transform='rotate('+mix(closed*.32,open,stage)+'deg) scale('+mix(.86,1,stage)+','+cup+')';
        });
        seeds.style.transform='scale('+ease(clamp((opening-.38)/.62))+')';
    }
    function measure() {
      if (!el || !row) return;
      range = Math.max(0, row.scrollWidth - el.clientWidth);
      const compact = innerHeight < 625 || innerWidth <= 800;
      el.style.setProperty('--travel', motion && !compact ? range + 'px' : '0px');
      el.dataset.pinned = motion && !compact ? 'true' : 'false';
      draw();
    }
    function draw() {
      if (!el || !row || !page) return;
      const rect = el.getBoundingClientRect();
      const hero = page.querySelector<HTMLElement>('.dh-hero')!;
      const pinned = el.dataset.pinned === 'true';
      const p = pinned && range ? clamp(-rect.top / range) : 0;
      const h = hero.getBoundingClientRect();
      const width = hero.clientWidth, vh = innerHeight;
      const small = width <= 800;
      const about = page.querySelector<HTMLElement>('#about')!;
      const contact = page.querySelector<HTMLElement>('#contact')!.getBoundingClientRect();
      const delta = page.querySelector<HTMLElement>('.dh-lower')!.getBoundingClientRect();
      const art = page.querySelector<SVGSVGElement>('.dh-panorama svg')!;
      const boat = page.querySelector<HTMLElement>('.dh-boat')!;
      const pondTop = about.getBoundingClientRect().top;
      if(small){
        // The document drives vertical movement. No pinned sections on phones.
        const fraction = (vh-pondTop)/vh;
        const open = motion ? clamp((fraction-.05)/.29) : 1;
        const side = motion ? ease(clamp((fraction-.34)/.32)) : 1;
        const size = Math.min(width*.78,254);
        const resting = Math.min(width*.45,210);
        const x = width*mix(.5,.747,side);
        const y = pondTop+mix(size*.345,86,side);
        flower.style.width=size+'px';
        flower.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%) scale('+mix(1,resting/size,side)+')';
        flower.style.opacity=String(pondTop<vh && y>-size ? 1 : 0);
        about.style.setProperty('--open',String(side));
        if(pondTop<vh && y>-size) animatePetals(open);
        boat.style.opacity='0';
        row.style.transform='none';
        page.classList.toggle('downstream',window.scrollY>48);
        return;
      }
      const arrival = clamp(-h.top/h.height);
      const reveal = motion ? ease(clamp(1-(pondTop-88)/Math.max(1,vh*.54-88))) : 1;
      const across = pinned ? p : clamp(-rect.top/Math.max(1,rect.height-vh));
      const downstream = delta.top < vh;
      const progress = clamp((vh-delta.top)/Math.max(1,delta.height));
      const sea = ease(clamp(1-contact.top/vh));
      const drift = clamp((vh-rect.top)/vh);
      // Coordinates follow the bends of the original 887 by 1774 print.
      const startH = small ? Math.max(width*2, vh*2.24) : Math.max(width*2.12,vh*3.65);
      const pondH = small ? Math.max(width*2,vh*1.45) : Math.max(width*1.8,vh*2.68);
      const startY = small ? Math.max(328,h.height*.46) : 0;
      let artH = mix(startH,pondH,arrival);
      let artW = width;
      let top = mix(startY,(small ? 0.245:.50)*vh-685*pondH/1774,arrival)-drift*.28*vh;
      let left = 0;
      // Arrive at a closed bud, unfold each row, then move the open
      // lotus to the margin. Reversing scroll retraces the same phases.
      const opening = motion ? clamp((1.06-pondTop/vh)/.51) : 1;
      const enter = ease(clamp((arrival-.35)/.65));
      const homeY = small ? .24 : .51;
      const flowerY = mix(1.38,.51,enter)+reveal*(homeY-.51)-drift*.68;
      const flowerX = mix(.5,small ? .68 : .747,reveal);
      const size = Math.min(width*(small ? .98 : .69),vh*1.03);
      const settled = Math.min(width*(small ? .61 : .496),vh*(small ? .38 : .87));
      flower.style.width=size+'px';
      flower.style.transform='translate3d('+width*flowerX+'px,'+vh*flowerY+'px,0) translate(-50%,-50%) scale('+mix(1,settled/size,reveal)+')';
      flower.style.opacity=String(downstream ? 0 : enter*(1-drift));
      if(enter>0 && drift<1 && !downstream){
        animatePetals(opening);
      }
      if(downstream){
        artW = width*(small?1:.60);
        artH = small ? Math.max(artW*2, vh*1.95) : artW*2;
        left = width-artW;
        const landingHeight = small ? Math.max(artW*2,vh*1.17) : artW*2;
        artH = mix(artH,landingHeight,sea);
        top = mix(vh*.53-(1010+300*progress)*artH/1774,(small ? .57 : 1)*vh-artH,sea);
      }
      art.style.transform='translate3d('+left+'px,'+top+'px,0) scale('+artW/887+','+artH/1774+')';
      about.style.setProperty('--open',String(reveal));
      about.style.setProperty('--rise',(-Math.min(Math.max(pondTop-88,0),vh*.54)*.72*(motion?1:0))+'px');
      const trackPoints = downstream
        ? [[515,1000],[554,1046],[490,1093],[315,1147],[225,1186],[207,1220],[245,1260],[371,1302],[395,1342],[319,1383],[169,1442],[116,1490],[162,1522],[332,1561],[663,1610]]
        : [[669,280],[643,323],[548,364],[398,403],[245,423],[109,459],[54,515],[72,575],[150,634],[263,679]];
      const travel = downstream ? mix(progress*.63,1,sea) : arrival;
      const distance = travel*(trackPoints.length-1);
      const i = Math.min(trackPoints.length-2,Math.floor(distance));
      const [x,y]=trackPoints[i], dx=trackPoints[i+1][0]-x, dy=trackPoints[i+1][1]-y;
      const bx=left+artW*(x+dx*(distance-i))/887;
      const by=top+artH*(y+dy*(distance-i))/1774;
      const dock = downstream ? clamp(delta.top/vh) : drift;
      const lane = width*(.09+across*(small ? 0.60:.76));
      const angle=Math.atan2(dy*artH/1774,dx*artW/887)*180/Math.PI-90;
      boat.style.left=mix(bx,lane,dock)+'px';
      boat.style.top=mix(by,vh*.94,dock)+'px';
      boat.style.rotate=mix(angle,-90,dock)+'deg';
      boat.style.scale=String(1-.52*(downstream?1:arrival));
      const hidden = downstream ? (small ? by>vh*.42 : bx<width*.46) : arrival>.62;
      boat.style.opacity=String(!motion ? 0 : hidden ? ease(clamp((dock-.85)/.15)) : 1);
      page.classList.toggle('downstream', window.scrollY>48);
      page.style.setProperty('--tide',(-10*across)+'%');
      row.style.transform = pinned ? 'translate3d(' + (-p * range) + 'px,0,0)' : 'none';
      setCurrent(Math.min(projects.length - 1, Math.max(0, Math.round(p * (projects.length - 1)))));

    }
    function schedule() { if (!frame) frame = requestAnimationFrame(() => { frame = 0; draw(); }); }
    const syncProject = () => {
      if(innerWidth<=800 && row.clientWidth) setCurrent(Math.max(0,Math.min(projects.length-1, Math.round(row.scrollLeft/row.clientWidth))));
    };
    row.addEventListener('scroll',syncProject,{passive:true});
    const ro = new ResizeObserver(measure);
    ro.observe(el); ro.observe(row); ro.observe(page);
    measure();
    const anchor=window.location.hash.slice(1);
    if(anchor==='archive') window.location.replace('/archive');
    if(['work','about','process','contact'].includes(anchor)){
      document.getElementById(anchor)?.scrollIntoView({behavior:'instant',block:'start'});
    }
    window.addEventListener('scroll', schedule, {passive:true});
    window.addEventListener('resize', measure);
    return () => { row.removeEventListener("scroll",syncProject); ro.disconnect(); cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', measure); };
  }, [motion]);

  function jumpProject(index: number) {
    const el = journey.current, row = track.current;
    if (!el || !row) return;
    const panel = row.children[index] as HTMLElement | undefined;
    if (!panel) return;
    if (innerWidth<=800) {
      row.scrollTo({left:panel.offsetLeft,behavior:motion?'smooth':'auto'});
    } else if (el.dataset.pinned === 'true') {
      window.scrollTo({top: window.scrollY + el.getBoundingClientRect().top + panel.offsetLeft, behavior: motion ? 'smooth' : 'auto'});
    } else panel.scrollIntoView({block:'start',behavior:'auto'});
  }

  return (
    <div className="delta-home" ref={root}>
      <style>{`
        .delta-home{--paper:#ffeac6;--forest:#062414;--green:#526B38;--lime:#BDC77D;--river:#034244;--ink:#172C22;--pink:#E8B1B9;--gutter:4.7vw;font-family:Archivo,'Instrument Sans',Arial,sans-serif;background:var(--forest);color:var(--paper);font-size:16px;line-height:1.5;isolation:isolate}
        .delta-home *{box-sizing:border-box}
        .delta-home a{color:inherit;text-decoration:none}
        .delta-home button{font:inherit;color:inherit;cursor:pointer}
        .delta-home button:focus-visible,.delta-home a:focus-visible{outline:3px solid #e6a9b5;outline-offset:5px}
        .delta-home h1,.delta-home h2,.delta-home h3,.delta-home p{margin:0}
        .delta-home img{display:block;max-width:100%}
        .delta-home .dh-nav{position:fixed;z-index:50;top:0;left:0;right:0;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:13px var(--gutter);background:var(--forest);color:var(--paper);border-bottom:1px solid #62775C;font-size:13px}
        .dh-nav .dh-logo{font-weight:700;letter-spacing:-.04em;font-size:19px;line-height:1.1}
        .dh-nav nav{display:flex;gap:clamp(12px,2.5vw,35px);align-items:center}
        .dh-nav nav a{padding:8px 0}
        .dh-nav nav a:hover{text-decoration:underline;text-underline-offset:5px}
        .dh-nav nav a:last-child{padding:8px 15px;border:1px solid var(--paper)}
        .dh-toplink{position:fixed;z-index:45;bottom:20px;right:20px;background:var(--forest);color:var(--paper);padding:10px 13px;font-size:12px;border:1px solid #b9c485}
        .delta-home .dh-main{background:none;overflow:visible}
        .delta-home .dh-scene{position:relative;isolation:isolate;scroll-margin-top:0}
        .dh-hero{height:max(62.5vw,96svh,580px);background:#052010 url(/assets/river/bank.webp) center/100% 100% no-repeat;overflow:hidden}
        .dh-hero-content{position:absolute;left:var(--gutter);top:14%;z-index:2}
        .dh-hero h1{font-size:9.65vw;letter-spacing:-.073em;font-weight:700;line-height:.92}
        .dh-hero h1 span{color:#f33414}
        .dh-hero-content p{font-size:clamp(16px,2vw,36px);margin:1.3vw 0 0;letter-spacing:-.03em}
        .dh-kicker{font-size:13px;font-weight:600;letter-spacing:.09em;text-transform:uppercase}
        .delta-home .dh-action{display:inline-flex;align-items:center;gap:10px;font-weight:600;line-height:1.35;font-size:clamp(16px,1.85vw,32px);margin-top:2.2vw;border-bottom:2px solid;padding-bottom:3px}
        .delta-home .dh-action:hover{color:#ffc1a7}
        .dh-boat{position:absolute;top:49%;left:77%;translate:-50% -50%;rotate:20deg;width:2.05vw;aspect-ratio:1/4.4;background:#121a16;clip-path:polygon(50% 0,83% 19%,100% 39%,100% 60%,83% 81%,50% 100%,17% 81%,0 60%,0 39%,17% 19%);transition:rotate .24s ease;pointer-events:none}
        .dh-boat:before,.dh-boat i,.dh-boat b{content:'';position:absolute;inset:4% 8%;background:#ff3813;clip-path:inherit}
        .dh-boat i{inset:10% 16%;background:#341a10}
        .dh-boat b{inset:30% 15%;background:#ed3513;clip-path:polygon(0 0,100% 0,100% 18%,0 18%,0 77%,100% 77%,100% 100%,0 100%)}
        .dh-work{height:calc(100svh + var(--travel,400vw));background:var(--river);color:var(--paper)}
        .dh-work-sticky{position:sticky;top:0;height:100svh;overflow:hidden;display:flex;flex-direction:column;justify-content:center;padding-top:62px}
        .dh-work-head{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;padding:0 var(--gutter) 18px}
        .dh-work-head h2{font-size:clamp(31px,4.2vw,70px);font-weight:700;letter-spacing:-.065em;line-height:1}
        .dh-work-head p{font-size:13px;margin-top:8px;color:#EDF2E5}
        .dh-work-counter{font-variant-numeric:tabular-nums;white-space:nowrap;font-size:13px}
        .dh-track{position:relative;display:flex;width:max-content;will-change:transform;flex:0 0 auto}
        .dh-project{width:100vw;flex:none;min-height:clamp(300px,57svh,660px);display:grid;grid-template-columns:1.37fr 1fr;align-items:center;gap:clamp(28px,5vw,84px);padding:0 var(--gutter)}
        .dh-project-media{display:grid;place-items:center;overflow:hidden;background:var(--panel);height:clamp(240px,53svh,600px)}
        .dh-project-media img{height:100%;width:100%;object-fit:contain;transition:transform .4s ease}
        .dh-project-media:hover img{transform:scale(1.035)}
        .dh-project-info{max-width:520px}
        .dh-project-info h3{font-size:clamp(38px,5vw,78px);line-height:.98;letter-spacing:-.07em;margin:16px 0 20px}
        .dh-project-info .dh-kind{font-size:12px;letter-spacing:.05em;text-transform:uppercase;color:#E5F0E5}
        .dh-project-info p{font-size:clamp(15px,1.45vw,22px);max-width:38ch}
        .dh-project-info .dh-action{margin-top:24px}
        .dh-work-counter{display:flex;align-items:center;gap:1vw}
        .dh-pagination{display:flex;width:17vw}
        .dh-pagination button{flex:1;background:none;border:none;padding:20px 0}
        .dh-pagination button:before{display:block;content:'';height:1px;background:#eddbb8}
        .dh-pagination button[aria-current=true]:before,.dh-pagination button:hover:before{height:4px}
        .dh-vinyl{position:relative;width:min(100%,76svh);aspect-ratio:1.45}
        .dh-vinyl>div{position:absolute;right:0;top:2%;height:96%;aspect-ratio:1;border-radius:50%;background:#14150f;transition:transform .55s ease}
        .dh-vinyl i{position:absolute;border:1px solid #333127;border-radius:50%}
        .dh-vinyl>div:after{content:'';position:absolute;inset:34%;border-radius:50%;background:#ec3614}
        .dh-vinyl>div:before{content:'';position:absolute;inset:49%;border-radius:50%;background:#121511;z-index:1}
        .dh-vinyl img{position:absolute;left:0;top:0;width:auto!important;height:100%}
        .dh-project-media:hover .dh-vinyl>div{transform:translateX(4%) rotate(18deg)}
        .dh-work[data-pinned="false"]{height:auto}
        .dh-work[data-pinned="false"] .dh-work-sticky{position:relative;height:auto;padding:100px 0 60px;overflow:visible}
        .dh-work[data-pinned="false"] .dh-track{flex-direction:column;width:100%;gap:42px}
        .dh-work[data-pinned="false"] .dh-pagination,.dh-work[data-pinned="false"] .dh-work-counter{display:none}
        .dh-about{min-height:85svh;display:grid;grid-template-columns:1fr .8fr;align-items:center;gap:5vw;overflow:hidden;padding:110px var(--gutter);background:#D5DCAF;color:var(--ink)}
        .dh-about h2,.dh-delta h2,.dh-sea h2{font-size:clamp(55px,7.2vw,118px);line-height:.94;font-weight:700;letter-spacing:-.075em;margin:18px 0 30px}
        .dh-about p:not(.dh-kicker){font-size:clamp(17px,1.65vw,24px);max-width:44ch;margin:0 0 20px}
        .dh-about .dh-action{background:var(--forest);color:var(--paper)!important}
        .dh-about-visual{height:105%;background:url(/assets/river/bank.webp) right center/auto 100%;transform:translateY(var(--drift,0px))}
        .dh-delta{background:#F1ECD9;color:var(--ink);padding:110px var(--gutter);overflow:hidden}
        .dh-delta-head{display:grid;grid-template-columns:1.2fr .7fr;gap:40px;align-items:end;margin-bottom:45px}
        .dh-delta-head h2{margin-bottom:0}
        .dh-delta-head p:not(.dh-kicker){max-width:37ch;font-size:18px}
        .dh-gallery{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;align-items:start}
        .dh-gallery figure{margin:0;overflow:hidden}
        .dh-gallery figure:nth-child(2){margin-top:60px}
        .dh-gallery img{width:100%;height:clamp(220px,35vw,480px);object-fit:cover;background:#B8C18B}
        .dh-gallery figcaption{font-size:12px;padding:10px 0}
        .dh-archive-links{display:flex;flex-wrap:wrap;gap:12px 25px;margin-top:32px}
        .dh-archive-links a{font-weight:600;border-bottom:1px solid currentColor;padding-bottom:5px}
        .dh-sea{min-height:76svh;background:#034244;color:var(--paper);padding:105px var(--gutter) 25px;overflow:hidden;display:flex;flex-direction:column;justify-content:center}
        .dh-sea-content{position:relative;z-index:2;max-width:920px;margin:auto 0}
        .dh-sea h2{max-width:900px;color:#F1ECD9}
        .dh-sea p:not(.dh-kicker){font-size:clamp(17px,1.65vw,24px);max-width:43ch}
        .dh-sea .dh-action{background:var(--pink)}
        .dh-email{display:flex;align-items:center;flex-wrap:wrap;gap:12px;margin-top:20px;font-size:15px}
        .dh-email button{background:none;border:1px solid #A3C0BC;padding:5px 10px}
        .dh-sea-plane{display:none;position:absolute;bottom:-48%;left:18%;width:115%;height:94%;background:#507B83;border-radius:49% 48% 0 0;transform:translateY(var(--drift,0px));pointer-events:none}
        .dh-footer{position:relative;z-index:2;display:flex;justify-content:space-between;flex-wrap:wrap;gap:16px;border-top:1px solid #A3C0BC;padding:22px 0 0;margin-top:80px;font-size:12px}
        .dh-footer nav{display:flex;flex-wrap:wrap;gap:18px}
        .dh-footer a:hover{text-decoration:underline}
        .delta-home .dh-nav{background:transparent;border:0;font-size:clamp(15px,1.65vw,24px);font-weight:600;padding-block:clamp(12px,1.4vw,24px)}
        .delta-home .dh-nav .dh-logo{font-size:clamp(17px,2vw,30px)}
        .delta-home .dh-nav nav a:last-child{border:0;padding:8px 0}
        .dh-nav nav a:last-child:after{content:' ↗'}
        .delta-home.downstream .dh-nav{background:var(--forest);padding-block:8px;font-size:15px}
        .downstream .dh-nav .dh-logo{font-size:18px}
        .delta-home:not(.downstream) .dh-toplink{visibility:hidden}
        .dh-work,.dh-sea,.dh-delta{background-image:var(--grain)}
        .dh-work-sticky{padding-top:60px}
        .dh-work-head h2{font-size:5vw;letter-spacing:-.055em}
        .dh-project{grid-template-columns:1.32fr 1fr;gap:3vw}
        .dh-project-media{background:transparent;overflow:visible;grid-template-rows:minmax(0,1fr)}
        .dh-project-info h3{font-size:4.55vw;letter-spacing:-.055em}
        .dh-project-info p{font-size:clamp(16px,1.8vw,30px)}
        .dh-project-info .dh-kind{font-size:clamp(12px,1.24vw,18px)}
        .dh-about .dh-action{background:none;color:var(--forest)!important;font-size:18px}
        .dh-sea .dh-action{background:none}
        .dh-work[data-pinned="false"] .dh-project{scroll-margin-top:80px}
        @media(max-aspect-ratio:9/8),(max-width:680px){
          .dh-hero{height:max(100svh,152vw,680px);background-image:url(/assets/river/portrait.webp)}
          .dh-hero-content{top:14%}.dh-hero h1{font-size:16vw}.dh-hero-content p{font-size:clamp(16px,4vw,28px);margin-top:18px;max-width:88vw}
          .dh-hero .dh-action{margin-top:20px}.dh-boat{width:3.8vw;left:85%;top:71%}
        }
        @media(max-width:800px){
          .delta-home{--gutter:5.5vw}.delta-home .dh-nav,.delta-home.downstream .dh-nav{font-size:12px;gap:8px}
          .delta-home .dh-nav .dh-logo{font-size:15px;max-width:88px}
          .dh-nav nav{gap:3vw}.dh-nav nav a:last-child:after{content:''}
          .dh-work-head h2{font-size:7.5vw}.dh-work-counter{font-size:12px;gap:8px}.dh-pagination{width:22vw}
          .dh-work-head{padding-bottom:14px}.dh-project{grid-template-columns:1fr;gap:20px;min-height:0}
          .dh-project-media{height:36svh}.dh-vinyl{width:min(100%,51svh)}
          .dh-project-info h3{font-size:clamp(32px,8vw,54px);margin:8px 0 10px}
          .dh-project-info .dh-action{margin-top:17px}
          .dh-about,.dh-delta,.dh-sea{padding:84px var(--gutter)}
          .dh-about,.dh-delta-head{grid-template-columns:1fr;gap:26px}
          .dh-about-visual{height:50vw;background-size:cover;background-position:center 74%}
          .dh-gallery{grid-template-columns:1fr 1fr}.dh-gallery figure:nth-child(2){margin-top:28px}.dh-gallery figure:nth-child(3){grid-column:1/-1}
          .dh-gallery img{height:clamp(180px,46vw,350px)}
          .dh-toplink{bottom:10px;right:10px;padding:6px;font-size:11px}
        }
        @media(max-width:365px){.dh-nav nav{gap:2vw}.delta-home .dh-nav{padding-inline:12px}}
        .delta-home .dh-boat{position:fixed;z-index:16;will-change:left,top;transition:rotate .3s ease}
        .dh-threads{position:absolute;bottom:1%;height:10%;width:126%;left:-3%;transform:translateX(var(--tide,0%));pointer-events:none;opacity:.58}
        .dh-threads i{position:absolute;border-top:1px solid #d6b278;height:58%;border-radius:50%;transform:rotate(-1deg)}
        .dh-threads i:nth-child(3n){transform:rotate(2deg);border-color:#93b69c}
        .dh-threads i:nth-child(4n){border-style:dashed;border-width:1px 0 0}
        .dh-work[data-pinned="false"] .dh-threads{height:60px}
        .dh-estuary,.dh-footer{background:var(--river);background-image:var(--grain);color:var(--paper)}
        .dh-estuary{position:relative;isolation:isolate;overflow:clip}
        .dh-print{position:absolute;inset:0 0 0 49%;background:url(/assets/river/estuary.webp) 72% center/cover no-repeat;clip-path:polygon(0 0,100% 0,100% 100%,0 100%,1% 94%,8% 86%,10% 78%,5% 72%,2% 63%,7% 57%,10% 51%,5% 44%,3% 39%,6% 33%,12% 27%,9% 22%,3% 17%,2% 10%,9% 5%,24% 1%,35% 0)}
        .dh-estuary .dh-scene{padding:5vw 0 5vw var(--gutter);width:45%;min-height:38vw;background:none;color:inherit;display:flex;flex-direction:column;align-items:start;justify-content:center;overflow:visible;gap:0}
        .dh-estuary .dh-scene h2{font-size:clamp(46px,5.6vw,104px);letter-spacing:-.055em;margin:1.4vw 0 2vw}
        .dh-estuary .dh-scene p:not(.dh-kicker){font-size:clamp(16px,1.42vw,24px);line-height:1.48;max-width:36ch;margin:0 0 1em}
        .dh-estuary .dh-about h2{color:#ffacae}
        .dh-estuary .dh-delta h2{color:#d5d87a}
        .dh-estuary .dh-sea h2{color:#ffa482}
        .dh-estuary .dh-action{background:none;color:inherit!important;margin-top:12px;font-size:clamp(16px,1.5vw,24px)}
        .dh-estuary .dh-action:hover,.dh-estuary a:hover{color:#ffacae!important}
        .dh-estuary .dh-delta-head{display:block;margin:0}
        .dh-estuary .dh-archive-links{margin-top:12px}
        .dh-estuary .dh-email{font-size:14px}
        .dh-footer{margin:0;padding:28px max(130px,10vw) 40px var(--gutter);border:0;font-size:14px}
        @media(max-width:800px){
          .dh-print{display:none}
          .dh-estuary .dh-scene{width:100%;min-height:auto;padding:0 0 48px;display:block}
          .dh-estuary .dh-scene>div{padding-inline:7vw}
          .dh-estuary .dh-scene:before{content:'';display:block;width:100%;height:47vw;margin-bottom:30px;background:url(/assets/river/estuary.webp) center top/100% auto no-repeat;clip-path:polygon(0 2%,23% 0,52% 4%,72% 2%,100% 0,100% 94%,70% 100%,41% 96%,18% 100%,0 93%)}
          .dh-estuary .dh-delta:before{background-position:center 45%;height:54vw}
          .dh-estuary .dh-sea:before{background-position:center bottom;height:53vw}
          .dh-estuary .dh-scene h2{font-size:clamp(42px,10vw,70px);margin:15px 0 22px}
          .dh-estuary .dh-sea-content{margin:0}
          .dh-footer{padding:26px 7vw 74px}
          .dh-threads{height:6%;bottom:2%}
        }
        .dh-estuary .dh-sea .dh-action{color:#ffeac6!important}
        .dh-hero-content{width:47vw;top:12%}
        .dh-hero-content h1{font-size:8.55vw;line-height:.9;letter-spacing:-.065em;margin:.6vw 0 1vw}
        .dh-hero-content p{margin:0;font-size:clamp(15px,1.5vw,28px);line-height:1.32;max-width:38ch}
        .dh-hero-content .dh-action{font-size:clamp(16px,1.5vw,27px);margin-top:1.15vw}
        .delta-home .dh-nav{font-size:clamp(14px,1.25vw,20px)}
        .dh-nav [aria-disabled]{opacity:.72;cursor:default}
        .dh-menu{display:none}
        .delta-home .dh-sound,.dh-notice{position:fixed;bottom:12px;left:12px;z-index:40;background:var(--forest);color:var(--paper);font-size:12px;padding:7px 11px;border:1px solid #b9c485}
        .dh-notice{bottom:54px}
        .dh-chapter{display:block;font-size:12px;letter-spacing:.06em;margin-bottom:4px}
        .dh-estuary .dh-scene h2{font-size:clamp(44px,4.8vw,95px)}
        .dh-pond .dh-print{background-size:auto 342%;background-position:64% top}
        .dh-skills,.dh-direct{list-style:none;display:flex;gap:6px 18px;flex-wrap:wrap;padding:0;margin:0;font-size:14px}
        .dh-skills li{border-bottom:1px solid #efb8ae;padding:4px 0}
        .dh-direct{padding:0 var(--gutter) 14px;position:relative;z-index:3}
        .dh-direct button,.dh-nav .dh-menu{border:none;background:none;padding:4px 0}
        .dh-direct button[aria-current=true],.dh-direct button:hover{text-decoration:underline;text-underline-offset:5px}
        .dh-work-head .dh-kicker{font-size:12px;line-height:1.2;margin-bottom:8px}
        .dh-work-head h2{font-size:clamp(32px,4vw,68px)}
        .dh-work-head{padding-bottom:12px}
        .dh-work-sticky{padding:60px 0 7svh}
        .dh-project{min-height:0}
        .dh-project-media{height:45svh}
        .dh-vinyl{width:min(100%,64svh)}
        .dh-project-info h3{font-size:clamp(32px,4.1vw,74px)}
        .dh-project-info p{font-size:clamp(16px,1.4vw,24px)}
        .dh-project-info .dh-kind,.dh-project-info .dh-pending{font-size:13px}
        .dh-project-info .dh-pending{margin-top:14px}
        .dh-lower{display:grid;grid-template-columns:49% 51%;align-items:start}
        .dh-lower .dh-print{display:none}
        .dh-lower .dh-scene{width:100%;padding-right:4vw}
        .dh-lower .dh-delta{grid-area:1/1}
        .dh-lower .dh-sea{grid-area:2/1}
        .dh-lower:before,.dh-lower:after{content:'';display:block;background:url(/assets/river/estuary.webp) center 45%/auto 285% no-repeat;clip-path:polygon(15% 0,100% 0,100% 100%,6% 100%,2% 86%,11% 65%,5% 50%,1% 35%,7% 17%)}
        .dh-lower:before{position:sticky;top:8svh;grid-area:1/2;height:min(84svh,65vw)}
        .dh-lower:after{grid-area:2/2;align-self:stretch;background-position:73% bottom;background-size:auto 310%}
        .dh-steps{list-style:none;padding:0;margin:28px 0 0}
        .dh-stage{border-top:1px solid #788f7b;padding:20px 0 20px 42px;position:relative}
        .dh-stage .num{position:absolute;left:0;color:#d5d87a}
        .dh-stage h3{font-size:clamp(23px,2vw,42px);letter-spacing:-.035em;line-height:1.1;margin-bottom:10px}
        .dh-estuary .dh-stage p:not(.dh-kicker){font-size:clamp(16px,1.2vw,22px);margin-bottom:7px}
        .dh-stage .eg{color:#d6dcc4}
        .dh-stage .eg span{display:block;font-size:12px;letter-spacing:.08em;text-transform:uppercase;margin:14px 0 4px}
        .dh-footer{padding-bottom:76px}
        @media(max-aspect-ratio:9/8),(max-width:680px){
          .dh-hero-content{width:90vw;top:12%}
          .dh-hero-content h1{font-size:14.7vw;margin:10px 0 14px}
          .dh-hero-content p{font-size:clamp(15px,3.55vw,24px);max-width:35ch}
          .dh-hero-content .dh-action{margin-top:14px;font-size:clamp(16px,3.9vw,24px)}
          .dh-hero{height:max(100svh,161vw,735px)}
        }
        @media(max-width:800px){
          .dh-menu{display:block}.dh-nav nav{display:none}
          .dh-nav nav[data-open=true]{display:flex;position:absolute;top:100%;left:0;right:0;flex-direction:column;align-items:start;gap:8px;background:var(--forest);padding:18px 7vw 32px;font-size:18px}
          .dh-nav:has([data-open=true]){background:var(--forest)}
          .dh-lower{display:block}.dh-lower:before,.dh-lower:after{display:none}
          .dh-lower .dh-scene{padding-right:0}
          .dh-estuary .dh-scene h2{font-size:clamp(38px,9.1vw,64px)}
          .dh-work-head{align-items:start;position:relative}.dh-work-counter{position:absolute;right:5vw;top:0}
          .dh-work-head .dh-kicker,.dh-work-head .dh-chapter{font-size:10px}
          .dh-work-head p{max-width:90vw}
          .dh-direct{gap:4px 13px;font-size:12px}
          .dh-project-media{height:27svh}.dh-vinyl{width:min(100%,38svh)}
          .dh-project-info h3{font-size:clamp(27px,7vw,43px)}
          .dh-project-info p{font-size:15px}.dh-project-info .dh-kind{font-size:11px}
          .dh-project-info .dh-action{margin-top:10px}
          .dh-stage{padding-left:32px}
          .dh-work[data-pinned="false"] .dh-work-sticky{padding-top:42px}
        }

        .dh-panorama{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:-1;background:#043c3e var(--grain)}
        .dh-panorama:after{content:"";position:absolute;inset:0;background:var(--grain);opacity:.75}
        .dh-panorama svg{display:block;transform-origin:0 0;transform:scale(calc(100vw / 887px));will-change:transform}
        .delta-home .dh-hero,.delta-home .dh-estuary{background:none}
        .delta-home .dh-boat{transition:opacity .24s,rotate .25s;z-index:3;width:1.95vw}
        .dh-hero-content{top:max(76px,5.9vw)}
        .dh-hero-content h1{font-size:7.75vw}
        .dh-hero-content p{font-size:clamp(15px,1.36vw,26px)}
        .dh-hero-content .dh-action{margin-top:.76vw}
        .dh-flower{position:fixed;left:0;top:0;z-index:0;pointer-events:none;opacity:0;will-change:transform}
        .dh-flower svg{display:block;width:100%;height:auto;overflow:visible}
        .dh-flower:after{content:'';position:absolute;inset:0;background:var(--grain);opacity:.62;clip-path:ellipse(45% 38% at 50% 53%)}
        .dh-pond{padding-top:108svh;overflow:visible}
        .dh-pond .dh-about{min-height:100svh;width:48%;padding-block:92px 70px}
        .dh-pond .dh-about p:not(.dh-kicker){max-width:45ch;font-size:clamp(16px,1.26vw,22px);line-height:1.44}
        .dh-approach{margin:0 0 18px}
        .dh-approach summary{cursor:pointer;font-weight:600;color:#ffacae;padding:6px 0}
        .dh-approach[open] summary{margin-bottom:12px}
        .dh-pond .dh-about .dh-action{margin-top:24px;font-size:16px}
        .dh-pond .dh-about em{color:#ffacae}
        .dh-pond .dh-about>div{position:relative;transform:translateY(var(--rise,0));opacity:var(--open,1);clip-path:inset(0 calc((1 - var(--open,1))*100% - 5px) 0 0)}
        .dh-pond .dh-about:before,.dh-lower:before{content:'';position:absolute;inset:-12svh -3vw 0 0;height:auto;background:#033c3e var(--grain);clip-path:polygon(0 0,83% 0,94% 6%,99% 19%,96% 33%,100% 60%,95% 77%,98% 100%,0 100%);z-index:-1;opacity:var(--open,1)}
        .dh-pond .dh-about:before{right:0;bottom:0}
        .dh-lower:before{width:49%;grid-area:auto;clip-path:polygon(0 0,100% 0,93% 20%,100% 41%,94% 55%,98% 75%,94% 91%,100% 100%,0 100%)}
        .dh-lower:after,.dh-print{display:none}
        .dh-lower .dh-scene{padding-block:100px 70px}
        .dh-lower .dh-sea{min-height:90svh}
        .dh-work{background-color:#033c3e}
        .dh-footer{background-color:#033c3e}
        @media(max-width:800px){
          .delta-home .dh-hero{height:max(100svh,735px)}
          .dh-hero-content{top:10%;width:90%}
          .dh-hero-content h1{font-size:min(14.7vw,10svh)}
          .delta-home .dh-boat{width:3.7vw}
          .dh-panorama{background:#032315 var(--grain)}
          .dh-pond .dh-about{padding:38svh 0 0;min-height:100svh;display:block;width:100%}
          .dh-pond .dh-about:before,.dh-lower .dh-scene:before,.dh-lower:before{display:none}
          .dh-pond .dh-about>div,.dh-lower .dh-scene>div{background:#033c3e var(--grain);padding:42px 7vw 60px;clip-path:polygon(0 2%,25% 0,75% 1.6%,100% 0,100% 100%,0 100%)}
          .dh-lower .dh-scene{padding:42svh 0 0}
          .dh-lower .dh-sea{min-height:0;padding:46svh 0 0}
        }

        .dh-swipe,.dh-stage h3 button{display:none}
        @media(max-width:800px){
          .delta-home{--gutter:6vw;background:#033c3e var(--grain)}
          .delta-home .dh-nav,.delta-home.downstream .dh-nav{height:52px;padding:0 var(--gutter);background:var(--forest)}
          .delta-home .dh-nav .dh-logo{max-width:none;font-size:16px}
          .dh-nav .dh-menu{min-height:44px;font-size:15px}
          .delta-home .dh-scene{scroll-margin-top:52px}
          .delta-home .dh-panorama,.delta-home .dh-boat{display:none}
          .delta-home .dh-hero{height:auto;min-height:0;padding:82px var(--gutter) 0;background:#032314 var(--grain)}
          .dh-hero .dh-hero-content{position:relative;inset:auto;width:100%;padding-bottom:18px}
          .dh-hero .dh-hero-content h1{font-size:min(16vw,86px);line-height:.91;margin:9px 0 16px}
          .dh-hero .dh-hero-content p{font-size:16px;line-height:1.36;max-width:34ch}
          .dh-hero .dh-hero-content .dh-action{font-size:16px;margin-top:14px}
          .delta-home .dh-hero:after{content:'';display:block;margin-inline:calc(-1 * var(--gutter));height:min(49.5vw,340px);background:url(/assets/river/continuous.webp) center top/100% auto no-repeat}
          .delta-home .dh-pond{padding:0;overflow:visible}
          .dh-pond .dh-about{padding:0;min-height:0}
          .dh-pond .dh-about>div,.dh-lower .dh-scene>div{padding:30px var(--gutter);clip-path:none;transform:none;opacity:1;background:none}
          .dh-pond .dh-about>div{padding-top:0}
          .dh-pond .dh-about .dh-kicker{padding-top:44px;width:47%;font-size:10px;line-height:1.4}
          .dh-pond .dh-about h2{margin:8px 0 0;width:49%;font-size:clamp(29px,8vw,46px);min-height:100px}
          .dh-pond .dh-about .dh-kicker,.dh-pond .dh-about h2{opacity:var(--open,1)}
          .dh-pond .dh-about p:not(.dh-kicker),.dh-estuary .dh-scene p:not(.dh-kicker){font-size:16px;line-height:1.43;max-width:60ch;margin:0 0 14px}
          .dh-pond .dh-about .dh-action{margin-top:16px}
          .dh-skills{gap:2px 14px;font-size:13px}
          .dh-approach{margin-bottom:8px}.dh-approach summary{padding:11px 0}
          .dh-work,.dh-work[data-pinned]{height:auto;overflow:clip}
          .dh-work .dh-work-sticky,.dh-work[data-pinned] .dh-work-sticky{display:block;position:relative;top:auto;height:auto;padding:24px 0 30px;overflow:hidden;border-top:1px solid #557773}
          .dh-work .dh-work-head{display:block;padding-bottom:2px}
          .dh-work .dh-work-counter,.dh-work .dh-threads,.dh-work .dh-direct{display:none}
          .dh-work .dh-swipe{display:flex;align-items:center;gap:13px;padding:6px var(--gutter) 10px;font-size:14px}
          .dh-swipe button{background:none;border:1px solid #95aca0;border-radius:50%;width:44px;height:44px;font-size:22px}
          .dh-swipe button:disabled{opacity:.38}
          .dh-work .dh-track,.dh-work[data-pinned] .dh-track{display:flex;flex-direction:row;gap:0;width:100%;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scrollbar-width:none;align-items:start;will-change:auto;transform:none!important}
          .dh-track::-webkit-scrollbar{display:none}
          .dh-work .dh-project{flex:0 0 100%;width:100%;min-width:0;scroll-snap-align:start;grid-template-columns:minmax(0,1fr);gap:14px;padding-block:4px}
          .dh-project .dh-project-media{height:min(50vw,245px)}
          .dh-project .dh-vinyl{width:min(72vw,350px)}
          .dh-project-info .dh-action{font-size:16px;min-height:36px}
          .dh-lower .dh-scene,.dh-lower .dh-sea{padding:0;min-height:0}
          .dh-lower .dh-scene:before{display:block;content:'';height:min(33vw,220px);background:url(/assets/river/continuous.webp) center 68%/100% auto no-repeat;clip-path:none;margin:0}
          .dh-lower .dh-sea:before{height:min(53vw,350px);background-position:center bottom}
          .dh-lower .dh-scene h2{margin:12px 0 18px;font-size:clamp(34px,9vw,56px)}
          .dh-steps{margin:20px 0 0}
          .dh-stage{padding:0 0 0 30px}
          .dh-stage .num{top:16px;font-size:13px}
          .dh-stage h3{margin:0;font-size:18px;letter-spacing:-.025em}
          .dh-stage h3>span,.dh-stage [data-open=false]{display:none}
          .dh-stage h3 button{display:flex;align-items:center;justify-content:space-between;text-align:left;background:none;border:none;width:100%;min-height:52px;padding:12px 0;gap:8px}
          .dh-stage h3 button:after{content:'+';font-size:22px;color:#d5d87a}
          .dh-stage h3 button[aria-expanded=true]:after{content:'−'}
          .dh-footer{padding:16px var(--gutter) 76px;font-size:13px}
          .dh-footer nav{gap:10px 16px}
          .delta-home .dh-toplink{display:none}
          .delta-home.downstream .dh-nav .dh-logo:after{content:' ↑';color:#ffacae}
          .delta-home .dh-sound{z-index:51;top:4px;bottom:auto;left:auto;right:calc(var(--gutter) + 54px);height:44px;padding:0 4px;font-size:12px;border:0;background:transparent}
          .delta-home .dh-footer{padding-bottom:calc(28px + env(safe-area-inset-bottom))}
          .dh-pond .dh-about h2{min-height:90px}
          .delta-home .dh-scene{scroll-margin-top:0}
          @media(max-width:355px){.delta-home .dh-nav .dh-logo{font-size:14px}.delta-home .dh-sound{right:calc(var(--gutter) + 46px)}}
          @media(max-width:295px){.delta-home .dh-nav .dh-logo{max-width:88px}}
        }
        @media(prefers-reduced-motion:reduce){.dh-pond{padding-top:0}}

        @media(prefers-reduced-motion:reduce){.delta-home *{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
      `}</style>

      <a className="skip" href="#work">Skip to case studies</a>
      <header className="dh-nav">
        <Link className="dh-logo" aria-label="Sananda Sengupta, back to top" href="#top">Sananda Sengupta</Link>
        <button className="dh-menu" aria-expanded={menu} aria-controls="dh-links" onClick={()=>setMenu(!menu)}>{menu?'Close':'Menu'}</button>
        <nav id="dh-links" aria-label="Main navigation" data-open={menu} onClick={()=>setMenu(false)}>
          <a href="#work">Work</a><a href="#about">About</a><a href="#process">Process</a><Link href="/archive">Archive</Link>
          <span aria-disabled="true" title="Resume PDF unavailable">Resume ↗</span><a href="#contact">Contact</a>
        </nav>
      </header>

      <a className="dh-toplink" href="#top">Back to top ↑</a>

<div className="dh-panorama" aria-hidden="true">
        <svg viewBox="0 0 887 1774" preserveAspectRatio="none" width="887" height="1774">
          <defs>
            <image id="river-source" href="/assets/river/continuous.webp" width="887" height="1774"/>
            <clipPath id="water-patch"><ellipse cx="669" cy="280" rx="17" ry="46" transform="rotate(23 669 280)"/></clipPath>

          </defs>
          <use href="#river-source"/>
          <path fill="#033c3e" d="M0 505 Q231 519 400 482 T887 443 V962 Q653 951 501 966 Q234 942 0 930Z"/>
          <g fill="none" stroke="#f3d899" strokeWidth="1.3">
            <path d="M0 570 Q64 623 205 597 M798 493 Q745 510 726 556 M797 572 Q805 533 887 512 M887 841 Q779 892 549 910 M616 913 Q728 911 887 857 M0 894 Q138 950 413 946"/>
          </g>
          <g clipPath="url(#water-patch)"><use href="#river-source" x="466" y="-302"/></g>
        </svg>
      </div>
      <PondLotus/>
      <div className="dh-boat" aria-hidden="true"><i/><b/></div>
      <button type="button" className="dh-sound" aria-pressed={sndOn} onClick={toggleSound}>{sndOn?'Sound on':'Sound off'}</button>
      {notice && <div className="dh-notice" role="status">{notice}</div>}
      <main className="dh-main" id="main">
        <section id="top" className="dh-scene dh-hero">
          <div className="dh-hero-content">
            <p>{HERO_COPY.hello}</p>
            <h1>{HERO_COPY.name}</h1>
            <p>{HERO_COPY.philosophy}</p>
            <a className="dh-action" href="#about">{HERO_COPY.invite} ↓</a>
          </div>

        </section>

        <div className="dh-estuary dh-pond">
          <div className="dh-print" aria-hidden="true"/>
          <section id="about" className="dh-scene dh-about" aria-labelledby="about-h"><div><p className="dh-kicker">
          <span className="dh-chapter">II · The still pond</span>Where “why” started
        </p>
        <h2 className="dh-title" id="about-h">
          The source
        </h2>
        <p><b>Every river starts small. Mine started with a drawing.</b></p>
        <p>In 2020, a non-profit in Abu Dhabi asked me to illustrate stories for specially-abled children. Every picture needed descriptive text beside it, so each child could follow the story in the way that worked for them.</p>
        <p>It was my first design brief, before I knew the word for it. The question it left me with still opens every project. <em>Who is this for, and how will they first meet it?</em></p>
        <p>Since then the question has travelled with me from school in Hyderabad and Dubai to a Bachelor of Design with a major in Interaction Design at JK Lakshmipat University (JKLU), Jaipur.</p>
        <details className="dh-approach">
          <summary>Ask first, build second.</summary>
        <p>
          I&apos;m a third-year interaction design student who starts with
          people, not pixels. Interviews, observation, diary studies and usage
          data tell me who a design is for and where the current experience gets
          in their way.
        </p>
        <p>
          Team projects with <b>real constraints</b> (accessibility needs, tight
          timelines, stakeholders who disagree) taught me to document decisions,
          test rough prototypes early, and let evidence settle arguments.
        </p>
        </details>
        <ul className="dh-skills" aria-label="Skills">
          <li>Interaction design</li>
          <li>User research</li>
          <li>Design thinking</li>
          <li>Prototyping</li>
          <li>Accessibility</li>
        </ul>
        <a className="dh-action" href="#work">Downstream to the work ↓</a>
        </div></section>
        </div>
        <section id="work" className="dh-scene dh-work" ref={journey} aria-labelledby="dh-work-title">
          <div className="dh-work-sticky">
            <div className="dh-threads" aria-hidden="true">{Array.from({length:13},(_,i)=><i key={i} style={{top:(i*6)+'%',left:(i%4-2)*4+'%',width:(95+i%5*6)+'%'}}/>)}</div>
            <div className="dh-work-head">
              <div><p className="dh-kicker"><span className="dh-chapter">III · The flowing river</span>Selected work</p>
              <h2 id="dh-work-title">Case studies</h2>
              <p>Three projects, from fieldwork in rural Rajasthan to app concepts built solo.</p></div>
              <div className="dh-work-counter">0{current+1} / 0{projects.length}
                <div className="dh-pagination">{projects.map((p,i)=><button type="button" key={p.slug} aria-label={'Show '+p.title} aria-current={current===i?'true':undefined} onClick={()=>jumpProject(i)}/>)}</div>
              </div>
            </div>
            <div className="dh-direct" aria-label="Direct project access">{projects.map((p,i)=><button key={p.slug} onClick={()=>jumpProject(i)} aria-current={current===i?'true':undefined}>{p.title}</button>)}</div>
            <div className="dh-swipe"><button type="button" aria-label="Previous project" disabled={current===0} onClick={()=>jumpProject(current-1)}>←</button><span aria-live="polite">{current+1} / {projects.length}</span><button type="button" aria-label="Next project" disabled={current===projects.length-1} onClick={()=>jumpProject(current+1)}>→</button></div>
            <div className="dh-track" role="region" aria-label="Case studies" ref={track}>
              {projects.map((p,i)=><article className="dh-project" id={p.slug} key={p.slug}>
                {p.ready ? <Link className="dh-project-media" href={p.href} aria-label={'Open '+p.title} onFocus={()=>{if(journey.current?.dataset.pinned==='true' && current!==i)jumpProject(i)}}>
                  {p.slug === 'echo-chambers' ? <div className="dh-vinyl"><div aria-hidden="true">{Array.from({length:24},(_,k)=><i key={k} style={{inset:(k*1.35+1)+'%'}}/>)}</div><img src="/assets/river/record.webp" alt="Red and black sound wave record sleeve"/></div> : <img src={p.image} alt={p.alt} loading="eager"/>}
                </Link> : <div className="dh-project-media"><img src={p.image} alt={p.alt}/></div>}
                <div className="dh-project-info">
                  <p className="dh-kind">{p.kind}</p>
                  <h3>{p.title}</h3><p>{p.summary}</p>
                  {p.ready ? <Link className="dh-action" href={p.href} onFocus={()=>{if(journey.current?.dataset.pinned==='true' && current!==i)jumpProject(i)}}>Read case study <span aria-hidden="true">→</span></Link> : <p className="dh-pending">Case study unavailable</p>}
                </div>
              </article>)}
            </div>
          </div>
        </section>

        <div className="dh-estuary dh-lower">
        <div className="dh-print" aria-hidden="true"/>
        <section id="process" className="dh-scene dh-delta">
          <div><p className="dh-kicker"><span className="dh-chapter">IV · The mangrove delta</span>Design process</p>
            <h2>Patience, then precision.</h2>
            <p>Six steps I return to on every project. The order flexes; the evidence doesn&apos;t.</p>
            <ol className="dh-steps">
            {PROCESS_STEPS.map((step) => (
              <li
                key={step.num}
                className="dh-stage"
              >
                <span className="num dh-type">{step.num}</span>
                <h3 className="dh-type"><span>{step.title}</span><button type="button" aria-expanded={stepOpen===step.num} aria-controls={'process-'+step.num} onClick={()=>setStepOpen(stepOpen===step.num?null:step.num)}>{step.title}</button></h3>
                <div id={'process-'+step.num} data-open={stepOpen===step.num}>
                <p className="proc-desc">{step.description}</p>
                {step.exampleProject && (
                  <p className="eg">
                    <span>In practice</span>
                    {step.num === '01' ? (
                      <>
                        {step.exampleText}
                        <i>{step.exampleProject}</i>.
                      </>
                    ) : (
                      <>
                        <i>{step.exampleProject}</i>
                        {step.exampleText}
                      </>
                    )}
                  </p>
                )}
                </div>
              </li>
            ))}
          </ol>
          </div>
        </section>
        <section id="contact" className="dh-scene dh-sea">
          <div className="dh-sea-content"><p className="dh-kicker"><span className="dh-chapter">V · The open sea</span>Where the river meets the sea</p>
            <h2 className="dh-title" id="contact-h">
              Let&apos;s create something meaningful together.
            </h2>
            <p className="body">
              You followed the river all the way down, and that&apos;s the kind
              of curiosity I design for. I&apos;m looking for design
              internships. If your team has room for a student who cares about
              research as much as pixels, I&apos;d love to talk.
            </p>
            
            <a className="dh-action" href="mailto:sananda2105@gmail.com">Get in touch →</a>
            <div className="dh-email"><a href="mailto:sananda2105@gmail.com">sananda2105@gmail.com</a><button onClick={async()=>{try{await navigator.clipboard.writeText('sananda2105@gmail.com');setCopied(true);window.setTimeout(()=>setCopied(false),1800)}catch{setCopied(false)}}}>{copied?'Copied':'Copy'}</button></div>
          </div>
        </section>
        </div>
        <footer className="dh-footer">
          <div><strong>Sananda Sengupta</strong><br/>Designing with research first, pixels after.</div>
          <nav aria-label="Footer"><a href="https://www.linkedin.com/in/sananda-sengupta/">LinkedIn</a><a href="https://www.instagram.com/euphoricsandy/">Art</a><a href="https://www.instagram.com/segmentedframes/">Photography</a><a href="mailto:sananda2105@gmail.com">Email</a><a href="#top">↑ Back upstream</a></nav>
          <div>© 2026 Sananda Sengupta<br/>Interaction design student · open to internships</div>
        </footer>
      </main>
    </div>
  );
}
