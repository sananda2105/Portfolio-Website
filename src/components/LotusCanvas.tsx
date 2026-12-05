'use client';

import { useEffect, useRef } from 'react';

const CENTER = [0.452, 0.3] as const;
const ASP = 812 / 900;

const VERTEX_SRC =
  'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';

const FRAGMENT_SRC =
  'precision mediump float;varying vec2 v;uniform sampler2D s;uniform float b;const vec2 c=vec2(' +
  CENTER[0] +
  ',' +
  CENTER[1] +
  ');const float asp=' +
  ASP.toFixed(4) +
  ';' +
  'void main(){vec2 p=vec2(v.x,v.y*asp);vec2 cc=vec2(c.x,c.y*asp);vec2 d=p-cc;float r=length(d);float th=atan(d.y,d.x);' +
  'float sc=mix(.55,1.,b);float rs=r/sc;float k=1.-smoothstep(0.,.75,rs);float ths=th+(1.-b)*(1.0*k+.35);' +
  'vec2 q=cc+vec2(cos(ths),sin(ths))*rs;vec2 u=vec2(q.x,q.y/asp);vec4 col=texture2D(s,u);if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)col=vec4(0.);' +
  'float edge=mix(.12,1.15,b)+.045*sin(th*7.+1.3)+.025*sin(th*13.);float m=mix(1.-smoothstep(edge-.12,edge,rs),1.,smoothstep(.88,1.,b));col*=m;col.rgb*=mix(.85,1.,b);gl_FragColor=col;}';

export default function LotusCanvas() {
  const flowerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const flower = flowerRef.current;
    const cv = canvasRef.current;
    if (!flower || !cv) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ease = (x: number) =>
      x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const img = new Image();
    img.src = '/assets/river/lotus.webp';

    let gl: WebGLRenderingContext | null = null;
    let uB: WebGLUniformLocation | null = null;
    let target = 0;
    let prog = 0;
    let lastNow = 0;
    let dirty = true;
    let rafId = 0;

    function initGL() {
      if (!cv) return;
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
      gl.attachShader(pg, sh(gl.VERTEX_SHADER, VERTEX_SRC));
      gl.attachShader(pg, sh(gl.FRAGMENT_SHADER, FRAGMENT_SRC));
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
      if (!flower || !cv) return;
      const d = Math.min(window.devicePixelRatio || 1, 2);
      const r = flower.getBoundingClientRect();
      cv.width = Math.round(r.width * d);
      cv.height = Math.round(r.height * d);
      if (gl) gl.viewport(0, 0, cv.width, cv.height);
      dirty = true;
    }

    function checkAbout() {
      const ab = document.getElementById('about');
      const copy = document.getElementById('copy');
      if (!ab) return;
      const t = ab.getBoundingClientRect().top;
      const h = window.innerHeight;
      target = Math.max(0, Math.min(1, (h * 0.85 - t) / (h * 0.45)));
      if (copy) copy.classList.toggle('on', t < h * 0.82);
      if (!rafId && !document.hidden) {
        lastNow = 0;
        rafId = requestAnimationFrame(frame);
      }
    }

    function frame(now: number) {
      rafId = 0;
      if (document.hidden) return;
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
            : lerp(prog, target, 1 - Math.exp(-dt * 0.0075));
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
      if (Math.abs(target - prog) >= 0.001 || dirty) {
        rafId = requestAnimationFrame(frame);
      }
    }

    const onReady = () => {
      initGL();
      sizeLotus();
      checkAbout();
      dirty = true;
    };

    img.onload = onReady;
    img.onerror = () => {
      document.documentElement.classList.add('nogl');
      document.getElementById('copy')?.classList.add('on');
    };
    if (img.complete && img.naturalWidth > 0) onReady();

    const ro = new ResizeObserver(sizeLotus);
    ro.observe(flower);

    window.addEventListener('scroll', checkAbout, { passive: true });
    checkAbout();
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('scroll', checkAbout);
    };
  }, []);

  return (
    <div className="flower" id="flower" ref={flowerRef}>
      <canvas id="lotus" ref={canvasRef} aria-hidden="true" />
      <img src="/assets/river/lotus.webp" alt="A painted pink lotus, fully open" />
    </div>
  );
}
