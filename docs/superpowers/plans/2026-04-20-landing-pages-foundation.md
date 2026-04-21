# Landing Pages — Foundation Plan (Phase 0)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship the schema foundation, typed data scaffolds, shared components, 11 page templates, 7 top-level hubs, router wiring, and prerender/sitemap updates so Phase 1 content can be authored on stable rails.

**Architecture:** Additive changes to the existing Vite + React 19 + TypeScript + Tailwind 4 SPA. All new page types render from typed data files. JSON-LD is emitted as a single linked `@graph` with stable `@id` anchors across the site. Hubs auto-list children from data. Prerender and sitemap read the same data so they can never drift.

**Tech Stack:** React 19, TypeScript, react-router-dom v7, Tailwind 4, vitest (added), Node 20 prerender script.

**Scope boundary:** This plan ships empty-but-complete framework. No content authoring. Content for Phase 1 (56 pages) is its own plan.

---

## File structure

### New files

```
public/
  indexnow-key.txt                             # IndexNow key (GUID)
src/
  data/
    types.ts                                   # Source, Faq shared types
    caseTypes.ts                               # 12 entries, scaffolded
    credentials.ts                             # 12 entries, scaffolded
    methods.ts                                 # 10 entries, scaffolded
  lib/
    schema.ts                                  # MODIFIED — add @id, graphSchema, personSchema, etc.
    schema.test.ts                             # NEW — vitest unit tests
  components/
    AuthorByline.tsx
    Breadcrumbs.tsx
    FAQBlock.tsx
    RelatedContent.tsx
    SourcesBlock.tsx
    TOCSidebar.tsx
  pages/
    templates/
      PillarGuide.tsx
      Comparison.tsx
      CaseTypeHub.tsx
      CaseTypeState.tsx
      ServiceCaseType.tsx
      CredentialHub.tsx
      CredentialState.tsx
      ExpertProfile.tsx
      JourneyStage.tsx
      ServiceTransactional.tsx
      MethodologyExplainer.tsx
    hubs/
      CaseTypesHubPage.tsx
      CredentialsHubPage.tsx
      GuidesHubPage.tsx
      ComparisonsHubPage.tsx
      MethodsHubPage.tsx
      JurisdictionsHubPage.tsx
      AttorneysHubPage.tsx
scripts/
  generate-sitemap.mjs                         # NEW — data-driven sitemap
```

### Modified files

```
public/robots.txt
index.html
src/App.tsx                                    # new routes
src/types/index.ts                             # new exported types
src/data/services.ts                           # cost/process/timeline fields
src/data/team.ts                               # education/publications/fullBio
src/lib/schema.ts                              # @id + new builders
scripts/prerender.mjs                          # render new routes
package.json                                   # vitest
```

---

## Section A — SEO P0 quick wins

### Task A1: Add vitest for unit tests

**Files:**
- Modify: `package.json`
- Create: `vitest.config.ts`

- [ ] **Step 1: Install vitest**

```bash
cd "/Users/chrisskerritt/Documents/New project/KWVRS"
npm install --save-dev vitest @vitest/ui
```

- [ ] **Step 2: Create `vitest.config.ts`**

```ts
import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  test: { environment: "node", globals: true },
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
});
```

- [ ] **Step 3: Add test scripts to `package.json`**

Edit the `"scripts"` block to include:

```json
"test": "vitest run",
"test:watch": "vitest"
```

- [ ] **Step 4: Verify**

```bash
npx vitest run
```

Expected: "No test files found" (no tests yet — expected).

- [ ] **Step 5: Commit**

```bash
git add package.json package-lock.json vitest.config.ts
git commit -m "chore: add vitest for unit tests"
```

---

### Task A2: Update `robots.txt` with explicit AI-bot allows + IndexNow reference

**Files:**
- Modify: `public/robots.txt`

- [ ] **Step 1: Replace file contents**

```
# KWVRS robots.txt
# Explicit per-agent policy. AI training, search grounding, and
# live-fetch bots are all allowed.

User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: Amazonbot
Allow: /

User-agent: CCBot
Allow: /

User-agent: Bytespider
Allow: /

User-agent: FacebookExternalHit
Allow: /

Sitemap: https://kwvrs.com/sitemap.xml
```

- [ ] **Step 2: Commit**

