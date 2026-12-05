'use client';

import { useEffect, useRef } from 'react';
import { CASE_STUDIES, type CaseStudyCard } from '@/data/portfolio';

const WORK_FISH = [
  { y: '16%', scale: 0.78, speed: 0.55, offset: 4, opacity: 0.48 },
  { y: '23%', scale: 0.62, speed: 0.42, offset: 18, opacity: 0.36 },
  { y: '76%', scale: 0.9, speed: 0.7, offset: 10, opacity: 0.54 },
  { y: '83%', scale: 0.68, speed: 0.48, offset: 26, opacity: 0.4 },
  { y: '88%', scale: 0.56, speed: 0.62, offset: 40, opacity: 0.32 },
];

export default function SelectedWorkJourney({
  onCardClick,
}: {
  onCardClick: (
    e: React.MouseEvent<HTMLAnchorElement>,
    card: CaseStudyCard,
  ) => void;
}) {
  const wrapRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const fishRefs = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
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
        cardRefs.current.forEach((c) => {
          if (c) {
            c.style.transform = '';
            c.style.opacity = '';
          }
        });
        return;
      }
      const padRight = window.innerWidth * 0.14;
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
          : currentX + diff * (1 - Math.exp(-dt * 11));

      track.style.transform = `translate3d(${-currentX.toFixed(1)}px, 0, 0)`;

      // Subtle opacity emphasis without mutating transform (avoids CSS transition conflicts)
      const focalX = window.innerWidth * 0.42;
      cardRefs.current.forEach((card) => {
        if (!card) return;
        const cr = card.getBoundingClientRect();
        const cardCenter = cr.left + cr.width * 0.5;
        const dist = Math.abs(cardCenter - focalX);
        const norm = Math.min(1, dist / (window.innerWidth * 0.6));
        const op = 1 - norm * 0.16;
        card.style.opacity = op.toFixed(3);
      });

      // Lateral fish school moving at independent parallax speeds
      fishRefs.current.forEach((fish, i) => {
        if (!fish) return;
        const cfg = WORK_FISH[i];
        const travel = (progress * 115 * cfg.speed + cfg.offset) % 130;
        const xVw = -15 + travel;
        fish.style.transform = `translate3d(${xVw.toFixed(1)}vw, 0, 0) scale(${cfg.scale})`;
      });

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
      className="work-journey"
      id="work"
      aria-labelledby="work-h"
      ref={wrapRef}
    >
      <div className="work-sticky">
        <div className="work-fish-layer" aria-hidden="true">
          {WORK_FISH.map((f, i) => (
            <img
              key={i}
              ref={(el) => {
                fishRefs.current[i] = el;
              }}
              src="/assets/river/fish4.webp"
              alt=""
              className="eco-fish"
              style={{ top: f.y, opacity: f.opacity }}
            />
          ))}
        </div>

        <div className="work-head">
          <div>
            <p className="lbl">
              <span className="chap">III · The flowing river</span>Selected work
            </p>
            <h2 className="big serif" id="work-h">
              Case studies
            </h2>
            <p className="work-intro">
              Three projects, from fieldwork in rural Rajasthan to app concepts
              built solo.
            </p>
          </div>
          <div className="work-quick" aria-label="Direct project access">
            {CASE_STUDIES.map((c) => (
              <a
                key={c.slug}
                href={c.href}
                className="work-jump"
                onClick={(e) => onCardClick(e, c)}
              >
                {c.title}
              </a>
            ))}
          </div>
        </div>

        <div className="work-viewport">
          <div className="work-track" ref={trackRef}>
            {CASE_STUDIES.map((card, idx) => (
              <a
                key={card.slug}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="card journey-card"
                href={card.href}
                data-title={card.title}
                onClick={(e) => onCardClick(e, card)}
              >
                <div className="im">
                  <img src={card.image} alt={card.alt} />
                </div>
                <div className="tx">
                  <h3>{card.title}</h3>
                  <p className="kind">{card.kind}</p>
                  <p className="one">{card.summary}</p>
                  <span className="go">Read case study &rarr;</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
