/**
 * scripts/generate-sitemap.js
 *
 * Generates public/sitemap.xml from project data.
 * Run: node scripts/generate-sitemap.js
 *
 * This script reads city slugs directly from the TypeScript source files
 * using regex (no TS compilation needed) and builds a static sitemap.
 */

const fs = require("fs");
const path = require("path");

const BASE_URL = "https://kwlifecareplanning.com";
const OUTPUT_PATH = path.join(__dirname, "../public/sitemap.xml");
const CITIES_DIR = path.join(__dirname, "../src/data/cities");

// ---- Static data ----

const STATE_SLUGS = [
  "connecticut","delaware","maine","maryland","massachusetts","new-hampshire",
  "new-jersey","new-york","pennsylvania","rhode-island","vermont",
  "alabama","arkansas","florida","georgia","kentucky","louisiana","mississippi",
  "north-carolina","south-carolina","tennessee","virginia","west-virginia",
  "illinois","indiana","iowa","kansas","michigan","minnesota","missouri",
  "nebraska","north-dakota","ohio","oklahoma","south-dakota","wisconsin",
  "alaska","arizona","california","colorado","hawaii","idaho","montana",
  "nevada","new-mexico","oregon","texas","utah","washington","wyoming",
  "district-of-columbia","puerto-rico","us-virgin-islands","guam",
  "american-samoa","northern-mariana-islands",
];

const SERVICE_SLUGS = [
  "life-care-planning",
  "pediatric-life-care-planning",
  "catastrophic-injury-planning",
  "medical-cost-projection",
  "workers-compensation-lcp",
  "plan-update-and-review",
  "expert-witness-testimony",
  "forensic-economics",
];

const SERVICE_SLUGS_FOR_STATES = [
  "life-care-planning",
  "pediatric-life-care-planning",
  "catastrophic-injury-planning",
  "medical-cost-projection",
  "workers-compensation-lcp",
];

const CORE_PAGES = ["/", "/about", "/team", "/contact", "/services", "/locations", "/resources/faq"];

// ---- Helpers ----

function urlEntry(loc, priority, changefreq) {
  return [
    "  <url>",
    `    <loc>${loc}</loc>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    "  </url>",
  ].join("\n");
}

function getCitySlugsForState(stateSlug) {
  const filePath = path.join(CITIES_DIR, `${stateSlug}.ts`);
  if (!fs.existsSync(filePath)) return [];
  const content = fs.readFileSync(filePath, "utf8");
  const matches = [...content.matchAll(/\bslug:\s*["']([^"']+)["']/g)];
  return matches.map((m) => m[1]);
}

// ---- Build sitemap ----

const entries = [];

// Core pages
for (const page of CORE_PAGES) {
  entries.push(urlEntry(`${BASE_URL}${page}`, page === "/" ? "1.0" : "0.8", "monthly"));
}

// Service pillar pages
for (const slug of SERVICE_SLUGS) {
  entries.push(urlEntry(`${BASE_URL}/services/${slug}`, "0.8", "monthly"));
}

// State pages
for (const stateSlug of STATE_SLUGS) {
  entries.push(urlEntry(`${BASE_URL}/locations/${stateSlug}`, "0.7", "monthly"));
}

// City pages
let cityCount = 0;
for (const stateSlug of STATE_SLUGS) {
  const citySlugs = getCitySlugsForState(stateSlug);
  for (const citySlug of citySlugs) {
    entries.push(urlEntry(`${BASE_URL}/locations/${stateSlug}/${citySlug}`, "0.6", "monthly"));
    cityCount++;
  }
}

// Service x State pages
for (const serviceSlug of SERVICE_SLUGS_FOR_STATES) {
  for (const stateSlug of STATE_SLUGS) {
    entries.push(urlEntry(`${BASE_URL}/services/${serviceSlug}/${stateSlug}`, "0.6", "monthly"));
  }
}

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries,
  "</urlset>",
].join("\n");

fs.writeFileSync(OUTPUT_PATH, xml, "utf8");

const total =
  CORE_PAGES.length +
  SERVICE_SLUGS.length +
  STATE_SLUGS.length +
  cityCount +
  SERVICE_SLUGS_FOR_STATES.length * STATE_SLUGS.length;

console.log(`Sitemap written to: ${OUTPUT_PATH}`);
console.log(`Total URLs: ${total}`);
console.log(`  Core pages: ${CORE_PAGES.length}`);
console.log(`  Service pillar pages: ${SERVICE_SLUGS.length}`);
console.log(`  State pages: ${STATE_SLUGS.length}`);
console.log(`  City pages: ${cityCount}`);
console.log(`  Service x State pages: ${SERVICE_SLUGS_FOR_STATES.length * STATE_SLUGS.length}`);
