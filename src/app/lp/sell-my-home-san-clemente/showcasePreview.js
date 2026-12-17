'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Play, X, Images, LayoutGrid, Rotate3d, Heart, Share2 } from 'lucide-react';

// Showcase-style listing preview for 154 Avenida Miramar (Jacob's listing,
// live on Zillow Showcase). Photos are the MLS listing photos, captured from the
// live Showcase page on Dec 17, 2026. The main pane plays the ARCOA video tour
// (muted loop, front photo as poster); the two side photos rotate.
// Video tour of 154 Avenida Miramar by ARCOA (unlisted on Vimeo, 2:04).
const VIMEO = { id: '1252847069', h: '7dbb6baad2' };
const loopSrc = `https://player.vimeo.com/video/${VIMEO.id}?h=${VIMEO.h}&background=1&dnt=1`;
const fullSrc = `https://player.vimeo.com/video/${VIMEO.id}?h=${VIMEO.h}&autoplay=1&dnt=1`;

const photos = [
  { src: '/listings/miramar/mls-front.jpg', alt: '154 Avenida Miramar at dusk' },
  { src: '/listings/miramar/mls-porch.jpg', alt: 'Covered front porch' },
  { src: '/listings/miramar/mls-living.jpg', alt: 'Living room with beamed ceiling' },
  { src: '/listings/miramar/mls-ocean-view.jpg', alt: 'Ocean view from the rooftop deck' },
  { src: '/listings/miramar/mls-courtyard.jpg', alt: 'Private courtyard' },
];