```bash
git add public/robots.txt
git commit -m "feat(seo): add explicit AI-bot allow policy to robots.txt"
```

---

### Task A3: Generate IndexNow key file

**Files:**
- Create: `public/indexnow-key.txt`

- [ ] **Step 1: Generate a GUID and write the key file**

```bash
cd "/Users/chrisskerritt/Documents/New project/KWVRS"
KEY=$(uuidgen | tr 'A-Z' 'a-z' | tr -d '-')
echo "$KEY" > public/indexnow-key.txt
echo "IndexNow key: $KEY"
echo "Rename public/indexnow-key.txt to public/${KEY}.txt"
```

Capture the emitted key — it's also the file name Bing expects at the root.

- [ ] **Step 2: Rename the file to `<key>.txt`**

```bash
KEY=$(cat public/indexnow-key.txt)
mv public/indexnow-key.txt public/${KEY}.txt
```

- [ ] **Step 3: Append `IndexNow-Key:` note to `robots.txt`**

Append to `public/robots.txt`:

```
# IndexNow key file: /<key>.txt
```

(Replace `<key>` with the actual key — add as a comment above the final `Sitemap:` line.)

- [ ] **Step 4: Commit**

```bash
git add "public/${KEY}.txt" public/robots.txt
git commit -m "feat(seo): add IndexNow key file"
```

---

### Task A4: Stub verification codes in `index.html`

**Files:**
- Modify: `index.html`

The real verification codes for Google Search Console and Bing Webmaster come from Chris. This task wires up the meta-tag structure so the codes can be swapped in without touching JSX.

- [ ] **Step 1: Replace the verification / analytics block**

Replace lines 22-33 of `index.html` with:

```html
<!-- Search console verifications — codes come from Chris -->
<meta name="google-site-verification" content="REPLACE_WITH_GOOGLE_CODE" />
<meta name="msvalidate.01" content="REPLACE_WITH_BING_CODE" />

<!-- Default OpenGraph (prerender overrides per-route) -->
<meta property="og:site_name" content="KWVRS" />
<meta property="og:type" content="website" />
<meta property="og:image" content="https://kwvrs.com/og-default.png" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:site" content="@kwvrs" />

<!-- Robots directives -->
<meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1" />

<title>KWVRS - Vocational &amp; Rehabilitation Experts</title>
```

Keep the GA4 `<script>` block but leave `G-XXXXXXXXXX` in place — Chris fills in live.

- [ ] **Step 2: Commit**

```bash
git add index.html
git commit -m "feat(seo): stub Bing + Google verifications, default OG + robots meta"
```

---

## Section B — Schema `@id` graph foundation

### Task B1: Rewrite `src/lib/schema.ts` with stable `@id` and graph helper

**Files:**
- Modify: `src/lib/schema.ts`
- Create: `src/lib/schema.test.ts`

- [ ] **Step 1: Write failing tests first**

Create `src/lib/schema.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import {
  ORG_ID,
  organizationSchema,
  personSchema,
  graphSchema,
} from "./schema";

describe("schema builders", () => {
  it("organizationSchema has stable @id", () => {
    const org = organizationSchema();
    expect(org["@id"]).toBe(ORG_ID);
    expect(org["@type"]).toBe("ProfessionalService");
  });

  it("personSchema references the Organization via @id", () => {
    const p = personSchema({
      slug: "daniel-wolstein",
      name: "Daniel Wolstein",
      jobTitle: "CEO",
      credentials: ["Ph.D.", "CRC"],
      specialties: ["Vocational Evaluation"],
      imageUrl: "/team/dan-wolstein.jpg",
      bio: "test bio",
    });
    expect(p["@id"]).toBe("https://kwvrs.com/team/daniel-wolstein#person");
    expect((p.worksFor as { "@id": string })["@id"]).toBe(ORG_ID);
    expect((p.hasCredential as unknown[]).length).toBe(2);
  });

  it("graphSchema wraps entities in @graph", () => {
    const g = graphSchema([organizationSchema()]);
    expect(g["@context"]).toBe("https://schema.org");
    expect(Array.isArray(g["@graph"])).toBe(true);
  });
});
```

- [ ] **Step 2: Run tests — verify they fail**

```bash
npx vitest run src/lib/schema.test.ts
```

Expected: fail on missing exports `ORG_ID`, `personSchema`, `graphSchema`.

