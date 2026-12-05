'use client';

import { useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

// Jacob's social reach + four Instagram reels. Each reel uses Instagram's own
// embed, so the real cover shows and a tap opens the video on Instagram.
// To swap a reel, paste the code from its link (instagram.com/reel/<code>/).
// Counts were read from Instagram, TikTok and Facebook on Dec 4, 2026; update now and then.
export const SOCIAL = {
  asOf: 'December 4, 2026',
  instagram: { handle: 'jacobrhazzard', url: 'https://www.instagram.com/jacobrhazzard/', followers: 9438, posts: 440 },
  tiktok: { handle: 'jacobrhazzard', url: 'https://www.tiktok.com/@jacobrhazzard', followers: 1608, likes: '172.5K' },
  // Facebook shows this rounded (8.9K followers).
  facebook: { url: 'https://www.facebook.com/profile.php?id=100084211282142', followers: 8900 },
  // Jacob's own figure for monthly views across his social accounts.
  monthlyViews: '1M+',
};
export const totalFollowers = SOCIAL.instagram.followers + SOCIAL.tiktok.followers + SOCIAL.facebook.followers;
export const followersLabel = `${Math.floor(totalFollowers / 1000)}K+`;

const reels = [
  { code: 'DgMPOtiMkM1', title: 'Coming soon: 1928 Ole Hanson, San Clemente', views: 75151 },
  { code: 'Df0-0lUK3yD', title: 'Oceanfront above Table Rock Beach, Laguna', views: 93501 },
  { code: 'DfEBOLuK_by', title: '6-bed estate on nearly 0.8 acres', views: 171536, comments: 1250 },
  { code: 'DZ_l2HqqlRj', title: 'Just listed: single-level in Forster Ranch', views: 42032, note: 'Listed at $975K · sold for $1,015,000' },
];

const fmt = (n) => (n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K` : String(n));
const top = reels.reduce((a, b) => (b.views > a.views ? b : a));

export default function SocialReels({ onCta }) {
  const track = useRef(null);
  const go = (dir) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('[data-card]');
    el.scrollBy({ left: dir * ((card ? card.offsetWidth : 300) + 20), behavior: 'smooth' });
  };

  const metrics = [
    { v: SOCIAL.monthlyViews, l: 'Views a month across my socials' },
    { v: followersLabel, l: 'Followers on Instagram, Facebook & TikTok' },
    { v: fmt(top.views), l: 'Views on one home tour' },
    { v: top.comments.toLocaleString('en-US'), l: 'Comments on that one video' },
    { v: SOCIAL.tiktok.likes, l: 'Likes on TikTok' },
    { v: SOCIAL.instagram.posts, l: 'Posts on Instagram' },
  ];

  return (
    <section className="bg-[#14181c] text-white py-16 sm:py-24 md:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="px-4 sm:px-6 md:px-0 max-w-3xl">
          <p className="uppercase text-xs tracking-[0.3em] f2 mb-3 text-white/60">Social media marketing</p>
          <h2 className="f1 text-3xl sm:text-5xl font-light leading-tight">Your home, in front of a million eyes a month</h2>
          <p className="mt-5 text-white/75 leading-relaxed text-lg">
            I turn listings into short video tours for Instagram, Facebook and TikTok, where my videos get over a million views a month. Tap any video to watch it on Instagram.
          </p>
        </div>

        <div className="mt-10 mx-4 sm:mx-6 md:mx-0 grid grid-cols-2 lg:grid-cols-6 border-t border-l border-white/15">
          {metrics.map((m) => (
            <div key={m.l} className="border-r border-b border-white/15 p-5">
              <p className="f1 text-3xl sm:text-4xl font-light">{m.v}</p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-white/60 leading-snug">{m.l}</p>
            </div>
          ))}
        </div>

        <div className="flex lg:hidden justify-end gap-2 mt-8 px-4 sm:px-6 md:px-0">
          <button type="button" onClick={() => go(-1)} aria-label="Previous video" className="w-11 h-11 border border-white/40 flex items-center justify-center hover:bg-white hover:text-gray-900 transition">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next video" className="w-11 h-11 border border-white/40 flex items-center justify-center hover:bg-white hover:text-gray-900 transition">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div ref={track} className="mt-5 lg:mt-10 flex lg:grid lg:grid-cols-4 gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-smooth pb-4 px-4 sm:px-6 md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {reels.map((r) => (
            <article key={r.code} data-card className="snap-start shrink-0 w-[84%] sm:w-[320px] lg:w-auto">
              <div className="relative h-[520px] overflow-hidden bg-white">
                <iframe
                  src={`https://www.instagram.com/reel/${r.code}/embed/`}
                  title={`${r.title} (Instagram reel)`}
                  loading="lazy"
                  scrolling="no"
                  allow="encrypted-media; picture-in-picture; web-share"
                  className="w-full h-[600px] border-0"
                />
                {r === top && (
                  <span className="pointer-events-none absolute top-[62px] left-3 bg-white text-gray-900 text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 shadow">Most viewed</span>
                )}
              </div>
              <a href={`https://www.instagram.com/reel/${r.code}/`} target="_blank" rel="noopener noreferrer" className="group block pt-3">
                <p className="f1 text-base leading-snug group-hover:underline underline-offset-4">{r.title}</p>
                <p className="mt-1 text-sm text-white/60">{fmt(r.views)} views{r.comments ? ` · ${r.comments.toLocaleString('en-US')} comments` : ''} · Watch ↗</p>
                {r.note && <p className="mt-1 text-sm text-white">{r.note}</p>}
              </a>
            </article>
          ))}
        </div>

        <div className="px-4 sm:px-6 md:px-0 mt-8 flex flex-col sm:flex-row gap-3">
          <a href="#get-value" onClick={onCta} className="inline-flex items-center justify-center gap-2 bg-white text-gray-900 px-7 py-4 uppercase tracking-[0.15em] text-sm hover:bg-gray-100 transition">
            Want your home in my next video? <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a href={SOCIAL.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center border border-white/50 px-7 py-4 uppercase tracking-[0.15em] text-sm hover:bg-white/10 transition">
            Instagram @{SOCIAL.instagram.handle}
          </a>
          <a href={SOCIAL.facebook.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center border border-white/50 px-7 py-4 uppercase tracking-[0.15em] text-sm hover:bg-white/10 transition">
            Facebook
          </a>
          <a href={SOCIAL.tiktok.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center border border-white/50 px-7 py-4 uppercase tracking-[0.15em] text-sm hover:bg-white/10 transition">
            TikTok @{SOCIAL.tiktok.handle}
          </a>
        </div>
        <p className="px-4 sm:px-6 md:px-0 mt-5 text-xs text-white/40">Follower, view and comment counts from Instagram, Facebook and TikTok as of {SOCIAL.asOf}. Monthly views are across Jacob&apos;s social accounts.</p>
      </div>
    </section>
  );
}
