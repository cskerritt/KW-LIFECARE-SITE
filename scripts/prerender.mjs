/**
 * KW Life Care Planning Pre-render Script
 *
 * Generates static HTML files for every route after vite build completes.
 * Each file contains correct meta tags, title, description, canonical URL,
 * schema.org JSON-LD, and a basic HTML content skeleton so that search
 * engines can index the content before JavaScript loads and React hydrates.
 *
 * Run: node scripts/prerender.mjs
 */

import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const DIST = join(ROOT, "dist");
const SRC_DATA = join(ROOT, "src", "data");
const BASE_URL = "https://kwlifecareplanning.com";
const COMPANY = "KW Life Care Planning";

const template = readFileSync(join(DIST, "index.html"), "utf-8");

function extractPairs(content, slugPattern, namePattern) {
  const slugs = [...content.matchAll(slugPattern)].map((m) => m[1]);
  const names = [...content.matchAll(namePattern)].map((m) => m[1]);
  return slugs.map((slug, i) => ({ slug, name: names[i] || slug }));
}

const stateData = extractPairs(
  readFileSync(join(SRC_DATA, "states.ts"), "utf-8"),
  /slug:\s*"([^"]+)"/g,
  /\bname:\s*"([^"]+)"/g
);

const serviceData = extractPairs(
  readFileSync(join(SRC_DATA, "services.ts"), "utf-8"),
  /slug:\s*"([^"]+)"/g,
  /\bname:\s*"([^"]+)"/g
);

const teamData = extractPairs(
  readFileSync(join(SRC_DATA, "team.ts"), "utf-8"),
  /slug:\s*"([^"]+)"/g,
  /\bname:\s*"([^"]+)"/g
);

const cityFiles = readdirSync(join(SRC_DATA, "cities")).filter(
  (f) => f.endsWith(".ts") && f !== "index.ts"
);

