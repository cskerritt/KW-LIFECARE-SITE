import { readFileSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const SRC_DATA = join(ROOT, "src", "data");
const BASE = "https://kwlifecareplanning.com";

function extractSlugs(file) {
  const content = readFileSync(join(SRC_DATA, file), "utf-8");
  return [...content.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
}

const states = extractSlugs("states.ts");
const services = extractSlugs("services.ts");
const team = extractSlugs("team.ts");

const CORE = [
  "/", "/about", "/team", "/contact", "/services", "/locations",
  "/resources/faq", "/schedule-consultation", "/privacy", "/terms",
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
team.forEach((t) => urls.add(`/team/${t}`));
states.forEach((st) => {
  urls.add(`/locations/${st}`);
  services.forEach((s) => urls.add(`/services/${s}/${st}`));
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