export default function ShowcasePreview() {
  const [i, setI] = useState(0);
  const [full, setFull] = useState(false);
  const [still, setStill] = useState(false);

  // Side photos rotate; the main pane plays the video tour (muted loop).
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { setStill(true); return; }
    const t = setInterval(() => setI((n) => (n + 1) % (photos.length - 1)), 3000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (!full) return;
    const onKey = (e) => e.key === 'Escape' && setFull(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [full]);

  const rest = photos.slice(1);
  const side = [rest[i % rest.length], rest[(i + 1) % rest.length]];

  return (
    <figure>
      <div className="rounded-lg overflow-hidden bg-white shadow-[0_30px_60px_-25px_rgba(0,0,0,0.45)] ring-1 ring-black/5 text-[#2a2a33]">
        {/* Window bar */}
        <div className="flex items-center gap-2 px-3 py-2 bg-[#f1f1f4] border-b border-[#e3e3e8]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-2 flex-1 truncate rounded bg-white px-2.5 py-1 text-[11px] text-[#6b6b76]">Showcase listing · 154 Avenida Miramar, San Clemente</span>
        </div>

        {/* Gallery */}
        <div className="relative grid grid-cols-3 gap-1 h-56 sm:h-64 bg-[#f1f1f4]">
          <div className="relative col-span-3 sm:col-span-2 overflow-hidden">
            <Image src={photos[0].src} alt={photos[0].alt} fill sizes="(min-width: 1024px) 460px, 100vw" className="object-cover" />
            {!still && (
              <iframe src={loopSrc} title="154 Avenida Miramar video tour (muted preview)" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" className="pointer-events-none absolute inset-0 h-full w-full scale-[1.15] border-0" />
            )}
            <span className="absolute top-3 left-3 rounded bg-[#e8462e] px-2 py-0.5 text-[11px] font-bold text-white">Showcase</span>
            <span className="absolute top-3 left-[86px] rounded bg-white/95 px-2 py-0.5 text-[11px] font-semibold"><span className="text-[#e8462e]">●</span> For sale</span>
            <div className="absolute top-3 right-3 flex gap-1.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/95"><Heart className="h-3.5 w-3.5" aria-hidden="true" /></span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/95"><Share2 className="h-3.5 w-3.5" aria-hidden="true" /></span>
            </div>
            <div className="absolute bottom-3 left-3 flex gap-1.5 text-[11px] font-semibold">
              <span className="inline-flex items-center gap-1 rounded bg-white/95 px-2 py-1"><Images className="h-3.5 w-3.5" aria-hidden="true" />Photos</span>
              <span className="inline-flex items-center gap-1 rounded bg-white/95 px-2 py-1"><LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />Floor plan</span>
              <span className="inline-flex items-center gap-1 rounded bg-white/95 px-2 py-1"><Rotate3d className="h-3.5 w-3.5" aria-hidden="true" />3D tour</span>
            </div>
          </div>
          <div className="hidden sm:grid grid-rows-2 gap-1">
            {side.map((p) => (
              <div key={p.src} className="relative overflow-hidden">
                <Image src={p.src} alt="" fill sizes="200px" className="object-cover transition-opacity duration-500" />
              </div>
            ))}
          </div>
        </div>

        {/* Details + agent card */}
        <div className="grid sm:grid-cols-[1.25fr_1fr] gap-4 p-4">
          <div>
            <p className="text-[11px] text-[#6b6b76]">Listed by: Luxre Realty, Inc. · Jacob Hazzard · 949-291-9395</p>
            <p className="mt-1.5 text-[26px] font-bold leading-none">$2,800,000</p>
            <p className="mt-1.5 text-[14px]">154 Avenida Miramar, San Clemente, CA 92672</p>
            <p className="mt-2 text-[13px]"><strong>3</strong> beds · <strong>2</strong> baths · <strong>1,747</strong> sqft</p>
            <p className="mt-2 text-[12px] text-[#6b6b76] leading-snug">Original 1928 Ole Hanson · Rooftop ocean-view deck · Mills Act</p>
          </div>
          <div className="rounded-md border border-[#e3e3e8] p-3">
            <div className="flex items-center gap-2.5">
              <Image src="/brand/headshot-square.jpg" alt="Jacob Hazzard" width={44} height={44} className="h-11 w-11 rounded-full object-cover object-top" />
              <div className="leading-tight">
                <p className="text-[14px] font-bold">Jacob Hazzard</p>
                <p className="text-[11px] text-[#6b6b76]">Luxre Realty · Listing agent</p>
              </div>
            </div>
            <span className="mt-3 block rounded bg-[#1061e3] py-2 text-center text-[12px] font-bold text-white">Request a tour</span>
            <span className="mt-1.5 block rounded border border-[#1061e3] py-2 text-center text-[12px] font-bold text-[#1061e3]">Contact agent</span>
          </div>
        </div>

        {/* Player bar */}
        <div className="flex items-center gap-3 bg-[#1d1d24] px-3 py-2.5 text-white text-[13px]">
          <button type="button" onClick={() => setFull(true)} className="inline-flex items-center gap-2 rounded bg-white text-[#1d1d24] px-3 py-1.5 font-bold hover:bg-[#f5f1e7] transition">
            <Play className="h-3.5 w-3.5" aria-hidden="true" />Watch the full video tour
          </button>
          <span className="text-white/60">2:04 · with sound</span>
        </div>
      </div>
      <figcaption className="mt-3 text-[12px] leading-relaxed text-[#6b7275]">
        My listing at 154 Avenida Miramar on Zillow Showcase, with its MLS photos, 3D tour, floor plan and video tour. Video tour by ARCOA.
      </figcaption>
      {full && (
        <div role="dialog" aria-modal="true" aria-label="154 Avenida Miramar video tour" className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4" onClick={() => setFull(false)}>
          <div className="relative w-full max-w-4xl aspect-video" onClick={(e) => e.stopPropagation()}>
            <iframe src={fullSrc} title="154 Avenida Miramar video tour" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen className="absolute inset-0 h-full w-full border-0 rounded" />
            <button type="button" onClick={() => setFull(false)} aria-label="Close video" className="absolute -top-11 right-0 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1d1d24]"><X className="h-5 w-5" /></button>
          </div>
        </div>
      )}
    </figure>
  );
}
