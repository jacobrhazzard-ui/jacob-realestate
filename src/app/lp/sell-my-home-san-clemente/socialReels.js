'use client';

import { useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

// Jacob's Instagram reels, shown with Instagram's own embed so the real cover
// and video appear and a tap opens the reel on Instagram. To change the lineup,
// paste the code from a reel's link (instagram.com/reel/<code>/).
// Counts as shown on Instagram, Dec 4, 2026. Update them now and then.
export const INSTAGRAM = {
  handle: 'jacobrhazzard',
  url: 'https://www.instagram.com/jacobrhazzard/',
  followers: '9.4K',
  topViews: '2.7M',
};

const reels = [
  { code: 'DWIW-GjyfMf', title: 'Growing up in San Clemente', views: '2.7M' },
  { code: 'DTJ3zAdkfMQ', title: 'Why people fall for San Clemente', views: '311K' },
  { code: 'DgMPOtiMkM1', title: 'Coming soon: 1928 Ole Hanson home', views: '75.1K' },
  { code: 'DfEBOLuK_by', title: 'Tour: 6-bed estate on nearly 0.8 acres', views: '171K' },
  { code: 'DNmXmKBukto', title: 'Downtown San Clemente living', views: '143K' },
  { code: 'Df0-0lUK3yD', title: 'Tour: oceanfront above Table Rock Beach', views: '93.5K' },
];

export default function SocialReels({ onCta }) {
  const track = useRef(null);
  const go = (dir) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('[data-card]');
    el.scrollBy({ left: dir * ((card ? card.offsetWidth : 320) + 20), behavior: 'smooth' });
  };

  return (
    <section className="py-16 sm:py-24 md:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="px-4 sm:px-6 md:px-0 grid md:grid-cols-[1.3fr_1fr] gap-8 items-end">
          <div>
            <p className="uppercase text-xs tracking-[0.3em] f2 mb-3 text-gray-500">On Instagram · @{INSTAGRAM.handle}</p>
            <h2 className="f1 text-3xl sm:text-4xl font-light leading-tight">Homes I share get seen</h2>
            <p className="mt-4 text-gray-600 leading-relaxed max-w-xl">
              I film homes and San Clemente life as short videos for Instagram, Facebook and TikTok. Tap any video to watch it on Instagram.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 border-l-2 border-gray-900 pl-5">
            <div>
              <p className="f1 text-3xl sm:text-4xl font-light">{INSTAGRAM.followers}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-gray-500">Instagram followers</p>
            </div>
            <div>
              <p className="f1 text-3xl sm:text-4xl font-light">{INSTAGRAM.topViews}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-gray-500">Views on my top reel</p>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2 mt-8 mb-5 px-4 sm:px-6 md:px-0">
          <button type="button" onClick={() => go(-1)} aria-label="Previous video" className="w-11 h-11 border border-gray-900 flex items-center justify-center hover:bg-gray-900 hover:text-white transition">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next video" className="w-11 h-11 border border-gray-900 flex items-center justify-center hover:bg-gray-900 hover:text-white transition">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div ref={track} className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 px-4 sm:px-6 md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {reels.map((r) => (
            <article key={r.code} data-card className="snap-start shrink-0 w-[84%] sm:w-[340px]">
              <div className="h-[560px] overflow-hidden border border-gray-200 bg-gray-50">
                <iframe
                  src={`https://www.instagram.com/reel/${r.code}/embed/`}
                  title={`${r.title} (Instagram reel)`}
                  loading="lazy"
                  scrolling="no"
                  allow="encrypted-media; picture-in-picture; web-share"
                  className="w-full h-[620px] border-0"
                />
              </div>
              <a href={`https://www.instagram.com/reel/${r.code}/`} target="_blank" rel="noopener noreferrer" className="group block pt-3">
                <p className="f1 text-base text-gray-900 leading-snug group-hover:underline underline-offset-4">{r.title}</p>
                <p className="mt-1 text-sm text-gray-500">{r.views} views · Watch on Instagram ↗</p>
              </a>
            </article>
          ))}
        </div>

        <div className="px-4 sm:px-6 md:px-0 mt-8 flex flex-col sm:flex-row gap-3">
          <a href="#get-value" onClick={onCta} className="inline-flex items-center justify-center gap-2 bg-gray-900 text-white px-7 py-4 uppercase tracking-[0.15em] text-sm hover:bg-gray-700 transition">
            Want your home in my next tour? <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a href={INSTAGRAM.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 border border-gray-900 px-7 py-4 uppercase tracking-[0.15em] text-sm hover:bg-gray-100 transition">
            Follow @{INSTAGRAM.handle}
          </a>
        </div>
      </div>
    </section>
  );
}
