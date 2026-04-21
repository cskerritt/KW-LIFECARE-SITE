# Landing Page Expansion — Design Spec

**Date:** 2026-04-20
**Status:** Draft — awaiting user review before implementation planning.
**Author:** Claude (paired with Chris)
**Related:** [`docs/SEO_AUDIT.md`](../../SEO_AUDIT.md)

---

## 1. Goal

Expand the KWVRS site from ~1,280 pages to ~2,891 pages (adding ~1,611 net-new pages) in a way that simultaneously advances **all four** discovery goals:

1. **Organic traffic** — capture long-tail, informational, navigational, and transactional queries.
2. **Attorney conversions** — every page has a natural next step toward a consultation request.
3. **AI citations** — pages structured so ChatGPT Search, Claude, Perplexity, Gemini, and Copilot cite KWVRS when answering attorney questions.
4. **Competitive defense** — cover query territory peer firms could otherwise claim.

Strategy: lead with query-intent taxonomy, layer entity-graph depth, and add attorney-journey funnels across all 12 case types.

---

## 2. Scope

**In scope (this spec):**
- Page type catalog, URL patterns, content templates, schema requirements, internal linking strategy, data model, and phased build sequence for ~1,611 new landing pages.
- Additive schema/SEO work required to make these pages compete (per the existing `SEO_AUDIT.md`).
- Content production workflow (who writes what, how programmatic content is generated).

**Explicitly out of scope:**
- Visual/UI design (handled by `frontend-design` skill during implementation).
- The existing ~1,280 pages — they stay as-is except where internal linking naturally updates them.
- Changes to non-landing surfaces (contact form backend, analytics dashboards).

---

## 3. Content tone rules (non-negotiable, from `CLAUDE.md`)

- **Objective tone always.** No advocacy language. Chris serves both plaintiff and defense attorneys.
- No stat numbers (no "25+ years", "3,000+ cases").
- No em dashes — hyphens only.
- No population numbers on state/city pages.
- Full company name: "Kincaid Wolstein Vocational and Rehabilitation Services." Abbreviation: KWVRS.

Every template-level check (CI or pre-commit) enforces these.

---

## 4. The 11 page archetypes

| # | Archetype | URL pattern | Count | Primary goal |
|---|---|---|---|---|
| 1 | Pillar guide ("What is X?") | `/guides/:slug` | ~20 | AI citations, informational traffic |
| 2 | Comparison ("X vs Y") | `/compare/:a-vs-:b` | ~15 | Mid-funnel, AI citations |
| 3 | Case-type hub | `/case-types/:slug` | 12 | Practice-area authority |
| 4 | Case-type × state | `/case-types/:type/:state` | 672 | Localized navigational |
| 5 | Service × case-type | `/services/:svc/case/:type` | 96 | Intent matching |
| 6 | Credential hub | `/credentials/:slug` | 12 | Entity graph, AI citations |
| 7 | Credential × state | `/credentials/:cred/:state` | 672 | Long-tail navigational |
| 8 | Expert profile | `/team/:slug` | ~30 | E-E-A-T, AI citations |
| 9 | Attorney-journey stage | `/attorneys/:stage/:case-type` | 48 | Conversion, brand |
| 10 | Cost/process/timeline | `/services/:svc/cost`, `/process`, `/timeline` | 24 | Transactional |
| 11 | Methodology explainer | `/methods/:slug` | ~10 | Entity graph, technical authority |

**Total new pages: ~1,611.**

Journey stages: `considering`, `retaining`, `preparing-deposition`, `trial`.
Case-type list (12): traumatic-brain-injury, spinal-cord-injury, amputation, burn-injury, wrongful-death, medical-malpractice, personal-injury, workers-compensation, long-term-disability, wrongful-termination, matrimonial, motor-vehicle-accident.
Credential list (12): crc, clcp, cve, abve-d, abve-f, lrc, fve, ipec, ceas, md, phd, cprw.
Methodology list (10): transferable-skills-analysis, labor-market-survey, worklife-expectancy, present-value-analysis, hedonic-damages, collateral-source, dictionary-of-occupational-titles, onet-analysis, life-care-plan-development, functional-capacity-evaluation.