- [ ] **Step 3: Rewrite `src/lib/schema.ts`**

Replace the entire file contents with:

```ts
export const ORG_NAME = "Kincaid Wolstein Vocational and Rehabilitation Services";
export const ORG_URL = "https://kwvrs.com";
export const ORG_PHONE = "+1-201-343-0700";
export const ORG_CITY = "Hackensack";
export const ORG_STATE = "NJ";
export const ORG_COUNTRY = "US";
export const ORG_LOGO = "https://kwvrs.com/kwvrs-logo.png";

export const ORG_ID = `${ORG_URL}/#org`;
export const WEBSITE_ID = `${ORG_URL}/#website`;

type JsonLd = Record<string, unknown>;

export function organizationSchema(): JsonLd {
  return {
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: ORG_NAME,
    url: ORG_URL,
    telephone: ORG_PHONE,
    logo: ORG_LOGO,
    image: ORG_LOGO,
    address: {
      "@type": "PostalAddress",
      addressLocality: ORG_CITY,
      addressRegion: ORG_STATE,
      addressCountry: ORG_COUNTRY,
    },
    areaServed: { "@type": "Country", name: "United States" },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: ORG_PHONE,
      contactType: "customer service",
      areaServed: "US",
      availableLanguage: "en",
    },
    sameAs: ["https://kweconomics.com"],
    knowsAbout: [
      "Vocational Expert Services",
      "Life Care Planning",
      "Forensic Economic Evaluations",
      "Expert Witness Testimony",
    ],
  };
}

export function websiteSchema(): JsonLd {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: ORG_URL,
    name: ORG_NAME,
    publisher: { "@id": ORG_ID },
  };
}

export function serviceSchema(args: {
  slug: string;
  name: string;
  description: string;
  areaServed?: JsonLd | string;
}): JsonLd {
  return {
    "@type": "Service",
    "@id": `${ORG_URL}/services/${args.slug}#service`,
    name: args.name,
    description: args.description,
    provider: { "@id": ORG_ID },
    areaServed: args.areaServed ?? { "@type": "Country", name: "United States" },
    url: `${ORG_URL}/services/${args.slug}`,
  };
}

export function localBusinessSchema(city?: string, state?: string): JsonLd {
  return {
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: ORG_NAME,
    url: ORG_URL,
    telephone: ORG_PHONE,
    address: {
      "@type": "PostalAddress",
      addressLocality: city ?? ORG_CITY,
      addressRegion: state ?? ORG_STATE,
      addressCountry: ORG_COUNTRY,
    },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]): JsonLd {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqPageSchema(faqs: { question: string; answer: string }[], pageUrl: string): JsonLd {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function articleSchema(args: {
  title: string;
  description: string;
  url: string;
  datePublished?: string;
  dateModified?: string;
  authorSlug?: string;
  image?: string;
}): JsonLd {
  return {
    "@type": "Article",
    "@id": `${args.url}#article`,
    headline: args.title,
    description: args.description,
    url: args.url,
    mainEntityOfPage: args.url,
    image: args.image ?? ORG_LOGO,
    ...(args.datePublished ? { datePublished: args.datePublished } : {}),
    ...(args.dateModified ? { dateModified: args.dateModified } : {}),
    author: args.authorSlug
      ? { "@id": `${ORG_URL}/team/${args.authorSlug}#person` }
      : { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}

export function blogPostingSchema(args: {
  title: string;
  description: string;
  url: string;
  datePublished?: string;
  dateModified?: string;
  authorSlug?: string;
  image?: string;
  wordCount?: number;
}): JsonLd {
  return {
    ...articleSchema(args),
    "@type": "BlogPosting",
    ...(args.wordCount ? { wordCount: args.wordCount } : {}),
  };
}

export function personSchema(args: {
  slug: string;
  name: string;
  jobTitle: string;
  credentials: string[];
  specialties: string[];
  imageUrl?: string;
  bio: string;
  sameAs?: string[];
}): JsonLd {
  return {
    "@type": "Person",
    "@id": `${ORG_URL}/team/${args.slug}#person`,
    name: args.name,
    jobTitle: args.jobTitle,
    description: args.bio,
    worksFor: { "@id": ORG_ID },
    hasCredential: args.credentials.map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c,
    })),
    knowsAbout: args.specialties,
    ...(args.imageUrl
      ? { image: args.imageUrl.startsWith("http") ? args.imageUrl : `${ORG_URL}${args.imageUrl}` }
      : {}),
    ...(args.sameAs && args.sameAs.length ? { sameAs: args.sameAs } : {}),
  };
}

export function credentialSchema(args: {
  slug: string;
  name: string;
  abbreviation: string;
  issuer: string;
  issuerUrl?: string;
  scope: string;
}): JsonLd {
  return {
    "@type": "EducationalOccupationalCredential",
    "@id": `${ORG_URL}/credentials/${args.slug}#credential`,
    name: args.name,
    alternateName: args.abbreviation,
    description: args.scope,
    credentialCategory: "Professional Certification",
    recognizedBy: {
      "@type": "Organization",
      name: args.issuer,
      ...(args.issuerUrl ? { url: args.issuerUrl } : {}),
    },
  };
}

export function howToSchema(args: {
  name: string;
  description: string;
  steps: string[];
}): JsonLd {
  return {
    "@type": "HowTo",
    name: args.name,
    description: args.description,
    step: args.steps.map((text, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      text,
    })),
  };
}

