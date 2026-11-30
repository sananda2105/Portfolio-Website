'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import '@/app/work/smp/case-study.css';

export default function CaseStudyShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [toastMsg, setToastMsg] = useState('');
  const timerRef = useRef<number | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setToastMsg(''), 1800);
  };

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const $ = (id: string) => document.getElementById(id);
    const secs = [...document.querySelectorAll<HTMLElement>('.cs-root .sec')];

    secs.forEach((s) =>
      [...s.querySelectorAll<HTMLElement>('.rv')].forEach((e, i) =>
        e.style.setProperty('--d', (Math.min(i, 6) * 0.09).toFixed(2) + 's'),
      ),
    );

    function onScroll() {
      const h = window.innerHeight;
      const max = document.documentElement.scrollHeight - h;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      const ri = $('rail-i');
      const rb = $('rail-b');
      if (ri) ri.style.setProperty('--p', (p * 100).toFixed(2) + '%');
      if (rb) rb.style.setProperty('--p', (p * 100).toFixed(2) + '%');
      for (const s of secs) {
        const t = s.getBoundingClientRect().top;
        if (reduce || t < h * 0.8) s.classList.add('shown');
      }
    }

    function sizeX() {
      const st = document.querySelector<HTMLElement>('.cs-root .strike');
      if (!st) return;
      const w = st.offsetWidth * 1.04;
      const h = st.offsetHeight * 0.4;
      st.style.setProperty(
        '--a',
        (Math.atan2(h, w) * 57.2958).toFixed(2) + 'deg',
      );
      st.style.setProperty('--len', Math.hypot(w, h).toFixed(1) + 'px');
    }
    sizeX();
    window.addEventListener('resize', sizeX);
    document.fonts?.ready.then(sizeX);

    function fitCanvases() {
      (
        [
          ['cv-notes', 560],
          ['cv-labels', 900],
        ] as const
      ).forEach(([id, w]) => {
        const c = $(id);
        if (!c || !c.parentElement) return;
        const host = c.parentElement;
        const k = Math.min(1, host.clientWidth / w);
        host.style.setProperty('--k', k.toFixed(4));
        c.style.setProperty('--k', k.toFixed(4));
      });
    }
    fitCanvases();
    window.addEventListener('resize', fitCanvases);

    const stks = [...document.querySelectorAll<HTMLElement>('.cs-root .stk')];
    if (!reduce) stks.forEach((e) => e.classList.add('pre'));
    document.querySelectorAll('.cs-root .cluster, .cs-root .labels').forEach((g) =>
      [...g.querySelectorAll<HTMLElement>('.stk')].forEach((e, i) =>
        e.style.setProperty('--d', (0.15 + i * 0.14).toFixed(2) + 's'),
      ),
    );

    const fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
    const cleanups: (() => void)[] = [];
    stks.forEach((e) => {
      if (!fine || reduce) return;
      const onMove = (ev: PointerEvent) => {
        const r = e.getBoundingClientRect();
        const x = (ev.clientX - r.left) / r.width - 0.5;
        const y = (ev.clientY - r.top) / r.height - 0.5;
        e.classList.add('lift');
        e.style.setProperty('--ry', (x * 14).toFixed(2) + 'deg');
        e.style.setProperty('--rx', (-y * 14).toFixed(2) + 'deg');
      };
      const onLeave = () => {
        e.classList.remove('lift');
        e.style.setProperty('--rx', '0deg');
        e.style.setProperty('--ry', '0deg');
      };
      e.addEventListener('pointermove', onMove);
      e.addEventListener('pointerleave', onLeave);
      cleanups.push(() => {
        e.removeEventListener('pointermove', onMove);
        e.removeEventListener('pointerleave', onLeave);
      });
    });

    function popIn() {
      for (const g of document.querySelectorAll<HTMLElement>(
        '.cs-root .cluster, .cs-root .labels',
      )) {
        if (g.dataset.done) continue;
        const t = g.getBoundingClientRect().top;
        if (reduce || t < window.innerHeight * 0.78) {
          g.dataset.done = '1';
          g.querySelectorAll<HTMLElement>('.stk').forEach((e) => {
            e.classList.remove('pre');
            e.classList.add('pop');
            window.setTimeout(() => e.classList.remove('pop'), 1900);
          });
        }
      }
    }

    window.addEventListener('scroll', popIn, { passive: true });
    popIn();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    return () => {
      window.removeEventListener('resize', sizeX);
      window.removeEventListener('resize', fitCanvases);
      window.removeEventListener('scroll', popIn);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <div className="cs-root">
      <nav className="nav" aria-label="Main">
        <Link className="me" href="/#top">
          Sananda Sengupta
        </Link>
        <ul>
          <li>
            <Link href="/#work" className="on" aria-current="true">
              Work
            </Link>
          </li>
          <li>
            <Link href="/#archive">Archive</Link>
          </li>
          <li>
            <a
              href="#resume"
              className="pill js-resume"
              onClick={(e) => {
                e.preventDefault();
                showToast('Your resume PDF opens here.');
              }}
            >
              Resume
            </a>
          </li>
        </ul>
      </nav>
      <div className="rail" aria-hidden="true">
        <i id="rail-i" />
        <b id="rail-b" />
      </div>
      <div className={`toast${toastMsg ? ' on' : ''}`} id="toast" role="status">
        {toastMsg}
      </div>
      <main>{children}</main>
    </div>
  );
}
