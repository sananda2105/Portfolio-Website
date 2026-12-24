'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import '@/app/work/smp/case-study.css';

const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));
const smooth = (n: number) => n * n * (3 - 2 * n);
type MotionValue = { current: number | null; target: number };
type FanCard = { el: HTMLElement; x: number; y: number; angle: number };

export default function CaseStudyShell({children}: {children: React.ReactNode}) {
  const root = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = root.current;
    if (!host) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const research = host.querySelector<HTMLElement>('#research');
    const gate = research?.querySelector<HTMLElement>('.smp-eye-gate');
    let gatePhase: 'waiting' | 'playing' | 'done' = 'waiting';
    let gateTimer = 0;
    let gateObserver: IntersectionObserver | undefined;
    function finishGate() {
      if (gatePhase === 'done') return;
      gatePhase = 'done';
      window.clearTimeout(gateTimer);
      gateObserver?.disconnect();
      if (research) research.dataset.eyeState = 'done';
      schedule();
    }
    function setupGate() {
      if (!research || !gate || motion.matches || !('IntersectionObserver' in window)) {
        if (research) research.dataset.eyeState = 'done';
        gatePhase = 'done';
        return;
      }
      // A direct deep link beyond the reveal must never hide the research.
      if (gate.getBoundingClientRect().bottom < 0) {
        finishGate();
        return;
      }
      research.dataset.eyeState = 'waiting';
      gateObserver = new IntersectionObserver(entries => {
        const entry = entries[0];
        if (gatePhase === 'waiting' && entry.intersectionRatio >= 0.52) {
          gatePhase = 'playing';
          research.dataset.eyeState = 'playing';
          gateTimer = window.setTimeout(finishGate, 5350);
          schedule();
        } else if (!entry.isIntersecting && entry.boundingClientRect.bottom <= 0) {
          // Fast scrolling skips a decorative gate rather than blocking content.
          finishGate();
        }
      }, {threshold: [0, 0.52]});
      gateObserver.observe(gate);
    }
    const nodes = Array.from(host.querySelectorAll<HTMLElement>('[data-parallax], [data-parallax-x]'));
    const visible = new Set<HTMLElement>();
    const values = new Map(nodes.map(el => [el, {current: null, target: 0} as MotionValue]));
    const groups = Array.from(host.querySelectorAll<HTMLElement>('[data-reveal]')).map(el => ({
      el,
      kind: el.dataset.reveal,
      cards: Array.from(el.querySelectorAll<HTMLElement>('[data-fan], [data-slide]')).map(el => ({el,x:0,y:0,angle:0})),
      current: null as number | null,
      target: 1,
    }));

    let frame = 0;
    let lastTime = 0;
    let needsMeasure = true;
    let disposed = false;

    // Position the starting deck using the cards' actual grid coordinates.
    // Offsets are unaffected by transform, including on narrow stacked layouts.
    const measure = () => {
      for (const group of groups) {
        if (group.kind !== 'fan') continue;
        const middleX = group.el.clientWidth / 2;
        const middleY = group.el.clientHeight / 2;
        group.cards.forEach((card: FanCard, i) => {
          const rank = i - (group.cards.length - 1) / 2;
          card.x = middleX - (card.el.offsetLeft + card.el.offsetWidth / 2) + rank * 7;
          card.y = middleY - (card.el.offsetTop + card.el.offsetHeight / 2) + rank * 5;
          card.angle = rank * 8;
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
      const blend = 1 - Math.exp(-delta / 190);
      const sizeFactor = width < 601 ? 0.25 : width < 901 ? 0.65 : 1;
      let moving = false;

      // Read the layout first, then apply transforms. No horizontal input is read.
      if (needsMeasure) measure();
      for (const el of visible) {
        const r = el.parentElement?.getBoundingClientRect();
        if (!r) continue;
        const value = values.get(el)!;
        value.target = reduce ? 0 : clamp((height / 2 - (r.top + r.height / 2)) / (height / 2 + r.height / 2), -1, 1);
      }
      for (const group of groups) {
        const top = group.el.getBoundingClientRect().top;
        group.target = reduce || width <= 650 && group.kind === 'fan' ? 1 : clamp((height * 1.02 - top) / (height * 0.72));
      }

      progress.current?.style.setProperty('--progress', String(max > 0 ? clamp(window.scrollY / max) : 0));
      for (const el of visible) {
        const value = values.get(el)!;
        value.current = value.current === null || reduce ? value.target : value.current + (value.target - value.current) * blend;
        if (Math.abs(value.current - value.target) > 0.001) moving = true;
        else value.current = value.target;
        const p = value.current;
        el.style.setProperty('--parallax', (p * Number(el.dataset.parallax || 0) * sizeFactor).toFixed(2) + 'px');
        el.style.setProperty('--parallax-x', (p * Number(el.dataset.parallaxX || 0) * sizeFactor).toFixed(2) + 'px');
      }

      for (const group of groups) {
        group.current = group.current === null || reduce ? group.target : group.current + (group.target - group.current) * blend;
        if (Math.abs(group.current - group.target) > 0.001) moving = true;
        else group.current = group.target;
        const p = smooth(group.current);
        const remaining = 1 - p;
        for (const card of group.cards) {
          if (group.kind === 'fan') {
            card.el.style.setProperty('--fan-x', (remaining * card.x).toFixed(2) + 'px');
            card.el.style.setProperty('--fan-y', (remaining * card.y).toFixed(2) + 'px');
            card.el.style.setProperty('--fan-angle', (remaining * card.angle).toFixed(2) + 'deg');
            card.el.style.setProperty('--fan-scale', (0.94 + p * 0.06).toFixed(3));
            card.el.style.setProperty('--reveal-opacity', (0.7 + p * 0.3).toFixed(3));
          } else {
            const side = card.el.dataset.slide === 'left' ? -1 : 1;
            const travel = Math.min(width * 0.14, 150);
            card.el.style.setProperty('--slide-x', (side * travel * remaining).toFixed(2) + 'px');
            card.el.style.setProperty('--reveal-opacity', (0.15 + p * 0.85).toFixed(3));
          }
        }
      }

      if (moving) schedule();
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        const el = e.target as HTMLElement;
        if (e.isIntersecting) visible.add(el);
        else { visible.delete(el); const value = values.get(el); if (value) value.current = null; }
      });
      schedule();
    }, {rootMargin: '180px'});
    nodes.forEach(node => observer.observe(node));

    const updateGeometry = () => { needsMeasure = true; schedule(); };
    const resizeObserver = new ResizeObserver(updateGeometry);
    groups.forEach(group => resizeObserver.observe(group.el));
    document.fonts?.ready.then(() => { if (!disposed) updateGeometry(); });

    const updateMotion = () => {
      nodes.forEach(el => {
        el.style.removeProperty('--parallax');
        el.style.removeProperty('--parallax-x');
      });
      if (motion.matches) finishGate();
      values.forEach(value => { value.current = null; });
      groups.forEach(group => { group.current = null; });
      schedule();
    };

    const cross = host.querySelector('.smp-cross');
    const strikeObserver = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) {
        cross?.classList.add('smp-cross-active');
        strikeObserver.disconnect();
      }
    }, {threshold: 0.25});
    if (cross) strikeObserver.observe(cross);

    setupGate();
    window.addEventListener('scroll', schedule, {passive: true});
    window.addEventListener('resize', updateGeometry);
    motion.addEventListener('change', updateMotion);
    schedule();

    return () => {
      disposed = true;
      observer.disconnect();
      gateObserver?.disconnect();
      window.clearTimeout(gateTimer);
      resizeObserver.disconnect();
      strikeObserver.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', updateGeometry);
      motion.removeEventListener('change', updateMotion);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={root} className="smp-root" id="top">
    <header className="smp-header"><nav className="smp-wrap" aria-label="Portfolio navigation"><Link href="/#work">← Sananda Sengupta</Link><a href="#outcome">View outcome ↓</a></nav></header>
    <div className="smp-progress" ref={progress} aria-hidden="true"/>
    <main>{children}</main>
  </div>;
}