export function graphSchema(entities: JsonLd[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@graph": entities,
  };
}
```

- [ ] **Step 4: Run tests — verify they pass**

```bash
npx vitest run src/lib/schema.test.ts
```

Expected: 3 tests pass.

- [ ] **Step 5: Verify nothing broke in the site build**

```bash
npm run build
```

Expected: build succeeds, ~1,280 pages prerendered.

> **Note:** existing callers of `organizationSchema()`, `serviceSchema()`, etc. will need argument updates. Task B2 handles that.

- [ ] **Step 6: Commit**

```bash
git add src/lib/schema.ts src/lib/schema.test.ts
git commit -m "feat(schema): add @id graph, personSchema, graphSchema"
```

---

### Task B2: Update existing schema call sites to new signatures

**Files:**
- Modify: `src/pages/Home.tsx`, `src/pages/About.tsx`, `src/pages/Team.tsx`, `src/pages/Contact.tsx`, `src/pages/StateHub.tsx`, `src/pages/CityPage.tsx`, `src/pages/ServicePillar.tsx`, `src/pages/KnowledgeArticle.tsx`, `src/pages/InsightPost.tsx`, `src/pages/FAQ.tsx`

The `serviceSchema` signature changed from positional to an object. `faqPageSchema` now takes `pageUrl`. `articleSchema` and `blogPostingSchema` take objects.

- [ ] **Step 1: Patch `src/pages/ServicePillar.tsx`**

Find the `serviceSchema(service.name, service.description)` call and change to:

```tsx
<SchemaOrg data={serviceSchema({ slug: service.slug, name: service.name, description: service.description })} />
```

- [ ] **Step 2: Patch `src/pages/KnowledgeArticle.tsx`**

Find `articleSchema(guide.title, guide.description, ...)` and change to:

```tsx
<SchemaOrg data={articleSchema({
  title: guide.title,
  description: guide.description,
  url: `https://kwvrs.com/knowledge/${guide.slug}`,
})} />
```

- [ ] **Step 3: Patch `src/pages/InsightPost.tsx`**

Find `blogPostingSchema(post.title, post.excerpt, ...)` and change to:

```tsx
<SchemaOrg data={blogPostingSchema({
  title: post.title,
  description: post.excerpt,
  url: `https://kwvrs.com/insights/${post.slug}`,
  datePublished: post.publishedDate,
})} />
```

- [ ] **Step 4: Patch `src/pages/FAQ.tsx`**

In the inline FAQPage schema block at line ~80, replace with a call to the new signature:

```tsx
<SchemaOrg data={faqPageSchema(faqs, "https://kwvrs.com/resources/faq")} />
```

(Delete the inline literal object and import `faqPageSchema` if not already imported.)

- [ ] **Step 5: Build + verify**

```bash
npm run build
```

Expected: build succeeds, all ~1,280 pages render.

- [ ] **Step 6: Commit**

```bash
git add src/pages
git commit -m "refactor(schema): migrate call sites to new @id-aware signatures"
```

---

### Task B3: Emit `Person` schema on `/team`

**Files:**
- Modify: `src/pages/Team.tsx`

- [ ] **Step 1: Import `personSchema` + `graphSchema`**

At top of `Team.tsx`:

```tsx
import { organizationSchema, personSchema, graphSchema } from "@/lib/schema";
import { team } from "@/data/team";
```

- [ ] **Step 2: Replace the single `SchemaOrg` with a graph**

Find `<SchemaOrg data={organizationSchema()} />` and replace with:

```tsx
<SchemaOrg data={graphSchema([
  organizationSchema(),
  ...team.map((m) => personSchema({
    slug: m.slug,
    name: m.name,
    jobTitle: m.title,
    credentials: m.credentials,
    specialties: m.specialties,
    imageUrl: m.imageUrl,
    bio: m.bio,
  })),
])} />
```

- [ ] **Step 3: Verify build and Rich Results output**

```bash
npm run build
```

Then check `dist/team/index.html` for `"@type":"Person"` entries — should be ~33 (one per team member).

```bash
grep -c '"@type":"Person"' dist/team/index.html
```

Expected: ≥30.

- [ ] **Step 4: Commit**

```bash
git add src/pages/Team.tsx
git commit -m "feat(schema): emit Person entities for all team members on /team"
```

---

## Section C — Data file scaffolds

### Task C1: Create shared `types.ts`

**Files:**
- Create: `src/data/types.ts`

- [ ] **Step 1: Write file**

```ts
export type SourceType = "peer-reviewed" | "gov" | "case-law" | "org";

