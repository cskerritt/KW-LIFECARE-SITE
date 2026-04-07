import { states } from "@/data/states";
import { getAllCities, getCitiesByState } from "@/data/cities";
import { services } from "@/data/services";

const CORE_PAGES = [
  "/",
  "/about",
  "/team",
  "/contact",
  "/services",
  "/locations",
  "/resources/faq",
];

// Services that have state sub-pages (exclude external-only services)
const SERVICE_SLUGS_FOR_STATES = [
  "vocational-expert",
  "life-care-planning",
  "forensic-economics",
  "loss-of-household-services",
  "occupational-therapy",
  "matrimonial",
];

function buildUrl(baseUrl: string, path: string): string {
  return `${baseUrl}${path}`;
}

function urlEntry(loc: string, priority?: string, changefreq?: string): string {
  const lines = [`  <url>`, `    <loc>${loc}</loc>`];
  if (changefreq) lines.push(`    <changefreq>${changefreq}</changefreq>`);
  if (priority) lines.push(`    <priority>${priority}</priority>`);
  lines.push(`  </url>`);
  return lines.join("\n");
}

export function generateSitemap(baseUrl: string = "https://kwvrs.com"): string {
  const entries: string[] = [];

  // Core pages
  for (const page of CORE_PAGES) {
    entries.push(
      urlEntry(
        buildUrl(baseUrl, page),
        page === "/" ? "1.0" : "0.8",
        "monthly"
      )
    );
  }

  // Service pillar pages
  for (const service of services) {
    entries.push(
      urlEntry(
        buildUrl(baseUrl, `/services/${service.slug}`),
        "0.8",
        "monthly"
      )
    );
  }

  // State pages
  for (const state of states) {
    entries.push(
      urlEntry(
        buildUrl(baseUrl, `/locations/${state.slug}`),
        "0.7",
        "monthly"
      )
    );
  }

  // City pages
  for (const state of states) {
    const cities = getCitiesByState(state.slug);
    for (const city of cities) {
      entries.push(
        urlEntry(
          buildUrl(baseUrl, `/locations/${state.slug}/${city.slug}`),
          "0.6",
          "monthly"
        )
      );
    }
  }

  // Service x State pages
  for (const serviceSlug of SERVICE_SLUGS_FOR_STATES) {
    for (const state of states) {
      entries.push(
        urlEntry(
          buildUrl(baseUrl, `/services/${serviceSlug}/${state.slug}`),
          "0.6",
          "monthly"
        )
      );
    }
  }

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...entries,
    `</urlset>`,
  ].join("\n");
}

export function getSitemapStats(): {
  core: number;
  services: number;
  states: number;
  cities: number;
  serviceByState: number;
  total: number;
} {
  const cityCount = getAllCities().length;
  const stateCount = states.length;
  const serviceCount = services.length;
  const serviceByStateCount = SERVICE_SLUGS_FOR_STATES.length * stateCount;
  const core = CORE_PAGES.length;

  return {
    core,
    services: serviceCount,
    states: stateCount,
    cities: cityCount,
    serviceByState: serviceByStateCount,
    total: core + serviceCount + stateCount + cityCount + serviceByStateCount,
  };
}
