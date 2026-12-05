'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  DAWN_STOPS,
  HERO_COPY,
  NAV_DESTINATIONS,
  SELF_PORTRAIT_CONFIG,
} from '@/config/ecosystem';
import {
  ACTIVE_LIGHTING_PRESET,
  FIREFLY_SEEDS,
  GATHER_REF,
  GRADIENT_PROFILE,
  LIGHTING_PRESETS,
  LINKS_REF,
  MENU_REF,
  REF_VIEWPORT,
  SCATTER_REF,
  SPAWN_REF,
  type FireflySeed,
} from '@/config/fireflyLighting';

type FireflyMode = 'gather' | 'scatter' | 'menu';

interface Firefly extends FireflySeed {
  i: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  on: boolean;
  vis: number;
  rest: boolean;
  mode: FireflyMode;
  pend: { mode: FireflyMode; at: number } | null;
  spawnAt: number;
  d: number | undefined;
}

interface LayoutMetrics {
  W: number;
  H: number;
  scale: number;
  RB: number;
  RS: number;
  scatter: [number, number][];
  gather: [number, number][];
  menu: [number, number, number][];
  links: [number, number][];
  spawn: [number, number][];
}

function samplePresence(scrollP: number): number {
  const p = Math.max(0, Math.min(1, scrollP));
  for (let i = 0; i < DAWN_STOPS.length - 1; i++) {
    const a = DAWN_STOPS[i];
    const b = DAWN_STOPS[i + 1];
    if (p >= a.at && p <= b.at) {
      const span = b.at - a.at || 1;
      const t = (p - a.at) / span;
      return a.fireflyPresence + (b.fireflyPresence - a.fireflyPresence) * t;
    }
  }
  return DAWN_STOPS[DAWN_STOPS.length - 1].fireflyPresence;
}