### 4.1 New top-level hubs

| Hub | URL | Role |
|---|---|---|
| Services | `/services` (exists) | 8 services + cost/process/timeline links |
| Team | `/team` (exists) | 30 experts |
| Case types | `/case-types` (new) | 12 case types |
| Credentials | `/credentials` (new) | 12 credentials |
| Guides | `/guides` (new) | 20 pillar guides |
| Comparisons | `/compare` (new) | 15 comparisons |
| Methods | `/methods` (new) | 10 methodologies |
| Jurisdictions | `/jurisdictions` (new) | Federal circuit courts + state courts + admin tribunals |
| Attorneys | `/attorneys` (new) | Entry point for attorney-journey stage pages |

---

## 5. Content template per archetype

Each archetype has a fixed set of required content blocks. Templates enforce them at render time (empty required block → build fails).

| Archetype | Required blocks | Word count | Schema types |
|---|---|---|---|
| 1. Pillar guide | TL;DR, definition, how it works, when attorneys need it, methodology, credentialing, relevant case law, 8-12 FAQ, glossary, external sources, CTA | 3,000-4,000 | `Article` + `FAQPage` + `HowTo` (conditional) + `BreadcrumbList` |
| 2. Comparison | Comparison table, when-to-use-A, when-to-use-B, overlap, decision tree, 4-6 FAQ, sources, CTA | 1,200-2,000 | `Article` + `FAQPage` + `BreadcrumbList` |
| 3. Case-type hub | Definition, vocational impact, economic exposure, life-care impact, applicable services, relevant credentials, state-directory, 8-12 FAQ, sources, CTA | 1,500-2,500 | `Article` + `FAQPage` + `BreadcrumbList` + `MedicalCondition` (if injury) + `ItemList` |
| 4. Case-type × state | Localized case-type intro, state jurisdictional notes, relevant state courts, state-specific regulations, linked experts serving the state, 4-6 localized FAQ, sources, CTA | 900-1,200 | `Service` + `LocalBusiness` + `FAQPage` + `BreadcrumbList` |
| 5. Service × case-type | How the service applies to the case type, methodology, typical deliverables, sample analyses, case law, 4-6 FAQ, sources, CTA | 1,000-1,500 | `Service` + `FAQPage` + `BreadcrumbList` |
| 6. Credential hub | Credential definition, issuer, requirements, scope, Daubert history, KWVRS experts holding it, per-state reciprocity, 6-8 FAQ, sources, CTA | 1,200-2,000 | `EducationalOccupationalCredential` + `ItemList` of `Person` + `FAQPage` + `BreadcrumbList` |
| 7. Credential × state | Credential + state reciprocity, state statutes referring to credential, experts holding credential serving state, 4-6 FAQ, sources, CTA | 900-1,200 | `EducationalOccupationalCredential` + `LocalBusiness` + `FAQPage` + `BreadcrumbList` |
| 8. Expert profile | Headshot, credentials, education, years practicing, states served, specialties, publications, prior-testimony disclosure (if provided), case types handled, CV download, CTA | 800-1,500 | `Person` + `BreadcrumbList` |
| 9. Attorney-journey stage | Stage checklist, what to ask the expert, timeline, required documents, common pitfalls, 4-6 FAQ, sources, CTA | 1,200-1,800 | `HowTo` + `FAQPage` + `BreadcrumbList` |
| 10. Cost/process/timeline | Transparent ranges, cost drivers, billing structure, what's included, sample timeline, 4-6 FAQ, sources, CTA | 900-1,400 | `Service` (with `offers`) + `FAQPage` + `BreadcrumbList` |
| 11. Methodology explainer | What the method is, when used, step-by-step, data sources, limitations, Daubert admissibility, peer-reviewed references, 4-6 FAQ, sources, CTA | 2,000-3,000 | `TechArticle` + `HowTo` + `FAQPage` + `BreadcrumbList` |

