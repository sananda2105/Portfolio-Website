'use client';

import { useEffect, useRef } from 'react';
import { PROCESS_STEPS } from '@/data/portfolio';

export default function ProcessJourney() {
  const wrapRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLOListElement | null>(null);
  const tigerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    const tiger = tigerRef.current;
    if (!wrap || !track) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let maxShift = 0;
    let currentX = 0;
    let targetX = 0;
    let rafId = 0;
    let lastNow = 0;

    const measure = () => {
      if (!wrap || !track) return;
      const isDesktop = window.innerWidth >= 760 && !reduce;
      if (!isDesktop) {
        wrap.style.height = '';
        track.style.transform = '';
        if (tiger) tiger.style.transform = '';
        return;
      }
      const padRight = window.innerWidth * 0.18;
      maxShift = Math.max(0, track.scrollWidth - window.innerWidth + padRight);
      wrap.style.height = `${window.innerHeight + maxShift}px`;
    };

    const applyFrame = (now = performance.now()) => {
      rafId = 0;
      if (!wrap || !track) return;
      const isDesktop = window.innerWidth >= 760 && !reduce;
      if (!isDesktop) return;

      const dt = lastNow ? Math.min(0.05, (now - lastNow) / 1000) : 0.016;
      lastNow = now;

      const r = wrap.getBoundingClientRect();
      const progress =
        maxShift > 0 ? Math.max(0, Math.min(1, -r.top / maxShift)) : 0;
      targetX = progress * maxShift;

      const diff = targetX - currentX;
      currentX =
        Math.abs(diff) < 0.25
          ? targetX
          : currentX + diff * (1 - Math.exp(-dt * 10));

      track.style.transform = `translate3d(${-currentX.toFixed(1)}px, 0, 0)`;

      // Tiger moves with slower midground riverbank parallax across multiple stages
      if (tiger) {
        const tigerX = 58 - progress * 64;
        const tigerVis = Math.min(0.92, progress * 3 + 0.35, (1 - progress) * 3.5 + 0.35);
        tiger.style.transform = `translate3d(${tigerX.toFixed(1)}vw, 0, 0)`;
        tiger.style.opacity = tigerVis.toFixed(3);
      }

      if (Math.abs(targetX - currentX) >= 0.3) {
        rafId = requestAnimationFrame(applyFrame);
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(applyFrame);
    };

    const onResize = () => {
      measure();
      applyFrame();
    };

    measure();
    applyFrame();

    const ro = new ResizeObserver(onResize);
    ro.observe(track);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section
      className="process-journey"
      id="process"
      aria-labelledby="proc-h"
      ref={wrapRef}
    >
      <div className="process-sticky">
        <div className="process-head">
          <p className="lbl">
            <span className="chap">IV · The mangrove delta</span>Design process
          </p>
          <h2 className="big serif" id="proc-h">
            Patience, then precision.
          </h2>
          <p className="process-intro">
            Six steps I return to on every project. The order flexes; the
            evidence doesn&apos;t.
          </p>
        </div>

        <div className="tiger-bank" ref={tigerRef} aria-hidden="true">
          <img src="/assets/river/tiger-swim.webp" alt="" />
        </div>

        <div className="process-viewport">
          <ol className="process-track" ref={trackRef}>
            {PROCESS_STEPS.map((step, idx) => (
              <li
                key={step.num}
                className={`proc-stage${idx % 2 === 1 ? ' alt' : ''}`}
              >
                <span className="num serif">{step.num}</span>
                <h3 className="serif">{step.title}</h3>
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
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
