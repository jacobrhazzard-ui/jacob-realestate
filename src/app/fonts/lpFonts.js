import localFont from 'next/font/local';

// Seller marketing type: Newsreader (headings) + Figtree (text). Shared by
// /how-i-market, the seller ad landing page and the Sell page.
export const serif = localFont({ src: [{ path: './newsreader-latin-300-normal.woff2', weight: '300', style: 'normal' }, { path: './newsreader-latin-300-italic.woff2', weight: '300', style: 'italic' }, { path: './newsreader-latin-400-normal.woff2', weight: '400', style: 'normal' }, { path: './newsreader-latin-400-italic.woff2', weight: '400', style: 'italic' }, { path: './newsreader-latin-500-normal.woff2', weight: '500', style: 'normal' }, { path: './newsreader-latin-500-italic.woff2', weight: '500', style: 'italic' }], variable: '--font-lp-serif', display: 'swap' });
export const sans = localFont({ src: [{ path: './figtree-latin-400-normal.woff2', weight: '400', style: 'normal' }, { path: './figtree-latin-500-normal.woff2', weight: '500', style: 'normal' }, { path: './figtree-latin-600-normal.woff2', weight: '600', style: 'normal' }, { path: './figtree-latin-700-normal.woff2', weight: '700', style: 'normal' }], variable: '--font-lp-sans', display: 'swap' });
