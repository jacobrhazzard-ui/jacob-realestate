'use client';

// Holiday touches for Market Notes posts with `theme: 'holiday'`.
// Snowfall: a light canvas snow layer; place inside a `relative` container.
// Turns itself off for visitors who prefer reduced motion.

import { useEffect, useRef } from 'react';

export function Snowfall({ density = 1, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, raf = 0, flakes = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const make = (anywhere) => {
      const r = Math.random() * 2.2 + 0.8;
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : -10,
        r,
        vy: r * 0.35 + 0.25,
        drift: Math.random() * Math.PI * 2,
        a: Math.random() * 0.45 + 0.5,
      };
    };
    const resize = () => {
      const box = canvas.getBoundingClientRect();
      w = box.width; h = box.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((w * h) / 9000 * density);
      flakes = Array.from({ length: n }, () => make(true));
    };
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.drift += 0.01;
        f.y += f.vy;
        f.x += Math.sin(f.drift) * 0.35;
        if (f.y > h + 5) Object.assign(f, make(false));
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${f.a})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    resize();
    tick();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [density]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}

// A strand of twinkling holiday lights, used as a divider.
const BULBS = ['#c0392b', '#1e7a46', '#e2b33c', '#2c6fa8'];
export function StringLights({ count = 22, className = '' }) {
  return (
    <div aria-hidden="true" className={`relative h-10 overflow-hidden ${className}`}>
      <svg viewBox={`0 0 ${count * 50} 40`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path
          d={Array.from({ length: count }, (_, i) => `${i === 0 ? 'M' : ''}${i * 50} 6 Q ${i * 50 + 25} 22 ${i * 50 + 50} 6`).join(' ')}
          fill="none" stroke="#2f3a33" strokeWidth="1.5"
        />
      </svg>
      <div className="absolute inset-0 flex justify-around">
        {Array.from({ length: count }, (_, i) => (
          <span
            key={i}
            className="holiday-bulb mt-[13px] block h-[14px] w-[9px] rounded-b-full rounded-t-[3px]"
            style={{ background: BULBS[i % BULBS.length], color: BULBS[i % BULBS.length], animationDelay: `${(i % 5) * 0.45}s` }}
          />
        ))}
      </div>
      <style>{`
        .holiday-bulb { box-shadow: 0 0 8px 2px currentColor; animation: holiday-twinkle 2.4s ease-in-out infinite; }
        @keyframes holiday-twinkle { 0%,100% { opacity: 1; } 50% { opacity: .45; } }
        @media (prefers-reduced-motion: reduce) { .holiday-bulb { animation: none; } }
      `}</style>
    </div>
  );
}
