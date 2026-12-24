'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import '@/app/work/smp/case-study.css';

const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));
const smooth = (n: number) => n * n * (3 - 2 * n);
// Each reading stop has its own stable scroll interval, followed by a
// gently eased horizontal transition. No timers or extra touch handlers.
const readingProgress = (offset: number, count: number, hold: number, move: number) => {
  if (count < 2 || move <= 0) return 0;
  const stride = hold + move;
  const step = Math.min(count - 1, Math.floor(Math.max(0, offset) / stride));
  if (step === count - 1) return 1;
  return (step + smooth(clamp((offset - step * stride - hold) / move))) / (count - 1);
};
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
    let fanStartedAt: number | null = null;
    let fanStartScroll = 0;
    let fanMax = 0;
    let gatePhase: 'waiting' | 'playing' | 'done' = 'waiting';
    let gateTimer = 0;
    let gateObserver: IntersectionObserver | undefined;
    let lockedY: number | null = null;
    let releaseScroll: (() => void) | undefined;

    function pinToGate() {
      if (!research || lockedY === null) return;
      // The mobile gate becomes a fixed overlay during playback. Pin to the
      // underlying research section, not to the overlay's viewport position.
      lockedY = Math.round(window.scrollY + research.getBoundingClientRect().top);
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
        gateTimer = window.setTimeout(finishGate, 8050);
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
    const rails = Array.from(host.querySelectorAll<HTMLElement>('[data-rail-kind]')).map(stage => {
      const clip = stage.querySelector<HTMLElement>('.smp-mobile-viewport')!;
      const track = clip.firstElementChild as HTMLElement;
      return {stage,clip,track,travel:0,runway:0,top:0,current:null as number | null};
    });
    let mobileRails = false;
    let mobileScene = false;
    const scene = host.querySelector<HTMLElement>('.smp-persona-scene');
    const sceneCards = Array.from(scene?.querySelectorAll<HTMLElement>('[data-person]') ?? []);
    let sceneHold = 0, sceneMove = 0, sceneRunway = 0;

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
      if (mobileRails) {
        for (const rail of rails) {
          rail.travel = Math.max(0, rail.track.getBoundingClientRect().width - rail.clip.getBoundingClientRect().width);
          const compact = rail.stage.dataset.railKind === 'approaches';
          rail.runway = rail.travel > 0 ? Math.round(Math.min(window.innerHeight * (compact ? .27 : .37), Math.max(75, rail.travel * (compact ? .22 : .34)))) : 0;
          rail.stage.style.setProperty('--rail-runway', rail.runway + 'px');
          rail.stage.style.setProperty('--rail-height', rail.clip.offsetHeight + 'px');
          rail.top = parseFloat(getComputedStyle(rail.clip).top) || 12;
        }
      }
      if (mobileScene && scene) {
        // A single scene; width-derived pacing avoids mobile browser-bar jumps.
        const w = scene.clientWidth;
        sceneHold = Math.round(w * .42);
        sceneMove = Math.round(w * .7);
        sceneRunway = sceneCards.length * sceneHold + (sceneCards.length - 1) * sceneMove;
        scene.style.setProperty('--scene-runway', sceneRunway + 'px');
      }
      for (const group of groups) {
        if (group.kind !== 'fan' || mobileRails) continue;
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
      const slowBlend = 1 - Math.exp(-delta / 300);
      const sizeFactor = width < 601 ? 0.25 : width < 901 ? 0.65 : 1;
      let moving = false;

      // Read the layout first, then apply transforms. No horizontal input is read.
      if (needsMeasure) measure();
      if (mobileRails) {
        for (const rail of rails) {
          const offset = rail.top - rail.stage.getBoundingClientRect().top;
          const p = !rail.runway || offset < 1 ? 0 : offset >= rail.runway - 1 ? 1 : clamp(offset / rail.runway);
          const target = -rail.travel * p;
          rail.current = rail.current === null || p === 0 || p === 1 ? target : rail.current + (target - rail.current) * (1 - Math.exp(-delta / 65));
          if (Math.abs(rail.current - target) > .35) moving = true;
          else rail.current = target;
          rail.track.style.setProperty('--rail-x', rail.current.toFixed(2) + 'px');
        }
      }
      if (mobileScene && scene && sceneCards.length) {
        const offset = clamp(-scene.getBoundingClientRect().top, 0, sceneRunway);
        const position = readingProgress(offset, sceneCards.length, sceneHold, sceneMove) * (sceneCards.length - 1);
        const base = Math.min(sceneCards.length - 1, Math.floor(position + .000001));
        const fraction = clamp(position - base);
        const next = Math.min(sceneCards.length - 1, base + 1);
        scene.dataset.activePerson = String(fraction >= .5 ? next : base);
        sceneCards.forEach((card, i) => {
          const current = i === base;
          const incoming = i === next && next !== base;
          const panel = current ? 1 : incoming ? fraction : 0;
          const copy = current ? 1 - smooth(clamp(fraction / .52)) : incoming ? smooth(clamp((fraction - .42) / .58)) : 0;
          card.style.setProperty('--scene-panel', panel.toFixed(3));
          card.style.setProperty('--scene-copy', copy.toFixed(3));
          card.style.setProperty('--scene-y', (current ? -9 * (1 - copy) : 12 * (1 - copy)).toFixed(2) + 'px');
        });
      }
      for (const el of visible) {
        const r = el.parentElement?.getBoundingClientRect();
        if (!r) continue;
        const value = values.get(el)!;
        value.target = reduce ? 0 : clamp((height / 2 - (r.top + r.height / 2)) / (height / 2 + r.height / 2), -1, 1);
      }
      for (const group of groups) {
        if (width <= 600 && (group.kind === 'fan' || group.kind === 'personas')) {
          group.target = group.current = 1;
          group.el.style.setProperty('--fan-visibility', '1');
          if (group.kind === 'fan') {
            const top = group.el.getBoundingClientRect().top;
            group.cards.forEach((card, i) => {
              const p = reduce ? 1 : smooth(clamp((height * .94 - top - card.el.offsetTop) / (height * .24)));
              card.el.style.setProperty('--note-y', ((1 - p) * 12).toFixed(2) + 'px');
              card.el.style.setProperty('--note-angle', ((1 - p) * (i === 1 ? 1 : -1)).toFixed(2) + 'deg');
            });
          }
          continue;
        }
        const top = group.el.getBoundingClientRect().top;
        if (group.kind === 'fan') {
          const bounds = group.el.getBoundingClientRect();
          if (reduce) {
            group.target = 1;
            group.el.style.setProperty('--fan-visibility', '1');
          } else {
            // Wait until the text reveal finishes and the actual deck enters view.
            if (gatePhase === 'done' && fanStartedAt === null && bounds.top < height * .86) {
              fanStartedAt = now;
              fanStartScroll = window.scrollY;
            }
            const elapsed = fanStartedAt === null ? 0 : Math.max(0, now - fanStartedAt - 320);
            const automatic = clamp(elapsed / 1450);
            const scrollDriven = elapsed > 0 ? clamp((window.scrollY - fanStartScroll) / (height * .42), 0, .85) : 0;
            fanMax = Math.max(fanMax, automatic, scrollDriven);
            group.target = fanMax;
            group.el.style.setProperty('--fan-visibility', smooth(clamp(elapsed / 420)).toFixed(3));
            if (fanStartedAt !== null && automatic < 1) moving = true;
          }
        } else if (group.kind === 'personas') {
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
        if (width <= 600 && (group.kind === 'fan' || group.kind === 'personas')) continue;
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
            const local = reduce ? 1 : group.kind === 'fan'
              ? smooth(clamp((group.current - delay) / (1 - delay)))
              : smooth(card.current);
            const rest = 1 - local;
            if (group.kind === 'fan') {
              card.el.style.setProperty('--fan-x', (rest * card.x).toFixed(2) + 'px');
              card.el.style.setProperty('--fan-y', (rest * card.y).toFixed(2) + 'px');
              card.el.style.setProperty('--fan-angle', (rest * card.angle).toFixed(2) + 'deg');
              card.el.style.setProperty('--fan-scale', (0.94 + local * 0.06).toFixed(3));
              card.el.style.setProperty('--reveal-opacity', (.88 + local * .12).toFixed(3));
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
      const active = window.innerWidth <= 600 && window.innerHeight >= 380 && !motion.matches;
      if (active !== mobileRails) {
        mobileRails = active;
        host.dataset.mobileRails = active ? 'active' : 'static';
        rails.forEach(rail => {
          rail.current = null;
          if (!active) {
            rail.stage.style.removeProperty('--rail-runway');
            rail.stage.style.removeProperty('--rail-height');
            rail.track.style.removeProperty('--rail-x');
          }
        });
      }
      const sceneActive = window.innerWidth <= 600 && window.innerHeight >= 460 && !motion.matches;
      if (sceneActive !== mobileScene) {
        mobileScene = sceneActive;
        host.dataset.personaScene = sceneActive ? 'active' : 'static';
        if (!sceneActive) {
          scene?.style.removeProperty('--scene-runway');
          sceneCards.forEach(card => ['--scene-panel','--scene-copy','--scene-y'].forEach(prop => card.style.removeProperty(prop)));
        }
      }
      needsMeasure = true;
      schedule();
    };
    const resizeObserver = new ResizeObserver(updateGeometry);
    groups.forEach(group => resizeObserver.observe(group.el));
    rails.forEach(rail => resizeObserver.observe(rail.track));
    const onRailFocus = (event: FocusEvent) => {
      if (!mobileRails || !(event.target instanceof HTMLElement)) return;
      const target = event.target;
      const rail = rails.find(item => item.track.contains(target));
      if (!rail || !rail.travel) return;
      const card = Array.from(rail.track.children).find(item => item.contains(target)) as HTMLElement | undefined;
      if (!card) return;
      const box = card.getBoundingClientRect(), clip = rail.clip.getBoundingClientRect();
      if (box.left >= clip.left - 1 && box.right <= clip.right + 1) return;
      const amount = clamp((card.offsetLeft - (rail.clip.clientWidth - card.offsetWidth) / 2) / rail.travel);
      const offset = rail.runway * amount;
      window.scrollTo({top: window.scrollY + rail.stage.getBoundingClientRect().top - rail.top + offset,behavior:'instant'});
    };
    host.addEventListener('focusin', onRailFocus);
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
      host.removeEventListener('focusin', onRailFocus);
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