### 5.1 Non-negotiable content rules (every archetype)

1. **Answer-first lede.** Top 50 words directly answer the page's core question (extractable by AI without scanning).
2. **FAQ block** with `FAQPage` schema.
3. **Sources block** — 3-10 external authorities (BLS, O*NET, NIH, case law, peer-reviewed). Biggest AI-citation lever.
4. **Internal links** — up to hub, down to ≥2 children, sideways to ≥2 peers.
5. **`dateModified`** rendered visibly + in schema, auto-updated from file mtime at prerender.
6. **Byline** — `Person`-schema'd author or "Reviewed by [Chief of Services]" on programmatic pages.
7. **No advocacy language.** Template-level lint blocks prohibited phrases.
8. **Keyword placement** — primary keyword in title, H1, first 100 words, and ≥3 subheadings.

---

## 6. Data model

### 6.1 New files

**`src/data/caseTypes.ts`** — 12 entries.
```ts
type CaseType = {
  slug: string;
  name: string;
  category: "personal-injury" | "workers-comp" | "med-mal" | "matrimonial" | "employment" | "wrongful-death";
  summary: string;
  vocationalImpact: string;
  economicExposure: string;
  lifeCareImpact?: string;
  relevantServices: ServiceSlug[];
  relevantCredentials: CredentialSlug[];
  icdCodes?: string[];
  faqs: Faq[];
  sources: Source[];
};
```

**`src/data/credentials.ts`** — 12 entries.
```ts
type Credential = {
  slug: string;
  name: string;
  abbreviation: string;
  issuer: string;
  issuerUrl?: string;
  scope: string;
  requirements: string[];
  daubertHistory: string;
  stateReciprocity: Record<StateSlug, "full" | "limited" | "none" | "na">;
  kwvrsExpertsSlugs: string[];
  faqs: Faq[];
  sources: Source[];
};
```

**`src/data/methods.ts`** — 10 entries.
```ts
type Methodology = {
  slug: string;
  name: string;
  summary: string;
  whenUsed: string;
  steps: string[];
  dataSources: string[];
  limitations: string;
  daubertHistory: string;
  relevantServices: ServiceSlug[];
  faqs: Faq[];
  sources: Source[];
};
```

### 6.2 Additive extensions to existing files

**`src/data/services.ts`** — extend `Service` with:
- `cost: { range: string; drivers: string[]; billingStructure: string }`
- `process: { step: string; description: string }[]`
- `timeline: { phase: string; duration: string }[]`

**`src/data/team.ts`** — extend `TeamMember` with:
- `education?: { degree: string; institution: string; year?: number }[]`
- `publications?: { title: string; venue: string; url?: string; year: number }[]`
- `priorTestimony?: string`
- `cvUrl?: string`
- `fullBio?: string` (400-800 words)

### 6.3 Shared types

New file `src/data/types.ts` (or extend `src/types/index.ts`):
```ts
type Source = { title: string; url: string; type: "peer-reviewed" | "gov" | "case-law" | "org" };
type Faq = { question: string; answer: string };
```

---

## 7. Internal linking strategy

### 7.1 Hub → child → peer model

Every page links **up** to its hub, **down** to ≥2 children, **sideways** to ≥2 peers.

### 7.2 Topic clusters

Each case type forms a cluster: hub + 56 state pages + service overlaps + journey pages + method links + expert links + guide references. Every page in the cluster links to the hub and 2-3 peers in the cluster.

### 7.3 Automated link placement

Links are generated from data, never hand-authored:

