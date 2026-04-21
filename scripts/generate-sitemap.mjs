import { readFileSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const SRC_DATA = join(ROOT, "src", "data");
const BASE = "https://kwvrs.com";

function extractSlugs(file) {
  const content = readFileSync(join(SRC_DATA, file), "utf-8");
  return [...content.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
}

const states = extractSlugs("states.ts");
const services = extractSlugs("services.ts");
const caseTypes = extractSlugs("caseTypes.ts");
const credentials = extractSlugs("credentials.ts");
const methods = extractSlugs("methods.ts");
const team = extractSlugs("team.ts");
const guides = extractSlugs("guides.ts");
const comparisons = extractSlugs("comparisons.ts");

const CORE = [
  "/", "/about", "/team", "/contact", "/services", "/locations",
  "/resources/faq", "/knowledge", "/insights", "/case-studies",
  "/schedule-consultation", "/privacy", "/terms",
  "/case-types", "/credentials", "/guides", "/compare", "/methods",
  "/jurisdictions", "/attorneys",
];

const urls = new Set();
const today = new Date().toISOString().split("T")[0];

CORE.forEach((u) => urls.add(u));
services.forEach((s) => {
  urls.add(`/services/${s}`);
  urls.add(`/services/${s}/cost`);
  urls.add(`/services/${s}/process`);
  urls.add(`/services/${s}/timeline`);
});
caseTypes.forEach((c) => {
  urls.add(`/case-types/${c}`);
  states.forEach((st) => urls.add(`/case-types/${c}/${st}`));
  services.forEach((s) => urls.add(`/services/${s}/case/${c}`));
});
credentials.forEach((c) => {
  urls.add(`/credentials/${c}`);
  states.forEach((st) => urls.add(`/credentials/${c}/${st}`));
});
methods.forEach((m) => urls.add(`/methods/${m}`));
team.forEach((t) => urls.add(`/team/${t}`));
guides.forEach((g) => urls.add(`/guides/${g}`));
comparisons.forEach((c) => urls.add(`/compare/${c}`));

// Attorney journey pages: 4 stages × 12 case types
["considering", "retaining", "preparing-deposition", "trial"].forEach((stage) => {
  caseTypes.forEach((c) => urls.add(`/attorneys/${stage}/${c}`));
});

const entries = [...urls]
  .sort()
  .map((u) => `  <url><loc>${BASE}${u === "/" ? "" : u}</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq></url>`)
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;

writeFileSync(join(ROOT, "public", "sitemap.xml"), xml);
console.log(`Sitemap generated: ${urls.size} URLs`);
