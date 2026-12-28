'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { CASE_STUDIES, ART_PIECES, JAIPUR_PHOTOS } from '@/data/portfolio';

const projects = CASE_STUDIES.filter(p => p.ready);
const chapters = [
  ['top', 'The source'], ['work', 'The current'], ['about', 'Beneath the surface'],
  ['process', 'The delta'], ['contact', 'The open sea']
];
const accent = ['#E8B1B9', '#E4C5A0', '#C8CB9C', '#E0D3BC'];

export default function HomeClient() {
  const journey = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState('top');
  const [current, setCurrent] = useState(0);
  const [copied, setCopied] = useState(false);
  const [motion, setMotion] = useState(true);

  useEffect(() => {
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
      const compact = innerHeight < 540;
      el.style.setProperty('--travel', motion && !compact ? range + 'px' : '0px');
      el.dataset.pinned = motion && !compact ? 'true' : 'false';
      draw();
    }
    function draw() {
      if (!el || !row || !page) return;
      const rect = el.getBoundingClientRect();
      const pinned = el.dataset.pinned === 'true';
      const p = pinned && range ? clamp(-rect.top / range) : 0;
      row.style.transform = pinned ? 'translate3d(' + (-p * range) + 'px,0,0)' : 'none';
      setCurrent(Math.min(projects.length - 1, Math.max(0, Math.round(p * (projects.length - 1)))));
      let selected = 'top';
      for (const [id] of chapters) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top < innerHeight * .42) selected = id;
      }
      setActive(selected);
      if (motion && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        page.querySelectorAll<HTMLElement>('[data-drift]').forEach(item => {
          const host = item.closest('section');
          if (!host) return;
          const r = host.getBoundingClientRect();
          if (r.bottom < 0 || r.top > innerHeight) return;
          const displacement = Math.max(-90, Math.min(90, -r.top * Number(item.dataset.drift || '.1')));
          item.style.setProperty('--drift', displacement + 'px');
        });
      }
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(() => { frame = 0; draw(); }); }
    const ro = new ResizeObserver(measure);
    ro.observe(el); ro.observe(row);
    measure();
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
        .delta-home{--paper:#F1ECD9;--forest:#243F2B;--green:#526B38;--lime:#BDC77D;--river:#507B83;--ink:#172C22;--pink:#E8B1B9;--gutter:clamp(24px,7vw,110px);font-family:Archivo,'Instrument Sans',Arial,sans-serif;background:var(--forest);color:var(--paper);font-size:16px;line-height:1.5;isolation:isolate}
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
        .dh-rail{position:fixed;z-index:40;left:18px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;gap:19px;padding:9px 0}
        .dh-rail:before{content:'';position:absolute;top:8px;bottom:8px;width:1px;background:#b9c485;left:50%;z-index:-1}
        .dh-rail a{display:block;width:12px;height:12px;border-radius:50%;background:var(--forest);border:1.5px solid var(--paper)}
        .dh-rail a[aria-current="location"]{background:var(--pink);border:2px solid var(--forest);outline:1px solid var(--pink)}
        .dh-toplink{position:fixed;z-index:45;bottom:20px;right:20px;background:var(--forest);color:var(--paper);padding:10px 13px;font-size:12px;border:1px solid #b9c485}
        .delta-home .dh-main{background:none;overflow:visible}
        .delta-home .dh-scene{position:relative;isolation:isolate;scroll-margin-top:0}
        .dh-hero{min-height:100svh;display:grid;grid-template-columns:1.04fr .96fr;align-items:center;overflow:hidden;padding:112px var(--gutter) 106px;background:var(--forest)}
        .dh-hero-content{position:relative;z-index:3;max-width:760px}
        .dh-kicker{font-size:12px;font-weight:600;letter-spacing:.13em;text-transform:uppercase}
        .dh-hero h1{font-weight:700;letter-spacing:-.085em;line-height:.85;font-size:clamp(76px,9vw,154px);margin:31px 0 32px}
        .dh-hero h1 span{display:block;color:var(--lime)}
        .dh-intro{max-width:43ch;font-size:clamp(16px,1.35vw,21px);line-height:1.55}
        .dh-action{display:inline-flex;align-items:center;gap:26px;min-height:48px;padding:12px 20px;background:var(--paper);color:var(--ink)!important;font-weight:600;margin-top:29px}
        .dh-action:hover{background:var(--pink)}
        .dh-meta{display:flex;gap:18px;flex-wrap:wrap;font-size:12px;margin-top:19px;color:#D0DCAB}
        .dh-hero-water{position:absolute;z-index:0;right:-14%;top:-18%;width:64%;height:137%;background:var(--river);border-radius:46% 0 0 55% / 27% 0 0 73%;transform:rotate(-12deg) translateY(var(--drift,0px));pointer-events:none}
        .dh-bank{position:absolute;z-index:1;bottom:-20%;right:-16%;width:56%;height:51%;border-radius:67% 0 0 0;background:#82934B;transform:rotate(-8deg) translateY(var(--drift,0px));pointer-events:none}
        .dh-hero-visual{position:relative;z-index:2;align-self:stretch;min-height:360px;pointer-events:none}
        .dh-rings{position:absolute;inset:15% -5% 12% 0;display:grid;place-items:center;transform:translateY(var(--drift,0px))}
        .dh-rings i{position:absolute;border:1px solid #D6DEBC;border-radius:50%;width:var(--ring);height:calc(var(--ring) * .65);opacity:.7;animation:dh-ripple 6s ease-in-out infinite alternate}
        @keyframes dh-ripple{to{transform:scale(1.07);opacity:.27}}
        .dh-lotus{position:absolute;width:clamp(140px,25vw,410px);left:9%;top:32%;object-fit:contain;transform:translateY(var(--drift,0px)) rotate(-9deg)}
        .dh-fireflies{position:absolute;inset:0;pointer-events:none}
        .dh-fireflies i{display:block;position:absolute;width:4px;height:4px;background:#E9D38A;border-radius:50%;animation:dh-fire 4s ease-in-out infinite alternate}
        @keyframes dh-fire{from{transform:translate(0,0);opacity:.35}to{transform:translate(18px,-20px);opacity:1}}
        .dh-scrolllabel{position:absolute;bottom:24px;left:var(--gutter);font-size:12px;letter-spacing:.06em}
        .dh-work{height:calc(100svh + var(--travel,0px));background:var(--river);color:var(--paper)}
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
        .dh-pagination{display:flex;gap:6px;margin:22px var(--gutter) 0}
        .dh-pagination button{border:0;background:transparent;flex:1;position:relative;text-align:left;font-size:11px;padding:13px 0 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .dh-pagination button:before{position:absolute;top:0;left:0;right:0;height:2px;background:#A3C0BC;content:''}
        .dh-pagination button[aria-current="true"]:before{background:var(--paper);height:4px}
        .dh-work[data-pinned="false"]{height:auto}
        .dh-work[data-pinned="false"] .dh-work-sticky{position:relative;height:auto;padding:100px 0 60px;overflow:visible}
        .dh-work[data-pinned="false"] .dh-track{flex-direction:column;width:100%;gap:42px}
        .dh-work[data-pinned="false"] .dh-pagination,.dh-work[data-pinned="false"] .dh-work-counter{display:none}
        .dh-about{min-height:85svh;display:grid;grid-template-columns:1fr .8fr;align-items:center;gap:5vw;overflow:hidden;padding:110px var(--gutter);background:#D5DCAF;color:var(--ink)}
        .dh-about h2,.dh-delta h2,.dh-sea h2{font-size:clamp(55px,7.2vw,118px);line-height:.94;font-weight:700;letter-spacing:-.075em;margin:18px 0 30px}
        .dh-about p:not(.dh-kicker){font-size:clamp(17px,1.65vw,24px);max-width:44ch;margin:0 0 20px}
        .dh-about .dh-action{background:var(--forest);color:var(--paper)!important}
        .dh-about-visual{position:relative;min-height:380px;display:grid;place-items:center}
        .dh-about-visual:before{content:'';position:absolute;inset:0 -16% -6% -4%;background:#A2B36F;border-radius:52% 47% 36% 58%;transform:translateY(var(--drift,0px))}
        .dh-fish{position:absolute;width:64%;left:8%;top:16%;transform:translateY(var(--drift,0px)) rotate(-8deg)}
        .dh-tiger{position:absolute;width:48%;right:-3%;bottom:6%;transform:translateY(var(--drift,0px)) rotate(-90deg)}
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
        .dh-sea{min-height:76svh;background:#263F43;color:var(--paper);padding:105px var(--gutter) 25px;overflow:hidden;display:flex;flex-direction:column;justify-content:center}
        .dh-sea-content{position:relative;z-index:2;max-width:920px;margin:auto 0}
        .dh-sea h2{max-width:900px;color:#F1ECD9}
        .dh-sea p:not(.dh-kicker){font-size:clamp(17px,1.65vw,24px);max-width:43ch}
        .dh-sea .dh-action{background:var(--pink)}
        .dh-email{display:flex;align-items:center;flex-wrap:wrap;gap:12px;margin-top:20px;font-size:15px}
        .dh-email button{background:none;border:1px solid #A3C0BC;padding:5px 10px}
        .dh-sea-plane{position:absolute;bottom:-48%;left:18%;width:115%;height:94%;background:#507B83;border-radius:49% 48% 0 0;transform:translateY(var(--drift,0px));pointer-events:none}
        .dh-footer{position:relative;z-index:2;display:flex;justify-content:space-between;flex-wrap:wrap;gap:16px;border-top:1px solid #A3C0BC;padding:22px 0 0;margin-top:80px;font-size:12px}
        .dh-footer nav{display:flex;flex-wrap:wrap;gap:18px}
        .dh-footer a:hover{text-decoration:underline}
        @media(max-width:800px){.delta-home{--gutter:24px}.dh-rail{display:none}.delta-home .dh-nav{padding:10px 18px}.dh-nav .dh-logo{font-size:16px}.dh-nav nav{gap:12px;font-size:12px}.dh-nav nav a:last-child{padding:5px 8px}.dh-hero{grid-template-columns:1fr;align-content:center;min-height:100svh;padding-top:108px;padding-bottom:64px;gap:6px}.dh-hero h1{font-size:clamp(68px,14vw,108px);margin:22px 0}.dh-hero-content{max-width:600px}.dh-hero-visual{min-height:190px;max-height:270px}.dh-hero-water{width:100%;height:52%;top:auto;bottom:-15%;right:-32%;border-radius:50% 0 0 0;transform:translateY(var(--drift,0px))}.dh-bank{width:65%;height:21%;right:-20%;bottom:-13%}.dh-lotus{width:clamp(125px,35vw,240px);left:45%;top:5%}.dh-rings{inset:0 -3% 0 40%}.dh-rings i{max-width:100%;max-height:100%}.dh-scrolllabel{bottom:17px}.dh-work-head{padding-bottom:16px}.dh-work-head h2{font-size:clamp(30px,6vw,52px)}.dh-work-head p{font-size:12px}.dh-project{grid-template-columns:1fr;gap:17px;min-height:0;align-items:start}.dh-project-media{height:clamp(185px,35svh,400px)}.dh-project-info h3{font-size:clamp(31px,7.5vw,48px);margin:8px 0 10px}.dh-project-info p{font-size:15px;line-height:1.4}.dh-project-info .dh-action{margin-top:13px;min-height:42px;padding:9px 14px;font-size:13px}.dh-pagination{margin-top:18px}.dh-pagination button{font-size:10px}.dh-work-sticky{padding-top:60px}.dh-about{grid-template-columns:1fr;padding:85px var(--gutter);gap:10px}.dh-about-visual{min-height:300px}.dh-delta{padding:80px var(--gutter)}.dh-delta-head{grid-template-columns:1fr;gap:20px}.dh-gallery{grid-template-columns:1fr 1fr}.dh-gallery figure:nth-child(2){margin-top:28px}.dh-gallery figure:nth-child(3){grid-column:1/-1}.dh-gallery img{height:clamp(180px,46vw,350px)}.dh-sea{padding:88px var(--gutter) 70px}.dh-toplink{right:12px;bottom:12px;font-size:11px;padding:8px}.dh-gallery figure:nth-child(3) img{height:clamp(220px,50vw,420px)}}
        @media(max-width:400px){.dh-nav nav{gap:9px}.dh-nav .dh-logo{max-width:95px}.dh-hero h1{font-size:64px}.dh-hero-visual{min-height:150px}.dh-project-media{height:clamp(160px,28svh,230px)}.dh-pagination button{font-size:9px}.dh-work-head p{max-width:28ch}}
        @media(max-height:680px) and (min-width:801px){.dh-project-media{height:45svh}.dh-project h3{font-size:clamp(34px,4vw,60px)}.dh-work-head h2{font-size:40px}}
        @media(prefers-reduced-motion:reduce){.delta-home *{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
      `}</style>

      <a className="skip" href="#work">Skip to case studies</a>
      <header className="dh-nav">
        <Link className="dh-logo" href="/">Sananda Sengupta</Link>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a><a href="#about">About</a><Link href="/archive">Archive</Link><a href="#contact">Contact</a>
        </nav>
      </header>
      <nav className="dh-rail" aria-label="Journey progress">
        {chapters.map(([id,name]) => <a key={id} href={'#'+id} title={name} aria-label={name} aria-current={active===id?'location':undefined}/>)}
      </nav>
      <a className="dh-toplink" href="#top">Back to top ↑</a>

      <main className="dh-main" id="main">
        <section id="top" className="dh-scene dh-hero">
          <div className="dh-hero-water" data-drift=".12" aria-hidden="true"/>
          <div className="dh-bank" data-drift=".05" aria-hidden="true"/>
          <div className="dh-hero-content">
            <p className="dh-kicker">Sananda Sengupta / Interaction design</p>
            <h1>Follow the <span>question.</span></h1>
            <p className="dh-intro">I’m a third-year interaction design student. I look closely at everyday experiences, ask why, and use research to design for the people behind them.</p>
            <a href="#work" className="dh-action">Explore my work <span aria-hidden="true">↘</span></a>
            <div className="dh-meta"><span>Open to design internships · 2027</span><span>Dubai / Jaipur</span></div>
          </div>
          <div className="dh-hero-visual" aria-hidden="true">
            <div className="dh-rings" data-drift=".08">{[85,72,59,46].map(n=><i key={n} style={{'--ring':n+'%'} as React.CSSProperties}/>)}</div>
            <img className="dh-lotus" src="/assets/river/lotus.webp" alt="" data-drift=".17"/>
            <div className="dh-fireflies">{Array.from({length:12},(_,i)=><i key={i} style={{left:(10+(i*37)%83)+'%',top:(8+(i*23)%77)+'%',animationDelay:(i*.29)+'s'}}/>)}</div>
          </div>
          <a className="dh-scrolllabel" href="#work">Follow the current ↓</a>
        </section>

        <section id="work" className="dh-scene dh-work" ref={journey} aria-labelledby="dh-work-title">
          <div className="dh-work-sticky">
            <div className="dh-work-head">
              <div><h2 id="dh-work-title">The current.</h2><p>Selected design work · scroll to explore</p></div>
              <span className="dh-work-counter">{String(current+1).padStart(2,'0')} / {String(projects.length).padStart(2,'0')}</span>
            </div>
            <div className="dh-track" ref={track}>
              {projects.map((p,i)=><article className="dh-project" key={p.slug}>
                <Link className="dh-project-media" style={{'--panel':accent[i%accent.length]} as React.CSSProperties} href={p.href} aria-label={'Open '+p.title} onFocus={()=>{if(journey.current?.dataset.pinned==='true' && current!==i)jumpProject(i)}}>
                  <img src={p.image} alt={p.alt} loading={i===0?'eager':'lazy'}/>
                </Link>
                <div className="dh-project-info">
                  <p className="dh-kind">{p.kind.replace(' · solo, 5 weeks',' · 5 weeks')}</p>
                  <h3>{p.title}</h3><p>{p.summary}</p>
                  <Link className="dh-action" href={p.href} onFocus={()=>{if(journey.current?.dataset.pinned==='true' && current!==i)jumpProject(i)}}>Read case study <span aria-hidden="true">↗</span></Link>
                </div>
              </article>)}
            </div>
            <div className="dh-pagination" aria-label="Jump to a case study">{projects.map((p,i)=><button type="button" key={p.slug} aria-current={current===i?'true':undefined} onClick={()=>jumpProject(i)}>{p.title}</button>)}</div>
          </div>
        </section>

        <section id="about" className="dh-scene dh-about">
          <div>
            <p className="dh-kicker">Beneath the surface</p>
            <h2>Look a little longer.</h2>
            <p>I study interaction design at JK Lakshmipat University, Jaipur. For me, design begins with observation: how people behave, what they feel, and what they need but don't always say.</p>
            <p>My interest in illustration, travel and art history shapes the way I notice details and tell stories.</p>
            <Link href="/archive" className="dh-action">More about my creative practice ↗</Link>
          </div>
          <div className="dh-about-visual" aria-hidden="true">
            <img className="dh-fish" src="/assets/archive/art/fish.webp" alt="" data-drift=".12" loading="lazy"/>
            <img className="dh-tiger" src="/assets/river/tiger-swim.webp" alt="" data-drift=".22" loading="lazy"/>
          </div>
        </section>

        <section id="process" className="dh-scene dh-delta">
          <div className="dh-delta-head">
            <div><p className="dh-kicker">The delta / Beyond design</p><h2>Two ways of looking.</h2></div>
            <p>Drawing and photography are ways of slowing down and paying attention. They inform how I see the world, and how I design within it.</p>
          </div>
          <div className="dh-gallery">
            <figure><img src={ART_PIECES[0].src} alt={ART_PIECES[0].alt} loading="lazy"/><figcaption>{ART_PIECES[0].title} · Digital illustration</figcaption></figure>
            <figure><img src={JAIPUR_PHOTOS[0].src} alt={JAIPUR_PHOTOS[0].title} loading="lazy"/><figcaption>{JAIPUR_PHOTOS[0].title} · Photography</figcaption></figure>
            <figure><img src={ART_PIECES[2].src} alt={ART_PIECES[2].alt} loading="lazy"/><figcaption>{ART_PIECES[2].title} · Acrylic on paper</figcaption></figure>
          </div>
          <div className="dh-archive-links"><Link href="/archive">Explore the archive ↗</Link><a href="https://www.instagram.com/euphoricsandy/" target="_blank" rel="noreferrer">Digital art ↗</a><a href="https://www.instagram.com/segmentedframes/" target="_blank" rel="noreferrer">Photography ↗</a></div>
        </section>

        <section id="contact" className="dh-scene dh-sea">
          <div className="dh-sea-plane" data-drift=".08" aria-hidden="true"/>
          <div className="dh-sea-content"><p className="dh-kicker">The open sea</p>
            <h2>Where do we go from here?</h2>
            <p>I’m looking for design internship opportunities in 2027. I'd love to hear about the problems you're exploring.</p>
            <a className="dh-action" href="mailto:sananda2105@gmail.com">Let's get in touch ↗</a>
            <div className="dh-email"><a href="mailto:sananda2105@gmail.com">sananda2105@gmail.com</a><button onClick={async()=>{try{await navigator.clipboard.writeText('sananda2105@gmail.com');setCopied(true);window.setTimeout(()=>setCopied(false),1800)}catch{setCopied(false)}}}>{copied?'Copied':'Copy email'}</button></div>
          </div>
          <footer className="dh-footer"><span>© 2026 Sananda Sengupta</span><nav aria-label="Footer"><a href="https://www.linkedin.com/in/sananda-sengupta/" target="_blank" rel="noreferrer">LinkedIn</a><Link href="/archive">Archive</Link><a href="#work">Projects</a><a href="#top">Back to top ↑</a></nav></footer>
        </section>
      </main>
    </div>
  );
}
