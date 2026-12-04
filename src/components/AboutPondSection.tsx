'use client';

import { useEffect, useRef } from 'react';
import LotusCanvas from './LotusCanvas';

export default function AboutPondSection() {
  const secRef = useRef<HTMLElement | null>(null);
  const driftRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sec = secRef.current;
    const drift = driftRef.current;
    if (!sec || !drift) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      if (!sec || !drift) return;
      const r = sec.getBoundingClientRect();
      const h = window.innerHeight || 800;
      const p = Math.max(-1, Math.min(1, (h * 0.5 - (r.top + r.height * 0.5)) / h));
      // Subtle sideways boat-drift parallax past the lotus
      const dx = p * -34;
      const dy = p * 18;
      drift.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section
      className="about"
      id="about"
      aria-labelledby="about-h"
      ref={secRef}
    >
      <div className="copy" id="copy">
        <p className="lbl">
          <span className="chap">II · The still pond</span>About my approach
        </p>
        <h2 className="big serif" id="about-h">
          Ask first, build second.
        </h2>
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
        <ul className="tags" aria-label="Skills">
          <li>Interaction design</li>
          <li>User research</li>
          <li>Design thinking</li>
          <li>Prototyping</li>
          <li>Accessibility</li>
        </ul>
      </div>

      <div className="pond-visual" ref={driftRef}>
        <div className="pond-reflection" aria-hidden="true" />
        <LotusCanvas />
      </div>
    </section>
  );
}
