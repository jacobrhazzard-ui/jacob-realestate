'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

// Jacob's social reach + four reels that play right on the page (short silent
// loops saved in /public/reels/<code>.mp4 + .jpg). Tapping one opens the full
// reel on Instagram. To swap a reel: add its loop + cover to /public/reels and
// change the code below (the code is in the reel's link: instagram.com/reel/<code>/).
// Counts were read from Instagram, TikTok and Facebook on Dec 4, 2026.
export const SOCIAL = {
  asOf: 'December 4, 2026',
  instagram: { handle: 'jacobrhazzard', url: 'https://www.instagram.com/jacobrhazzard/', followers: 9438, posts: 440 },
  tiktok: { handle: 'jacobrhazzard', url: 'https://www.tiktok.com/@jacobrhazzard', followers: 1608, likes: '172.5K' },
  // Facebook shows this rounded (8.9K followers).
  facebook: { url: 'https://www.facebook.com/profile.php?id=100084211282142', followers: 8900 },
  // Jacob's own figure for monthly views across his social accounts.
  monthlyViews: '1M+',
  // Most-viewed video on Instagram (reel DWIW-GjyfMf, 'Growing up in San Clemente').
  topVideoViews: '2.7M',
};
export const totalFollowers = SOCIAL.instagram.followers + SOCIAL.tiktok.followers + SOCIAL.facebook.followers;
export const followersLabel = `${Math.floor(totalFollowers / 1000)}K+`;

const reels = [
  { code: 'DgMPOtiMkM1', caption: '1928 Ole Hanson, SC', views: 75151 },
  { code: 'Df0-0lUK3yD', caption: 'Table Rock, Laguna', views: 93501 },
  { code: 'DfEBOLuK_by', caption: '6-bed estate, SJC', views: 171536, comments: 1250 },
  { code: 'DZ_l2HqqlRj', caption: 'Sold over asking', views: 42032 },
];

// Stock-ticker strip under the reels: every stat, scrolling continuously.
const TICKER = [
  { s: 'VIEWS/MO', v: SOCIAL.monthlyViews, l: 'views a month across my socials' },
  { s: 'FOLLOWERS', v: followersLabel, l: 'followers on Instagram, Facebook & TikTok' },
  { s: 'TOP VIDEO', v: SOCIAL.topVideoViews, l: 'views on my most-viewed video' },
  { s: 'HOME TOUR', v: '171.5K', l: 'views on one home tour' },
  { s: 'COMMENTS', v: '1,250', l: 'comments on one home tour' },
  { s: 'IG', v: '9.4K', l: 'Instagram followers' },
  { s: 'FB', v: '8.9K', l: 'Facebook followers' },
  { s: 'TIKTOK', v: '1.6K', l: 'TikTok followers' },
  { s: 'TT LIKES', v: SOCIAL.tiktok.likes, l: 'likes on TikTok' },
  { s: 'POSTS', v: String(SOCIAL.instagram.posts), l: 'posts on Instagram' },
  { s: 'GOOGLE', v: '5.0★', l: 'Google rating' },
  { s: 'LUXRE', v: '$2B+', l: 'sold by Luxre Realty' },
];

