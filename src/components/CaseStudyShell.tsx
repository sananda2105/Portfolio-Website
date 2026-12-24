'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import '@/app/work/smp/case-study.css';

const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));
const smooth = (n: number) => n * n * (3 - 2 * n);
const chapters = [
  ['assumption','The assumption'],['research','What we found'],['reframing','Reframing'],
  ['approaches','Exploring approaches'],['testing','Testing'],['trying-again','Trying again'],['outcome','The outcome'],
];
const stem = 'M12 4 C4 24 21 40 12 58 S3 92 12 108 S23 142 12 158 S3 191 12 208 S22 236 12 252';
type FanCard = { el: HTMLElement; x: number; y: number; angle: number };

export default function CaseStudyShell({children}: {children: React.ReactNode}) {
  const root = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLElement>(null);

  useEffect(() => {
    const host = root.current;
    if (!host) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const groups = Array.from(host.querySelectorAll<HTMLElement>('[data-reveal]')).map(el => ({
      el,
      kind: el.dataset.reveal,
      cards: Array.from(el.querySelectorAll<HTMLElement>('[data-fan], [data-slide]')).map(el => ({el,x:0,y:0,angle:0})),
      current: null as number | null,
      target: 1,
    }));

    const layers = Array.from(host.querySelectorAll<HTMLElement | SVGElement>('[data-parallax], [data-bloom]')).map(el => ({
      el, stage: el.closest('.smp-section')!, current: null as number | null, target: 0,
      depth: Number(el.getAttribute('data-parallax') || 0), bloom: el.getAttribute('data-bloom'),
    }));
    const sections = chapters.map(([id]) => document.getElementById(id));
    const buds = Array.from(progress.current?.querySelectorAll<HTMLAnchorElement>('a') || []);
    let frame = 0;
    let lastTime = 0;
    let needsMeasure = true;
    let disposed = false;

    // Align the actual bottom-center pivots to one hinge, even when the
    // responsive grid changes. Layout offsets are unaffected by transforms.
    const measure = () => {
      for (const group of groups) {
        if (group.kind !== 'fan') continue;
        const hingeX = group.el.clientWidth / 2;
        const tallest = Math.max(...group.cards.map(card => card.el.offsetHeight));
        const hingeY = Math.min(group.el.clientHeight - 12,
          window.innerWidth <= 700 ? tallest + 12 : (group.el.clientHeight + tallest) / 2);
        group.cards.forEach((card: FanCard) => {
          card.x = hingeX - (card.el.offsetLeft + card.el.offsetWidth / 2);
          card.y = hingeY - (card.el.offsetTop + card.el.offsetHeight);
          card.angle = parseFloat(getComputedStyle(card.el).getPropertyValue('--rotation')) || 0;
        });
      }
      needsMeasure = false;
    };

    function schedule() {
      if (!frame && !disposed) frame = requestAnimationFrame(draw);
    }

    function draw(now: number) {
      frame = 0;
      const height = window.innerHeight;
      const width = window.innerWidth;
      const max = document.documentElement.scrollHeight - height;
      const delta = lastTime ? Math.min(64, now - lastTime) : 16;
      lastTime = now;
      const reduce = motion.matches;
      const blend = 1 - Math.exp(-delta / 115);
      let moving = false;

      // Read the layout first, then apply transforms. No horizontal input is read.
      if (needsMeasure) measure();
      for (const group of groups) {
        const top = group.el.getBoundingClientRect().top;
        group.target = reduce ? 1 : clamp((height * 1.02 - top) / (height * 0.72));
      }

      const sectionTops = sections.map(el => el?.getBoundingClientRect().top ?? Infinity);
      const active = sectionTops.reduce((idx, top, i) => top < height * .56 ? i : idx, -1);
      const vineProgress = active < 0 ? 0 : active === chapters.length - 1 ? 1 :
        (active + clamp((height * .56 - sectionTops[active]) / Math.max(1, sectionTops[active+1] - sectionTops[active]))) / (chapters.length - 1);
      progress.current?.style.setProperty('--progress', String(max > 0 ? clamp(vineProgress) : 0));
      buds.forEach((bud,i) => {
        bud.dataset.grown = String(i <= active);
        if (i === active) bud.setAttribute('aria-current','location'); else bud.removeAttribute('aria-current');
      });
      for (const layer of layers) {
        const rect = layer.stage.getBoundingClientRect();
        const distance = clamp((height/2 - rect.top - rect.height/2) / (height/2 + rect.height/2), -1, 1);
        const offset = width <= 700 ? .35 : 1;
        layer.target = layer.bloom !== null
          ? (reduce ? 1 : smooth(clamp((height * .92 - layer.el.getBoundingClientRect().top) / (height * .35) - Number(layer.bloom) * .1)))
          : (reduce ? 0 : distance * layer.depth * offset);
        layer.current = layer.current === null || reduce ? layer.target : layer.current + (layer.target - layer.current)*blend;
        if (Math.abs(layer.current - layer.target) > .025) moving = true; else layer.current = layer.target;
        if (layer.bloom !== null) {
          layer.el.style.setProperty('--bloom-y', ((1-layer.current)*14).toFixed(2)+'px');
          layer.el.style.setProperty('--bloom-opacity', (.82 + .18*layer.current).toFixed(3));
        } else layer.el.style.setProperty('--drift', layer.current.toFixed(2)+'px');
      }
      for (const group of groups) {
        group.current = group.current === null || reduce ? group.target : group.current + (group.target - group.current) * blend;
        if (Math.abs(group.current - group.target) > 0.001) moving = true;
        else group.current = group.target;
        const p = smooth(group.current);
        const remaining = 1 - p;
        for (const card of group.cards) {
          if (group.kind === 'fan') {
            // Center opens first, then the left and right petals. Every card
            // starts at zero rotation and completes the same scroll interval.
            const delay = card.el.dataset.fan === '1' ? 0 : card.el.dataset.fan === '0' ? 0.13 : 0.26;
            const unfurl = smooth(clamp((group.current - delay) / (1 - delay)));
            const stacked = 1 - unfurl;
            card.el.style.setProperty('--fan-x', (stacked * card.x).toFixed(2) + 'px');
            card.el.style.setProperty('--fan-y', (stacked * card.y).toFixed(2) + 'px');
            card.el.style.setProperty('--fan-angle', (unfurl * card.angle).toFixed(2) + 'deg');
          } else {
            const side = card.el.dataset.slide === 'left' ? -1 : 1;
            const travel = Math.min(width * 0.11, 140);
            card.el.style.setProperty('--slide-x', (side * travel * remaining).toFixed(2) + 'px');
          }
        }
      }

      if (moving) schedule();
    }

    const updateGeometry = () => { needsMeasure = true; schedule(); };
    const resizeObserver = new ResizeObserver(updateGeometry);
    groups.forEach(group => resizeObserver.observe(group.el));
    document.fonts?.ready.then(() => { if (!disposed) updateGeometry(); });

    const updateMotion = () => {
      groups.forEach(group => { group.current = null; });
      layers.forEach(layer => { layer.current = null; });
      schedule();
    };

    window.addEventListener('scroll', schedule, {passive: true});
    window.addEventListener('resize', updateGeometry);
    motion.addEventListener('change', updateMotion);
    schedule();

    return () => {
      disposed = true;
      resizeObserver.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', updateGeometry);
      motion.removeEventListener('change', updateMotion);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={root} className="smp-root" id="top">
    <header className="smp-header"><nav className="smp-wrap" aria-label="Portfolio navigation"><Link href="/#work">← Sananda Sengupta</Link><a href="#outcome">View outcome ↓</a></nav></header>
    <nav className="smp-progress" ref={progress} aria-label="Botanical reading progress">
      <svg viewBox="0 0 24 256" preserveAspectRatio="none" aria-hidden="true"><path d={stem} className="smp-vine-base"/><path d={stem} pathLength="1" className="smp-vine-growth"/></svg>
      <svg viewBox="0 0 256 24" preserveAspectRatio="none" aria-hidden="true"><g transform="translate(256 0) rotate(90)"><path d={stem} className="smp-vine-base"/><path d={stem} pathLength="1" className="smp-vine-growth"/></g></svg>
      {chapters.map(([id,label],i)=><a key={id} href={'#'+id} aria-label={label} title={label} style={{'--bud':(i/(chapters.length-1)*100)+'%'} as React.CSSProperties}/>)}
    </nav>
    <main>{children}</main>
  </div>;
}
