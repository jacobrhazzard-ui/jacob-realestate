'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Navigation from '../navbar';

// Full-screen video hero. Falls back to the poster image for visitors who
// prefer reduced motion. If a phone blocks autoplay, the poster shows until the
// first touch or scroll starts the video.
// Current hero footage: 154 Avenida Miramar (Arcoa Films), cut from the 4K master.
// Exterior, aerial, ocean and sunset shots only (no interiors), per Jacob.
// To go back to the general San Clemente reel, point these at the san-clemente-hero files.
const HERO = {
  desktop: '/video/hero-miramar-outdoor.mp4', // 1920x1080
  mobile: '/video/hero-miramar-outdoor-mobile.mp4', // 1080x1920, framed for tall phone screens
  poster: '/video/hero-miramar-outdoor-poster.jpg',
  mobilePoster: '/video/hero-miramar-outdoor-mobile-poster.jpg',
};

export default function VideoHero() {
  const ref = useRef(null);
  const [still, setStill] = useState(false); // only for reduced-motion visitors
  const [src, setSrc] = useState(null);
  const [poster, setPoster] = useState(HERO.poster);

  useEffect(() => {
    const phone = window.innerWidth < 768;
    setPoster(phone ? HERO.mobilePoster : HERO.poster);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStill(true);
      return;
    }
    setSrc(phone ? HERO.mobile : HERO.desktop);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || !src) return;
    // iOS (Safari, iMessage's in-app browser, Low Power Mode) is strict about autoplay:
    // force the muted/inline flags as attributes, keep retrying, and start on the
    // visitor's first touch or scroll if the phone blocked the automatic start.
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');
    const tryPlay = () => {
      if (!v.paused) return;
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
    };
    const events = ['touchstart', 'touchend', 'click', 'scroll', 'keydown'];
    const onGesture = () => tryPlay();
    const onVisible = () => { if (document.visibilityState === 'visible') tryPlay(); };
    const onPlaying = () => events.forEach((e) => window.removeEventListener(e, onGesture));
    events.forEach((e) => window.addEventListener(e, onGesture, { passive: true }));
    document.addEventListener('visibilitychange', onVisible);
    v.addEventListener('canplay', tryPlay);
    v.addEventListener('loadeddata', tryPlay);
    v.addEventListener('playing', onPlaying);
    tryPlay();
    return () => {
      events.forEach((e) => window.removeEventListener(e, onGesture));
      document.removeEventListener('visibilitychange', onVisible);
      v.removeEventListener('canplay', tryPlay);
      v.removeEventListener('loadeddata', tryPlay);
      v.removeEventListener('playing', onPlaying);
    };
  }, [src]);

  return (
    <section className="relative min-h-[100svh] overflow-hidden text-white bg-black">
      {still ? (
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${poster}')` }} />
      ) : (
        <video
          ref={ref}
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={poster}
          aria-hidden="true"
          src={src || undefined}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/65" />

      <Navigation />

      {/* Top padding keeps the headline clear of the logo/nav on short screens (laptops, landscape phones). */}
      <div className="relative z-20 min-h-[100svh] flex flex-col justify-end md:justify-center px-6 md:px-16 pt-32 md:pt-44 pb-24 md:pb-28 max-w-7xl mx-auto">
        <p className="f2 text-xs md:text-sm uppercase tracking-[0.35em] text-white/80 mb-6 hero-rise" style={{ animationDelay: '0.1s' }}>
          San Clemente &amp; Orange County Real Estate
        </p>
        <h1 className="f1 font-extralight uppercase tracking-[0.12em] leading-[0.95] text-5xl sm:text-6xl md:text-8xl hero-rise" style={{ animationDelay: '0.25s' }}>
          Jacob<br />Hazzard<span className="sr-only">, San Clemente &amp; Orange County Realtor</span>
        </h1>
        <p className="f1 font-light uppercase tracking-[0.16em] sm:tracking-[0.3em] text-[13px] sm:text-lg md:text-xl mt-8 hero-rise whitespace-nowrap" style={{ animationDelay: '0.45s' }}>
          Born here. Built here. Sold here.
        </p>
        <p className="f2 text-[11px] md:text-xs uppercase tracking-[0.3em] text-white/60 mt-4 hero-rise" style={{ animationDelay: '0.6s' }}>
          REALTOR® &nbsp;|&nbsp; Luxre Realty &nbsp;|&nbsp; CA DRE# 02222037
        </p>
        <div className="flex flex-col sm:flex-row gap-3 mt-10 hero-rise" style={{ animationDelay: '0.75s' }}>
          <Link href="/buy" className="f2 text-sm uppercase tracking-[0.2em] border border-white/80 px-8 py-4 text-center hover:bg-white hover:text-black transition">
            Search Homes
          </Link>
          <Link href="/sell#property-valuation" className="f2 text-sm uppercase tracking-[0.2em] bg-white text-black px-8 py-4 text-center hover:bg-white/85 transition">
            What&apos;s My Home Worth?
          </Link>
          <Link href="/contact" className="f2 text-sm uppercase tracking-[0.2em] border border-white/80 px-8 py-4 text-center hover:bg-white hover:text-black transition">
            Let&apos;s Talk
          </Link>
        </div>
      </div>

      <a href="#proof" aria-label="Scroll down" className="hidden md:flex [@media(max-height:820px)]:!hidden absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex-col items-center gap-2 text-white/70 hover:text-white">
        <span className="f2 text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="block w-px h-10 bg-white/60 animate-pulse" />
      </a>
    </section>
  );
}