function StatTicker() {
  const row = (hidden) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {TICKER.map((t) => (
        <li key={t.s} className="flex items-center gap-2 px-6 whitespace-nowrap text-[14px] border-r border-white/10">
          <span className="font-mono text-[11px] font-bold tracking-wider text-[#c9a96e]">{t.s}</span>
          <span className="font-semibold text-white tabular-nums">{t.v}</span>
          <span className="text-[#4ade80] text-[11px]" aria-hidden="true">▲</span>
          <span className="text-[#b8c7cc]">{t.l}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="group relative overflow-hidden py-3.5 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]" aria-label="Social media and sales stats">
      <div className="lp-ticker flex w-max group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

const fmt = (n) => (n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K` : String(n));
const top = reels.reduce((a, b) => (b.views > a.views ? b : a));

const Icon = ({ d, className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const HEART = 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z';
const COMMENT = 'M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.8-.9L3 21l1.9-5.2A8.4 8.4 0 1 1 21 11.5z';
const SHARE = 'M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z';
const REEL = 'M3 3h18v18H3zM3 8h18M8 3l3 5M14 3l3 5M10 12v6l5-3z';

function ReelTile({ r, offset }) {
  const ref = useRef(null);

  // Play only while on screen (saves data on phones); stay still for reduced-motion users.
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <a href={`https://www.instagram.com/reel/${r.code}/`} target="_blank" rel="noopener noreferrer" aria-label={`Watch "${r.caption}" on Instagram`}
      className={`group relative block aspect-[9/16] overflow-hidden rounded-xl bg-black shadow-[0_20px_40px_-15px_rgba(0,0,0,0.6)] ring-1 ring-white/10 ${offset ? 'sm:mt-6' : ''}`}>
      <video ref={ref} src={`/reels/${r.code}.mp4`} poster={`/reels/${r.code}.jpg`} muted loop playsInline preload="none" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/75" />
      <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between text-white">
        <span className="text-[13px] font-semibold">Reel</span>
        <Icon d={REEL} />
      </div>
      {r === top && <span className="absolute top-9 left-2.5 rounded bg-[#c9a96e] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#12303d]">Most viewed</span>}
      <div className="absolute right-2 bottom-24 flex flex-col items-center gap-3 text-white">
        <Icon d={HEART} /><Icon d={COMMENT} /><Icon d={SHARE} />
      </div>
      <div className="absolute inset-x-2.5 bottom-2.5 text-white">
        <div className="flex items-center gap-1.5">
          <Image src="/brand/headshot-square.jpg" alt="" width={20} height={20} className="h-5 w-5 rounded-full object-cover object-top ring-1 ring-white/60" />
          <span className="text-[12px] font-semibold truncate">{SOCIAL.instagram.handle}</span>
        </div>
        <p className="mt-0.5 text-[12px] leading-snug text-white/90 truncate">{r.caption}</p>
        <p className="mt-1 text-[12px] font-semibold">▶ {fmt(r.views)} views</p>
      </div>
    </a>
  );
}

export default function SocialReels({ onCta, phone, tel }) {
  return (
    <section id="instagram" className="bg-[#12303d] text-[#f5f1e7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="lp-serif text-4xl sm:text-5xl font-light leading-[1.08]">Picture your home on Instagram, Facebook and TikTok.</h2>
          <p className="mt-5 text-lg leading-relaxed text-[#d3dee2] max-w-xl">
            I turn listings into short video tours that people actually watch, with over a million views a month across my accounts. Before and after your home hits the MLS, buyers are already seeing it.
          </p>
          <div className="mt-8 pt-7 border-t border-white/15 grid grid-cols-3 gap-4">
            {[
              { v: SOCIAL.monthlyViews, l: 'Views a month across my socials' },
              { v: followersLabel, l: 'Followers on Instagram, Facebook & TikTok' },
              { v: fmt(top.views), l: 'Views on one home tour' },
            ].map((m) => (
              <div key={m.l}>
                <p className="lp-serif text-3xl sm:text-4xl font-light">{m.v}</p>
                <p className="mt-1 text-[13px] leading-snug text-[#d3dee2]">{m.l}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={tel} className="inline-flex items-center gap-2 rounded-md bg-[#f5f1e7] text-[#12303d] px-5 py-3.5 font-semibold hover:bg-white transition">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c9a96e]" aria-hidden="true" />Call Jacob · {phone}
            </a>
            <a href="#talk" onClick={onCta} className="inline-flex items-center rounded-md border border-[#f5f1e7]/60 px-5 py-3.5 font-semibold hover:bg-white/10 transition">Talk to Jacob</a>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5">
          {reels.map((r, i) => <ReelTile key={r.code} r={r} offset={i % 2 === 1} />)}
        </div>
      </div>
      <div className="bg-[#0d2430] border-t border-white/10">
        <StatTicker />
        <p className="max-w-6xl mx-auto px-4 sm:px-6 pb-4 text-[11px] text-white/40">
          Counts from Jacob&apos;s <a href={SOCIAL.instagram.url} target="_blank" rel="noopener noreferrer" className="underline">Instagram</a>, <a href={SOCIAL.facebook.url} target="_blank" rel="noopener noreferrer" className="underline">Facebook</a> and <a href={SOCIAL.tiktok.url} target="_blank" rel="noopener noreferrer" className="underline">TikTok</a> as of {SOCIAL.asOf}. Monthly views are across his social accounts. $2B+ is Luxre Realty&apos;s total sales volume (luxrerealty.com).
        </p>
      </div>
    </section>
  );
}