export default function FireflyHero({
  onResumeClick,
}: {
  onResumeClick: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  const rootRef = useRef<HTMLElement | null>(null);
  const profileRef = useRef<HTMLDivElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const darkRef = useRef<HTMLCanvasElement | null>(null);
  const bodiesRef = useRef<HTMLCanvasElement | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const simRef = useRef<{
    F: Firefly[];
    L: LayoutMetrics | null;
    phase: 'intro' | 'lit' | 'menu';
    t0: number;
    t: number;
    last: number;
    raf: number;
    op: number[];
    open: boolean;
    hov: number;
    rm: boolean;
    ds: number;
    dpr: number;
    scrollP: number;
    pastHero: boolean;
    kick: () => void;
    send: (mode: FireflyMode, lagKey: 'lg' | 'lm' | 'lc') => void;
    wake: () => void;
  } | null>(null);

  const measureLayout = useCallback((): LayoutMetrics | null => {
    const root = rootRef.current;
    const profile = profileRef.current;
    const portrait = portraitRef.current;
    if (!root) return null;

    const rootRect = root.getBoundingClientRect();
    const W = Math.max(320, Math.round(rootRect.width || window.innerWidth));
    const H = Math.max(480, Math.round(rootRect.height || window.innerHeight));

    const rawScale = Math.min(W / REF_VIEWPORT.W, H / REF_VIEWPORT.H);
    const scale = Math.max(0.55, Math.min(1.4, rawScale));
    const RS = REF_VIEWPORT.RS * scale;
    const RB = Math.max(REF_VIEWPORT.RB * scale, Math.hypot(W, H) * 0.26);

    const scatter: [number, number][] = SCATTER_REF.map(([sx, sy]) => [
      (sx / REF_VIEWPORT.W) * W,
      (sy / REF_VIEWPORT.H) * H,
    ]);

    const spawn: [number, number][] = SPAWN_REF.map(([sx, sy]) => [
      sx < 0 ? -30 : sx > REF_VIEWPORT.W ? W + 30 : (sx / REF_VIEWPORT.W) * W,
      sy < 0 ? -30 : sy > REF_VIEWPORT.H ? H + 30 : (sy / REF_VIEWPORT.H) * H,
    ]);

    let profLeft = 40 * (W / REF_VIEWPORT.W);
    let profTop = H - 260 * (H / REF_VIEWPORT.H);
    let profW = Math.min(720, W * 0.56);
    let profH = 220 * (H / REF_VIEWPORT.H);

    if (profile) {
      const pr = profile.getBoundingClientRect();
      profLeft = pr.left - rootRect.left;
      profTop = pr.top - rootRect.top;
      profW = Math.max(220, pr.width);
      profH = Math.max(120, pr.height);
    }

    // Include reserved portrait area when gathering if portrait is active or on desktop
    let gatherW = profW;
    if (SELF_PORTRAIT_CONFIG.src && portrait) {
      const ptr = portrait.getBoundingClientRect();
      gatherW = Math.max(profW, ptr.right - rootRect.left - profLeft);
    }

    const gather: [number, number][] = GATHER_REF.map(([gx, gy]) => {
      const nx = (gx - 40) / 900;
      const ny = (gy - 540) / 204;
      return [
        Math.max(24, Math.min(W - 24, profLeft + nx * gatherW)),
        Math.max(24, Math.min(H - 24, profTop + ny * profH)),
      ];
    });

    const linkCount = NAV_DESTINATIONS.length;
    const links: [number, number][] = NAV_DESTINATIONS.map((_, k) => {
      const el = linkRefs.current[k];
      if (el) {
        const lr = el.getBoundingClientRect();
        // When menu is fixed in viewport, measure relative to viewport (0, 0)
        const cx = lr.right - Math.min(80, lr.width * 0.24);
        const cy = lr.top + lr.height * 0.5;
        return [cx, cy];
      }
      const refIdx = Math.min(LINKS_REF.length - 1, k);
      return [
        (LINKS_REF[refIdx][0] / REF_VIEWPORT.W) * W,
        ((140 + k * 76) / REF_VIEWPORT.H) * H,
      ];
    });

    const menu: [number, number, number][] = MENU_REF.map(([mx, my], i) => {
      const k = i % linkCount;
      const refL = LINKS_REF[MENU_REF[i][2]];
      const curL = links[k];
      return [
        curL[0] + (mx - refL[0]) * scale,
        curL[1] + (my - refL[1]) * scale,
        k,
      ];
    });

    return { W, H, scale, RB, RS, scatter, gather, menu, links, spawn };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const dk = darkRef.current;
    const bd = bodiesRef.current;
    if (!root || !dk || !bd) return;

    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ds = 0.25;
    const dpr = Math.min(2, window.devicePixelRatio || 1);

    const F: Firefly[] = FIREFLY_SEEDS.map((q, i) => ({
      ...q,
      i,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      on: false,
      vis: 1,
      rest: false,
      mode: 'gather',
      pend: null,
      spawnAt: 0,
      d: undefined,
    }));

    const sim = {
      F,
      L: null as LayoutMetrics | null,
      phase: 'intro' as 'intro' | 'lit' | 'menu',
      t0: performance.now(),
      t: 0,
      last: 0,
      raf: 0,
      op: NAV_DESTINATIONS.map(() => 0),
      open: false,
      hov: -1,
      rm,
      ds,
      dpr,
      scrollP: 0,
      pastHero: false,
      kick: () => {},
      send: (_mode: FireflyMode, _lagKey: 'lg' | 'lm' | 'lc') => {},
      wake: () => {},
    };
    simRef.current = sim;

    function syncCanvasSizes(m: LayoutMetrics) {
      if (!dk || !bd) return;
      dk.width = Math.max(1, Math.round(m.W * ds));
      dk.height = Math.max(1, Math.round(m.H * ds));
      bd.width = Math.max(1, Math.round(m.W * dpr));
      bd.height = Math.max(1, Math.round(m.H * dpr));
    }

    function targetFor(f: Firefly, m: LayoutMetrics): [number, number] {
      const t = sim.t;
      if (f.mode === 'scatter') {
        if (sim.pastHero && !sim.open && f.i % 4 === 0) {
          // Gentle downstream environmental guidance drift
          const base = m.scatter[f.i];
          return [
            base[0] + Math.sin(t * 0.45 + f.ph) * 48 * m.scale,
            base[1] + Math.cos(t * 0.35 + f.ph * 1.2) * 32 * m.scale,
          ];
        }
        const p = m.scatter[f.i];
        return [p[0], p[1]];
      }
      if (f.mode === 'gather') {
        const p = m.gather[f.i];
        const amp = f.ha * m.scale;
        return [
          p[0] + amp * Math.sin(t * f.hf * 6.283 + f.ph),
          p[1] + amp * 0.6 * Math.sin(t * f.hf * 4.1 + f.ph * 1.3),
        ];
      }
      const p = m.menu[f.i];
      const L = m.links[p[2]];
      const k = sim.hov === p[2] ? 0.5 : 1;
      const a = sim.rm ? 0 : (4 + f.sz) * m.scale;
      return [
        L[0] + (p[0] - L[0]) * k + a * Math.sin(t * f.hf * 7 + f.ph),
        L[1] + (p[1] - L[1]) * k + a * 0.7 * Math.sin(t * f.hf * 5.3 + f.ph),
      ];
    }

    function radiusFor(f: Firefly, m: LayoutMetrics) {
      if (f.mode !== 'scatter') return m.RS;
      const p = m.scatter[f.i];
      const d = Math.hypot(f.x - p[0], f.y - p[1]);
      const k = Math.max(0, Math.min(1, 1 - d / (320 * m.scale)));
      const s = k * k * (3 - 2 * k);
      return m.RS + (m.RB - m.RS) * s;
    }

    function draw() {
      const m = sim.L;
      if (!dk || !bd || !m) return;
      const light = LIGHTING_PRESETS[ACTIVE_LIGHTING_PRESET];
      const x = dk.getContext('2d');
      const b = bd.getContext('2d');
      if (!x || !b) return;

      // Hero darkness mask stays faithful to prototype; downstream menu uses .fly-scrim
      const s = sim.ds;
      x.globalCompositeOperation = 'source-over';
      x.clearRect(0, 0, dk.width, dk.height);
      if (!sim.pastHero) {
        x.fillStyle = `rgba(${light.dark[0]},${light.dark[1]},${light.dark[2]},${light.max})`;
        x.fillRect(0, 0, dk.width, dk.height);
        x.globalCompositeOperation = 'destination-out';

        for (const f of sim.F) {
          if (!f.on) continue;
          const R = radiusFor(f, m) * s;
          const act = f.rest ? 0 : Math.min(1, Math.hypot(f.vx, f.vy) / 60);
          const pk =
            1 -
            0.16 *
              act *
              Math.pow(0.5 + 0.5 * Math.sin(sim.t * f.ff * 6.283 + f.ph), 2);
          const g = x.createRadialGradient(
            f.x * s,
            f.y * s,
            0,
            f.x * s,
            f.y * s,
            R,
          );
          for (const st of GRADIENT_PROFILE) {
            g.addColorStop(st[0], `rgba(0,0,0,${st[1] * pk})`);
          }
          x.fillStyle = g;
          x.beginPath();
          x.arc(f.x * s, f.y * s, R, 0, 6.2832);
          x.fill();
        }
      }

      b.setTransform(sim.dpr, 0, 0, sim.dpr, 0, 0);
      b.clearRect(0, 0, m.W, m.H);
      const szScale = Math.max(0.75, m.scale);
      const envPresence = samplePresence(sim.scrollP);

      for (const f of sim.F) {
        if (!f.on) continue;
        let vis = f.vis;
        if (sim.pastHero && !sim.open) {
          // Only a few guide fireflies appear downstream, fading completely by Contact
          vis = f.i % 4 === 0 ? envPresence * 0.65 : 0;
        }
        if (vis < 0.01) continue;

        const fl = Math.pow(
          0.5 + 0.5 * Math.sin(sim.t * f.ff * 6.283 + f.ph),
          3,
        );
        const a = vis * f.br * (0.45 + 0.55 * fl);
        const r = f.sz * szScale;
        const g = b.createRadialGradient(f.x, f.y, 0, f.x, f.y, r * 5);
        g.addColorStop(0, `rgba(255,232,150,${0.32 * a})`);
        g.addColorStop(1, 'rgba(255,232,150,0)');
        b.fillStyle = g;
        b.beginPath();
        b.arc(f.x, f.y, r * 5, 0, 6.2832);
        b.fill();
        b.fillStyle = `rgba(255,248,214,${a})`;
        b.beginPath();
        b.arc(f.x, f.y, r * 0.85, 0, 6.2832);
        b.fill();
      }

      for (let k = 0; k < NAV_DESTINATIONS.length; k++) {
        const el = linkRefs.current[k];
        if (el) el.style.opacity = sim.op[k].toFixed(3);
      }
    }

    function tick(now: number) {
      sim.raf = 0;
      if (document.hidden) return;
      const m = sim.L;
      if (!m) return;

      const dt = sim.last ? Math.min(0.05, (now - sim.last) / 1000) : 0.016;
      sim.last = now;
      sim.t += dt;

      let busy = false;
      const MUL: Record<FireflyMode, number> = {
        gather: 1.5,
        scatter: 2.0,
        menu: 2.2,
      };
      const envPresence = samplePresence(sim.scrollP);
      const guideActive = sim.pastHero && !sim.open && envPresence > 0.02;

      for (const f of sim.F) {
        if (!f.on) {
          if (sim.phase === 'intro' && now >= f.spawnAt) f.on = true;
          else {
            busy = busy || sim.phase === 'intro';
            continue;
          }
        }
        if (f.pend && now >= f.pend.at) {
          f.mode = f.pend.mode;
          f.pend = null;
          f.rest = false;
        }
        if (f.pend) busy = true;
        if (f.rest && !(guideActive && f.i % 4 === 0)) {
          if (f.vis > 0.001) {
            f.vis = Math.max(0, f.vis - dt * 0.7);
            busy = true;
          }
          continue;
        }

        busy = true;
        const T = targetFor(f, m);
        const dx = T[0] - f.x;
        const dy = T[1] - f.y;
        const d = Math.hypot(dx, dy) || 0.0001;
        const kScale = m.scale;
        const spd =
          f.sp * kScale * MUL[f.mode] * Math.min(1, d / (100 * kScale));
        const ux = dx / d;
        const uy = dy / d;
        let ax = (ux * spd - f.vx) * f.ag;
        let ay = (uy * spd - f.vy) * f.ag;

        const w = Math.pow(Math.min(1, d / (260 * kScale)), 2) * f.wa * kScale;
        const th =
          sim.t * f.wf + f.ph + 1.7 * Math.sin(sim.t * f.wf * 0.63 + f.ph * 2);
        ax += Math.cos(th) * w;
        ay += Math.sin(th) * w;

        f.vx += ax * dt;
        f.vy += ay * dt;
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        f.d = d;

        if (
          f.mode === 'scatter' &&
          !guideActive &&
          d < 4 * kScale &&
          Math.hypot(f.vx, f.vy) < 20
        ) {
          f.x = T[0];
          f.y = T[1];
          f.vx = 0;
          f.vy = 0;
          f.rest = true;
        }

        const vt = f.mode === 'scatter' && d < 40 * kScale ? 0 : 1;
        f.vis +=
          vt < f.vis
            ? Math.max(vt - f.vis, -dt * 0.7)
            : Math.min(vt - f.vis, dt * 2.5);
      }

      if (sim.phase === 'intro') {
        const all = sim.F.every(
          (f) =>
            f.on &&
            f.mode === 'gather' &&
            f.d !== undefined &&
            f.d < 60 * m.scale,
        );
        if (all || now - sim.t0 > 6500) {
          sim.phase = 'lit';
          sim.send('scatter', 'lg');
          setReady(true);
        }
      }

      for (let k = 0; k < NAV_DESTINATIONS.length; k++) {
        let s = 0;
        if (sim.open) {
          for (const f of sim.F) {
            if (f.on && f.mode === 'menu' && m.menu[f.i][2] === k) {
              s += Math.max(
                0,
                1 -
                  Math.hypot(f.x - m.links[k][0], f.y - m.links[k][1]) /
                    (210 * m.scale),
              );
            }
          }
        }
        const tg = Math.min(1, s * 0.95);
        const nv = tg > sim.op[k] ? tg : Math.max(tg, sim.op[k] - dt * 1.6);
        if (Math.abs(nv - sim.op[k]) > 0.0005) busy = true;
        sim.op[k] = nv;
      }

      draw();
      if (busy) sim.kick();
    }

    sim.kick = () => {
      if (!sim.raf && !document.hidden) {
        sim.last = 0;
        sim.raf = requestAnimationFrame(tick);
      }
    };

    sim.send = (mode, lagKey) => {
      const m = sim.L;
      const now = performance.now();
      sim.F.forEach((f) => {
        if (sim.rm && m) {
          const p = m[mode][f.i];
          f.mode = mode;
          f.on = true;
          f.x = p[0];
          f.y = p[1];
          f.vx = 0;
          f.vy = 0;
          f.rest = mode === 'scatter';
          f.vis = mode === 'scatter' ? 0 : 1;
          f.pend = null;
          return;
        }
        f.on = true;
        f.pend = { mode, at: now + f[lagKey] * 1000 };
      });
      sim.kick();
    };

    sim.wake = () => {
      sim.F.forEach((f) => {
        if (f.mode === 'menu') f.rest = false;
      });
      sim.kick();
    };

    function start() {
      const m = measureLayout();
      if (!m) return;
      sim.L = m;
      syncCanvasSizes(m);
      const now = performance.now();
      sim.phase = 'intro';
      sim.t0 = now;
      sim.op = NAV_DESTINATIONS.map(() => 0);

      sim.F.forEach((f, i) => {
        f.x = m.spawn[i][0];
        f.y = m.spawn[i][1];
        f.vx = 0;
        f.vy = 0;
        f.mode = 'gather';
        f.pend = null;
        f.rest = false;
        f.vis = 1;
        f.on = false;
        f.spawnAt = now + f.sd * 1000;
      });

      if (sim.rm) {
        sim.F.forEach((f, i) => {
          f.on = true;
          f.mode = 'scatter';
          f.x = m.scatter[i][0];
          f.y = m.scatter[i][1];
          f.rest = true;
          f.vis = 0;
        });
        sim.phase = 'lit';
        setReady(true);
      }

      draw();
      sim.kick();
    }

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      sim.scrollP =
        max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
      const past = window.scrollY > window.innerHeight * 0.45;
      if (past !== sim.pastHero) {
        sim.pastHero = past;
        setScrolledPastHero(past);
      }
      if (!sim.rm && (past || sim.open)) {
        sim.kick();
      }
    };

    let rt = 0;
    const onResize = () => {
      window.clearTimeout(rt);
      rt = window.setTimeout(() => {
        const m = measureLayout();
        if (!m) return;
        sim.L = m;
        syncCanvasSizes(m);
        if (sim.rm) {
          sim.F.forEach((f, i) => {
            const p = m[f.mode][i];
            f.x = p[0];
            f.y = p[1];
          });
        } else {
          sim.F.forEach((f) => {
            if (f.rest && f.mode === 'scatter') {
              const p = m.scatter[f.i];
              f.x = p[0];
              f.y = p[1];
            }
          });
        }
        draw();
        sim.kick();
      }, 80);
    };

    const onVisibility = () => {
      if (!document.hidden && !sim.rm) sim.kick();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);
    document.fonts?.ready.then(onResize);
    start();
    onScroll();

    return () => {
      window.clearTimeout(rt);
      cancelAnimationFrame(sim.raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      simRef.current = null;
    };
  }, [measureLayout]);

  const setMenuOpen = useCallback((nextOpen: boolean) => {
    setOpen(nextOpen);
    const sim = simRef.current;
    if (!sim) return;
    sim.open = nextOpen;
    sim.hov = -1;
    setReady(true);
    if (nextOpen) {
      sim.phase = 'menu';
      sim.send('menu', 'lm');
    } else {
      sim.phase = 'lit';
      sim.send('scatter', 'lc');
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setMenuOpen]);

  const onEnterLink = (idx: number) => {
    const sim = simRef.current;
    if (!sim || !sim.open) return;
    sim.hov = idx;
    sim.wake();
  };

  const onLeaveLink = () => {
    const sim = simRef.current;
    if (!sim) return;
    sim.hov = -1;
    sim.wake();
  };

  const handleHashNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      className={`hero${open ? ' menu-open' : ''}`}
      id="top"
      aria-label="Introduction"
      ref={rootRef}
    >
      <div className="fly-profile" ref={profileRef}>
        <p className="fly-hello">{HERO_COPY.hello}</p>
        <h1 className="fly-name serif">{HERO_COPY.name}</h1>
        <p className="fly-philosophy">{HERO_COPY.philosophy}</p>
        <p className="fly-tag serif">{HERO_COPY.invite}</p>
      </div>

      {/* Reserved 40-45% right-side space for the future self-portrait illustration */}
      <div
        className="fly-portrait-slot"
        ref={portraitRef}
        aria-hidden={!SELF_PORTRAIT_CONFIG.src}
      >
        {SELF_PORTRAIT_CONFIG.src && (
          <img
            src={SELF_PORTRAIT_CONFIG.src}
            alt={SELF_PORTRAIT_CONFIG.alt}
            style={{
              transform: `translate(${SELF_PORTRAIT_CONFIG.offsetX}%, ${SELF_PORTRAIT_CONFIG.offsetY}%) scale(${SELF_PORTRAIT_CONFIG.scale})`,
            }}
          />
        )}
      </div>

      <div
        className={`fly-scrim${open && scrolledPastHero ? ' open' : ''}`}
        aria-hidden="true"
      />

      <nav
        aria-label="Main"
        id="fly-menu"
        className={`fly-menu${open ? ' open' : ''}`}
        aria-hidden={!open}
      >
        {NAV_DESTINATIONS.map((item, idx) => {
          const commonProps = {
            className: 'fl',
            'data-l': idx,
            ref: (el: HTMLAnchorElement | null) => {
              linkRefs.current[idx] = el;
            },
            tabIndex: open ? 0 : -1,
            onMouseEnter: () => onEnterLink(idx),
            onMouseLeave: onLeaveLink,
            onFocus: () => onEnterLink(idx),
            onBlur: onLeaveLink,
          };

          if (item.kind === 'route') {
            return (
              <Link
                key={item.num}
                href={item.href}
                {...commonProps}
                onClick={() => setMenuOpen(false)}
              >
                <span className="n">{item.num}</span>
                {item.label}
              </Link>
            );
          }

          if (item.kind === 'resume') {
            return (
              <a
                key={item.num}
                href={item.href}
                {...commonProps}
                onClick={(e) => {
                  e.preventDefault();
                  setMenuOpen(false);
                  onResumeClick();
                }}
              >
                <span className="n">{item.num}</span>
                {item.label}
              </a>
            );
          }

          return (
            <a
              key={item.num}
              href={item.href}
              {...commonProps}
              onClick={(e) => handleHashNav(e, item.href)}
            >
              <span className="n">{item.num}</span>
              {item.label}
            </a>
          );
        })}
      </nav>

      <canvas
        ref={darkRef}
        className="fly-canvas"
        data-dark=""
        aria-hidden="true"
      />
      <canvas
        ref={bodiesRef}
        className={`fly-canvas${open ? ' open' : ''}${scrolledPastHero && !open ? ' guide' : ''}`}
        data-bodies=""
        aria-hidden="true"
      />

      <header className="fly-header">
        <button
          type="button"
          ref={menuBtnRef}
          className="mb"
          onClick={() => setMenuOpen(!open)}
          aria-expanded={open}
          aria-controls="fly-menu"
          style={{ opacity: ready || open ? 1 : 0.55 }}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </header>
    </section>
  );
}
