'use client';

import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import {
  ART_PIECES,
  CASE_STUDIES,
  JAIPUR_PHOTOS,
  PROCESS_STEPS,
} from '@/data/portfolio';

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
  const [archiveTab, setArchiveTab] = useState<'art' | 'photo'>('art');
  const [toastMsg, setToastMsg] = useState('');
  const [sndOn, setSndOn] = useState(false);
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

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(''), 1800);
  };

  // Lazy-mount persistent Three.js WebGL canvas after first paint (unless reduced motion)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const id = window.setTimeout(() => setMountWebGL(true), 250);
    return () => window.clearTimeout(id);
  }, []);

  // Main river, loader, Bengali name-decode, lotus shader, fish, tiger, scroll-spy, archive hash routing
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ease = (x: number) =>
      x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const $ = <T extends HTMLElement = HTMLElement>(id: string) =>
      document.getElementById(id) as T | null;

    const main = $('main');
    const svg = document.getElementById('river') as SVGSVGElement | null;
    const r3 = document.getElementById('r3') as SVGPathElement | null;
    const fishG = document.getElementById('fish') as SVGGElement | null;
    const flower = $('flower');
    const copy = $('copy');
    const loader = $('loader');
    const lc = $('lc') as HTMLCanvasElement | null;

    if (!main || !svg || !r3 || !fishG || !flower || !copy || !loader || !lc) return;

    const R = [r3];
    const lx = lc.getContext('2d');

    /* loader */
    function runLoader() {
      if (!lx || !loader || !lc) return;
      const loaderEl = loader;
      const lcEl = lc;
      document.body.classList.add('loading');
      loaderEl.classList.remove('gone');
      loaderEl.style.setProperty('--r', '0px');
      if (reduce) {
        loaderEl.classList.add('gone');
        document.body.classList.remove('loading');
        return;
      }
      const d = Math.min(window.devicePixelRatio || 1, 2);
      const W = window.innerWidth;
      const H = window.innerHeight;
      lcEl.width = W * d;
      lcEl.height = H * d;
      lx.setTransform(d, 0, 0, d, 0, 0);
      const cx = W / 2;
      const cy = H / 2;
      const maxR = Math.hypot(W, H) / 2 + 20;
      const t0 = performance.now();

      function step(now: number) {
        if (!lx) return;
        const t = now - t0;
        lx.clearRect(0, 0, W, H);
        if (t < 420) {
          const k = t / 420;
          lx.fillStyle = 'rgba(239,233,220,.9)';
          lx.beginPath();
          lx.ellipse(cx, lerp(H * 0.18, cy, k * k), 3, 3 + k * 3, 0, 0, 6.283);
          lx.fill();
        } else {
          for (const o of [0, 170, 340]) {
            const tt = t - 420 - o;
            if (tt < 0) continue;
            const a = Math.max(0, 0.55 - tt / 1400);
            lx.strokeStyle = 'rgba(239,233,220,' + a.toFixed(3) + ')';
            lx.lineWidth = 1.2;
            lx.beginPath();
            lx.arc(cx, cy, tt * 0.55, 0, 6.283);
            lx.stroke();
          }
        }
        if (t > 700) {
          const k = Math.min(1, (t - 700) / 800);
          loaderEl.style.setProperty('--r', (ease(k) * maxR).toFixed(1) + 'px');
          if (k > 0.35) document.body.classList.remove('loading');
        }
        if (t < 1500) requestAnimationFrame(step);
        else loaderEl.classList.add('gone');
      }
      requestAnimationFrame(step);
    }

    let seen = false;
    try {
      seen = sessionStorage.getItem('ss-loader') === '1';
      sessionStorage.setItem('ss-loader', '1');
    } catch {}
    if (seen) {
      loader.classList.add('gone');
      document.body.classList.remove('loading');
    } else {
      runLoader();
    }

    /* name: Bengali to English, syllable by syllable */
    const sys = [...document.querySelectorAll<HTMLElement>('.name .sy')];
    let decoding = false;
    function setBn() {
      sys.forEach((e) => {
        e.textContent = e.dataset.bn || '';
        e.classList.add('bn');
      });
    }
    function decode() {
      if (reduce || decoding) return;
      decoding = true;
      sys.forEach((e, i) => {
        window.setTimeout(() => {
          e.classList.add('out');
          window.setTimeout(() => {
            e.textContent = e.dataset.en || '';
            e.classList.remove('bn');
            e.classList.remove('out');
            if (i === sys.length - 1) decoding = false;
          }, 220);
        }, i * 170);
      });
    }
    if (!reduce) {
      setBn();
      window.setTimeout(decode, seen ? 900 : 2300);
    }

    /* river */
    let L = 0;
    let samples: [number, number, number, number][] = [];
    let mobile = false;
    let E: [number, number] | null = [0, 0];
    let fishSeg: [number, number] = [0, 0];
    let tigSeg: [number, number] = [0, 0];
    let targetRiverLen = 0;
    let riverLen = 0;
    let tigerLen = 0;

    const sec = (id: string) => {
      const el = $(id)!;
      return { top: el.offsetTop, h: el.offsetHeight };
    };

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

    /* lotus */
    const cv = $('lotus') as HTMLCanvasElement;
    const img = new Image();
    img.src = '/assets/river/lotus.webp';
    let gl: WebGLRenderingContext | null = null;
    let uB: WebGLUniformLocation | null = null;
    let target = 0;
    let prog = 0;
    let lastNow = 0;
    let dirty = true;
    const C = [0.452, 0.3];
    const ASP = 812 / 900;
    const vs =
      'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
    const fs =
      'precision mediump float;varying vec2 v;uniform sampler2D s;uniform float b;const vec2 c=vec2(' +
      C[0] +
      ',' +
      C[1] +
      ');const float asp=' +
      ASP.toFixed(4) +
      ';' +
      'void main(){vec2 p=vec2(v.x,v.y*asp);vec2 cc=vec2(c.x,c.y*asp);vec2 d=p-cc;float r=length(d);float th=atan(d.y,d.x);' +
      'float sc=mix(.5,1.,b);float rs=r/sc;float k=1.-smoothstep(0.,.75,rs);float ths=th+(1.-b)*(1.0*k+.35);' +
      'vec2 q=cc+vec2(cos(ths),sin(ths))*rs;vec2 u=vec2(q.x,q.y/asp);vec4 col=texture2D(s,u);if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)col=vec4(0.);' +
      'float edge=mix(.07,.98,b)+.045*sin(th*7.+1.3)+.025*sin(th*13.);float m=1.-smoothstep(edge-.12,edge,rs);col*=m;col.rgb*=mix(.8,1.,b);gl_FragColor=col;}';

    function initGL() {
      try {
        gl = cv.getContext('webgl', { premultipliedAlpha: true, alpha: true });
      } catch {
        gl = null;
      }
      if (!gl) {
        document.documentElement.classList.add('nogl');
        return;
      }
      const sh = (t: number, src: string) => {
        const o = gl!.createShader(t)!;
        gl!.shaderSource(o, src);
        gl!.compileShader(o);
        return o;
      };
      const pg = gl.createProgram()!;
      gl.attachShader(pg, sh(gl.VERTEX_SHADER, vs));
      gl.attachShader(pg, sh(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(pg);
      if (!gl.getProgramParameter(pg, gl.LINK_STATUS)) {
        document.documentElement.classList.add('nogl');
        gl = null;
        return;
      }
      gl.useProgram(pg);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
        gl.STATIC_DRAW,
      );
      const loc = gl.getAttribLocation(pg, 'a');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach((k) =>
        gl!.texParameteri(gl!.TEXTURE_2D, k, gl!.LINEAR),
      );
      [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((k) =>
        gl!.texParameteri(gl!.TEXTURE_2D, k, gl!.CLAMP_TO_EDGE),
      );
      uB = gl.getUniformLocation(pg, 'b');
      gl.clearColor(0, 0, 0, 0);
    }

    function sizeLotus() {
      if (!flower) return;
      const d = Math.min(window.devicePixelRatio || 1, 2);
      const r = flower.getBoundingClientRect();
      cv.width = Math.round(r.width * d);
      cv.height = Math.round(r.height * d);
      if (gl) gl.viewport(0, 0, cv.width, cv.height);
      dirty = true;
    }

    function checkAbout() {
      const ab = $('about');
      if (!ab) return;
      const t = ab.getBoundingClientRect().top;
      const h = window.innerHeight;
      target = Math.max(0, Math.min(1, (h * 0.36 - t) / (h * 0.36)));
      if (copy) copy.classList.toggle('on', t < h * 0.78);
    }

    /* fish */
    fishG.innerHTML = '';
    const NF = 12;
    const FISH = ['/assets/river/fish4.webp'];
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
      im.setAttribute('href', FISH[i % FISH.length]);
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
      if (!fishSeg[1]) return;
      const span = fishSeg[1] - fishSeg[0];
      const head = (riverLen - fishSeg[0]) / span;
      for (const f of fish) {
        const t = head - f.lag;
        if (reduce || t <= 0 || t >= 1) {
          f.g.style.opacity = '0';
          continue;
        }
        const l = lerp(fishSeg[0], fishSeg[1], t);
        const q = R[0].getPointAtLength(l);
        const q2 = R[0].getPointAtLength(Math.min(L, l + 4));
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
      riverLen = l;
      R.forEach((r) => (r.style.strokeDashoffset = String(L - l)));
      drawFish();
      const tp = $('tip');
      if (tp) {
        if (l > 8 && l < L - 8) {
          const q = R[0].getPointAtLength(l);
          tp.setAttribute('cx', String(q.x));
          tp.setAttribute('cy', String(q.y));
          tp.setAttribute('opacity', '0.9');
          tp.setAttribute('r', mobile ? '3.5' : '5');
        } else {
          tp.setAttribute('opacity', '0');
        }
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
      const tg = $('tiger');
      const ps = $('process');
      if (!tg || !ps || !tigSeg[1] || !main) return;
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
      const q = R[0].getPointAtLength(tigerLen);
      const q2 = R[0].getPointAtLength(Math.min(L, tigerLen + 6));
      const ang = Math.atan2(q2.y - q.y, q2.x - q.x) * 57.3 - 90 - 5;
      tg.setAttribute('transform', `translate(${q.x},${q.y}) rotate(${ang}) scale(${sc})`);
      tg.setAttribute('opacity', String(reduce ? 1 : vis));
    }

    function build() {
      if (!main || !svg || !flower) return;
      const W = main.clientWidth;
      const ce = $('contact')!;
      const H = ce.offsetTop + ce.offsetHeight;
      mobile = W < 760;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.style.height = H + 'px';
      const h = sec('top');
      const a = sec('about');
      const w = sec('work');
      const p = sec('process');
      const c = sec('contact');
      let pts: [number, number][];
      if (mobile) {
        const x = 22;
        pts = [
          [x, -10],
          [x, h.h * 0.6],
          [x + 4, a.top + a.h * 0.3],
          [x - 3, w.top + w.h * 0.5],
          [x + 4, p.top + p.h * 0.5],
          [x, c.top + 60],
        ];
      } else {
        pts = [
          [0.1 * W, -10],
          [0.05 * W, h.h * 0.36],
          [0.075 * W, h.h * 0.84],
          [0.24 * W, h.h * 0.99],
          [0.64 * W, a.top + a.h * 0.16],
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
      }
      const d = spline(pts);
      R.forEach((r) => r.setAttribute('d', d));
      const sw = mobile ? [14] : [62];
      R.forEach((r, i) => r.setAttribute('stroke-width', String(sw[i])));
      L = R[0].getTotalLength();
      samples = [];
      let my = -1e9;
      for (let l = 0; l <= L; l += 6) {
        const q = R[0].getPointAtLength(l);
        my = Math.max(my, q.y);
        samples.push([l, q.x, q.y, my]);
      }
      R.forEach((r) => {
        r.style.strokeDasharray = String(L);
      });
      E = mobile ? null : pts[5];
      if (E) {
        const fw = flower.offsetWidth;
        const fh = flower.offsetHeight;
        flower.style.left = E[0] - 0.452 * fw + 'px';
        flower.style.top = E[1] - a.top - 0.3 * fh + 'px';
      } else {
        flower.style.left = '';
        flower.style.top = '';
      }
      fishSeg = mobile
        ? [nearestLen([22, w.top + 40]), nearestLen([22, w.top + w.h - 40])]
        : [nearestLen(pts[6]), nearestLen(pts[9])];
      tigSeg = mobile
        ? [nearestLen([22, p.top + p.h * 0.12]), nearestLen([22, p.top + p.h * 0.88])]
        : [nearestLen(pts[10]), nearestLen(pts[12])];
      sizeLotus();
      drawRiver(true);
      drawTiger(16, true);
    }

    const revealSecs = (
      [
        ['work', '.lbl,h2,.intro,.card'],
        ['process', '.lbl,h2,.intro,.steps li'],
        ['contact', '.in>*,.foot,.legal'],
      ] as const
    ).map(([id, sel]) => {
      const el = $(id)!;
      [...el.querySelectorAll<HTMLElement>(sel)].forEach((e, i) => {
        e.classList.add('rv');
        e.style.setProperty('--d', (Math.min(i, 8) * 0.1).toFixed(2) + 's');
      });
      return el;
    });

    function checkReveal() {
      const h = window.innerHeight;
      for (const el of revealSecs) {
        const t = el.getBoundingClientRect().top;
        if (t < h * 0.72) el.classList.add('shown');
        else if (t > h * 0.88) el.classList.remove('shown');
      }
    }

    const spyLinks = [...document.querySelectorAll<HTMLAnchorElement>('[data-spy]')];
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
          build();
          drawRiver();
          checkReveal();
          spy();
        }, 30);
      }
    }
    window.addEventListener('hashchange', route);
    route();

    const contactEl = document.querySelector<HTMLElement>('.contact');
    contactEl?.style.setProperty(
      '--wave',
      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 90' preserveAspectRatio='none'%3E%3Cpath d='M0 90V45C200 90 400 20 600 50S1000 85 1200 40V90Z' fill='%23123230'/%3E%3C/svg%3E\")",
    );

    let rafId = 0;
    function frame(now: number) {
      const dt = lastNow ? Math.min(64, now - lastNow) : 16;
      lastNow = now;
      const before = prog;
      if (reduce) {
        prog = target;
      } else {
        const diffP = target - prog;
        prog =
          Math.abs(diffP) < 0.001
            ? target
            : lerp(prog, target, 1 - Math.exp(-dt * 0.0065));
      }
      if (prog !== before || dirty) {
        const b = ease(prog);
        flower?.style.setProperty('--sh', (0.4 + 0.6 * b).toFixed(3));
        if (gl) {
          gl.clear(gl.COLOR_BUFFER_BIT);
          gl.uniform1f(uB, b);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        }
        dirty = false;
      }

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

    const onScroll = () => {
      drawRiver();
      checkAbout();
      checkReveal();
      spy();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    spy();
    checkReveal();

    let rt = 0;
    const onResize = () => {
      window.clearTimeout(rt);
      rt = window.setTimeout(build, 120);
    };
    window.addEventListener('resize', onResize);

    build();
    rafId = requestAnimationFrame(frame);

    img.onload = () => {
      initGL();
      build();
      checkAbout();
      dirty = true;
    };
    img.onerror = () => {
      document.documentElement.classList.add('nogl');
      copy.classList.add('on');
      build();
    };
    document.fonts?.ready.then(build);

    let lastH = 0;
    const ro = new ResizeObserver(() => {
      const ce = $('contact');
      if (!ce) return;
      const h = ce.offsetTop + ce.offsetHeight;
      if (Math.abs(h - lastH) > 2) {
        lastH = h;
        window.clearTimeout(rt);
        rt = window.setTimeout(build, 80);
      }
    });
    const ce = $('contact');
    if (ce) ro.observe(ce);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('hashchange', route);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      ro.disconnect();
    };
  }, []);

  // Ambient river sound
  const audioRef = useRef<{
    actx: AudioContext;
    master: GainNode;
  } | null>(null);

  const toggleSound = async () => {
    try {
      if (!audioRef.current) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        const actx = new AudioCtx();
        const len = actx.sampleRate * 4;
        const buf = actx.createBuffer(2, len, actx.sampleRate);
        for (let c = 0; c < 2; c++) {
          const d = buf.getChannelData(c);
          let last = 0;
          for (let i = 0; i < len; i++) {
            const w = Math.random() * 2 - 1;
            last = (last + 0.02 * w) / 1.02;
            d[i] = last * 3.2;
          }
        }
        const src = actx.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        const lp = actx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 900;
        const bp = actx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 420;
        bp.Q.value = 0.6;
        const lfo = actx.createOscillator();
        lfo.frequency.value = 0.11;
        const lg = actx.createGain();
        lg.gain.value = 260;
        lfo.connect(lg);
        lg.connect(bp.frequency);
        const mix = actx.createGain();
        mix.gain.value = 0.55;
        const master = actx.createGain();
        master.gain.value = 0;
        src.connect(lp);
        lp.connect(master);
        src.connect(bp);
        bp.connect(mix);
        mix.connect(master);
        master.connect(actx.destination);
        src.start();
        lfo.start();
        audioRef.current = { actx, master };
      }
      await audioRef.current.actx.resume();
    } catch {
      showToast('Sound is not available in this browser.');
      return;
    }

    const next = !sndOn;
    setSndOn(next);
    const { actx, master } = audioRef.current;
    const t = actx.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setValueAtTime(master.gain.value, t);
    master.gain.linearRampToValueAtTime(next ? 0.16 : 0, t + 1.2);
  };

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

      <div className="loader" id="loader" aria-hidden="true">
        <canvas id="lc" />
      </div>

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
        <svg id="river" aria-hidden="true">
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
            fill="none"
            stroke="url(#tex)"
            strokeWidth="62"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g id="fish" />
          <image
            id="tiger"
            href="/assets/river/tiger-swim.webp"
            width="439"
            height="900"
            x="-318"
            y="-505"
            opacity="0"
          />
          <circle id="tip" r="5" fill="#EFE9DC" opacity="0" />
        </svg>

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
          <div className="flower" id="flower">
            <canvas id="lotus" aria-hidden="true" />
            <img
              src="/assets/river/lotus.webp"
              alt="A painted pink lotus, fully open"
            />
          </div>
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

      <section
        className="archive"
        id="archive"
        aria-labelledby="arch-h"
        hidden
      >
        <div className="ain">
          <p className="lbl">
            <span className="chap">Off the river</span>Archive
          </p>
          <h1 className="serif" id="arch-h">
            Things I make for myself.
          </h1>
          <p className="aintro">
            Painting and photography. Not case studies, but where most of the
            art on this site started.
          </p>
          <div className="tabs" role="tablist" aria-label="Archive">
            <button
              role="tab"
              id="tab-art"
              aria-selected={archiveTab === 'art'}
              aria-controls="pan-art"
              onClick={() => setArchiveTab('art')}
            >
              Art
            </button>
            <button
              role="tab"
              id="tab-photo"
              aria-selected={archiveTab === 'photo'}
              aria-controls="pan-photo"
              onClick={() => setArchiveTab('photo')}
            >
              Photography
            </button>
          </div>
          <div
            id="pan-art"
            role="tabpanel"
            aria-labelledby="tab-art"
            hidden={archiveTab !== 'art'}
          >
            <div className="wall">
              {ART_PIECES.map((art) => (
                <figure key={art.src} className="pc">
                  <img src={art.src} alt={art.alt} loading="lazy" />
                  <figcaption>
                    <b>{art.title}</b>
                    {art.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
            <a
              className="igl big"
              href="https://www.instagram.com/euphoricsandy/"
              target="_blank"
              rel="noopener"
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
              <span>More on @euphoricsandy</span>
            </a>
          </div>
          <div
            id="pan-photo"
            role="tabpanel"
            aria-labelledby="tab-photo"
            hidden={archiveTab !== 'photo'}
          >
            <p className="series">
              <b className="serif">Jaipur, Rajasthan</b> October 2024 · from a
              photography course on light, texture, pattern and framing.
            </p>
            <div className="wall pw">
              {JAIPUR_PHOTOS.map((photo) => (
                <figure key={photo.src} className="pc">
                  <img
                    src={photo.src}
                    alt={`${photo.title}, Jaipur, photograph by Sananda`}
                    loading="lazy"
                  />
                  <figcaption>
                    <b>{photo.title}</b>
                  </figcaption>
                </figure>
              ))}
            </div>
            <a
              className="igl big"
              href="https://www.instagram.com/segmentedframes/"
              target="_blank"
              rel="noopener"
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
              <span>More on @segmentedframes</span>
            </a>
          </div>
          <p className="back">
            <a href="#top" className="js-home">
              &larr; Back to the river
            </a>
          </p>
        </div>
      </section>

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
