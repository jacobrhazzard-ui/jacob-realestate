'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Play, X } from 'lucide-react';

// Listing photo that turns into a muted, looping Vimeo video tour, with a
// "Watch the video tour" button that opens the full video with sound.
// Fills its (relative) parent. vimeo = { id, h } from the video's share link
// (vimeo.com/<id>/<h>).
export default function ListingVideo({ vimeo, image, alt, sizes = '100vw', label = 'Watch the video tour' }) {
  const [full, setFull] = useState(false);
  const [still, setStill] = useState(false);
  const base = `https://player.vimeo.com/video/${vimeo.id}?h=${vimeo.h}&dnt=1`;

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) setStill(true);
  }, []);
  useEffect(() => {
    if (!full) return;
    const onKey = (e) => e.key === 'Escape' && setFull(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [full]);

  return (
    <>
      <div className="absolute inset-0 overflow-hidden" style={{ containerType: 'size' }}>
        <Image src={image} alt={alt} fill sizes={sizes} className="object-cover" />
        {!still && (
          // Muted background loop, sized to cover the frame like a photo.
          <iframe
            src={`${base}&background=1`}
            title={`${alt} (muted video preview)`}
            loading="lazy"
            allow="autoplay; fullscreen; picture-in-picture"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-0"
            style={{ width: 'max(100cqw, 177.78cqh)', height: 'max(100cqh, 56.25cqw)' }}
          />
        )}
      </div>
      <button
        type="button"
        onClick={() => setFull(true)}
        className="absolute bottom-5 left-5 z-10 inline-flex items-center gap-2 bg-white/95 text-[#123a5a] f2 text-xs uppercase tracking-[0.2em] font-semibold px-4 py-3 shadow-lg hover:bg-white transition"
      >
        <Play className="h-4 w-4" aria-hidden="true" />{label}
      </button>
      {full && (
        <div role="dialog" aria-modal="true" aria-label={`${alt} video tour`} className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4" onClick={() => setFull(false)}>
          <div className="relative w-full max-w-5xl aspect-video" onClick={(e) => e.stopPropagation()}>
            <iframe src={`${base}&autoplay=1`} title={`${alt} video tour`} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen className="absolute inset-0 h-full w-full border-0" />
            <button type="button" onClick={() => setFull(false)} aria-label="Close video" className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black">
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
