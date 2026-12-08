// Single source of truth for Jacob's transactions. Used by /listings and the
// homepage / buy page "Recent Sales" section.
//
// date: "YYYY-MM" (month precision). Leave out fields that aren't known.
// image: optional path in /public — cards show a placeholder when it's missing.
// video: optional Vimeo tour { id, h } from the share link vimeo.com/<id>/<h>.

export const listingSections = [
  {
    id: 'active',
    eyebrow: 'Now Available',
    title: 'Active & Coming Soon',
    listings: [
      { address: '154 Avenida Miramar', city: 'San Clemente', beds: 3, baths: 2, sqft: 1747, price: '$2,800,000', video: { id: '1252847069', h: '7dbb6baad2' }, status: 'Active', note: 'Original 1928 Ole Hanson · rooftop ocean-view deck · Mills Act', openHouse: 'Open House · Sat 12/12 11–1 & 3–5 · Sun 12/13 11–1', cta: { label: 'Get Open House Details', href: 'https://form.jotform.com/262540630184048' }, showcase: 'https://www.zillow.com/homedetails/154-Avenida-Miramar-San-Clemente-CA-92672/25143502_zpid/', image: '/listings/154-avenida-miramar.jpg' },
    ],
  },
  {
    id: 'sold-pending',
    eyebrow: 'Listing Agent',
    title: 'Sold & Pending',
    listings: [
      { address: '4709 Westerly Ct', city: 'Oceanside', beds: 3, baths: 2, sqft: 1230, price: '$582,500', date: '2026-11', status: 'Sold', image: '/listings/4709-westerly-ct.jpg' },
      { address: '1404 Buena Vista #1', city: 'San Clemente', beds: 2, baths: 2, sqft: 1024, price: '$1,020,000', date: '2026-10', status: 'Sold', image: '/listings/1404-buena-vista-1.jpg' },
      { address: '1332 Felipe', city: 'San Clemente', beds: 2, baths: 2, sqft: 1032, price: '$1,015,000', date: '2026-07', status: 'Sold', image: '/listings/1332-felipe.jpg' },
      { address: '433 E Avenida Cordoba', city: 'San Clemente', beds: 4, baths: 3, sqft: 2549, price: '$2,600,000', date: '2025-05', status: 'Sold', image: '/cordoba4.jpeg' },
    ],
  },
  {
    id: 'represented-buyer',
    eyebrow: 'Buyer Representation',
    title: 'Represented Buyer',
    listings: [
      { address: '604 Calle Juarez', city: 'San Clemente', beds: 4, baths: 3.5, sqft: 3163, price: '$1,470,000', date: '2026-03', status: 'Sold', image: '/listings/604-calle-juarez.jpg' },
      { address: '29162 Bobolink Dr', city: 'Laguna Niguel', beds: 5, baths: 3, sqft: 3336, price: '$1,752,300', date: '2025-10', status: 'Sold', image: '/listings/29162-bobolink-dr.jpg' },
      { address: '24041 Lapwing Ln', city: 'Laguna Niguel', beds: 4, baths: 3, sqft: 3283, price: '$1,720,000', date: '2025-06', status: 'Sold', image: '/lapwing1.jpeg' },
      { address: '5636 Darien Ct', city: 'Riverside', beds: 4, baths: 3, sqft: 1954, price: '$700,000', date: '2025-02', status: 'Sold', image: '/listings/5636-darien-ct.jpg' },
      { address: '433 E Avenida Cordoba', city: 'San Clemente', price: '$1,600,000', date: '2024-05', status: 'Sold', note: 'Resold a year later for $2.6M', image: '/cordoba4.jpeg' },
      { address: '750 Powell St', city: 'Hollister', price: '$825,000', status: 'Sold', image: '/listings/750-powell-st.jpg' },
    ],
  },
  {
    id: 'leases',
    eyebrow: 'Rentals',
    title: 'Leases',
    listings: [
      { address: '26061 Via Viento', city: 'Mission Viejo', beds: 4, baths: 3, sqft: 3493, price: '$8,000/mo', status: 'Active', image: '/listings/26061-via-viento.jpg' },
      { address: '1864 Laurel Rd', city: 'Oceanside', beds: 3, baths: 2, price: '$6,000/mo', status: 'Leased', image: '/listings/1864-laurel-rd.jpg' },
      { address: '34021 Granada #A', city: 'Dana Point', beds: 3, baths: 2, price: '$4,195/mo', status: 'Leased', image: '/listings/34021-granada-a.jpg' },
      { address: '420 Monterey #1C', city: 'San Clemente', beds: 'Studio', baths: 1, price: '$2,975/mo', status: 'Leased', image: '/listings/420-monterey-1c.jpg' },
      { address: '34405 Via San Juan #B', city: 'Dana Point', beds: 2, baths: 2, price: '$3,400/mo', status: 'Leased', image: '/listings/34405-via-san-juan-b.jpg' },
      { address: '46 Los Cabos', city: 'Dana Point', beds: 2, baths: 2, price: '$4,600/mo', status: 'Leased', image: '/listings/46-los-cabos.jpg' },
    ],
  },
  {
    id: 'off-market',
    eyebrow: 'Exclusive',
    title: 'Off-Market',
    listings: [
      { address: '513 Calle Malaguena', city: 'San Clemente', beds: 5, baths: 4.5, sqft: 4515, status: 'Off-Market', note: 'Available for Sale or Lease', cta: { label: 'Request Details', href: '/contact' }, image: '/listings/513-calle-malaguena.jpg' },
    ],
  },
];

const SALE_SECTIONS = ['sold-pending', 'represented-buyer'];

// Most recent sales (listing + buyer side) by date, newest first.
export function getRecentSales(count = 3) {
  return listingSections
    .filter((section) => SALE_SECTIONS.includes(section.id))
    .flatMap((section) => section.listings)
    .filter((listing) => listing.date)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, count);
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatDate(date) {
  if (!date) return null;
  const [year, month] = date.split('-');
  return `${MONTHS[Number(month) - 1]} ${year}`;
}

// Closed sales of $1M or more, listing and buyer side, newest first.
export function getHomepageSales() {
  // Homepage "Recent Sales" carousel: every closed sale, newest first; the newest is tagged "Just Sold".
  const side = { 'sold-pending': 'Listing Side', 'represented-buyer': 'Buyer Side' };
  const sold = listingSections
    .filter((section) => side[section.id])
    .flatMap((section) => section.listings.map((l) => ({ ...l, side: side[section.id] })))
    .filter((l) => l.status === 'Sold')
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    .map((l) => ({ ...l, when: formatDate(l.date) }));
  if (!sold.length) return [];
  const [latest, ...rest] = sold;
  return [{ ...latest, side: `Just Sold · ${latest.side}` }, ...rest];
}