const cityDataByState = {};
for (const file of cityFiles) {
  const content = readFileSync(join(SRC_DATA, "cities", file), "utf-8");
  const stateSlug = file.replace(".ts", "");
  const citySlugs = [...content.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
  const cityNames = [...content.matchAll(/\bname:\s*"([^"]+)"/g)].map((m) => m[1]);
  cityDataByState[stateSlug] = citySlugs.map((slug, i) => ({
    slug,
    name: cityNames[i] || slug,
  }));
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildPage({ path, title, description, innerHtml, schemaType }) {
  const url = `${BASE_URL}${path === "/" ? "" : path}`;
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);

  let jsonLd;
  if (schemaType === "WebSite") {
    jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: COMPANY,
      url: BASE_URL,
      description,
    });
  } else if (schemaType === "LocalBusiness") {
    jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: COMPANY,
      url,
      description,
      areaServed: { "@type": "Country", name: "United States" },
    });
  } else if (schemaType === "Service") {
    jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      name: title.replace(" | KW Life Care Planning", ""),
      provider: { "@type": "Organization", name: COMPANY, url: BASE_URL },
      url,
      description,
    });
  } else {
    jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: title,
      url,
      description,
      publisher: { "@type": "Organization", name: COMPANY, url: BASE_URL },
    });
  }

  const metaTags = `
    <meta name="description" content="${safeDesc}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:title" content="${safeTitle}" />
    <meta property="og:description" content="${safeDesc}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="KW Life Care Planning" />
    <script type="application/ld+json">${jsonLd}</script>`;

  let html = template;
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${safeTitle}</title>`);
  html = html.replace(/(<title>[^<]*<\/title>)/, `$1${metaTags}`);
  html = html.replace(/<div id="root"><\/div>/, `<div id="root">${innerHtml}</div>`);
  return html;
}

function writePage(routePath, html) {
  const filePath = routePath === "/" ? join(DIST, "index.html") : join(DIST, routePath, "index.html");
  mkdirSync(dirname(filePath), { recursive: true });
  writeFileSync(filePath, html, "utf-8");
}

const counts = {
  core: 0,
  servicePillar: 0,
  serviceVariant: 0,
  state: 0,
  city: 0,
  serviceState: 0,
  team: 0,
};

// --- Core pages ---

const corePages = [
  {
    path: "/",
    title: "KW Life Care Planning - Independent, Evidence-Based Life Care Plans Nationwide",
    description:
      "KW Life Care Planning produces independent, evidence-based life care plans, medical cost projections, and expert witness testimony for plaintiff and defense counsel nationwide.",
    innerHtml:
      '<h1>Life Care Planning - Nationwide</h1><p>KW Life Care Planning produces independent, evidence-based life care plans and medical cost projections for plaintiff and defense counsel across the United States.</p><nav><a href="/services">Services</a> <a href="/locations">Locations</a> <a href="/about">About</a> <a href="/contact">Contact</a></nav>',
    schemaType: "WebSite",
  },
  {
    path: "/about",
    title: "About KW Life Care Planning - Certified Life Care Planners",
    description:
      "Learn about KW Life Care Planning - led by Jesse Wolstein, M.D., M.A., CLCP - producing independent, evidence-based life care plans for plaintiff and defense counsel.",
    innerHtml:
      '<h1>About KW Life Care Planning</h1><p>KW Life Care Planning is the life care planning division of the Kincaid Wolstein professional services group, led by Jesse Wolstein, M.D., M.A., CLCP.</p><nav><a href="/team">Team</a> <a href="/services">Services</a> <a href="/contact">Contact</a></nav>',
    schemaType: "LocalBusiness",
  },
  {
    path: "/team",
    title: "Our Team | KW Life Care Planning",
    description:
      "Meet the KW Life Care Planning team led by Jesse Wolstein, M.D., M.A., CLCP - board-certified physician and Certified Life Care Planner.",
    innerHtml:
      '<h1>Our Team</h1><p>Led by Jesse Wolstein, M.D., M.A., CLCP - board-certified physician and Certified Life Care Planner.</p><nav><a href="/about">About</a> <a href="/services">Services</a> <a href="/contact">Contact</a></nav>',
    schemaType: "WebPage",
  },
  {
    path: "/contact",
    title: "Contact Us | KW Life Care Planning",
    description:
      "Contact KW Life Care Planning to discuss life care plans, medical cost projections, plan reviews, or expert witness services.",
    innerHtml:
      '<h1>Contact KW Life Care Planning</h1><p>Reach out to discuss your case or schedule a consultation.</p><nav><a href="/services">Services</a> <a href="/locations">Locations</a> <a href="/about">About</a></nav>',
    schemaType: "LocalBusiness",
  },
  {
    path: "/services",
    title: "Life Care Planning Services | KW Life Care Planning",
    description:
      "Adult and pediatric life care plans, catastrophic injury cost projections, medical cost projections, workers' compensation LCPs, plan updates and reviews, and expert witness testimony.",
    innerHtml:
      '<h1>Life Care Planning Services</h1><p>Adult and pediatric life care plans, catastrophic injury cost projections, medical cost projections, plan updates, and expert witness testimony.</p><nav><a href="/services/life-care-planning">Life Care Planning</a> <a href="/services/pediatric-life-care-planning">Pediatric LCP</a> <a href="/services/catastrophic-injury-planning">Catastrophic Injury</a> <a href="/contact">Contact</a></nav>',
    schemaType: "Service",
  },
  {
    path: "/locations",
    title: "Locations | KW Life Care Planning - Serving All 50 States",
    description:
      "KW Life Care Planning serves clients in all 50 states, Washington D.C., and U.S. territories with independent life care planning services.",
    innerHtml:
      '<h1>Locations - Serving All 50 States</h1><p>KW Life Care Planning serves clients nationwide.</p><nav><a href="/services">Services</a> <a href="/contact">Contact</a> <a href="/about">About</a></nav>',
    schemaType: "WebPage",
  },
  {
    path: "/resources/faq",
    title: "FAQ | KW Life Care Planning",
    description:
      "Frequently asked questions about life care plans, pediatric life care planning, medical cost projections, and expert witness testimony.",
    innerHtml:
      '<h1>Frequently Asked Questions</h1><p>Common questions about life care planning, plan updates, defense reviews, and working with KW Life Care Planning.</p><nav><a href="/services">Services</a> <a href="/contact">Contact</a> <a href="/about">About</a></nav>',
    schemaType: "WebPage",
  },
  {
    path: "/schedule-consultation",
    title: "Schedule a Consultation | KW Life Care Planning",
    description:
      "Schedule a consultation with KW Life Care Planning to discuss life care plans, medical cost projections, or expert witness services.",
    innerHtml:
      '<h1>Schedule a Consultation</h1><p>Contact KW Life Care Planning to discuss your case requirements.</p><nav><a href="/services">Services</a> <a href="/contact">Contact</a></nav>',
    schemaType: "WebPage",
  },
  {
    path: "/privacy",
    title: "Privacy Policy | KW Life Care Planning",
    description: "Privacy policy for the KW Life Care Planning website.",
    innerHtml:
      '<h1>Privacy Policy</h1><p>This privacy policy describes how KW Life Care Planning collects, uses, and protects information through this website.</p>',
    schemaType: "WebPage",
  },
  {
    path: "/terms",
    title: "Terms of Service | KW Life Care Planning",
    description: "Terms of service for the KW Life Care Planning website.",
    innerHtml:
      '<h1>Terms of Service</h1><p>Terms governing the use of the KW Life Care Planning website.</p>',
    schemaType: "WebPage",
  },
];

for (const page of corePages) {
  writePage(page.path, buildPage(page));
  counts.core++;
}

// --- Service pillar pages ---

for (const svc of serviceData) {
  const path = `/services/${svc.slug}`;
  writePage(
    path,
    buildPage({
      path,
      title: `${svc.name} | KW Life Care Planning`,
      description: `${svc.name} from KW Life Care Planning. Independent, evidence-based analysis for plaintiff and defense counsel nationwide.`,
      innerHtml: `<h1>${escapeHtml(svc.name)}</h1><p>KW Life Care Planning provides ${escapeHtml(svc.name.toLowerCase())} for plaintiff and defense counsel nationwide.</p><nav><a href="/services">All Services</a> <a href="/locations">Locations</a> <a href="/contact">Contact</a></nav>`,
      schemaType: "Service",
    })
  );
  counts.servicePillar++;
}

// --- Service transactional variants (cost / process / timeline) ---

for (const svc of serviceData) {
  for (const variant of ["cost", "process", "timeline"]) {
    const path = `/services/${svc.slug}/${variant}`;
    const variantTitle = variant.charAt(0).toUpperCase() + variant.slice(1);
    writePage(
      path,
      buildPage({
        path,
        title: `${svc.name} ${variantTitle} | KW Life Care Planning`,
        description: `${svc.name} ${variant} from KW Life Care Planning.`,
        innerHtml: `<h1>${escapeHtml(svc.name)} ${escapeHtml(variantTitle)}</h1><nav><a href="/services/${svc.slug}">About ${escapeHtml(svc.name)}</a> <a href="/contact">Contact</a></nav>`,
        schemaType: "Service",
      })
    );
    counts.serviceVariant++;
  }
}

// --- State pages ---

for (const state of stateData) {
  const path = `/locations/${state.slug}`;
  writePage(
    path,
    buildPage({
      path,
      title: `Life Care Planning in ${state.name} | KW Life Care Planning`,
      description: `KW Life Care Planning provides life care plans, medical cost projections, and expert witness services in ${state.name}.`,
      innerHtml: `<h1>Life Care Planning in ${escapeHtml(state.name)}</h1><p>KW Life Care Planning provides independent, evidence-based life care plans and medical cost projections for cases in ${escapeHtml(state.name)}.</p><nav><a href="/services">Services</a> <a href="/locations">All Locations</a> <a href="/contact">Contact</a></nav>`,
      schemaType: "LocalBusiness",
    })
  );
  counts.state++;
}

// --- City pages ---

for (const state of stateData) {
  const cities = cityDataByState[state.slug];
  if (!cities) continue;
  for (const city of cities) {
    const path = `/locations/${state.slug}/${city.slug}`;
    writePage(
      path,
      buildPage({
        path,
        title: `Life Care Planning in ${city.name}, ${state.name} | KW Life Care Planning`,
        description: `KW Life Care Planning serves ${city.name}, ${state.name} with life care plans and medical cost projections.`,
        innerHtml: `<h1>Life Care Planning in ${escapeHtml(city.name)}, ${escapeHtml(state.name)}</h1><p>KW Life Care Planning serves ${escapeHtml(city.name)}, ${escapeHtml(state.name)} with life care plans and medical cost projections.</p><nav><a href="/locations/${state.slug}">Back to ${escapeHtml(state.name)}</a> <a href="/services">Services</a> <a href="/contact">Contact</a></nav>`,
        schemaType: "LocalBusiness",
      })
    );
    counts.city++;
  }
}

// --- Service x State pages ---

for (const svc of serviceData) {
  for (const state of stateData) {
    const path = `/services/${svc.slug}/${state.slug}`;
    writePage(
      path,
      buildPage({
        path,
        title: `${svc.name} in ${state.name} | KW Life Care Planning`,
        description: `KW Life Care Planning provides ${svc.name.toLowerCase()} for cases in ${state.name}.`,
        innerHtml: `<h1>${escapeHtml(svc.name)} in ${escapeHtml(state.name)}</h1><p>KW Life Care Planning provides ${escapeHtml(svc.name.toLowerCase())} for cases in ${escapeHtml(state.name)}.</p><nav><a href="/services/${svc.slug}">About ${escapeHtml(svc.name)}</a> <a href="/locations/${state.slug}">${escapeHtml(state.name)}</a> <a href="/contact">Contact</a></nav>`,
        schemaType: "Service",
      })
    );
    counts.serviceState++;
  }
}

// --- Team profiles ---

for (const t of teamData) {
  const path = `/team/${t.slug}`;
  writePage(
    path,
    buildPage({
      path,
      title: `${t.name} | KW Life Care Planning`,
      description: `${t.name} - KW Life Care Planning team profile.`,
      innerHtml: `<h1>${escapeHtml(t.name)}</h1><nav><a href="/team">All Team</a> <a href="/contact">Contact</a></nav>`,
      schemaType: "WebPage",
    })
  );
  counts.team++;
}

const total =
  counts.core +
  counts.servicePillar +
  counts.serviceVariant +
  counts.state +
  counts.city +
  counts.serviceState +
  counts.team;

console.log("Pre-rendering KW Life Care Planning pages...");
console.log(`  Core pages: ${counts.core}`);
console.log(`  Service pillar pages: ${counts.servicePillar}`);
console.log(`  Service variant pages: ${counts.serviceVariant}`);
console.log(`  State pages: ${counts.state}`);
console.log(`  City pages: ${counts.city}`);
console.log(`  Service x State pages: ${counts.serviceState}`);
console.log(`  Team profile pages: ${counts.team}`);
console.log(`  Total: ${total} pages pre-rendered`);
