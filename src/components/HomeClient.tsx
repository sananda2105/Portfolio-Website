'use client';

import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { CASE_STUDIES, PROCESS_STEPS } from '@/data/portfolio';
import { useAmbientRiverAudio } from '@/hooks/useAmbientRiverAudio';
import ArchiveSection from './ArchiveSection';
import Loader from './Loader';
import LotusCanvas from './LotusCanvas';
import RiverOverlay from './RiverOverlay';

const WaterCanvas = dynamic(() => import('./WaterCanvas'), { ssr: false });

const NAME_FIRST = [
  { bn: 'সা', en: 'Sa' },
  { bn: 'ন', en: 'na' },
  { bn: 'ন্দা', en: 'nda' },
];
const NAME_LAST = [
  { bn: 'সে', en: 'Se' },
  { bn: 'ন', en: 'n' },
  { bn: 'গু', en: 'gu' },
  { bn: 'প্ত', en: 'pta' },
];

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

  // Lazy-mount persistent Three.js WebGL canvas after loader/first paint
  const handleLoaderComplete = useCallback((wasSeen: boolean) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    window.setTimeout(() => setMountWebGL(true), wasSeen ? 250 : 2500);

    // Bengali-to-English syllable decode on name
    const sys = [...document.querySelectorAll<HTMLElement>('.name .sy')];
    sys.forEach((e) => {
      e.textContent = e.dataset.bn || '';
      e.classList.add('bn');
    });
    window.setTimeout(() => {
      sys.forEach((e, i) => {
        window.setTimeout(() => {
          e.classList.add('out');
          window.setTimeout(() => {
            e.textContent = e.dataset.en || '';
            e.classList.remove('bn', 'out');
          }, 220);
        }, i * 170);
      });
    }, wasSeen ? 900 : 2300);
  }, []);

  // Scroll reveals, nav scroll-spy, sea wave edge, and #archive hash routing
  useEffect(() => {
    const $ = (id: string) => document.getElementById(id);

    const revealSecs = (
      [
        ['work', '.lbl,h2,.intro,.card'],
        ['process', '.lbl,h2,.intro,.steps li'],
        ['contact', '.in>*,.foot,.legal'],
      ] as const
    )
      .map(([id, sel]) => {
        const el = $(id);
        if (!el) return null;
        [...el.querySelectorAll<HTMLElement>(sel)].forEach((e, i) => {
          e.classList.add('rv');
          e.style.setProperty('--d', (Math.min(i, 8) * 0.1).toFixed(2) + 's');
        });
        return el;
      })
      .filter((el): el is HTMLElement => Boolean(el));

    function checkReveal() {
      const h = window.innerHeight;
      for (const el of revealSecs) {
        const t = el.getBoundingClientRect().top;
        if (t < h * 0.72) el.classList.add('shown');
        else if (t > h * 0.88) el.classList.remove('shown');
      }
    }

    const spyLinks = [
      ...document.querySelectorAll<HTMLAnchorElement>('[data-spy]'),
    ];
    function spy() {
      const mid = window.innerHeight * 0.4;
      let cur: HTMLAnchorElement | null = null;
      for (const a of spyLinks) {
        const targetEl = $(a.dataset.spy || '');
        if (!targetEl) continue;
        const r = targetEl.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) cur = a;
      }
      spyLinks.forEach((a) => {
        a.classList.toggle('on', a === cur);
        if (a === cur) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }

    const arch = $('archive');
    const navA = $('nav-archive');
    function route() {
      const on = window.location.hash === '#archive';
      document.body.classList.toggle('in-archive', on);
      if (arch) arch.hidden = !on;
      if (on) {
        navA?.setAttribute('aria-current', 'page');
        window.scrollTo(0, 0);
        const archH = $('arch-h');
        if (archH) {
          archH.setAttribute('tabindex', '-1');
          archH.focus({ preventScroll: true });
        }
      } else {
        navA?.removeAttribute('aria-current');
        window.setTimeout(() => {
          checkReveal();
          spy();
        }, 30);
      }
    }

    document
      .querySelector<HTMLElement>('.contact')
      ?.style.setProperty(
        '--wave',
        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 90' preserveAspectRatio='none'%3E%3Cpath d='M0 90V45C200 90 400 20 600 50S1000 85 1200 40V90Z' fill='%23123230'/%3E%3C/svg%3E\")",
      );

    const onScroll = () => {
      checkReveal();
      spy();
    };

    window.addEventListener('hashchange', route);
    window.addEventListener('scroll', onScroll, { passive: true });
    route();
    spy();
    checkReveal();

    return () => {
      window.removeEventListener('hashchange', route);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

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

  const handleCardClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    card: (typeof CASE_STUDIES)[number],
  ) => {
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
  };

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
      {mountWebGL && <WaterCanvas />}
      <Loader onComplete={handleLoaderComplete} />

      <a className="skip" href="#work">
        Skip to case studies
      </a>

      <nav className="nav" aria-label="Main">
        <a className="me js-home" href="#top">
          Sananda Sengupta
        </a>
        <ul>
          <li>
            <a href="#work" className="js-home" data-spy="work">
              Work
            </a>
          </li>
          <li>
            <a href="#archive" id="nav-archive">
              Archive
            </a>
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
        <RiverOverlay />

        <section className="hero" id="top" aria-label="Introduction">
          <div className="in">
            <p className="chap">I · The source</p>
            <p className="hello">Hello, I&apos;m</p>
            <h1 className="name serif" id="name" aria-label="Sananda Sengupta">
              <span aria-hidden="true">
                <span className="w">
                  {NAME_FIRST.map((s, i) => (
                    <span key={i} className="sy" data-bn={s.bn} data-en={s.en}>
                      {s.en}
                    </span>
                  ))}
                </span>{' '}
                <span className="w">
                  {NAME_LAST.map((s, i) => (
                    <span key={i} className="sy" data-bn={s.bn} data-en={s.en}>
                      {s.en}
                    </span>
                  ))}
                </span>
              </span>
            </h1>
            <p className="tag serif">Come downstream with me.</p>
            <p className="meta">
              Interaction design student · open to design internships
            </p>
            <div className="acts">
              <a className="btn" href="#work">
                See my work
              </a>
              <a
                className="ghost js-resume"
                href="#resume"
                onClick={(e) => {
                  e.preventDefault();
                  showToast('Your resume PDF opens here.');
                }}
              >
                Resume
              </a>
            </div>
            <p className="cue">Or scroll to follow the river &darr;</p>
          </div>
        </section>

        <section className="about" id="about" aria-labelledby="about-h">
          <LotusCanvas />
          <div className="copy" id="copy">
            <p className="lbl">
              <span className="chap">II · The still pond</span>About my approach
            </p>
            <h2 className="big serif" id="about-h">
              Ask first, build second.
            </h2>
            <p>
              I&apos;m a third-year interaction design student who starts with
              people, not pixels. Interviews, observation, diary studies and
              usage data tell me who a design is for and where the current
              experience gets in their way.
            </p>
            <p>
              Team projects with <b>real constraints</b> (accessibility needs,
              tight timelines, stakeholders who disagree) taught me to document
              decisions, test rough prototypes early, and let evidence settle
              arguments.
            </p>
            <ul className="tags" aria-label="Skills">
              <li>Interaction design</li>
              <li>User research</li>
              <li>Design thinking</li>
              <li>Prototyping</li>
              <li>Accessibility</li>
            </ul>
          </div>
        </section>

        <section className="work" id="work" aria-labelledby="work-h">
          <p className="lbl">
            <span className="chap">III · The current</span>Selected work
          </p>
          <h2 className="big serif" id="work-h">
            Case studies
          </h2>
          <p className="intro">
            Three projects, from fieldwork in rural Rajasthan to app concepts
            built solo.
          </p>
          <div className="grid">
            {CASE_STUDIES.map((card) => (
              <a
                key={card.slug}
                className="card"
                href={card.href}
                data-title={card.title}
                onClick={(e) => handleCardClick(e, card)}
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
        </section>

        <section className="process" id="process" aria-labelledby="proc-h">
          <p className="lbl">
            <span className="chap">IV · The delta</span>Design process
          </p>
          <h2 className="big serif" id="proc-h">
            Patience, then precision.
          </h2>
          <p className="intro">
            Six steps I return to on every project. The order flexes; the
            evidence doesn&apos;t.
          </p>
          <ol className="steps">
            {PROCESS_STEPS.map((step) => (
              <li key={step.num}>
                <span className="num serif">{step.num}</span>
                <div className="what">
                  <h3 className="serif">{step.title}</h3>
                  <p>{step.description}</p>
                </div>
                <p className="eg">
                  {step.exampleProject && (
                    <>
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
                    </>
                  )}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-h">
          <div className="in">
            <p className="lbl" style={{ color: '#b9cbc3' }}>
              <span className="chap">V · The sea</span>Where the river meets the
              sea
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

      <ArchiveSection />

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