- **Up-link (breadcrumbs):** from URL path.
- **Down-links:** hub reads children from data files.
- **Sideways:** `<RelatedContent type="X" filter={...} limit={3} />` component.
- **Cross-cluster:** case-type × state links to credential × state of the same state; expert profile links to cases, credentials, and states the expert handles.

Adding a new case type or credential automatically wires it into the link graph.

### 7.4 Anchor text rules

- Descriptive, never generic ("click here" prohibited).
- Varied within a cluster. Sibling pages link to the same target with ≥3 different anchors.
- Sideways anchors phrased as attorney questions where possible ("how does CRC scope of practice apply in Florida?").

### 7.5 External link policy

- Pillar guides + methodology pages: 5-10 external links to authoritative neutral sources (BLS, NIH, O*NET, peer-reviewed papers, case law databases). `rel="noopener"`, no `nofollow`.
- Programmatic pages: 2-3 external links (state courts, state licensing boards).
- **No competitor links.**

---

## 8. Schema & SEO

### 8.1 Canonical `@id` system

| Entity | `@id` |
|---|---|
| Organization | `https://kwvrs.com/#org` |
| Website | `https://kwvrs.com/#website` |
| Service | `https://kwvrs.com/services/:slug#service` |
| Case type | `https://kwvrs.com/case-types/:slug#caseType` |
| Credential | `https://kwvrs.com/credentials/:slug#credential` |
| Method | `https://kwvrs.com/methods/:slug#method` |
| Person | `https://kwvrs.com/team/:slug#person` |
| Article/Guide | `{url}#article` |
| FAQ block | `{url}#faq` |

Every schema cross-reference uses `{ "@id": "..." }` (never inlines).

### 8.2 JSON-LD emission

Every page emits a single `@graph` containing all relevant linked entities. `src/lib/schema.ts` gets a new `graphSchema(entities)` helper that assembles the graph.

### 8.3 Meta tags per page

- `<title>` ≤60 chars (primary keyword + "KWVRS" + geo modifier when applicable)
- `<meta name="description">` ≤155 chars (primary + secondary keyword + action hook)
- `<link rel="canonical">` absolute URL
- Full OpenGraph (`og:title`, `og:description`, `og:url`, `og:type`, `og:site_name`, `og:image`)
- Full Twitter Card (`twitter:card=summary_large_image`, `twitter:title`, `twitter:description`, `twitter:image`)
- `<meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1">`
- `<link rel="alternate" hreflang="en-US">`

### 8.4 URL / slug rules

- Lowercase, hyphens, no stop-words.
- Case-type slugs use full words (`traumatic-brain-injury`, not `tbi`; TBI appears in body).
- Credential slugs use the acronym (`/credentials/crc`; full name in H1).
- State slugs: full state name, hyphenated (`new-jersey`).

### 8.5 Keyword coverage per page

- One primary keyword: title, H1, first 100 words, ≥3 subheadings.
- Three secondary keywords: question variants, co-occurring terms.
- Semantic siblings: terms AI models expect to co-occur, generated from a semantic-expansion list at content-gen time.

### 8.6 Sitemap augmentation

- Main sitemap gains `<lastmod>` (from git committer date of the most recent file rendering the URL).
- Image sitemap (team headshots, methodology diagrams, city photos).
- News sitemap for `/insights/*`.
- Video sitemap stub (for future use).
- All referenced from `robots.txt`.

### 8.7 SERP feature targeting

| Feature | Mechanism |
|---|---|
| Featured snippet (paragraph) | Answer-first lede (≤50 words under H1 question) |
| Featured snippet (list) | Explicit `<ol>`/`<ul>` under H2 questions |
| People Also Ask | 6-12 Q&A in `FAQPage` schema |
| Knowledge Panel | `Person` + `Organization` with `sameAs` + `hasCredential` |
| Image pack | Image sitemap + descriptive alt + `<figure>`/`<figcaption>` |
| Local pack | `LocalBusiness` per state/city + Google Business Profile |
| Video carousel | Video sitemap + `VideoObject` when videos ship |

