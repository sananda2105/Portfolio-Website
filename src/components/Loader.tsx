'use client';

import { useEffect, useRef } from 'react';

export default function Loader({
  onComplete,
}: {
  onComplete?: (wasSeen: boolean) => void;
}) {
  const loaderRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const loaderEl = loaderRef.current;
    if (!loaderEl) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem('ss-loader') === '1';
      sessionStorage.setItem('ss-loader', '1');
    } catch {}

    onComplete?.(seen);

    if (seen || reduce) {
      loaderEl.classList.add('gone');
      document.body.classList.remove('loading');
      return;
    }

    document.body.classList.add('loading');
    loaderEl.classList.remove('gone', 'fade', 'play');
    void loaderEl.offsetWidth;
    loaderEl.classList.add('play');

    const t1 = window.setTimeout(() => {
      loaderEl.classList.add('fade');
      document.body.classList.remove('loading');
    }, 1350);

    const t2 = window.setTimeout(() => {
      loaderEl.classList.add('gone');
    }, 2450);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onComplete]);

  return (
    <div className="loader" id="loader" ref={loaderRef} aria-hidden="true">
      <span className="drop" />
      <span className="rip r1" />
      <span className="rip r2" />
      <span className="rip r3" />
    </div>
  );
}
