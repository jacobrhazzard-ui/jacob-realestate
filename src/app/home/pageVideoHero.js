'use client';

import { useEffect, useRef, useState } from 'react';
import Navigation from '../navbar';

// Video header for inner pages, built to match the home page hero.
// Exterior, ocean, sunset and aerial footage only (no interiors), per Jacob.
// Falls back to the poster for visitors who prefer reduced motion.
const SC_REEL = {
  desktop: '/video/san-clemente-hero.mp4',
  mobile: '/video/san-clemente-hero-mobile.mp4',
  poster: '/video/san-clemente-hero-poster.jpg',
};

export default function PageVideoHero({ eyebrow, title, subtitle, children, video = SC_REEL, short = false }) {
  const ref = useRef(null);
  const [src, setSrc] = useState(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStill(true);
      return;
    }
    setSrc(window.innerWidth < 768 && video.mobile ? video.mobile : video.desktop);
  }, [video]);

  useEffect(() => {
    const v = ref.current;
    if (!v || !src) return;
    v.muted = true;
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    const tryPlay = () => {
      if (!v.paused) return;
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
    };
    const events = ['touchstart', 'click', 'scroll'];
    events.forEach((e) => window.addEventListener(e, tryPlay, { passive: true }));
    v.addEventListener('canplay', tryPlay);
    tryPlay();
    return () => {
      events.forEach((e) => window.removeEventListener(e, tryPlay));
      v.removeEventListener('canplay', tryPlay);
    };
  }, [src]);

  return (
    <section className={`relative ${short ? 'min-h-[78svh]' : 'min-h-[92svh]'} overflow-hidden text-white bg-black`}>
      {still ? (
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${video.poster}')` }} />
      ) : (
        <video
          ref={ref}
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={video.poster}
          aria-hidden="true"
          src={src || undefined}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70" />
      <Navigation />
      <div className={`relative z-20 ${short ? 'min-h-[78svh]' : 'min-h-[92svh]'} flex flex-col justify-end px-6 md:px-16 pt-36 md:pt-44 pb-20 md:pb-24 max-w-7xl mx-auto`}>
        {eyebrow && (
          <p className="f2 text-xs md:text-sm uppercase tracking-[0.35em] text-white/80 mb-6 hero-rise" style={{ animationDelay: '0.1s' }}>
            {eyebrow}
          </p>
        )}
        <h1 className="f1 font-extralight uppercase tracking-[0.1em] leading-[1] text-4xl sm:text-5xl md:text-7xl max-w-5xl hero-rise" style={{ animationDelay: '0.25s' }}>
          {title}
        </h1>
        {subtitle && (
          <p className="f2 text-base md:text-xl text-white/85 mt-8 max-w-2xl leading-relaxed hero-rise" style={{ animationDelay: '0.45s' }}>
            {subtitle}
          </p>
        )}
        {children && (
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-10 hero-rise" style={{ animationDelay: '0.65s' }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
