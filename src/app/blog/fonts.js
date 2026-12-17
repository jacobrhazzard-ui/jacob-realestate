// Editorial type for Market Notes: a high-contrast serif for headlines,
// a book serif for reading, and the site's Montserrat for small labels.
import localFont from 'next/font/local';

export const display = localFont({ src: [{ path: '../fonts/playfair-display-latin-400-normal.woff2', weight: '400', style: 'normal' }, { path: '../fonts/playfair-display-latin-400-italic.woff2', weight: '400', style: 'italic' }, { path: '../fonts/playfair-display-latin-500-normal.woff2', weight: '500', style: 'normal' }, { path: '../fonts/playfair-display-latin-500-italic.woff2', weight: '500', style: 'italic' }, { path: '../fonts/playfair-display-latin-600-normal.woff2', weight: '600', style: 'normal' }, { path: '../fonts/playfair-display-latin-600-italic.woff2', weight: '600', style: 'italic' }, { path: '../fonts/playfair-display-latin-700-normal.woff2', weight: '700', style: 'normal' }, { path: '../fonts/playfair-display-latin-700-italic.woff2', weight: '700', style: 'italic' }], display: 'swap', variable: '--font-display' });
export const serif = localFont({ src: [{ path: '../fonts/source-serif-4-latin-400-normal.woff2', weight: '400', style: 'normal' }, { path: '../fonts/source-serif-4-latin-400-italic.woff2', weight: '400', style: 'italic' }, { path: '../fonts/source-serif-4-latin-600-normal.woff2', weight: '600', style: 'normal' }, { path: '../fonts/source-serif-4-latin-600-italic.woff2', weight: '600', style: 'italic' }], display: 'swap' });
export const sans = localFont({ src: [{ path: '../../../public/fonts/montserrat-latin-400-normal.woff2', weight: '400', style: 'normal' }, { path: '../../../public/fonts/montserrat-latin-500-normal.woff2', weight: '500', style: 'normal' }, { path: '../../../public/fonts/montserrat-latin-600-normal.woff2', weight: '600', style: 'normal' }], display: 'swap' });

// Palette: paper, ink, hairline rules and one deep Pacific accent.
export const ed = {
  paper: 'bg-[#faf8f4]',
  ink: 'text-[#14181c]',
  rule: 'border-[#d8d2c6]',
  accent: 'text-[#1f4e66]',
};

// Small uppercase label used for kickers and section heads.
export const kicker = `${sans.className} text-[11px] font-semibold uppercase tracking-[0.2em]`;
export const kickerSm = `${sans.className} text-[10px] font-semibold uppercase tracking-[0.14em]`;
