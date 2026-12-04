'use client';

import { useEffect, useRef } from 'react';

const SCHOOL = [
  { y: '28%', scale: 0.78, speed: 0.9, start: 8, opacity: 0.42 },
  { y: '38%', scale: 1.0, speed: 1.15, start: -4, opacity: 0.56 },
  { y: '44%', scale: 0.68, speed: 0.75, start: 18, opacity: 0.32 },
  { y: '56%', scale: 0.92, speed: 1.05, start: 2, opacity: 0.48 },
  { y: '64%', scale: 0.62, speed: 0.82, start: 24, opacity: 0.28 },
  { y: '72%', scale: 0.84, speed: 0.96, start: 12, opacity: 0.36 },
];

export default function FishEncounter() {
  const secRef = useRef<HTMLElement | null>(null);
  const fishRefs = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    const sec = secRef.current;
    if (!sec) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      if (!sec) return;
      const r = sec.getBoundingClientRect();
      const h = window.innerHeight || 800;
      const p = Math.max(0, Math.min(1, (h - r.top) / (h + r.height)));

      fishRefs.current.forEach((img, i) => {
        if (!img) return;
        const f = SCHOOL[i];
        const x = f.start + p * 92 * f.speed;
        const yWobble = Math.sin(p * Math.PI * 2 + i) * 10;
        const edgeFade = Math.min(1, p * 4, (1 - p) * 4);
        img.style.transform = `translate3d(${x.toFixed(1)}vw, ${yWobble.toFixed(1)}px, 0) scale(${f.scale})`;
        img.style.opacity = (f.opacity * edgeFade).toFixed(3);
      });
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
      className="fish-encounter"
      id="fish-encounter"
      aria-hidden="true"
      ref={secRef}
    >
      <div className="fish-caustic" />
      {SCHOOL.map((f, i) => (
        <img
          key={i}
          ref={(el) => {
            fishRefs.current[i] = el;
          }}
          src="/assets/river/fish4.webp"
          alt=""
          className="eco-fish encounter-fish"
          style={{
            top: f.y,
            opacity: f.opacity,
            transform: `translate3d(${f.start}vw, 0, 0) scale(${f.scale})`,
          }}
        />
      ))}
    </section>
  );
}
