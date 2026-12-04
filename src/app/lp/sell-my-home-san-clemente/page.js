import SellerLanding from './sellerLanding';

// Paid-ad landing page (Facebook / Instagram) for San Clemente home sellers.
// Kept out of search results and the sitemap so it doesn't compete with /sell.
const TITLE = 'What Is Your San Clemente Home Worth? | Jacob Hazzard, Luxre Realty';
const DESC = 'Get a free, no-obligation home valuation from San Clemente-born REALTOR® Jacob Hazzard of Luxre Realty, based on real CRMLS sales and a walk-through of your home.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESC,
  robots: { index: false, follow: false },
  alternates: { canonical: '/lp/sell-my-home-san-clemente' },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: 'https://www.jacobhazzardrealestate.com/lp/sell-my-home-san-clemente',
    images: [{ url: 'https://www.jacobhazzardrealestate.com/brand/og-jacob-hazzard-v2.jpg', width: 1200, height: 630, alt: 'Jacob Hazzard, REALTOR® with Luxre Realty, San Clemente' }],
  },
};

export default function Page() {
  return <SellerLanding />;
}