export interface Source {
  title: string;
  url: string;
  type: SourceType;
}

export interface Faq {
  question: string;
  answer: string;
}
```

- [ ] **Step 2: Commit**

```bash
git add src/data/types.ts
git commit -m "feat(data): add shared Source and Faq types"
```

---

### Task C2: Extend `Service` and `TeamMember` types

**Files:**
- Modify: `src/types/index.ts`

- [ ] **Step 1: Extend interfaces**

Edit `src/types/index.ts` — find `interface Service` and replace with:

```ts
export interface ServiceCost {
  range: string;
  drivers: string[];
  billingStructure: string;
}

export interface ServiceProcessStep {
  step: string;
  description: string;
}

export interface ServiceTimelinePhase {
  phase: string;
  duration: string;
}

export interface Service {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  keywords: string[];
  caseTypes: string[];
  relevantCredentials: string[];
  externalUrl?: string;
  cost?: ServiceCost;
  process?: ServiceProcessStep[];
  timeline?: ServiceTimelinePhase[];
}
```

Find `interface TeamMember` and replace with:

```ts
export interface TeamEducation {
  degree: string;
  institution: string;
  year?: number;
}

export interface TeamPublication {
  title: string;
  venue: string;
  url?: string;
  year: number;
}

export interface TeamMember {
  slug: string;
  name: string;
  title: string;
  credentials: string[];
  role: string;
  bio: string;
  specialties: string[];
  statesServed: string[];
  imageUrl?: string;
  education?: TeamEducation[];
  publications?: TeamPublication[];
  priorTestimony?: string;
  cvUrl?: string;
  fullBio?: string;
}
```

- [ ] **Step 2: Verify build**

```bash
npm run build
```

Expected: existing data files still type-check (optional fields are backward-compatible).

- [ ] **Step 3: Commit**

```bash
git add src/types/index.ts
git commit -m "feat(types): add optional cost/process/timeline to Service, education/publications/fullBio to TeamMember"
```

---

### Task C3: Create `caseTypes.ts` with 12 scaffolded entries

**Files:**
- Create: `src/data/caseTypes.ts`

- [ ] **Step 1: Write the type + 12 entries**

```ts
import type { Faq, Source } from "./types";

export type CaseTypeCategory =
  | "personal-injury"
  | "workers-comp"
  | "med-mal"
  | "matrimonial"
  | "employment"
  | "wrongful-death";

export interface CaseType {
  slug: string;
  name: string;
  category: CaseTypeCategory;
  summary: string;
  vocationalImpact: string;
  economicExposure: string;
  lifeCareImpact?: string;
  relevantServices: string[];
  relevantCredentials: string[];
  icdCodes?: string[];
  faqs: Faq[];
  sources: Source[];
}

const EMPTY: Omit<CaseType, "slug" | "name" | "category"> = {
  summary: "",
  vocationalImpact: "",
  economicExposure: "",
  relevantServices: [],
  relevantCredentials: [],
  faqs: [],
  sources: [],
};

