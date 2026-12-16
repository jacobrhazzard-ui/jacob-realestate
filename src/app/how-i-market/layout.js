import localFont from 'next/font/local';

// Same type as the seller landing page: Newsreader (headings) + Figtree (text).
const serif = localFont({ src: [{ path: '../fonts/newsreader-latin-300-normal.woff2', weight: '300', style: 'normal' }, { path: '../fonts/newsreader-latin-300-italic.woff2', weight: '300', style: 'italic' }, { path: '../fonts/newsreader-latin-400-normal.woff2', weight: '400', style: 'normal' }, { path: '../fonts/newsreader-latin-400-italic.woff2', weight: '400', style: 'italic' }, { path: '../fonts/newsreader-latin-500-normal.woff2', weight: '500', style: 'normal' }, { path: '../fonts/newsreader-latin-500-italic.woff2', weight: '500', style: 'italic' }], variable: '--font-lp-serif', display: 'swap' });
const sans = localFont({ src: [{ path: '../fonts/figtree-latin-400-normal.woff2', weight: '400', style: 'normal' }, { path: '../fonts/figtree-latin-500-normal.woff2', weight: '500', style: 'normal' }, { path: '../fonts/figtree-latin-600-normal.woff2', weight: '600', style: 'normal' }, { path: '../fonts/figtree-latin-700-normal.woff2', weight: '700', style: 'normal' }], variable: '--font-lp-sans', display: 'swap' });

const title = 'How I Market Your Home | Jacob Hazzard, San Clemente Realtor';
const description = 'Zillow Showcase, video home tours seen by over a million people a month, and a launch plan built around your goals. See how Jacob Hazzard markets homes in San Clemente and Orange County.';

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/how-i-market' },
  openGraph: { title, description, url: 'https://www.jacobhazzardrealestate.com/how-i-market', images: [{ url: 'https://www.jacobhazzardrealestate.com/brand/og-jacob-hazzard-v2.jpg', width: 1200, height: 630, alt: 'Jacob Hazzard, REALTOR® with Luxre Realty, San Clemente' }] },
};

export default function Layout({ children }) {
  return <div className={`${serif.variable} ${sans.variable} lp-sans`}>{children}</div>;
}
