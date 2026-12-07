import { getPublishedPosts } from "../blog/posts";
import { getGuides } from "../guides/guides";
import { getNeighborhoods, guideHref } from "../san-clemente-neighborhoods/neighborhoods";

export async function GET() {
  const lastModified = "2026-11-30";
  const pages = ["", "/sell", "/how-i-market", "/buy", "/listings", "/about", "/contact", "/blog", "/san-clemente-neighborhoods", "/orange-county-cities", "/oc-relocation-guide",
    "/oc-relocation-guide/south-oc",
    "/oc-relocation-guide/central-oc",
    "/oc-relocation-guide/north-oc",
    "/oc-relocation-guide/east-oc", "/testimonials", "/privacy-policy", "/terms-of-use"].map(
    (path) => ({ url: `https://www.jacobhazzardrealestate.com${path}`, lastModified })
  ).concat(
    getPublishedPosts().map((p) => ({ url: `https://www.jacobhazzardrealestate.com/blog/${p.slug}`, lastModified: p.date })),
    getGuides().length ? [{ url: "https://www.jacobhazzardrealestate.com/guides", lastModified }] : [],
    getGuides().map((g) => ({ url: `https://www.jacobhazzardrealestate.com/guides/${g.slug}`, lastModified: g.updated })),
    getNeighborhoods().map((n) => {
      const latest = getPublishedPosts().find((p) => (p.neighborhoods || []).includes(n.slug));
      const lm = latest && latest.date > n.updated ? latest.date : n.updated;
      return { url: `https://www.jacobhazzardrealestate.com${guideHref(n)}`, lastModified: lm };
    })
  );

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (page) => `
  <url>
    <loc>${page.url}</loc>
    <lastmod>${page.lastModified}</lastmod>
  </url>
`
  )
  .join("")}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
