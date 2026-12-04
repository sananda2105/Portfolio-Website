'use client';

import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { type CaseStudyCard } from '@/data/portfolio';
import { useAmbientRiverAudio } from '@/hooks/useAmbientRiverAudio';
import AboutPondSection from './AboutPondSection';
import FireflyHero from './FireflyHero';
import FishEncounter from './FishEncounter';
import ProcessJourney from './ProcessJourney';
import RiverAtmosphere from './RiverAtmosphere';
import SelectedWorkJourney from './SelectedWorkJourney';

const WaterCanvas = dynamic(() => import('./WaterCanvas'), { ssr: false });

export default function HomeClient() {
  const router = useRouter();
  const [mountWebGL, setMountWebGL] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [veilState, setVeilState] = useState<{
    open: boolean;
    title: string;
    hasPage: boolean;
    x: string;
    y: string;
  }>({ open: false, title: 'Title', hasPage: false, x: '50%', y: '50%' });

  const copyEmailBtnRef = useRef<HTMLButtonElement | null>(null);
  const veilBackRef = useRef<HTMLButtonElement | null>(null);
  const lastCardRef = useRef<HTMLAnchorElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(''), 1800);
  }, []);

  const { sndOn, toggleSound } = useAmbientRiverAudio(showToast);

  // Lazy-mount persistent Three.js WebGL caustics/ripples after firefly entrance
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const id = window.setTimeout(() => setMountWebGL(true), 3200);
    return () => window.clearTimeout(id);
  }, []);

  // Scroll reveals for Contact and #archive hash redirect
  useEffect(() => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      [...contactEl.querySelectorAll<HTMLElement>('.in>*,.foot,.legal')].forEach(
        (e, i) => {
          e.classList.add('rv');
          e.style.setProperty('--d', (Math.min(i, 8) * 0.1).toFixed(2) + 's');
        },
      );
    }

    function checkReveal() {
      if (!contactEl) return;
      const h = window.innerHeight;
      const t = contactEl.getBoundingClientRect().top;
      if (t < h * 0.78) contactEl.classList.add('shown');
      else if (t > h * 0.92) contactEl.classList.remove('shown');
    }

    function route() {
      if (window.location.hash === '#archive') {
        router.replace('/archive');
      }
    }

    window.addEventListener('hashchange', route);
    window.addEventListener('scroll', checkReveal, { passive: true });
    route();
    checkReveal();

    return () => {
      window.removeEventListener('hashchange', route);
      window.removeEventListener('scroll', checkReveal);
    };
  }, [router]);

  // Escape closes case-study veil
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && veilState.open) {
        setVeilState((s) => ({ ...s, open: false }));
        lastCardRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [veilState.open]);

  const handleCardClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, card: CaseStudyCard) => {
      e.preventDefault();
      lastCardRef.current = e.currentTarget;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setVeilState({
        open: true,
        title: card.title,
        hasPage: card.ready,
        x: (e.clientX || window.innerWidth / 2) + 'px',
        y: (e.clientY || window.innerHeight / 2) + 'px',
      });

      if (card.ready) {
        window.setTimeout(() => router.push(card.href), reduce ? 0 : 650);
      } else {
        window.setTimeout(() => veilBackRef.current?.focus(), reduce ? 0 : 500);
      }
    },
    [router],
  );

  const handleCopyEmail = async () => {
    const btn = copyEmailBtnRef.current;
    if (!btn) return;
    try {
      await navigator.clipboard.writeText('sananda2105@gmail.com');
      btn.textContent = 'Copied';
    } catch {
      btn.textContent = 'Select the address to copy';
    }
    window.setTimeout(() => {
      if (btn) btn.textContent = 'Copy';
    }, 1600);
  };

  return (
    <>
      <RiverAtmosphere />
      {mountWebGL && <WaterCanvas />}

      <a className="skip" href="#work">
        Skip to case studies
      </a>

      <div className={`toast${toastMsg ? ' on' : ''}`} id="toast" role="status">
        {toastMsg}
      </div>

      <button
        type="button"
        className="snd"
        id="snd"
        aria-pressed={sndOn}
        aria-label={`River sound, ${sndOn ? 'on' : 'off'}`}
        onClick={toggleSound}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M3 10c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />
          <path d="M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0" className="w2" />
        </svg>
        <span id="snd-t">{sndOn ? 'Sound on' : 'Sound off'}</span>
      </button>

      <main id="main">
        <FireflyHero
          onResumeClick={() => showToast('Your resume PDF opens here.')}
        />

        <AboutPondSection />

        <SelectedWorkJourney onCardClick={handleCardClick} />

        <FishEncounter />

        <ProcessJourney />

        <section className="contact" id="contact" aria-labelledby="contact-h">
          <div className="in">
            <p className="lbl" style={{ color: '#b9cbc3' }}>
              <span className="chap">V · The open sea</span>Where the river
              meets the sea
            </p>
            <h2 className="serif" id="contact-h">
              Let&apos;s create something meaningful together.
            </h2>
            <p className="body">
              You followed the river all the way down, and that&apos;s the kind
              of curiosity I design for. I&apos;m looking for design
              internships. If your team has room for a student who cares about
              research as much as pixels, I&apos;d love to talk.
            </p>
            <a className="btn" href="mailto:sananda2105@gmail.com">
              Get in touch <span aria-hidden="true">&rarr;</span>
            </a>
            <span className="email">
              sananda2105@gmail.com{' '}
              <button
                type="button"
                className="copybtn"
                id="copy-email"
                ref={copyEmailBtnRef}
                onClick={handleCopyEmail}
              >
                Copy
              </button>
            </span>
          </div>
          <div className="foot">
            <div className="who">
              <b>Sananda Sengupta</b>
              <span>Designing with research first, pixels after.</span>
            </div>
            <div className="icons">
              <a
                className="icon"
                href="https://www.linkedin.com/in/sananda-sengupta/"
                target="_blank"
                rel="noopener"
                aria-label="LinkedIn"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM10 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75V21h-4z" />
                </svg>
              </a>
              <a
                className="igl"
                href="https://www.instagram.com/euphoricsandy/"
                target="_blank"
                rel="noopener"
                aria-label="Art on Instagram, @euphoricsandy"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
                <span>Art</span>
              </a>
              <a
                className="igl"
                href="https://www.instagram.com/segmentedframes/"
                target="_blank"
                rel="noopener"
                aria-label="Photography on Instagram, @segmentedframes"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
                <span>Photography</span>
              </a>
              <a
                className="icon"
                href="mailto:sananda2105@gmail.com"
                aria-label="Email"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </a>
            </div>
            <a className="up" href="#top">
              <i aria-hidden="true">&uarr;</i>Back upstream
            </a>
          </div>
          <div className="legal">
            <span>&copy; 2026 Sananda Sengupta</span>
            <span>Interaction design student · open to internships</span>
          </div>
        </section>
      </main>

      <div
        className={`veil${veilState.open ? ' open' : ''}`}
        id="veil"
        role="dialog"
        aria-modal="true"
        aria-labelledby="veil-h"
        style={
          {
            '--x': veilState.x,
            '--y': veilState.y,
          } as React.CSSProperties
        }
      >
        <p className="lbl" style={{ color: '#3c4a42' }}>
          Case study
        </p>
        <h2 id="veil-h">{veilState.title}</h2>
        {!veilState.hasPage && (
          <p>
            The full case study page is built next. This is the transition into
            it.
          </p>
        )}
        {!veilState.hasPage && (
          <div>
            <button
              type="button"
              id="veil-back"
              ref={veilBackRef}
              className="btn"
              style={{
                background: 'transparent',
                border: '1px solid #13201A',
                color: '#13201A',
              }}
              onClick={() => {
                setVeilState((s) => ({ ...s, open: false }));
                lastCardRef.current?.focus();
              }}
            >
              &larr; Back to work
            </button>
          </div>
        )}
      </div>
    </>
  );
}
