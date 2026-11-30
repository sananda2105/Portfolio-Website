'use client';

import { useEffect, useRef } from 'react';

function spline(p: [number, number][]) {
  let d = `M${p[0][0]},${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] || p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] || p2;
    d += ` C${p1[0] + (p2[0] - p0[0]) / 6},${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6},${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]},${p2[1]}`;
  }
  return d;
}

export default function RiverOverlay() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const fishGRef = useRef<SVGGElement | null>(null);
  const tigerRef = useRef<SVGImageElement | null>(null);
  const tipRef = useRef<SVGCircleElement | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const pathEl = pathRef.current;
    const fishG = fishGRef.current;
    const tg = tigerRef.current;
    const tp = tipRef.current;
    const main = document.getElementById('main');
    if (!svg || !pathEl || !fishG || !tg || !tp || !main) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const sec = (id: string) => {
      const el = document.getElementById(id)!;
      return { top: el.offsetTop, h: el.offsetHeight };
    };

    let L = 0;
    let samples: [number, number, number, number][] = [];
    let mobile = false;
    let fishSeg: [number, number] = [0, 0];
    let tigSeg: [number, number] = [0, 0];
    let targetRiverLen = 0;
    let riverLen = 0;
    let tigerLen = 0;
    let lastNow = 0;
    let rafId = 0;

    function nearestLen(pt: [number, number]) {
      let best = 0;
      let bd = 1e12;
      for (const s of samples) {
        const d = (s[1] - pt[0]) ** 2 + (s[2] - pt[1]) ** 2;
        if (d < bd) {
          bd = d;
          best = s[0];
        }
      }
      return best;
    }

    /* fish shoal */
    fishG.innerHTML = '';
    const NF = 12;
    const fish: {
      g: SVGGElement;
      lag: number;
      off: number;
      ph: number;
      sc: number;
    }[] = [];
    for (let i = 0; i < NF; i++) {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      const im = document.createElementNS('http://www.w3.org/2000/svg', 'image');
      im.setAttribute('href', '/assets/river/fish4.webp');
      im.setAttribute('width', '52');
      im.setAttribute('height', '17.8');
      im.setAttribute('x', '-26');
      im.setAttribute('y', '-8.9');
      g.appendChild(im);
      g.style.opacity = '0';
      fishG.appendChild(g);
      fish.push({
        g,
        lag: Math.random() * 0.24,
        off: (Math.random() - 0.5) * 30,
        ph: Math.random() * 6.28,
        sc: 0.8 + Math.random() * 0.35,
      });
    }

    function drawFish() {
      if (!fishSeg[1] || !pathEl) return;
      const span = fishSeg[1] - fishSeg[0];
      const head = (riverLen - fishSeg[0]) / span;
      for (const f of fish) {
        const t = head - f.lag;
        if (reduce || t <= 0 || t >= 1) {
          f.g.style.opacity = '0';
          continue;
        }
        const l = lerp(fishSeg[0], fishSeg[1], t);
        const q = pathEl.getPointAtLength(l);
        const q2 = pathEl.getPointAtLength(Math.min(L, l + 4));
        const ang = Math.atan2(q2.y - q.y, q2.x - q.x);
        const nx = -Math.sin(ang);
        const ny = Math.cos(ang);
        const wob = Math.sin(l / 22 + f.ph) * 0.12;
        const fade = Math.min(1, t * 10, (1 - t) * 10);
        const k = mobile ? 0.25 : 1;
        f.g.setAttribute(
          'transform',
          `translate(${q.x + nx * f.off * k},${q.y + ny * f.off * k}) rotate(${(ang + wob) * 57.3}) scale(${f.sc * (mobile ? 0.7 : 1)})`,
        );
        f.g.style.opacity = String(fade);
      }
    }

    function lenForY(y: number) {
      let lo = 0;
      let hi = samples.length - 1;
      if (!samples.length) return 0;
      if (samples[0][3] >= y) return samples[0][0];
      if (samples[hi][3] <= y) return L;
      while (lo < hi) {
        const m = (lo + hi) >> 1;
        if (samples[m][3] < y) lo = m + 1;
        else hi = m;
      }
      const prev = samples[lo - 1];
      const curr = samples[lo];
      const span = curr[3] - prev[3];
      const frac = span > 0 ? (y - prev[3]) / span : 0;
      return lerp(prev[0], curr[0], Math.max(0, Math.min(1, frac)));
    }

    function applyRiver(l: number) {
      if (!pathEl || !tp) return;
      riverLen = l;
      pathEl.style.strokeDashoffset = String(L - l);
      drawFish();
      if (l > 8 && l < L - 8) {
        const q = pathEl.getPointAtLength(l);
        tp.setAttribute('cx', String(q.x));
        tp.setAttribute('cy', String(q.y));
        tp.setAttribute('opacity', '0.9');
        tp.setAttribute('r', mobile ? '3.5' : '5');
      } else {
        tp.setAttribute('opacity', '0');
      }
    }

    function drawRiver(immediate = false) {
      if (!main) return;
      if (reduce) {
        targetRiverLen = L;
        applyRiver(L);
        return;
      }
      const y = window.scrollY - main.offsetTop + window.innerHeight * 0.82;
      targetRiverLen = lenForY(y);
      if (immediate) applyRiver(targetRiverLen);
    }

    function drawTiger(dt = 16, immediate = false) {
      const ps = document.getElementById('process');
      if (!tg || !ps || !tigSeg[1] || !main || !pathEl) return;
      const r = ps.getBoundingClientRect();
      const p = Math.max(
        0,
        Math.min(1, (window.innerHeight * 0.55 - r.top) / r.height),
      );
      const vis = Math.min(1, p * 6, (1 - p) * 6);
      if (vis <= 0) {
        tg.setAttribute('opacity', '0');
        return;
      }
      const W = main.clientWidth;
      const sc = mobile
        ? 0.12
        : Math.min(0.6, W / 2200, (window.innerHeight * 0.62) / 900);
      const cy = window.scrollY - main.offsetTop + window.innerHeight * 0.56;
      let targetL = tigSeg[0];
      let bd = 1e12;
      for (const sm of samples) {
        if (sm[0] < tigSeg[0] || sm[0] > tigSeg[1]) continue;
        const d = Math.abs(sm[2] - cy);
        if (d < bd) {
          bd = d;
          targetL = sm[0];
        }
      }
      targetL = Math.max(tigSeg[0], Math.min(targetL, riverLen - 400 * sc));
      if (immediate || reduce) tigerLen = targetL;
      else tigerLen = lerp(tigerLen || targetL, targetL, 1 - Math.exp(-dt * 0.012));
      const q = pathEl.getPointAtLength(tigerLen);
      const q2 = pathEl.getPointAtLength(Math.min(L, tigerLen + 6));
      const ang = Math.atan2(q2.y - q.y, q2.x - q.x) * 57.3 - 90 - 5;
      tg.setAttribute('transform', `translate(${q.x},${q.y}) rotate(${ang}) scale(${sc})`);
      tg.setAttribute('opacity', String(reduce ? 1 : vis));
    }

    function build() {
      const ce = document.getElementById('contact');
      const flower = document.getElementById('flower');
      if (!main || !svg || !pathEl || !ce) return;
      const W = main.clientWidth;
      const H = ce.offsetTop + ce.offsetHeight;
      mobile = W < 760;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.style.height = H + 'px';
      const h = sec('top');
      const a = sec('about');
      const w = sec('work');
      const p = sec('process');
      const c = sec('contact');

      const pts: [number, number][] = mobile
        ? [
            [22, -10],
            [22, h.h * 0.6],
            [26, a.top + a.h * 0.3],
            [19, w.top + w.h * 0.5],
            [26, p.top + p.h * 0.5],
            [22, c.top + 60],
          ]
        : [
            [0.1 * W, -10],
            [0.05 * W, h.h * 0.36],
            [0.08 * W, h.h * 0.85],
            [0.34 * W, h.h * 1.01],
            [0.66 * W, a.top + a.h * 0.16],
            [0.8 * W, a.top + a.h * 0.5],
            [0.58 * W, a.top + a.h * 0.92],
            [0.18 * W, w.top + w.h * 0.14],
            [0.07 * W, w.top + w.h * 0.5],
            [0.24 * W, w.top + w.h * 0.9],
            [0.64 * W, p.top + p.h * 0.14],
            [0.86 * W, p.top + p.h * 0.5],
            [0.72 * W, p.top + p.h * 0.9],
            [0.5 * W, c.top + 30],
          ];

      pathEl.setAttribute('d', spline(pts));
      pathEl.setAttribute('stroke-width', mobile ? '14' : '62');
      L = pathEl.getTotalLength();
      samples = [];
      let my = -1e9;
      for (let l = 0; l <= L; l += 6) {
        const q = pathEl.getPointAtLength(l);
        my = Math.max(my, q.y);
        samples.push([l, q.x, q.y, my]);
      }
      pathEl.style.strokeDasharray = String(L);

      if (flower) {
        const E = mobile ? null : pts[5];
        if (E) {
          const fw = flower.offsetWidth;
          const fh = flower.offsetHeight;
          flower.style.left = E[0] - 0.452 * fw + 'px';
          flower.style.top = E[1] - a.top - 0.3 * fh + 'px';
        } else {
          flower.style.left = '';
          flower.style.top = '';
        }
      }

      fishSeg = mobile
        ? [nearestLen([22, w.top + 40]), nearestLen([22, w.top + w.h - 40])]
        : [nearestLen(pts[6]), nearestLen(pts[9])];
      tigSeg = mobile
        ? [nearestLen([22, p.top + p.h * 0.12]), nearestLen([22, p.top + p.h * 0.88])]
        : [nearestLen(pts[10]), nearestLen(pts[12])];

      drawRiver(true);
      drawTiger(16, true);
    }

    function frame(now: number) {
      const dt = lastNow ? Math.min(64, now - lastNow) : 16;
      lastNow = now;
      if (!reduce && L > 0) {
        const diff = targetRiverLen - riverLen;
        if (Math.abs(diff) > 0.05) {
          const next =
            Math.abs(diff) < 0.25
              ? targetRiverLen
              : lerp(riverLen, targetRiverLen, 1 - Math.exp(-dt * 0.012));
          applyRiver(next);
        }
        drawTiger(dt);
      }
      rafId = requestAnimationFrame(frame);
    }

    const onScroll = () => drawRiver();
    let rt = 0;
    const onResize = () => {
      window.clearTimeout(rt);
      rt = window.setTimeout(build, 120);
    };
    const onHash = () => {
      if (window.location.hash !== '#archive') {
        window.setTimeout(build, 30);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('hashchange', onHash);
    document.fonts?.ready.then(build);

    const ro = new ResizeObserver(() => {
      window.clearTimeout(rt);
      rt = window.setTimeout(build, 80);
    });
    const ce = document.getElementById('contact');
    if (ce) ro.observe(ce);

    build();
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('hashchange', onHash);
      ro.disconnect();
    };
  }, []);

  return (
    <svg id="river" ref={svgRef} aria-hidden="true">
      <defs>
        <pattern
          id="tex"
          patternUnits="userSpaceOnUse"
          width="720"
          height="720"
        >
          <image
            href="/assets/river/river-tex.webp"
            width="720"
            height="720"
            preserveAspectRatio="none"
          />
        </pattern>
      </defs>
      <path
        id="r3"
        ref={pathRef}
        fill="none"
        stroke="url(#tex)"
        strokeWidth="62"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g id="fish" ref={fishGRef} />
      <image
        id="tiger"
        ref={tigerRef}
        href="/assets/river/tiger-swim.webp"
        width="439"
        height="900"
        x="-318"
        y="-505"
        opacity="0"
      />
      <circle id="tip" ref={tipRef} r="5" fill="#EFE9DC" opacity="0" />
    </svg>
  );
}
