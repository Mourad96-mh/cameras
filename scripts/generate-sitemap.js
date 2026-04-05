/**
 * Sitemap generator — run with: node scripts/generate-sitemap.js
 * Automatically called during `npm run build` via package.json
 */

import { writeFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

// ── Import data ───────────────────────────────────────────────────────────────
const { products } = await import("../src/data/products.js");
const { cityRoutes } = await import("../src/data/cities.js");

const BASE_URL = "https://neutronafrica.ma";
const TODAY = new Date().toISOString().split("T")[0];

// ── Slug helper (mirrors src/utils/slug.js) ───────────────────────────────────
function getSlug(model) {
  return model
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// ── Build URL entries ─────────────────────────────────────────────────────────
const staticPages = [
  { loc: `${BASE_URL}/`,         priority: "1.0", changefreq: "weekly"  },
  ...cityRoutes.map((slug) => ({
    loc: `${BASE_URL}/${slug}`,
    priority: "0.9",
    changefreq: "monthly",
  })),
];

const productPages = products.map((p) => ({
  loc:        `${BASE_URL}/produits/${getSlug(p.model)}`,
  priority:   "0.8",
  changefreq: "monthly",
}));

const allPages = [...staticPages, ...productPages];

// ── Generate XML ─────────────────────────────────────────────────────────────
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
>
${allPages
  .map(
    ({ loc, priority, changefreq }) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
    <xhtml:link rel="alternate" hreflang="fr"        href="${loc}" />
    <xhtml:link rel="alternate" hreflang="fr-MA"     href="${loc}" />
    <xhtml:link rel="alternate" hreflang="fr-SN"     href="${loc}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${loc}" />
  </url>`
  )
  .join("\n")}
</urlset>
`;

// ── Write to public/sitemap.xml ───────────────────────────────────────────────
const outPath = resolve(__dirname, "../public/sitemap.xml");
writeFileSync(outPath, xml, "utf-8");

console.log(`✅ Sitemap generated — ${allPages.length} URLs → public/sitemap.xml`);
