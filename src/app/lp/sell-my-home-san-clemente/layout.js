import localFont from 'next/font/local';

// Landing page type: Newsreader (headings) + Figtree (text).
const serif = localFont({ src: [{ path: '../../fonts/newsreader-latin-300-normal.woff2', weight: '300', style: 'normal' }, { path: '../../fonts/newsreader-latin-300-italic.woff2', weight: '300', style: 'italic' }, { path: '../../fonts/newsreader-latin-400-normal.woff2', weight: '400', style: 'normal' }, { path: '../../fonts/newsreader-latin-400-italic.woff2', weight: '400', style: 'italic' }, { path: '../../fonts/newsreader-latin-500-normal.woff2', weight: '500', style: 'normal' }, { path: '../../fonts/newsreader-latin-500-italic.woff2', weight: '500', style: 'italic' }], variable: '--font-lp-serif', display: 'swap' });
const sans = localFont({ src: [{ path: '../../fonts/figtree-latin-400-normal.woff2', weight: '400', style: 'normal' }, { path: '../../fonts/figtree-latin-500-normal.woff2', weight: '500', style: 'normal' }, { path: '../../fonts/figtree-latin-600-normal.woff2', weight: '600', style: 'normal' }, { path: '../../fonts/figtree-latin-700-normal.woff2', weight: '700', style: 'normal' }], variable: '--font-lp-sans', display: 'swap' });

export default function Layout({ children }) {
  return <div className={`${serif.variable} ${sans.variable} lp-sans`}>{children}</div>;
}
