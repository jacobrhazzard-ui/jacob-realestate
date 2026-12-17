import { serif, sans } from '../fonts/lpFonts';

// Same type as the seller landing page: Newsreader (headings) + Figtree (text).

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
