'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uResolution;
  uniform vec3 uRipple; // x, y (0..1), age in seconds

  // Subtle organic water caustics
  float caustic(vec2 p, float t) {
    vec2 i = p;
    float c = 1.0;
    float inten = 0.005;
    for (int n = 0; n < 3; n++) {
      float fn = float(n + 1);
      float time = t * (1.0 - (2.2 / fn)) * 0.22;
      i = p + vec2(
        cos(time - i.x) + sin(time + i.y),
        sin(time - i.y) + cos(time + i.x)
      );
      c += 1.0 / length(vec2(
        p.x / (sin(i.x + time) / inten),
        p.y / (cos(i.y + time) / inten)
      ));
    }
    c /= 3.0;
    c = 1.17 - pow(c, 1.4);
    return pow(abs(c), 8.0);
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 uv = vUv * aspect;

    // Subtle caustics strongest in the mid-river (Work / daylight) stage
    float mid = smoothstep(0.15, 0.48, uScroll) * (1.0 - smoothstep(0.62, 0.92, uScroll));
    float c = caustic(uv * 2.2, uTime) * (0.04 + 0.08 * mid);

    // Cursor / tap ripple
    float rippleRing = 0.0;
    if (uRipple.z >= 0.0 && uRipple.z < 1.8) {
      vec2 rp = uRipple.xy * aspect;
      float d = distance(uv, rp);
      float radius = uRipple.z * 0.36;
      float ring = exp(-pow((d - radius) * 28.0, 2.0));
      float fade = 1.0 - smoothstep(0.0, 1.8, uRipple.z);
      rippleRing = ring * fade * 0.14;
    }

    vec3 col = vec3(0.62, 0.72, 0.68) * c + vec3(0.91, 0.64, 0.71) * rippleRing;
    float alpha = clamp(c * 1.4 + rippleRing, 0.0, 0.25);
    gl_FragColor = vec4(col, alpha);
  }
`;

function WaterPlane({
  scrollRef,
  rippleRef,
}: {
  scrollRef: React.MutableRefObject<number>;
  rippleRef: React.MutableRefObject<{ x: number; y: number; t: number }>;
}) {
  const { size } = useThree();
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uRipple: { value: new THREE.Vector3(0.5, 0.5, 10) },
    }),
    [],
  );

  useFrame((_, delta) => {
    uniforms.uTime.value += Math.min(delta, 0.05);
    uniforms.uScroll.value += (scrollRef.current - uniforms.uScroll.value) * 0.08;
    uniforms.uResolution.value.set(size.width, size.height);
    rippleRef.current.t += Math.min(delta, 0.05);
    uniforms.uRipple.value.set(
      rippleRef.current.x,
      rippleRef.current.y,
      rippleRef.current.t,
    );
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

export default function WaterCanvas() {
  const scrollRef = useRef(0);
  const rippleRef = useRef({ x: 0.5, y: 0.5, t: 10 });
  const lastMove = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollRef.current = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };
    const triggerRipple = (clientX: number, clientY: number) => {
      rippleRef.current = {
        x: clientX / Math.max(window.innerWidth, 1),
        y: 1 - clientY / Math.max(window.innerHeight, 1),
        t: 0,
      };
    };
    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastMove.current < 420) return;
      lastMove.current = now;
      triggerRipple(e.clientX, e.clientY);
    };
    const onPointerDown = (e: PointerEvent) => {
      triggerRipple(e.clientX, e.clientY);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return (
    <div className="webgl-bg" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
        camera={{ position: [0, 0, 1] }}
      >
        <WaterPlane scrollRef={scrollRef} rippleRef={rippleRef} />
      </Canvas>
    </div>
  );
}
