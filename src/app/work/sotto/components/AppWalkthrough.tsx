'use client';
import { phones } from '../content';
import { useEffect, useRef, useState } from 'react';

const screen = (id: string | number) => '/assets/work/sotto/screens/' + id + '.png';
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));
const ease = (n: number) => n * n * (3 - 2 * n);

export default function AppWalkthrough() {
  const tour = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);
  const [current, setCurrent] = useState(0);

  // On a phone, the pinned screen occupies the upper half of the viewport.
  // On desktop, the active annotation sits alongside the pinned screen.
  const readingLine = () => innerHeight * (innerWidth <= 640 ? .79 : .5);
  const goTo = (index: number) => {
    const step = tour.current?.querySelectorAll<HTMLElement>('.step')[index];
    if (!step) return;
    const rect = step.getBoundingClientRect();
    window.scrollTo({
      top: scrollY + rect.top + rect.height / 2 - readingLine(),
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  };

  useEffect(() => {
    const root = tour.current;
    const display = stage.current;
    if (!root || !display) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const steps = Array.from(root.querySelectorAll<HTMLElement>('.step'));
    const slides = Array.from(display.querySelectorAll<HTMLElement>('.screen-slide'));
    const progressBar = display.querySelector<HTMLElement>('.screen-progress-fill')!;
    const backdrop = display.querySelector<HTMLElement>('.screen-orbit')!;
    let frame = 0;
    let disposed = false;

    const paint = () => {
      frame = 0;
      if (disposed) return;
      const centers = steps.map(step => {
        const rect = step.getBoundingClientRect();
        return rect.top + rect.height / 2;
      });
      const line = readingLine();
      let position = 0;
      if (line >= centers[centers.length - 1]) position = centers.length - 1;
      else {
        for (let i = 0; i < centers.length - 1; i++) {
          if (line >= centers[i] && line < centers[i + 1]) {
            position = i + (line - centers[i]) / (centers[i + 1] - centers[i]);
            break;
          }
        }
      }

      const nearest = clamp(Math.round(position), 0, slides.length - 1);
      if (nearest !== activeRef.current) {
        activeRef.current = nearest;
        setCurrent(nearest);
      }

      // Each waypoint holds the original screen briefly, with an eased
      // push-through between waypoints. Scroll backwards reverses every frame.
      const low = Math.floor(position);
      const travel = motion.matches ? nearest : low + ease(clamp((position - low - .13) / .74, 0, 1));
      slides.forEach((slide, index) => {
        const delta = index - travel;
        const distance = Math.abs(delta);
        const visible = distance < 1.05;
        slide.style.opacity = String(motion.matches ? Number(index === nearest) : clamp(1.3 - distance * .65, 0, 1));
        slide.style.visibility = visible ? 'visible' : 'hidden';
        slide.style.transform = motion.matches ? 'none' :
          `translate3d(0,${delta * 109}%,0) scale(${1 - Math.min(distance, 1) * .025})`;
        slide.style.zIndex = String(10 - Math.round(distance * 2));
      });
      progressBar.style.transform = `scaleX(${(position + 1) / slides.length})`;
      backdrop.style.transform = motion.matches ? 'none' : `translate3d(0,${Math.sin(position * Math.PI / 2) * 18}px,0) rotate(${position * 8}deg)`;
    };
    const queue = () => { if (!disposed && !frame) frame = requestAnimationFrame(paint); };
    const observer = new ResizeObserver(queue);
    steps.forEach(step => observer.observe(step));
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    motion.addEventListener('change', queue);
    document.fonts.ready.then(queue);
    paint();
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      motion.removeEventListener('change', queue);
    };
  }, []);

  return (
    <div className="tour screen-journey" ref={tour}>
      <div className="device screen-stage" ref={stage}>
        <div className="screen-scene" aria-hidden="true">
          <div className="screen-orbit"><i/><i/><i/></div>
          <div className="screen-window">
            {phones.map(([id, , heading], i) => (
              <div className="screen-slide" key={id} data-initial={i === 0 ? 'true' : undefined}>
                <img src={screen(id)} alt="" loading="eager" decoding="async" draggable={false}/>
              </div>
            ))}
          </div>
        </div>
        <div className="screen-controls">
          <button type="button" disabled={current === 0} onClick={() => goTo(current - 1)} aria-label="Previous app screen">←</button>
          <div className="screen-status">
            <div className="screen-count"><span>{String(current + 1).padStart(2, '0')} / {String(phones.length).padStart(2, '0')}</span><span>{phones[current][1]}</span></div>
            <div className="screen-progress" aria-hidden="true"><i className="screen-progress-fill"/></div>
          </div>
          <button type="button" disabled={current === phones.length - 1} onClick={() => goTo(current + 1)} aria-label="Next app screen">→</button>
        </div>
      </div>
      <div className="screen-notes">
        {phones.map(([id, tag, heading, copy], i) => (
          <article key={id} className={'step' + (i === current ? ' active' : '')} aria-current={i === current ? 'step' : undefined}>
            <p className="screen-waypoint">{String(i + 1).padStart(2, '0')} / {tag}</p>
            <h3>{heading}</h3>
            <p>{copy}</p>
            <button type="button" aria-pressed={i === current} onClick={() => goTo(i)}>View {String(tag).toLowerCase()} ↗</button>
            <span className="screen-reader-only">App screenshot: {heading}</span>
          </article>
        ))}
      </div>
    </div>
  );
}