export const caseTypes: CaseType[] = [
  { slug: "traumatic-brain-injury", name: "Traumatic Brain Injury", category: "personal-injury", ...EMPTY },
  { slug: "spinal-cord-injury", name: "Spinal Cord Injury", category: "personal-injury", ...EMPTY },
  { slug: "amputation", name: "Amputation", category: "personal-injury", ...EMPTY },
  { slug: "burn-injury", name: "Burn Injury", category: "personal-injury", ...EMPTY },
  { slug: "wrongful-death", name: "Wrongful Death", category: "wrongful-death", ...EMPTY },
  { slug: "medical-malpractice", name: "Medical Malpractice", category: "med-mal", ...EMPTY },
  { slug: "personal-injury", name: "Personal Injury", category: "personal-injury", ...EMPTY },
  { slug: "workers-compensation", name: "Workers' Compensation", category: "workers-comp", ...EMPTY },
  { slug: "long-term-disability", name: "Long Term Disability", category: "employment", ...EMPTY },
  { slug: "wrongful-termination", name: "Wrongful Termination", category: "employment", ...EMPTY },
  { slug: "matrimonial", name: "Matrimonial", category: "matrimonial", ...EMPTY },
  { slug: "motor-vehicle-accident", name: "Motor Vehicle Accident", category: "personal-injury", ...EMPTY },
];

export function getCaseType(slug: string): CaseType | undefined {
  return caseTypes.find((c) => c.slug === slug);
}
```

- [ ] **Step 2: Commit**

```bash
git add src/data/caseTypes.ts
git commit -m "feat(data): scaffold caseTypes.ts with 12 entries"
```

---

### Task C4: Create `credentials.ts` with 12 scaffolded entries

**Files:**
- Create: `src/data/credentials.ts`

- [ ] **Step 1: Write file**

```ts
import type { Faq, Source } from "./types";

export interface Credential {
  slug: string;
  name: string;
  abbreviation: string;
  issuer: string;
  issuerUrl?: string;
  scope: string;
  requirements: string[];
  daubertHistory: string;
  stateReciprocity: Record<string, "full" | "limited" | "none" | "na">;
  kwvrsExpertsSlugs: string[];
  faqs: Faq[];
  sources: Source[];
}

const EMPTY: Omit<Credential, "slug" | "name" | "abbreviation" | "issuer"> = {
  scope: "",
  requirements: [],
  daubertHistory: "",
  stateReciprocity: {},
  kwvrsExpertsSlugs: [],
  faqs: [],
  sources: [],
};

export const credentials: Credential[] = [
  { slug: "crc", name: "Certified Rehabilitation Counselor", abbreviation: "CRC", issuer: "Commission on Rehabilitation Counselor Certification", ...EMPTY },
  { slug: "clcp", name: "Certified Life Care Planner", abbreviation: "CLCP", issuer: "International Commission on Health Care Certification", ...EMPTY },
  { slug: "cve", name: "Certified Vocational Evaluator", abbreviation: "CVE", issuer: "Commission on Certification of Work Adjustment and Vocational Evaluation Specialists", ...EMPTY },
  { slug: "abve-d", name: "American Board of Vocational Experts Diplomate", abbreviation: "ABVE/D", issuer: "American Board of Vocational Experts", ...EMPTY },
  { slug: "abve-f", name: "American Board of Vocational Experts Fellow", abbreviation: "ABVE/F", issuer: "American Board of Vocational Experts", ...EMPTY },
  { slug: "lrc", name: "Licensed Rehabilitation Counselor", abbreviation: "LRC", issuer: "State Licensing Boards", ...EMPTY },
  { slug: "fve", name: "Fellow of Vocational Evaluation", abbreviation: "FVE", issuer: "Vocational Evaluation and Work Adjustment Association", ...EMPTY },
  { slug: "ipec", name: "International Psychometric Evaluation Certification", abbreviation: "IPEC", issuer: "International Association of Rehabilitation Professionals", ...EMPTY },
  { slug: "ceas", name: "Certified Ergonomic Assessment Specialist", abbreviation: "CEAS", issuer: "The Back School", ...EMPTY },
  { slug: "md", name: "Doctor of Medicine", abbreviation: "M.D.", issuer: "Accredited Medical Schools + State Boards", ...EMPTY },
  { slug: "phd", name: "Doctor of Philosophy", abbreviation: "Ph.D.", issuer: "Accredited Universities", ...EMPTY },
  { slug: "cprw", name: "Certified Professional Resume Writer", abbreviation: "CPRW", issuer: "Professional Association of Resume Writers", ...EMPTY },
];

