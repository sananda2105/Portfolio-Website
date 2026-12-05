'use client';

import { useEffect, useRef } from 'react';
import { DAWN_STOPS } from '@/config/ecosystem';

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function sampleDawn(p: number) {
  const clamped = Math.max(0, Math.min(1, p));
  for (let i = 0; i < DAWN_STOPS.length - 1; i++) {
    const a = DAWN_STOPS[i];
    const b = DAWN_STOPS[i + 1];
    if (clamped >= a.at && clamped <= b.at) {
      const span = b.at - a.at || 1;
      const t = (clamped - a.at) / span;
      return {
        top: [
          Math.round(lerp(a.top[0], b.top[0], t)),
          Math.round(lerp(a.top[1], b.top[1], t)),
          Math.round(lerp(a.top[2], b.top[2], t)),
        ],
        bottom: [
          Math.round(lerp(a.bottom[0], b.bottom[0], t)),
          Math.round(lerp(a.bottom[1], b.bottom[1], t)),
          Math.round(lerp(a.bottom[2], b.bottom[2], t)),
        ],
        waterAlpha: lerp(a.waterAlpha, b.waterAlpha, t),
      };
    }
  }
  const last = DAWN_STOPS[DAWN_STOPS.length - 1];
  return {
    top: last.top,
    bottom: last.bottom,
    waterAlpha: last.waterAlpha,
  };
}

export default function RiverAtmosphere() {
  const bgRef = useRef<HTMLDivElement | null>(null);
  const shimmerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const bg = bgRef.current;
    const shimmer = shimmerRef.current;
    if (!bg || !shimmer) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    // Deterministic mapping: identical scrollY always yields identical colours
    const update = () => {
      rafId = 0;
      if (!bg || !shimmer) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
      const d = sampleDawn(p);
      bg.style.background = `linear-gradient(180deg, rgb(${d.top.join(',')}) 0%, rgb(${d.bottom.join(',')}) 100%)`;
      shimmer.style.opacity = d.waterAlpha.toFixed(3);
      if (!reduce) {
        const shiftX = -(p * 160);
        shimmer.style.transform = `translate3d(${shiftX.toFixed(1)}px, 0, 0)`;
      }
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
    <div className="eco-atmo" ref={bgRef} aria-hidden="true">
      <div className="eco-shimmer" ref={shimmerRef} />
    </div>
  );
}
