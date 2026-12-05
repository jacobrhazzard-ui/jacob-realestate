import SellerLanding from './sellerLanding';

// Paid-ad landing page (Facebook / Instagram) for San Clemente home sellers.
// Kept out of search results and the sitemap so it doesn't compete with /sell.
const TITLE = 'Sell Your Home | San Clemente\u2019s 5-Star Rated Listing Agent, Jacob Hazzard';
const DESC = 'Talk to Jacob Hazzard about selling: 5.0 stars on Google, 1M+ social views a month and Zillow Showcase listings. San Clemente-born REALTOR® with Luxre Realty.';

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