export function getCredential(slug: string): Credential | undefined {
  return credentials.find((c) => c.slug === slug);
}
```

- [ ] **Step 2: Commit**

```bash
git add src/data/credentials.ts
git commit -m "feat(data): scaffold credentials.ts with 12 entries"
```

---

### Task C5: Create `methods.ts` with 10 scaffolded entries

**Files:**
- Create: `src/data/methods.ts`

- [ ] **Step 1: Write file**

```ts
import type { Faq, Source } from "./types";

export interface Methodology {
  slug: string;
  name: string;
  summary: string;
  whenUsed: string;
  steps: string[];
  dataSources: string[];
  limitations: string;
  daubertHistory: string;
  relevantServices: string[];
  faqs: Faq[];
  sources: Source[];
}

const EMPTY: Omit<Methodology, "slug" | "name"> = {
  summary: "",
  whenUsed: "",
  steps: [],
  dataSources: [],
  limitations: "",
  daubertHistory: "",
  relevantServices: [],
  faqs: [],
  sources: [],
};

export const methods: Methodology[] = [
  { slug: "transferable-skills-analysis", name: "Transferable Skills Analysis", ...EMPTY },
  { slug: "labor-market-survey", name: "Labor Market Survey", ...EMPTY },
  { slug: "worklife-expectancy", name: "Worklife Expectancy", ...EMPTY },
  { slug: "present-value-analysis", name: "Present Value Analysis", ...EMPTY },
  { slug: "hedonic-damages", name: "Hedonic Damages", ...EMPTY },
  { slug: "collateral-source", name: "Collateral Source Analysis", ...EMPTY },
  { slug: "dictionary-of-occupational-titles", name: "Dictionary of Occupational Titles", ...EMPTY },
  { slug: "onet-analysis", name: "O*NET Analysis", ...EMPTY },
  { slug: "life-care-plan-development", name: "Life Care Plan Development", ...EMPTY },
  { slug: "functional-capacity-evaluation", name: "Functional Capacity Evaluation", ...EMPTY },
];

