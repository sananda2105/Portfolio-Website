'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { CASE_STUDIES } from '@/data/portfolio';

const projects = CASE_STUDIES.filter(p => p.ready);

const questions = [
  'How does music shape the way we feel?',
  'When should a travel guide stay quiet?',
  'What happens when a poster is too public?',
  'What makes something worth repairing?'
];

export default function HomeClient() {
  const journey = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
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
    let frame = 0;
    let range = 0;
    const clamp = (v: number) => Math.max(0, Math.min(1, v));
    function measure() {
      if (!el || !row) return;
      range = Math.max(0, row.scrollWidth - el.clientWidth);
      const compact = innerHeight < 565 || (innerHeight < 660 && innerWidth <= 800);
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
      const portrait = window.matchMedia('(max-aspect-ratio: 9/8), (max-width: 680px)').matches;
      const boat = page.querySelector<HTMLElement>('.dh-boat')!;
      const width = hero.clientWidth;
      const vh = window.innerHeight;
      const trip = clamp(-h.top/h.height);
      const t = motion ? clamp(trip/.63) : 0;
      const path = portrait
        ? [[85,71],[83,74],[76,77],[62,81],[42,84],[22,86],[10,90]]
        : [[77,49],[76,55],[69,62],[56,70],[39,74],[23,78],[9,85]];
      const distance = t * (path.length - 1);
      const n = Math.min(path.length - 2, Math.floor(distance));
      const [x,y] = path[n], dx = path[n+1][0]-x, dy = path[n+1][1]-y;
      const enter = clamp((trip-.63)/.37);
      const end = page.querySelector<HTMLElement>('.dh-estuary')!.getBoundingClientRect();
      const progress = clamp((vh-end.top)/Math.max(1,end.height));
      const exit = clamp((vh-end.top)/(vh*.44));
      const across = pinned ? p : clamp(-rect.top/Math.max(1,rect.height-vh));
      let bx = width*(x+dx*(distance-n))/100;
      let by = h.top+h.height*(y+dy*(distance-n))/100;
      let angle = Math.atan2(dy*h.height,dx*width)*180/Math.PI-90;
      if(enter>0 && motion){
        const edge = width <= 800 ? 2.55 : 48.5+1.6*Math.sin(progress*12);
        const lane = 9+across*(width<=800?60:76);
        bx = width*((1-exit)*lane+exit*edge)/100;
        by = (1-enter)*h.height*((portrait ? .90 : .85)-.63)+enter*vh*(.933-.018*Math.sin(across*Math.PI*2)-exit*.34);
        angle = enter<1?75-165*enter:-90-90*exit;
        if(width>800 && progress>.83){
          const berth=clamp((progress-.83)/.17);
          bx+=width*.28*berth;
          by+=(end.top+end.height*.927-by)*berth;
          angle+=90*berth;
        }
      }
      boat.style.left=bx+'px';
      boat.style.top=by+'px';
      boat.style.rotate=angle+'deg';
      boat.style.scale=String(1-enter*(width <= 800 ? .54 : .49));
      page.classList.toggle('downstream', window.scrollY>48);
      page.style.setProperty('--tide',(-10*across)+'%');
      row.style.transform = pinned ? 'translate3d(' + (-p * range) + 'px,0,0)' : 'none';
      setCurrent(Math.min(projects.length - 1, Math.max(0, Math.round(p * (projects.length - 1)))));

    }
    function schedule() { if (!frame) frame = requestAnimationFrame(() => { frame = 0; draw(); }); }
    const ro = new ResizeObserver(measure);
    ro.observe(el); ro.observe(row);
    measure();
    const anchor=window.location.hash.slice(1);
    if(['about','process','contact'].includes(anchor)){
      document.getElementById(anchor)?.scrollIntoView({behavior:'instant',block:'start'});
    }
    window.addEventListener('scroll', schedule, {passive:true});
    window.addEventListener('resize', measure);
    return () => { ro.disconnect(); cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', measure); };
  }, [motion]);

  function jumpProject(index: number) {
    const el = journey.current, row = track.current;
    if (!el || !row) return;
    const panel = row.children[index] as HTMLElement | undefined;
    if (!panel) return;
    if (el.dataset.pinned === 'true') {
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
        .dh-work{height:calc(100svh + var(--travel,300vw));background:var(--river);color:var(--paper)}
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
        @media(prefers-reduced-motion:reduce){.delta-home *{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
      `}</style>

      <a className="skip" href="#work">Skip to case studies</a>
      <header className="dh-nav">
        <Link className="dh-logo" href="#top">Sananda Sengupta</Link>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a><a href="#about">About</a><Link href="/archive">Archive</Link><a href="#contact">Contact</a>
        </nav>
      </header>

      <a className="dh-toplink" href="#top">Back to top ↑</a>

      <div className="dh-boat" aria-hidden="true"><i/><b/></div>
      <main className="dh-main" id="main">
        <section id="top" className="dh-scene dh-hero">
          <div className="dh-hero-content">
            <h1>Follow the<br/>question<span>.</span></h1>
            <p>I’m Sananda, an interaction design student.</p>
            <a className="dh-action" href="#work">Selected work ↓</a>
          </div>

        </section>

        <section id="work" className="dh-scene dh-work" ref={journey} aria-labelledby="dh-work-title">
          <div className="dh-work-sticky">
            <div className="dh-threads" aria-hidden="true">{Array.from({length:13},(_,i)=><i key={i} style={{top:(i*6)+'%',left:(i%4-2)*4+'%',width:(95+i%5*6)+'%'}}/>)}</div>
            <div className="dh-work-head">
              <h2 id="dh-work-title">Selected work</h2>
              <div className="dh-work-counter">0{current+1} / 0{projects.length}
                <div className="dh-pagination">{projects.map((p,i)=><button type="button" key={p.slug} aria-label={'Show '+p.title} aria-current={current===i?'true':undefined} onClick={()=>jumpProject(i)}/>)}</div>
              </div>
            </div>
            <div className="dh-track" ref={track}>
              {projects.map((p,i)=><article className="dh-project" key={p.slug}>
                <Link className="dh-project-media" href={p.href} aria-label={'Open '+p.title} onFocus={()=>{if(journey.current?.dataset.pinned==='true' && current!==i)jumpProject(i)}}>
                  {p.slug === 'echo-chambers' ? <div className="dh-vinyl"><div aria-hidden="true">{Array.from({length:24},(_,k)=><i key={k} style={{inset:(k*1.35+1)+'%'}}/>)}</div><img src="/assets/river/record.webp" alt="Red and black sound wave record sleeve"/></div> : <img src={p.image} alt={p.alt} loading="eager"/>}
                </Link>
                <div className="dh-project-info">
                  <p className="dh-kind">{p.kind.split(' · ')[0]}</p>
                  <h3>{p.title}</h3><p>{questions[i]}</p>
                  <Link className="dh-action" href={p.href} onFocus={()=>{if(journey.current?.dataset.pinned==='true' && current!==i)jumpProject(i)}}>View case study <span aria-hidden="true">↗</span></Link>
                </div>
              </article>)}
            </div>
          </div>
        </section>

        <div className="dh-estuary">
        <div className="dh-print" aria-hidden="true"/>
        <section id="about" className="dh-scene dh-about">
          <div>
            <p className="dh-kicker">Beneath the surface</p>
            <h2>Look a little longer.</h2>
            <p>I study interaction design at JK Lakshmipat University, Jaipur. For me, design begins with observation: how people behave, what they feel, and what they need but don't always say.</p>
            <p>My interest in illustration, travel and art history shapes the way I notice details and tell stories.</p>
            <Link href="/archive" className="dh-action">More about my creative practice ↗</Link>
          </div>

        </section>

        <section id="process" className="dh-scene dh-delta">
          <div className="dh-delta-head">
            <div><p className="dh-kicker">The delta / Beyond design</p><h2>Two ways of looking.</h2></div>
            <p>Drawing and photography are ways of slowing down and paying attention. They inform how I see the world, and how I design within it.</p>
          </div>
          <div className="dh-archive-links"><Link href="/archive">Explore the archive ↗</Link><a href="https://www.instagram.com/euphoricsandy/" target="_blank" rel="noreferrer">Digital art ↗</a><a href="https://www.instagram.com/segmentedframes/" target="_blank" rel="noreferrer">Photography ↗</a></div>
        </section>

        <section id="contact" className="dh-scene dh-sea">

          <div className="dh-sea-content"><p className="dh-kicker">The open sea</p>
            <h2>Where do we go from here?</h2>
            <p>I’m looking for design internship opportunities in 2027. I'd love to hear about the problems you're exploring.</p>
            <a className="dh-action" href="mailto:sananda2105@gmail.com">Let's get in touch ↗</a>
            <div className="dh-email"><a href="mailto:sananda2105@gmail.com">sananda2105@gmail.com</a><button onClick={async()=>{try{await navigator.clipboard.writeText('sananda2105@gmail.com');setCopied(true);window.setTimeout(()=>setCopied(false),1800)}catch{setCopied(false)}}}>{copied?'Copied':'Copy email'}</button></div>
          </div>
        </section>
        </div>
        <footer className="dh-footer"><span>© 2026 Sananda Sengupta</span><nav aria-label="Footer"><a href="https://www.linkedin.com/in/sananda-sengupta/" target="_blank" rel="noreferrer">LinkedIn</a><Link href="/archive">Archive</Link><a href="#work">Projects</a></nav></footer>
      </main>
    </div>
  );
}
