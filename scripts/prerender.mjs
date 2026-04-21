/**
 * KWVRS Pre-render Script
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
const BASE_URL = "https://kwvrs.com";
const COMPANY = "Kincaid Wolstein Vocational and Rehabilitation Services";

// ---------------------------------------------------------------------------
// 1. Read the built dist/index.html as the template
// ---------------------------------------------------------------------------
const template = readFileSync(join(DIST, "index.html"), "utf-8");

// ---------------------------------------------------------------------------
// 2. Extract data from TypeScript source files using regex
// ---------------------------------------------------------------------------

function extractPairs(content, slugPattern, namePattern) {
  const slugs = [...content.matchAll(slugPattern)].map((m) => m[1]);
  const names = [...content.matchAll(namePattern)].map((m) => m[1]);
  return slugs.map((slug, i) => ({ slug, name: names[i] || slug }));
}

// States
const statesContent = readFileSync(join(SRC_DATA, "states.ts"), "utf-8");
const stateData = extractPairs(
  statesContent,
  /slug:\s*"([^"]+)"/g,
  /\bname:\s*"([^"]+)"/g
);

// Services
const servicesContent = readFileSync(join(SRC_DATA, "services.ts"), "utf-8");
const serviceData = extractPairs(
  servicesContent,
  /slug:\s*"([^"]+)"/g,
  /\bname:\s*"([^"]+)"/g
);

// Knowledge guides
const knowledgeContent = readFileSync(join(SRC_DATA, "knowledge.ts"), "utf-8");
const guideData = extractPairs(
  knowledgeContent,
  /slug:\s*"([^"]+)"/g,
  /title:\s*"([^"]+)"/g
);

// Insight posts
const insightsContent = readFileSync(join(SRC_DATA, "insights.ts"), "utf-8");
const postData = extractPairs(
  insightsContent,
  /slug:\s*"([^"]+)"/g,
  /title:\s*"([^"]+)"/g
);

// Cities - one file per state
const cityFiles = readdirSync(join(SRC_DATA, "cities")).filter(
  (f) => f.endsWith(".ts") && f !== "index.ts"
);

const cityDataByState = {};
for (const file of cityFiles) {
  const content = readFileSync(join(SRC_DATA, "cities", file), "utf-8");
  const stateSlug = file.replace(".ts", "");
  const citySlugs = [...content.matchAll(/slug:\s*"([^"]+)"/g)].map(
    (m) => m[1]
  );
  const cityNames = [...content.matchAll(/\bname:\s*"([^"]+)"/g)].map(
    (m) => m[1]
  );
  cityDataByState[stateSlug] = citySlugs.map((slug, i) => ({
    slug,
    name: cityNames[i] || slug,
  }));
}

// Build a lookup for state slug -> state name
const stateNameMap = {};
for (const s of stateData) {
  stateNameMap[s.slug] = s.name;
}

// ---------------------------------------------------------------------------
// 3. Helper: generate a modified index.html for a given route
// ---------------------------------------------------------------------------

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

  // Schema.org JSON-LD
  let jsonLd;
  if (schemaType === "WebSite") {
    jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: COMPANY,
      url: BASE_URL,
      description: description,
    });
  } else if (schemaType === "LocalBusiness") {
    jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: COMPANY,
      url: url,
      description: description,
      areaServed: { "@type": "Country", name: "United States" },
    });
  } else if (schemaType === "Service") {
    jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      name: title.replace(" | KWVRS", ""),
      provider: { "@type": "Organization", name: COMPANY, url: BASE_URL },
      url: url,
      description: description,
    });
  } else if (schemaType === "Article") {
    jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: title.replace(" | KWVRS", ""),
      publisher: { "@type": "Organization", name: COMPANY, url: BASE_URL },
      url: url,
      description: description,
    });
  } else {
    jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: title,
      url: url,
      description: description,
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
    <meta property="og:site_name" content="KWVRS" />
    <script type="application/ld+json">${jsonLd}</script>`;

  let html = template;

  // Replace title
  html = html.replace(
    /<title>[^<]*<\/title>/,
    `<title>${safeTitle}</title>`
  );

  // Insert meta tags after the <title> tag
  html = html.replace(
    /(<title>[^<]*<\/title>)/,
    `$1${metaTags}`
  );

  // Replace <div id="root"></div> with content
  html = html.replace(
    /<div id="root"><\/div>/,
    `<div id="root">${innerHtml}</div>`
  );

  return html;
}

function writePage(routePath, html) {
  let filePath;
  if (routePath === "/") {
    filePath = join(DIST, "index.html");
  } else {
    filePath = join(DIST, routePath, "index.html");
  }
  mkdirSync(dirname(filePath), { recursive: true });
  writeFileSync(filePath, html, "utf-8");
}

// ---------------------------------------------------------------------------
// 4. Generate all pages
// ---------------------------------------------------------------------------

const counts = {
  core: 0,
  servicePillar: 0,
  knowledge: 0,
  insights: 0,
  state: 0,
  city: 0,
  serviceState: 0,
};

// --- Core pages ---

const corePages = [
  {
    path: "/",
    title: "KWVRS - Vocational & Rehabilitation Experts | Nationwide Services",
    description:
      "Kincaid Wolstein Vocational and Rehabilitation Services provides vocational expert evaluations, life care planning, forensic economics, and expert witness testimony nationwide.",
    innerHtml:
      '<h1>Vocational and Rehabilitation Experts - Nationwide Services</h1><p>Kincaid Wolstein Vocational and Rehabilitation Services provides independent vocational evaluations, life care planning, forensic economic analysis, and expert witness testimony for attorneys across the United States.</p><nav><a href="/services">Services</a> <a href="/locations">Locations</a> <a href="/about">About</a> <a href="/contact">Contact</a></nav>',
    schemaType: "WebSite",
  },
  {
    path: "/about",
    title: "About KWVRS - Vocational & Rehabilitation Experts",
    description:
      "Learn about Kincaid Wolstein Vocational and Rehabilitation Services - our mission, approach, and commitment to objective, evidence-based vocational and rehabilitation consulting.",
    innerHtml:
      '<h1>About KWVRS</h1><p>Kincaid Wolstein Vocational and Rehabilitation Services is a nationwide consulting firm providing objective vocational evaluations, life care planning, forensic economics, and expert witness testimony.</p><nav><a href="/team">Our Team</a> <a href="/services">Services</a> <a href="/contact">Contact</a></nav>',
    schemaType: "LocalBusiness",
  },
  {
    path: "/team",
    title: "Our Team | KWVRS",
    description:
      "Meet the professionals at Kincaid Wolstein Vocational and Rehabilitation Services - credentialed vocational experts, life care planners, and forensic economists.",
    innerHtml:
      '<h1>Our Team</h1><p>The KWVRS team brings together credentialed vocational experts, life care planners, and forensic economists serving attorneys nationwide.</p><nav><a href="/about">About</a> <a href="/services">Services</a> <a href="/contact">Contact</a></nav>',
    schemaType: "WebPage",
  },
  {
    path: "/contact",
    title: "Contact Us | KWVRS",
    description:
      "Contact Kincaid Wolstein Vocational and Rehabilitation Services for vocational expert evaluations, life care plans, and forensic economic analysis.",
    innerHtml:
      '<h1>Contact KWVRS</h1><p>Reach out to Kincaid Wolstein Vocational and Rehabilitation Services to discuss your case or schedule a consultation.</p><nav><a href="/services">Services</a> <a href="/locations">Locations</a> <a href="/about">About</a></nav>',
    schemaType: "LocalBusiness",
  },
  {
    path: "/services",
    title: "Expert Services | KWVRS",
    description:
      "KWVRS provides vocational expert evaluations, life care planning, forensic economics, loss of household services analysis, matrimonial assessments, standard of care reviews, and expert witness testimony.",
    innerHtml:
      '<h1>Expert Services</h1><p>Kincaid Wolstein Vocational and Rehabilitation Services offers a full range of forensic vocational and rehabilitation consulting services for litigation support.</p><nav><a href="/services/vocational-expert">Vocational Expert</a> <a href="/services/life-care-planning">Life Care Planning</a> <a href="/services/forensic-economics">Forensic Economics</a> <a href="/contact">Contact</a></nav>',
    schemaType: "Service",
  },
  {
    path: "/locations",
    title: "Locations | KWVRS - Serving All 50 States",
    description:
      "KWVRS provides vocational expert services, life care planning, and forensic economics in all 50 states, Washington D.C., and U.S. territories.",
    innerHtml:
      '<h1>Locations - Serving All 50 States</h1><p>Kincaid Wolstein Vocational and Rehabilitation Services provides expert services nationwide. Select a state to learn more about our services in your area.</p><nav><a href="/services">Services</a> <a href="/contact">Contact</a> <a href="/about">About</a></nav>',
    schemaType: "WebPage",
  },
  {
    path: "/resources/faq",
    title: "FAQ | KWVRS",
    description:
      "Frequently asked questions about vocational expert evaluations, life care planning, forensic economics, and expert witness testimony from KWVRS.",
    innerHtml:
      '<h1>Frequently Asked Questions</h1><p>Find answers to common questions about vocational rehabilitation evaluations, life care planning, forensic economics, and working with KWVRS.</p><nav><a href="/services">Services</a> <a href="/contact">Contact</a> <a href="/about">About</a></nav>',
    schemaType: "WebPage",
  },
];

for (const page of corePages) {
  writePage(page.path, buildPage(page));
  counts.core++;
}

// --- Phase 2 pages ---

const phase2Pages = [
  {
    path: "/knowledge",
    title: "Knowledge Center | KWVRS",
    description:
      "In-depth guides on vocational rehabilitation, life care planning, forensic economics, and expert witness testimony from Kincaid Wolstein Vocational and Rehabilitation Services.",
    innerHtml:
      '<h1>Knowledge Center</h1><p>Explore in-depth guides on vocational rehabilitation, life care planning, forensic economics, and expert witness testimony.</p><nav><a href="/services">Services</a> <a href="/insights">Insights</a> <a href="/contact">Contact</a></nav>',
    schemaType: "WebPage",
  },
  {
    path: "/insights",
    title: "Insights | KWVRS",
    description:
      "Articles and analysis on vocational rehabilitation, forensic economics, life care planning, and litigation from the KWVRS team.",
    innerHtml:
      '<h1>Insights</h1><p>Articles and analysis on vocational rehabilitation, forensic economics, life care planning, and litigation topics.</p><nav><a href="/knowledge">Knowledge Center</a> <a href="/services">Services</a> <a href="/contact">Contact</a></nav>',
    schemaType: "WebPage",
  },
  {
    path: "/case-studies",
    title: "Case Studies | KWVRS",
    description:
      "Case studies demonstrating how KWVRS vocational experts, life care planners, and forensic economists have supported litigation outcomes.",
    innerHtml:
      '<h1>Case Studies</h1><p>Examples of how Kincaid Wolstein Vocational and Rehabilitation Services has provided expert analysis in vocational, economic, and life care planning matters.</p><nav><a href="/services">Services</a> <a href="/contact">Contact</a></nav>',
    schemaType: "WebPage",
  },
  {
    path: "/schedule-consultation",
    title: "Schedule a Consultation | KWVRS",
    description:
      "Schedule a consultation with Kincaid Wolstein Vocational and Rehabilitation Services to discuss vocational evaluations, life care plans, or forensic economic analysis for your case.",
    innerHtml:
      '<h1>Schedule a Consultation</h1><p>Contact Kincaid Wolstein Vocational and Rehabilitation Services to discuss your case requirements and schedule an expert consultation.</p><nav><a href="/services">Services</a> <a href="/contact">Contact</a></nav>',
    schemaType: "WebPage",
  },
  {
    path: "/privacy",
    title: "Privacy Policy | KWVRS",
    description:
      "Privacy policy for the Kincaid Wolstein Vocational and Rehabilitation Services website.",
    innerHtml:
      '<h1>Privacy Policy</h1><p>This privacy policy describes how Kincaid Wolstein Vocational and Rehabilitation Services collects, uses, and protects information through our website.</p>',
    schemaType: "WebPage",
  },
  {
    path: "/terms",
    title: "Terms of Service | KWVRS",
    description:
      "Terms of service for the Kincaid Wolstein Vocational and Rehabilitation Services website.",
    innerHtml:
      '<h1>Terms of Service</h1><p>Terms governing the use of the Kincaid Wolstein Vocational and Rehabilitation Services website.</p>',
    schemaType: "WebPage",
  },
];

for (const page of phase2Pages) {
  writePage(page.path, buildPage(page));
  counts.core++;
}

// --- Knowledge guide pages ---

for (const guide of guideData) {
  const path = `/knowledge/${guide.slug}`;
  writePage(
    path,
    buildPage({
      path,
      title: `${guide.name} | KWVRS`,
      description: `${guide.name} - an in-depth guide from Kincaid Wolstein Vocational and Rehabilitation Services covering key concepts, methodology, and practical considerations.`,
      innerHtml: `<h1>${escapeHtml(guide.name)}</h1><p>An in-depth guide from Kincaid Wolstein Vocational and Rehabilitation Services.</p><nav><a href="/knowledge">Knowledge Center</a> <a href="/services">Services</a> <a href="/contact">Contact</a></nav>`,
      schemaType: "Article",
    })
  );
  counts.knowledge++;
}

// --- Insight post pages ---

for (const post of postData) {
  const path = `/insights/${post.slug}`;
  writePage(
    path,
    buildPage({
      path,
      title: `${post.name} | KWVRS`,
      description: `${post.name} - analysis and insights from Kincaid Wolstein Vocational and Rehabilitation Services.`,
      innerHtml: `<h1>${escapeHtml(post.name)}</h1><p>Analysis and insights from Kincaid Wolstein Vocational and Rehabilitation Services.</p><nav><a href="/insights">All Insights</a> <a href="/services">Services</a> <a href="/contact">Contact</a></nav>`,
      schemaType: "Article",
    })
  );
  counts.insights++;
}

// --- Service pillar pages ---

for (const svc of serviceData) {
  const path = `/services/${svc.slug}`;
  writePage(
    path,
    buildPage({
      path,
      title: `${svc.name} | KWVRS`,
      description: `${svc.name} from Kincaid Wolstein Vocational and Rehabilitation Services. Independent, evidence-based analysis for attorneys nationwide.`,
      innerHtml: `<h1>${escapeHtml(svc.name)}</h1><p>Kincaid Wolstein Vocational and Rehabilitation Services provides ${escapeHtml(svc.name.toLowerCase())} for litigation support nationwide.</p><nav><a href="/services">All Services</a> <a href="/locations">Locations</a> <a href="/contact">Contact</a></nav>`,
      schemaType: "Service",
    })
  );
  counts.servicePillar++;
}

// --- State pages ---

for (const state of stateData) {
  const path = `/locations/${state.slug}`;
  writePage(
    path,
    buildPage({
      path,
      title: `Vocational & Rehabilitation Experts in ${state.name} | KWVRS`,
      description: `KWVRS provides vocational expert services, life care planning, and forensic economics in ${state.name}. Contact us for independent evaluations and expert testimony.`,
      innerHtml: `<h1>Vocational and Rehabilitation Experts in ${escapeHtml(state.name)}</h1><p>KWVRS provides vocational expert services, life care planning, and forensic economics in ${escapeHtml(state.name)}.</p><nav><a href="/services">Services</a> <a href="/locations">All Locations</a> <a href="/contact">Contact</a></nav>`,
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
        title: `Vocational & Rehabilitation Experts in ${city.name}, ${state.name} | KWVRS`,
        description: `KWVRS serves ${city.name}, ${state.name} with vocational evaluations, life care planning, and forensic economic analysis.`,
        innerHtml: `<h1>Vocational and Rehabilitation Experts in ${escapeHtml(city.name)}, ${escapeHtml(state.name)}</h1><p>KWVRS serves ${escapeHtml(city.name)}, ${escapeHtml(state.name)} with vocational evaluations, life care planning, and forensic economic analysis.</p><nav><a href="/locations/${state.slug}">Back to ${escapeHtml(state.name)}</a> <a href="/services">Services</a> <a href="/contact">Contact</a></nav>`,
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
        title: `${svc.name} in ${state.name} | KWVRS`,
        description: `KWVRS provides ${svc.name.toLowerCase()} for cases in ${state.name}. Contact us for a consultation.`,
        innerHtml: `<h1>${escapeHtml(svc.name)} in ${escapeHtml(state.name)}</h1><p>KWVRS provides ${escapeHtml(svc.name.toLowerCase())} for cases in ${escapeHtml(state.name)}. Contact us for a consultation.</p><nav><a href="/services/${svc.slug}">About ${escapeHtml(svc.name)}</a> <a href="/locations/${state.slug}">${escapeHtml(state.name)}</a> <a href="/contact">Contact</a></nav>`,
        schemaType: "Service",
      })
    );
    counts.serviceState++;
  }
}

// ---------------------------------------------------------------------------
// 4b. New landing page types
// ---------------------------------------------------------------------------

const caseTypeData = extractPairs(readFileSync(join(SRC_DATA, "caseTypes.ts"), "utf-8"), /slug:\s*"([^"]+)"/g, /\bname:\s*"([^"]+)"/g);
const credentialData = extractPairs(readFileSync(join(SRC_DATA, "credentials.ts"), "utf-8"), /slug:\s*"([^"]+)"/g, /\bname:\s*"([^"]+)"/g);
const methodData = extractPairs(readFileSync(join(SRC_DATA, "methods.ts"), "utf-8"), /slug:\s*"([^"]+)"/g, /\bname:\s*"([^"]+)"/g);
const teamData = extractPairs(readFileSync(join(SRC_DATA, "team.ts"), "utf-8"), /slug:\s*"([^"]+)"/g, /\bname:\s*"([^"]+)"/g);

const newHubPages = [
  { path: "/case-types", title: "Case Types | KWVRS", description: "Case types KWVRS experts support across litigation.", innerHtml: "<h1>Case Types</h1>", schemaType: "WebPage" },
  { path: "/credentials", title: "Credentials | KWVRS", description: "Professional credentials held by KWVRS experts.", innerHtml: "<h1>Credentials</h1>", schemaType: "WebPage" },
  { path: "/guides", title: "Guides | KWVRS", description: "In-depth guides on vocational, economic, and life care planning topics.", innerHtml: "<h1>Guides</h1>", schemaType: "WebPage" },
  { path: "/compare", title: "Comparisons | KWVRS", description: "Side-by-side comparisons of expert disciplines, credentials, and methods.", innerHtml: "<h1>Comparisons</h1>", schemaType: "WebPage" },
  { path: "/methods", title: "Methods | KWVRS", description: "Methodologies KWVRS experts use in forensic analysis.", innerHtml: "<h1>Methods</h1>", schemaType: "WebPage" },
  { path: "/jurisdictions", title: "Jurisdictions | KWVRS", description: "State and federal jurisdictions where KWVRS experts practice.", innerHtml: "<h1>Jurisdictions</h1>", schemaType: "WebPage" },
  { path: "/attorneys", title: "Attorneys | KWVRS", description: "Stage-by-stage guidance for attorneys retaining expert witnesses.", innerHtml: "<h1>Attorneys</h1>", schemaType: "WebPage" },
];
for (const p of newHubPages) { writePage(p.path, buildPage(p)); counts.core++; }

// Case type hubs + case type × state
let caseTypeStatePages = 0;
for (const c of caseTypeData) {
  writePage(`/case-types/${c.slug}`, buildPage({
    path: `/case-types/${c.slug}`,
    title: `${c.name} Expert Services | KWVRS`,
    description: `Vocational, life care planning, and forensic economic services for ${c.name.toLowerCase()} cases.`,
    innerHtml: `<h1>${escapeHtml(c.name)}</h1>`,
    schemaType: "Service",
  }));
  counts.core++;
  for (const s of stateData) {
    writePage(`/case-types/${c.slug}/${s.slug}`, buildPage({
      path: `/case-types/${c.slug}/${s.slug}`,
      title: `${c.name} Experts in ${s.name} | KWVRS`,
      description: `${c.name} expert services in ${s.name}.`,
      innerHtml: `<h1>${escapeHtml(c.name)} in ${escapeHtml(s.name)}</h1>`,
      schemaType: "LocalBusiness",
    }));
    caseTypeStatePages++;
  }
}

// Credential hubs + credential × state
let credentialStatePages = 0;
for (const c of credentialData) {
  writePage(`/credentials/${c.slug}`, buildPage({
    path: `/credentials/${c.slug}`,
    title: `${c.name} | KWVRS`,
    description: `${c.name} - scope, requirements, and KWVRS experts holding this credential.`,
    innerHtml: `<h1>${escapeHtml(c.name)}</h1>`,
    schemaType: "Article",
  }));
  counts.core++;
  for (const s of stateData) {
    writePage(`/credentials/${c.slug}/${s.slug}`, buildPage({
      path: `/credentials/${c.slug}/${s.slug}`,
      title: `${c.name} in ${s.name} | KWVRS`,
      description: `${c.name} licensing and reciprocity in ${s.name}.`,
      innerHtml: `<h1>${escapeHtml(c.name)} in ${escapeHtml(s.name)}</h1>`,
      schemaType: "LocalBusiness",
    }));
    credentialStatePages++;
  }
}

// Methods
for (const m of methodData) {
  writePage(`/methods/${m.slug}`, buildPage({
    path: `/methods/${m.slug}`,
    title: `${m.name} | KWVRS`,
    description: `${m.name} methodology explained.`,
    innerHtml: `<h1>${escapeHtml(m.name)}</h1>`,
    schemaType: "Article",
  }));
  counts.core++;
}

// Team profiles
for (const t of teamData) {
  writePage(`/team/${t.slug}`, buildPage({
    path: `/team/${t.slug}`,
    title: `${t.name} | KWVRS`,
    description: `${t.name} - KWVRS expert profile.`,
    innerHtml: `<h1>${escapeHtml(t.name)}</h1>`,
    schemaType: "WebPage",
  }));
  counts.core++;
}

// Service transactional + service × case type
let serviceVariantPages = 0;
let serviceCaseTypePages = 0;
for (const s of serviceData) {
  for (const variant of ["cost", "process", "timeline"]) {
    writePage(`/services/${s.slug}/${variant}`, buildPage({
      path: `/services/${s.slug}/${variant}`,
      title: `${s.name} ${variant.charAt(0).toUpperCase() + variant.slice(1)} | KWVRS`,
      description: `${s.name} ${variant} details.`,
      innerHtml: `<h1>${escapeHtml(s.name)} ${variant}</h1>`,
      schemaType: "Service",
    }));
    serviceVariantPages++;
  }
  for (const c of caseTypeData) {
    writePage(`/services/${s.slug}/case/${c.slug}`, buildPage({
      path: `/services/${s.slug}/case/${c.slug}`,
      title: `${s.name} for ${c.name} | KWVRS`,
      description: `${s.name} applied to ${c.name.toLowerCase()} cases.`,
      innerHtml: `<h1>${escapeHtml(s.name)} for ${escapeHtml(c.name)}</h1>`,
      schemaType: "Service",
    }));
    serviceCaseTypePages++;
  }
}

// Attorney journey stages × case types
let journeyPages = 0;
for (const stage of ["considering", "retaining", "preparing-deposition", "trial"]) {
  for (const c of caseTypeData) {
    writePage(`/attorneys/${stage}/${c.slug}`, buildPage({
      path: `/attorneys/${stage}/${c.slug}`,
      title: `${stage.replace("-", " ")} - ${c.name} | KWVRS`,
      description: `Attorney guidance for ${stage.replace("-", " ")} in ${c.name.toLowerCase()} cases.`,
      innerHtml: `<h1>${escapeHtml(c.name)}: ${stage}</h1>`,
      schemaType: "Article",
    }));
    journeyPages++;
  }
}

// ---------------------------------------------------------------------------
// 5. Report
// ---------------------------------------------------------------------------

const total =
  counts.core +
  counts.servicePillar +
  counts.knowledge +
  counts.insights +
  counts.state +
  counts.city +
  counts.serviceState +
  caseTypeStatePages +
  credentialStatePages +
  serviceVariantPages +
  serviceCaseTypePages +
  journeyPages;

console.log("Pre-rendering KWVRS pages...");
console.log(`  Core pages: ${counts.core}`);
console.log(`  Service pillar pages: ${counts.servicePillar}`);
console.log(`  Knowledge guides: ${counts.knowledge}`);
console.log(`  Insight posts: ${counts.insights}`);
console.log(`  State pages: ${counts.state}`);
console.log(`  City pages: ${counts.city}`);
console.log(`  Service x State pages: ${counts.serviceState}`);
console.log(`  Case-type x State pages: ${caseTypeStatePages}`);
console.log(`  Credential x State pages: ${credentialStatePages}`);
console.log(`  Service variant pages: ${serviceVariantPages}`);
console.log(`  Service x Case-type pages: ${serviceCaseTypePages}`);
console.log(`  Attorney journey pages: ${journeyPages}`);
console.log(`  Total: ${total} pages pre-rendered`);
