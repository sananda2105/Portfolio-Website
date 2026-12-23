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
    const nodes = Array.from(host.querySelectorAll<HTMLElement>('[data-parallax-x]'));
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

    // Align the actual bottom-center pivots to one hinge, even when the
    // responsive grid changes. Layout offsets are unaffected by transforms.
    const measure = () => {
      for (const group of groups) {
        if (group.kind !== 'fan') continue;
        const hingeX = group.el.clientWidth / 2;
        const tallest = Math.max(...group.cards.map(card => card.el.offsetHeight));
        const hingeY = Math.min(group.el.clientHeight - 12,
          window.innerWidth <= 600 ? tallest + 12 : (group.el.clientHeight + tallest) / 2);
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
        group.target = reduce ? 1 : clamp((height * 1.02 - top) / (height * 0.72));
      }

      progress.current?.style.setProperty('--progress', String(max > 0 ? clamp(window.scrollY / max) : 0));
      for (const el of visible) {
        const value = values.get(el)!;
        value.current = value.current === null || reduce ? value.target : value.current + (value.target - value.current) * blend;
        if (Math.abs(value.current - value.target) > 0.001) moving = true;
        else value.current = value.target;
        const p = value.current;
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
            // Center opens first, then the left and right petals. Every card
            // starts at zero rotation and completes the same scroll interval.
            const delay = card.el.dataset.fan === '2' ? 0 : card.el.dataset.fan === '0' ? 0.13 : 0.26;
            const unfurl = smooth(clamp((group.current - delay) / (1 - delay)));
            const stacked = 1 - unfurl;
            card.el.style.setProperty('--fan-x', (stacked * card.x).toFixed(2) + 'px');
            card.el.style.setProperty('--fan-y', (stacked * card.y).toFixed(2) + 'px');
            card.el.style.setProperty('--fan-angle', (unfurl * card.angle).toFixed(2) + 'deg');
          } else {
            const side = card.el.dataset.slide === 'left' ? -1 : 1;
            const travel = Math.min(width * 0.46, 420);
            card.el.style.setProperty('--slide-x', (side * travel * remaining).toFixed(2) + 'px');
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
        el.style.removeProperty('--parallax-x');
      });
      values.forEach(value => { value.current = null; });
      groups.forEach(group => { group.current = null; });
      schedule();
    };

    window.addEventListener('scroll', schedule, {passive: true});
    window.addEventListener('resize', updateGeometry);
    motion.addEventListener('change', updateMotion);
    schedule();

    return () => {
      disposed = true;
      observer.disconnect();
      resizeObserver.disconnect();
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
