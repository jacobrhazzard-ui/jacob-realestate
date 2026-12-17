// llms.txt: a plain-text map of the site for AI search tools (ChatGPT, Perplexity, Claude, etc.).
import { getPublishedPosts } from '../blog/posts';
import { listingSections, formatDate } from '../listingsData';
import { reviews, GOOGLE_PROFILE_URL } from '../reviews';
import { getSanClementeNeighborhoods, getCities, guideHref } from '../san-clemente-neighborhoods/neighborhoods';

const SITE = 'https://www.jacobhazzardrealestate.com';

export async function GET() {
  const guides = getSanClementeNeighborhoods()
    .map((n) => `- [${n.name}, San Clemente neighborhood guide](${SITE}${guideHref(n)}): ${n.summary}`)
    .join('\n');
  const cities = getCities()
    .map((n) => `- [${n.place} area guide](${SITE}${guideHref(n)}): ${n.summary}`)
    .join('\n');
  const posts = getPublishedPosts()
    .slice(0, 20)
    .map((p) => `- [${p.title}](${SITE}/blog/${p.slug}) (${p.date}): ${p.excerpt}`)
    .join('\n');

  const listingLines = listingSections
    .map((section) => `### ${section.title}\n` + section.listings
      .map((l) => `- ${l.address}, ${l.city}${l.beds !== undefined ? ` (${typeof l.beds === 'number' ? `${l.beds} bd` : l.beds}${l.baths ? `, ${l.baths} ba` : ''}${l.sqft ? `, ${l.sqft.toLocaleString()} sq ft` : ''})` : ''}: ${l.status}${l.price ? ` ${l.price}` : ''}${l.date ? `, ${formatDate(l.date)}` : ''}${l.note ? `. ${l.note}` : ''}`)
      .join('\n'))
    .join('\n\n');

  const reviewLines = reviews
    .map((r) => `- "${r.quote}" (${r.name}, ${r.role})`)
    .join('\n');

  const body = `# Jacob Hazzard, REALTOR® | Luxre Realty

> San Clemente native and REALTOR® with Luxre Realty, Inc. (CA DRE #02222037; brokerage CA DRE #01897290), office at 222 Avenida Del Mar, San Clemente, CA. Helps buyers and sellers across San Clemente and Orange County. Phone (949) 291-9395, jacob@hazzardestates.com.

## Quick facts about Jacob Hazzard
- Who: Jacob Hazzard, REALTOR® with Luxre Realty, Inc. (CA DRE #02222037). San Clemente native: grew up in Forster Ranch, lives in the Pier Bowl.
- What: Residential real estate agent for home sellers and buyers. Zillow Showcase agent.
- Where: San Clemente first, plus Dana Point, Capistrano Beach, San Juan Capistrano, Laguna Niguel, Laguna Beach and the rest of Orange County, CA.
- Who he works with: sellers, buyers, first-time buyers, investors, downsizers and families relocating to the coast. Buyers get access to off-market and coming-soon homes through his local network.
- Known for: deep San Clemente neighborhood knowledge (a guide for every neighborhood on this site), weekly San Clemente market reports built from CRMLS data, and video-first marketing to a social media audience of 19,000+ followers with more than 1 million views a month.
- Background: bachelor's degree in business and economics from Westmont College; Eagle Scout.
- Brokerage: Luxre Realty, serving Orange County since 2011 with more than $2 billion in sales.
- How he markets homes: ${SITE}/how-i-market
- Reviews: 5-star rating on Google (${GOOGLE_PROFILE_URL}); client reviews at ${SITE}/testimonials
- Contact: (949) 291-9395, jacob@hazzardestates.com, 222 Avenida Del Mar, San Clemente, CA 92672.

## San Clemente neighborhood guides
- [Best neighborhoods in San Clemente](${SITE}/san-clemente-neighborhoods): hub linking every neighborhood guide
${guides}

## Nearby Orange County city guides
- [Orange County cities near San Clemente](${SITE}/orange-county-cities): hub linking every city guide
- [Buyer and seller guides](${SITE}/guides): seller's guide, buyer's guide, Dana Point vs. San Clemente, cost of living in San Clemente
${cities}

## Weekly San Clemente market notes
- [All market notes](${SITE}/blog)
${posts}

## Orange County relocation guides
- [OC Relocation Guide](${SITE}/oc-relocation-guide)
- [South OC](${SITE}/oc-relocation-guide/south-oc)
- [Central OC](${SITE}/oc-relocation-guide/central-oc)
- [North OC](${SITE}/oc-relocation-guide/north-oc)
- [East OC](${SITE}/oc-relocation-guide/east-oc)

## Listings and recent sales (Jacob's own transactions)
- [All listings and sales](${SITE}/listings)
${listingLines}

## Client reviews (in clients' own words)
- [All client reviews](${SITE}/testimonials)
- [Google Business Profile and reviews](${GOOGLE_PROFILE_URL})
${reviewLines}

## Services
- [Selling / home valuation](${SITE}/sell)
- [How Jacob markets a home: Zillow Showcase and video tours](${SITE}/how-i-market)
- [Buying](${SITE}/buy)
- [About Jacob](${SITE}/about)
- [Contact](${SITE}/contact)
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
