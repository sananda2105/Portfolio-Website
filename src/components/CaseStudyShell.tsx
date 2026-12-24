'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import '@/app/work/smp/case-study.css';

const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));
const smooth = (n: number) => n * n * (3 - 2 * n);
type MotionValue = { current: number | null; target: number };
type FanCard = { el: HTMLElement; x: number; y: number; angle: number; current: number | null; target: number };

export default function CaseStudyShell({children}: {children: React.ReactNode}) {
  const root = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = root.current;
    if (!host) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const research = host.querySelector<HTMLElement>('#research');
    const gate = research?.querySelector<HTMLElement>('.smp-eye-gate');
    const scene = research?.querySelector<HTMLElement>('.smp-research-scene');
    let fanStartedAt: number | null = null;
    let sceneCurrent: number | null = null;
    let gatePhase: 'waiting' | 'playing' | 'done' = 'waiting';
    let gateTimer = 0;
    let gateObserver: IntersectionObserver | undefined;
    let lockedY: number | null = null;
    let releaseScroll: (() => void) | undefined;

    function pinToGate() {
      if (!gate || lockedY === null) return;
      lockedY = Math.round(window.scrollY + gate.getBoundingClientRect().top);
      if (Math.abs(window.scrollY - lockedY) > 0.5) {
        window.scrollTo({top: lockedY, behavior: 'instant'});
      }
    }

    function lockScroll() {
      if (!gate || releaseScroll) return;
      const html = document.documentElement;
      const body = document.body;
      const previous = {
        overflowY: html.style.overflowY,
        scrollBehavior: html.style.scrollBehavior,
        overscrollBehavior: html.style.overscrollBehavior,
        scrollbarGutter: html.style.scrollbarGutter,
        touchAction: body.style.touchAction,
      };
      html.style.scrollBehavior = 'auto';
      html.style.scrollbarGutter = 'stable';
      html.style.overscrollBehavior = 'none';
      html.style.overflowY = 'hidden';
      body.style.touchAction = 'none';
      lockedY = 0;
      pinToGate();

      const preventScroll = (event: Event) => {
        if (event.cancelable) event.preventDefault();
      };
      const preventScrollKey = (event: KeyboardEvent) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ', 'Spacebar'].includes(event.key)) {
          preventScroll(event);
        }
      };
      window.addEventListener('wheel', preventScroll, {passive: false, capture: true});
      window.addEventListener('touchmove', preventScroll, {passive: false, capture: true});
      window.addEventListener('keydown', preventScrollKey, {capture: true});
      window.addEventListener('resize', pinToGate);
      releaseScroll = () => {
        lockedY = null;
        window.removeEventListener('wheel', preventScroll, true);
        window.removeEventListener('touchmove', preventScroll, true);
        window.removeEventListener('keydown', preventScrollKey, true);
        window.removeEventListener('resize', pinToGate);
        html.style.overflowY = previous.overflowY;
        html.style.scrollBehavior = previous.scrollBehavior;
        html.style.overscrollBehavior = previous.overscrollBehavior;
        html.style.scrollbarGutter = previous.scrollbarGutter;
        body.style.touchAction = previous.touchAction;
        releaseScroll = undefined;
      };
    }

    function finishGate() {
      if (gatePhase === 'done') return;
      gatePhase = 'done';
      window.clearTimeout(gateTimer);
      gateObserver?.disconnect();
      research?.removeEventListener('animationend', onResearchEntranceEnd);
      if (research) research.dataset.eyeState = 'done';
      releaseScroll?.();
      schedule();
    }

    function onResearchEntranceEnd(event: AnimationEvent) {
      if (event.animationName === 'smp-research-enter' &&
          event.target instanceof HTMLElement &&
          event.target.classList.contains('smp-research-copy')) finishGate();
    }

    function checkGate() {
      if (!gate || !research || gatePhase === 'done') return;
      if (gatePhase === 'playing') {
        // Also guards inertial scrolling, scrollbar drags, and programmatic jumps.
        pinToGate();
        return;
      }
      // Wait until the gate is nearly full-screen, then snap a short distance
      // to its top. A fast scroll that crosses the entire gate still triggers it.
      if (gate.getBoundingClientRect().top <= Math.min(64, window.innerHeight * 0.08)) {
        gatePhase = 'playing';
        gateObserver?.disconnect();
        lockScroll();
        research.dataset.eyeState = 'playing';
        research.addEventListener('animationend', onResearchEntranceEnd);
        // Safety release if animationend is interrupted or never dispatched.
        gateTimer = window.setTimeout(finishGate, 6250);
        schedule();
      }
    }

    function setupGate() {
      if (!research || !gate || motion.matches || !('IntersectionObserver' in window)) {
        if (research) research.dataset.eyeState = 'done';
        gatePhase = 'done';
        return;
      }
      research.dataset.eyeState = 'waiting';
      // Preserve intentional deep links and restored positions beyond this section.
      if (research.getBoundingClientRect().bottom < 0) {
        finishGate();
        return;
      }
      gateObserver = new IntersectionObserver(checkGate, {threshold: [0, 0.52, 0.92, 1]});
      gateObserver.observe(gate);
      checkGate();
    }

    function onScroll() {
      checkGate();
      schedule();
    }
    const nodes = Array.from(host.querySelectorAll<HTMLElement>('[data-parallax], [data-parallax-x]'));
    const visible = new Set<HTMLElement>();
    const values = new Map(nodes.map(el => [el, {current: null, target: 0} as MotionValue]));
    const groups = Array.from(host.querySelectorAll<HTMLElement>('[data-reveal]')).map(el => ({
      el,
      kind: el.dataset.reveal,
      cards: Array.from(el.querySelectorAll<HTMLElement>('[data-fan], [data-slide], [data-person]')).map(el => ({el,x:0,y:0,angle:0,current:null,target:1} as FanCard)),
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
        const hingeY = group.el.clientHeight * 0.76;
        group.cards.forEach((card: FanCard, i) => {
          const rank = i - (group.cards.length - 1) / 2;
          card.x = middleX - (card.el.offsetLeft + card.el.offsetWidth / 2) + rank * 7;
          card.y = hingeY - (card.el.offsetTop + card.el.offsetHeight) + rank * 5;
          card.angle = -(parseFloat(getComputedStyle(card.el).getPropertyValue('--rotation')) || 0);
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
      const stickyDeck = scene?.dataset.stage === 'active' && !reduce;
      const slowBlend = 1 - Math.exp(-delta / 300);
      const sizeFactor = width < 601 ? 0.25 : width < 901 ? 0.65 : 1;
      let moving = false;

      // A single shared pin: text fades into an empty canvas and the deck opens there.
      let sceneProgress = 0;
      let fanProgress = 0;
      if (stickyDeck && scene) {
        const bounds = scene.getBoundingClientRect();
        const travel = Math.max(1, bounds.height - height);
        const raw = gatePhase === 'done' ? clamp(-bounds.top / travel) : 0;
        sceneCurrent = sceneCurrent === null ? raw : sceneCurrent + (raw - sceneCurrent) * blend;
        if (Math.abs(sceneCurrent - raw) > .002) moving = true;
        else sceneCurrent = raw;
        sceneProgress = sceneCurrent;
        const textOut = smooth(clamp((sceneProgress - .035) / .24));
        // Vertical travel does most of the opening. Once the deck is visible it
        // can finish fanning on its own, even if the reader stops scrolling.
        if (raw < .29) fanStartedAt = null;
        else if (raw >= .37 && fanStartedAt === null) fanStartedAt = now;
        const automatic = fanStartedAt === null ? 0 : clamp((now - fanStartedAt - 180) / 1500);
        const scrolled = clamp((raw - .30) / .49);
        fanProgress = Math.max(scrolled, automatic);
        const deckIn = Math.max(smooth(clamp((sceneProgress - .29) / .20)), smooth(automatic));
        scene.style.setProperty('--statement-opacity', (1 - textOut).toFixed(3));
        scene.style.setProperty('--statement-y', (-26 * textOut).toFixed(2) + 'px');
        scene.style.setProperty('--deck-opacity', deckIn.toFixed(3));
        scene.style.setProperty('--deck-y', (14 * (1 - deckIn)).toFixed(2) + 'px');
        scene.dataset.deckVisible = String(deckIn > .7);
        if (fanStartedAt !== null && automatic < 1 && scrolled < 1 && bounds.bottom > 0) moving = true;
      }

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
        if (group.kind === 'fan' && stickyDeck) {
          group.target = fanProgress;
        } else if (group.kind === 'fan' || group.kind === 'personas') {
          group.target = 1;
          for (const [i, card] of group.cards.entries()) {
            const cardTop = card.el.offsetTop + top;
            card.target = reduce ? 1 : clamp((height * .92 - cardTop - (width >= 740 ? i * 35 : 0)) / (height * .55));
          }
        } else {
          group.target = reduce ? 1 : clamp((height * 1.02 - top) / (height * .72));
        }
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
        group.current = group.current === null || reduce ? group.target : group.current + (group.target - group.current) * (group.kind === 'split' ? blend : slowBlend);
        if (Math.abs(group.current - group.target) > 0.001) moving = true;
        else group.current = group.target;
        const p = smooth(group.current);
        const remaining = 1 - p;
        for (const [i, card] of group.cards.entries()) {
          if (group.kind === 'fan' || group.kind === 'personas') {
            card.current = card.current === null || reduce ? card.target : card.current + (card.target - card.current) * slowBlend;
            if (Math.abs(card.current - card.target) > .001) moving = true;
            else card.current = card.target;
            const delay = i * .095;
            const local = reduce ? 1 : group.kind === 'fan' && stickyDeck
              ? smooth(clamp((group.current - delay) / (1 - delay)))
              : smooth(card.current);
            const rest = 1 - local;
            if (group.kind === 'fan') {
              const side = i - 1;
              card.el.style.setProperty('--fan-x', (rest * (stickyDeck ? card.x : -side * 16)).toFixed(2) + 'px');
              card.el.style.setProperty('--fan-y', (rest * (stickyDeck ? card.y : 38)).toFixed(2) + 'px');
              card.el.style.setProperty('--fan-angle', (rest * card.angle).toFixed(2) + 'deg');
              card.el.style.setProperty('--fan-scale', (0.94 + local * 0.06).toFixed(3));
              card.el.style.setProperty('--reveal-opacity', ((stickyDeck ? .88 : .30) + local * (stickyDeck ? .12 : .70)).toFixed(3));
            } else {
              card.el.style.setProperty('--person-y', (rest * (width >= 740 ? 70 + i * 15 : 40)).toFixed(2) + 'px');
              card.el.style.setProperty('--person-opacity', (.25 + local * .75).toFixed(3));
            }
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

    const updateGeometry = () => {
      if (scene) {
        // Very short viewports retain a compact normal-flow arrangement.
        const active = !motion.matches && window.innerHeight >= 480;
        const next = active ? 'active' : 'static';
        if (scene.dataset.stage !== next) {
          scene.dataset.stage = next;
          sceneCurrent = null;
          fanStartedAt = null;
          groups.forEach(group => { if (group.kind === 'fan') group.current = null; });
        }
      }
      needsMeasure = true;
      schedule();
    };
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
      groups.forEach(group => { group.current = null; group.cards.forEach(card => {card.current = null;}); });
      updateGeometry();
    };

    const cross = host.querySelector('.smp-cross');
    const strikeObserver = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) {
        cross?.classList.add('smp-cross-active');
        strikeObserver.disconnect();
      }
    }, {threshold: 0.25});
    if (cross) strikeObserver.observe(cross);

    updateGeometry();
    setupGate();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', updateGeometry);
    motion.addEventListener('change', updateMotion);
    schedule();

    return () => {
      disposed = true;
      observer.disconnect();
      gateObserver?.disconnect();
      window.clearTimeout(gateTimer);
      research?.removeEventListener('animationend', onResearchEntranceEnd);
      releaseScroll?.();
      resizeObserver.disconnect();
      strikeObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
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
