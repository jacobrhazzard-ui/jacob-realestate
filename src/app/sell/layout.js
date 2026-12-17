import { serif, sans } from '../fonts/lpFonts';

export const metadata = {
  title: { absolute: 'Sell Your San Clemente Home | Free Valuation | Jacob Hazzard' },
  description: 'Thinking of selling in San Clemente or South Orange County? Get a free 24-hour home valuation from local REALTOR® Jacob Hazzard of Luxre Realty, plus an instant estimate.',
  alternates: { canonical: '/sell' },
  openGraph: { title: 'Sell Your San Clemente Home | Free Valuation | Jacob Hazzard', description: 'Thinking of selling in San Clemente or South Orange County? Get a free 24-hour home valuation from local REALTOR® Jacob Hazzard of Luxre Realty, plus an instant estimate.', url: 'https://www.jacobhazzardrealestate.com/sell', images: [{ url: "https://www.jacobhazzardrealestate.com/brand/og-jacob-hazzard-v2.jpg", width: 1200, height: 630, alt: "Jacob Hazzard, REALTOR® with Luxre Realty, San Clemente" }] },
};

export default function Layout({ children }) {
  return <div className={`${serif.variable} ${sans.variable}`}>{children}</div>;
}