export function getMethod(slug: string): Methodology | undefined {
  return methods.find((m) => m.slug === slug);
}
```

- [ ] **Step 2: Commit**

```bash
git add src/data/methods.ts
git commit -m "feat(data): scaffold methods.ts with 10 entries"
```

---

## Section D — Shared UI components

Each of these is a small, focused component. Styles use existing Tailwind tokens (`navy`, `teal`, `amber`, `forest`) defined in `src/index.css`.

### Task D1: `Breadcrumbs.tsx`

**Files:** Create `src/components/Breadcrumbs.tsx`.

- [ ] **Step 1: Write component**

```tsx
import { Link } from "react-router-dom";

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export default function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-neutral-600 mb-6">
      <ol className="flex flex-wrap gap-2">
        {items.map((item, i) => (
          <li key={item.url} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === items.length - 1 ? (
              <span aria-current="page" className="text-neutral-900">{item.name}</span>
            ) : (
              <Link to={item.url} className="hover:text-navy underline-offset-2 hover:underline">{item.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Breadcrumbs.tsx
git commit -m "feat(components): add Breadcrumbs"
```

---

### Task D2: `FAQBlock.tsx`

**Files:** Create `src/components/FAQBlock.tsx`.

- [ ] **Step 1: Write component**

```tsx
import type { Faq } from "@/data/types";

export default function FAQBlock({ faqs, title = "Frequently Asked Questions" }: { faqs: Faq[]; title?: string }) {
  if (!faqs.length) return null;
  return (
    <section aria-labelledby="faq-heading" className="mt-12">
      <h2 id="faq-heading" className="font-serif text-2xl text-navy mb-4">{title}</h2>
      <div className="space-y-4">
        {faqs.map((f) => (
          <details key={f.question} className="border border-neutral-200 rounded-lg p-4">
            <summary className="cursor-pointer font-semibold text-navy">{f.question}</summary>
            <p className="mt-2 text-neutral-700">{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/FAQBlock.tsx
git commit -m "feat(components): add FAQBlock"
```

---

### Task D3: `SourcesBlock.tsx`

**Files:** Create `src/components/SourcesBlock.tsx`.

- [ ] **Step 1: Write component**

```tsx
import type { Source } from "@/data/types";

const TYPE_LABEL: Record<Source["type"], string> = {
  "peer-reviewed": "Peer-Reviewed",
  gov: "Government",
  "case-law": "Case Law",
  org: "Organization",
};

export default function SourcesBlock({ sources }: { sources: Source[] }) {
  if (!sources.length) return null;
  return (
    <section aria-labelledby="sources-heading" className="mt-12 border-t border-neutral-200 pt-8">
      <h2 id="sources-heading" className="font-serif text-2xl text-navy mb-4">Sources</h2>
      <ol className="list-decimal ml-5 space-y-2 text-neutral-700">
        {sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener" className="text-teal hover:underline">{s.title}</a>
            <span className="ml-2 text-xs uppercase text-neutral-500">{TYPE_LABEL[s.type]}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/SourcesBlock.tsx
git commit -m "feat(components): add SourcesBlock"
```

---

### Task D4: `AuthorByline.tsx`

**Files:** Create `src/components/AuthorByline.tsx`.

- [ ] **Step 1: Write component**

```tsx
import { Link } from "react-router-dom";
import { team } from "@/data/team";

export default function AuthorByline({ slug, dateModified }: { slug?: string; dateModified?: string }) {
  const member = slug ? team.find((m) => m.slug === slug) : undefined;
  const displayName = member?.name ?? "KWVRS Editorial Team";
  const linkTo = member ? `/team/${member.slug}` : "/team";
  return (
    <div className="text-sm text-neutral-600 mb-6">
      <span>Reviewed by </span>
      <Link to={linkTo} className="text-navy hover:underline">{displayName}</Link>
      {dateModified && (
        <>
          <span> · Last updated </span>
          <time dateTime={dateModified}>{dateModified}</time>
        </>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/AuthorByline.tsx
git commit -m "feat(components): add AuthorByline"
```

---

### Task D5: `TOCSidebar.tsx`

**Files:** Create `src/components/TOCSidebar.tsx`.

- [ ] **Step 1: Write component**

```tsx
export interface TOCItem {
  id: string;
  label: string;
}

export default function TOCSidebar({ items }: { items: TOCItem[] }) {
  if (!items.length) return null;
  return (
    <aside aria-labelledby="toc-heading" className="hidden lg:block sticky top-24 self-start w-64">
      <h2 id="toc-heading" className="text-sm font-semibold uppercase text-neutral-500 mb-3">On this page</h2>
      <ul className="space-y-2 text-sm">
        {items.map((it) => (
          <li key={it.id}>
            <a href={`#${it.id}`} className="text-neutral-700 hover:text-navy">{it.label}</a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/TOCSidebar.tsx
git commit -m "feat(components): add TOCSidebar"
```

---

### Task D6: `RelatedContent.tsx`

**Files:** Create `src/components/RelatedContent.tsx`.

- [ ] **Step 1: Write component**

```tsx
import { Link } from "react-router-dom";

export interface RelatedItem {
  title: string;
  href: string;
  description?: string;
}

export default function RelatedContent({ items, heading = "Related" }: { items: RelatedItem[]; heading?: string }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby="related-heading" className="mt-12">
      <h2 id="related-heading" className="font-serif text-2xl text-navy mb-4">{heading}</h2>
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {items.map((it) => (
          <li key={it.href}>
            <Link to={it.href} className="block rounded-lg border border-neutral-200 p-4 hover:border-navy hover:shadow transition">
              <div className="font-semibold text-navy">{it.title}</div>
              {it.description && <div className="text-sm text-neutral-600 mt-1">{it.description}</div>}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
```

- [ ] **Step 2: Commit the whole component set**

```bash
git add src/components/RelatedContent.tsx
git commit -m "feat(components): add RelatedContent"
```

---

The plan continues in its own document — this one is split so each section is reviewable. See `2026-04-20-landing-pages-foundation-part-2.md` for:

- Section E: 11 page templates (PillarGuide through MethodologyExplainer)
- Section F: 7 hub pages
- Section G: Router + prerender + sitemap wiring
- Section H: Final verification

Part 2 will be written after Part 1 tasks A-D have been validated (ensures plan reflects what actually shipped).