### 8.8 AI surface targeting

- Semantic HTML hierarchy: `<article>`, `<section>`, `<h2>` — no div soup.
- `llms-full.txt` regenerated from data files every build.
- In-page TOC with `id` anchors on every long page (AI models cite sections).
- Citation-ready paragraphs — short, self-contained, no "as mentioned above."
- Publish/modified dates visible in HTML, not only in schema.
- Author byline visible in HTML with link to expert profile.

---

## 9. Phased build sequence

### Phase 0 — Foundation (week 1)

No new landing pages. Unblocks the rest.

1. SEO audit P0 items (explicit robots.txt, IndexNow key, Bing verification, GA4 + Search Console codes).
2. `@id` graph + `Person` schema foundation (P1 from the audit).
3. Create 3 empty typed data files (`caseTypes.ts`, `credentials.ts`, `methods.ts`).
4. Build the 11 page templates (React components rendering from typed data).
5. Add the 7 new top-level hubs (`/case-types`, `/credentials`, `/guides`, `/compare`, `/methods`, `/jurisdictions`, `/attorneys`).

### Phase 1 — High-intent conversion (week 2) — 56 pages

| Pages | Count |
|---|---|
| Expert profiles (archetype 8), all 30 team members | 30 |
| Cost/process/timeline for top 4 services — Vocational Expert, Life Care Planning, Forensic Economics, Standard of Care (archetype 10) | 12 |
| 5 highest-intent pillar guides (archetype 1) | 5 |
| Attorneys hub + 3 "retaining" journey pages for PI, Med Mal, Workers' Comp | 4 |
| Case-type hubs for flagship 5 (TBI, SCI, Amputation, Wrongful Death, Med Mal) | 5 |

**Revenue rationale:** highest-intent queries, lowest competition, first consultation leads expected week 4-6.

### Phase 2 — Entity authority (weeks 3-4) — 52 pages

| Pages | Count |
|---|---|
| 12 credential hubs (archetype 6) | 12 |
| 10 methodology explainers (archetype 11) | 10 |
| 15 remaining pillar guides (archetype 1) | 15 |
| 15 comparisons (archetype 2) | 15 |

**Rationale:** AI-cited pages that lift all subsequent programmatic pages. Citations expected in weeks 5-7.

### Phase 3 — Programmatic breadth (weeks 5-8) — ~1,504 pages

| Pages | Count |
|---|---|
| Remaining 7 case-type hubs (archetype 3) | 7 |
| Case-type × state (archetype 4) | 672 |
| Service × case-type (archetype 5) | 96 |
| Credential × state (archetype 7) | 672 |
| 45 remaining journey stages (archetype 9) | 45 |
| 12 remaining cost/process/timeline (archetype 10) | 12 |

**Rationale:** long-tail compounding. Programmatic pages need the Phase 1-2 hubs to inherit authority from.

### Phase 4 — Amplification (ongoing)

- 1 new pillar guide per month.
- New case types as the firm encounters them.
- Monthly IndexNow ping for updated pages.
- Quarterly external-link audit.

### 9.1 Revenue timing

| Week | Expected outcome |
|---|---|
| 2-3 | Phase 1 ships. Expert profiles + cost pages rank for long-tail branded + service queries within ~14 days. |
| 4-6 | First consultation leads from new content. |
| 5-7 | AI citations begin (Claude/Perplexity pick up entity pages in 2-3 week cycles). |
| 8-12 | Programmatic pages compound as Google recrawls and assigns authority. |
| Month 4+ | Steady state. ~2-3x current organic traffic projected. |

### 9.2 Effort accounting

- Phase 0 + 1 + 2: ~3-4 focused weeks (Chris writes content, Claude builds templates + schema + scaffolds data files).
- Phase 3: 2-4 weeks (mostly scaffolded programmatic generation + review).
- **Total time-to-full-build: ~2 months.**

---

