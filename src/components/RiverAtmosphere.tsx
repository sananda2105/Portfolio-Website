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
  const texRef = useRef<HTMLDivElement | null>(null);
  const shimmerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const bg = bgRef.current;
    const tex = texRef.current;
    const shimmer = shimmerRef.current;
    if (!bg || !tex || !shimmer) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let targetP = 0;
    let currentP = 0;
    let driftX = 0;
    let rafId = 0;
    let lastNow = 0;

    const apply = (p: number, drift: number) => {
      if (!bg || !tex || !shimmer) return;
      const d = sampleDawn(p);
      bg.style.background = `linear-gradient(180deg, rgb(${d.top.join(',')}) 0%, rgb(${d.bottom.join(',')}) 100%)`;
      tex.style.opacity = d.waterAlpha.toFixed(3);
      if (!reduce) {
        tex.style.transform = `translate3d(${(-drift % 720).toFixed(1)}px, 0, 0)`;
        shimmer.style.transform = `translate3d(${((-drift * 0.45) % 480).toFixed(1)}px, 0, 0)`;
      }
    };

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      targetP = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
      if (reduce) {
        currentP = targetP;
        apply(currentP, 0);
      }
    };

    const frame = (now: number) => {
      rafId = 0;
      if (document.hidden) return;
      const dt = lastNow ? Math.min(0.05, (now - lastNow) / 1000) : 0.016;
      lastNow = now;
      currentP = lerp(currentP, targetP, 1 - Math.exp(-dt * 6));
      // Subtle continuous lateral drift simulating moving downstream on a boat
      driftX += (8 + currentP * 14) * dt;
      apply(currentP, driftX);
      rafId = requestAnimationFrame(frame);
    };

    const onVisibility = () => {
      if (!document.hidden && !reduce && !rafId) {
        lastNow = 0;
        rafId = requestAnimationFrame(frame);
      }
    };

    onScroll();
    apply(targetP, 0);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    if (!reduce) rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div className="eco-atmo" ref={bgRef} aria-hidden="true">
      <div className="eco-tex" ref={texRef} />
      <div className="eco-shimmer" ref={shimmerRef} />
    </div>
  );
}
