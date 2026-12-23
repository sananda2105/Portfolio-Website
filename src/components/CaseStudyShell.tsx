'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import '@/app/work/smp/case-study.css';

export default function CaseStudyShell({children}: {children: React.ReactNode}) {
  const root = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = root.current;
    if (!host) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const nodes = Array.from(host.querySelectorAll<HTMLElement | SVGElement>('[data-parallax]'));
    const visible = new Set<HTMLElement | SVGElement>();
    let frame = 0;
    const draw = () => {
      frame = 0;
      const height = window.innerHeight;
      const max = document.documentElement.scrollHeight - height;
      progress.current?.style.setProperty('--progress', String(max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0));
      for (const el of visible) {
        const r = (el.closest('.smp-art') || el.parentElement)?.getBoundingClientRect();
        if (!r || motion.matches) continue;
        const t = Math.max(-1, Math.min(1, (height/2 - (r.top+r.height/2)) / (height/2+r.height/2)));
        el.style.setProperty('--parallax', (t * Number(el.dataset.parallax) * (window.innerWidth < 700 ? 0.35 : 1)).toFixed(2)+'px');
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => e.isIntersecting ? visible.add(e.target as HTMLElement | SVGElement) : visible.delete(e.target as HTMLElement | SVGElement));
      schedule();
    }, {rootMargin:'150px'});
    const updateMotion = () => {
      if (motion.matches) nodes.forEach(el => el.style.removeProperty('--parallax'));
      schedule();
    };
    nodes.forEach(node => observer.observe(node));
    const cross = host.querySelector('.smp-cross');
    const strikeObserver = new IntersectionObserver(entries => {
      if (entries.some(e=>e.isIntersecting)) {cross?.classList.add('smp-cross-active');strikeObserver.disconnect();}
    }, {threshold:0.25});
    if(cross) strikeObserver.observe(cross);
    window.addEventListener('scroll', schedule, {passive:true});
    window.addEventListener('resize', schedule);
    motion.addEventListener('change', updateMotion);
    schedule();
    return () => { observer.disconnect();strikeObserver.disconnect();window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);motion.removeEventListener('change',updateMotion);if(frame) cancelAnimationFrame(frame); };
  }, []);
  return <div ref={root} className="smp-root" id="top">
    <header className="smp-header"><nav className="smp-wrap" aria-label="Portfolio navigation"><Link href="/#work">← Sananda Sengupta</Link><a href="#outcome">View outcome ↓</a></nav></header>
    <div className="smp-progress" ref={progress} aria-hidden="true"/>
    <main>{children}</main>
  </div>;
}