## 10. Content production workflow

| Content | Written by |
|---|---|
| Expert fullBios (30) | Chris (or experts themselves), Claude edits for consistency |
| Service cost/process/timeline (8) | Chris provides raw data, Claude formats |
| Pillar guide drafts (20) | Claude drafts from sources, Chris reviews/edits |
| Methodology explainer drafts (10) | Claude drafts from peer-reviewed + public sources, Chris reviews |
| Credential entries (12) | Claude scaffolds from issuer sites, Chris reviews |
| Case-type entries (12) | Claude drafts summaries + FAQ, Chris reviews |
| Comparisons (15) | Claude drafts decision trees + tables, Chris reviews |
| Programmatic pages (case-type × state, credential × state, service × case-type) | Generated at build time from data files |

### 10.1 Quality gates

Before any page ships:
1. Objective-tone lint passes (regex catches forbidden phrases).
2. Required content blocks present (template fails on missing).
3. Schema validation passes (Google Rich Results Test programmatic check).
4. Internal link count meets minimums.
5. All external links resolve (200 OK at build time).

---

## 11. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Thin programmatic content penalized by Google | 900-1,200 word floor on every programmatic page, Sources block required, unique state/case-type paragraphs. |
| AI hallucinated content in drafts | All Claude-drafted content reviewed by Chris before commit. Sources verified. |
| Content rules violations (advocacy language, stat numbers) | Template-level lint, pre-commit hook. |
| Schema validation errors at scale | Sampled Rich Results Test in CI; failing results break build. |
| Deployment strain (2,891 static pages) | Railway Dockerfile already handles current 1,280. Verify build time + memory headroom before Phase 3. |
| Link rot in external sources | Quarterly link audit; Wayback Machine fallback links. |
| Prior-testimony disclosure creating strategic issues | `priorTestimony` field optional, per-expert opt-in. |
| Content drift between `llms-full.txt` and site | Regenerate `llms-full.txt` from same source-of-truth data files every build. |

---

## 12. Success metrics

Track in a shared dashboard (Search Console, Bing Webmaster, GA4):

| Metric | Baseline | 3-month target | 6-month target |
|---|---|---|---|
| Indexed pages (Google) | ~1,280 | ~2,500 | ~2,800 |
| Indexed pages (Bing) | ~TBD | ~2,000 | ~2,700 |
| Monthly organic sessions | baseline | +50% | +150% |
| Consultation requests from organic | baseline | +30% | +100% |
| AI referrals (GA4, from chat.openai/claude.ai/perplexity.ai/copilot) | ~0 | first 10 | steady stream |
| Branded-query impressions | baseline | +20% | +60% |
| "Near me" impressions (any service + state/city) | baseline | +100% | +300% |

---

## 13. Open questions (blocking implementation)

1. Google Search Console verification code?
2. GA4 Measurement ID?
3. Bing Webmaster verification code?
4. LinkedIn, social, and Google Business Profile URLs?
5. Logo absolute URL?
6. Any AI bots the firm wants explicitly blocked?
7. Virginia office — distinct location or satellite?
8. Will Chris write expert bios, or do the experts write their own?
9. Is the flagship case-type list (TBI, SCI, Amputation, Wrongful Death, Med Mal) correct, or swap any out?
10. Who approves draft pillar guides before publish — Chris only, or a review panel?

---

## 14. Related documents

- `docs/SEO_AUDIT.md` — current SEO/AI discoverability state, P0/P1/P2/P3 priorities.
- `CLAUDE.md` — project conventions, tone rules, design system.
- `src/data/team.ts`, `src/data/services.ts`, `src/data/states.ts`, `src/data/cities/*` — existing data sources.
- `scripts/prerender.mjs` — static HTML generator this expansion plugs into.

---

## 15. Change log

| Date | Change | Author |
|---|---|---|
| 2026-04-20 | Initial design, locked at maximum scope | Claude (paired with Chris) |
