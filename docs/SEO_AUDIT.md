# KWVRS SEO & AI Discoverability Audit

**Date:** 2026-04-20
**Scope:** Discoverability across traditional search (Google, Bing), AI answer engines (ChatGPT/OpenAI, Claude, Perplexity, Gemini), and the emerging `llms.txt` ecosystem.

This is a living document. Update the "Status" column in each table as changes ship. When a recommendation is implemented, move the relevant notes into `SEO_IMPLEMENTATION.md` so this file stays focused on audit findings.

---

## 1. Executive summary

KWVRS already has a solid base for traditional SEO: a prerender script generates static HTML for ~1,280 routes, every major page type injects JSON-LD via `SchemaOrg.tsx`, a sitemap ships at `/sitemap.xml` with all URLs, and a Markdown `llms.txt` summary exists for AI crawlers. The gaps are concentrated in three areas:

1. **Bot policy is permissive-by-default, not explicit.** `robots.txt` uses `User-agent: *` only. AI operators that look for per-agent entries (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot, OAI-SearchBot, Applebot-Extended) receive no signal.
2. **Schema coverage is breadth-first, not depth-first.** Team members have no `Person` schema, Services have no `makesOffer` linkage to Organization, Articles are missing `dateModified` and typed `author`, and no entity uses `@id` to link across the graph - which is how AI systems build a knowledge graph of the firm.
3. **No proactive submission to AI-adjacent indexes.** Bing Webmaster / IndexNow is not wired up, which is the single biggest lever for ChatGPT Search and Copilot discovery (both lean heavily on Bing's index).

Closing these gaps is a mix of ~30-minute wins (robots.txt, IndexNow) and templating work (~1-2 days for Person schema + @id graph across all pages).

---

## 2. Current state

### 2.1 Files inventory

| Path | Purpose | Size | Status |
|---|---|---|---|
| `public/robots.txt` | Bot directives | 4 lines | Generic, no per-agent rules |
| `public/sitemap.xml` | URL index | 1,279 lines / ~1,076+ URLs | Good coverage, no `<lastmod>`, no image/news sitemaps |
| `public/llms.txt` | LLM-readable firm summary | 49 lines | Good structure, mostly static facts |
| `public/llms-full.txt` | Extended LLM-readable content | 169 lines | Thin relative to the size of the site |
| `index.html` | SPA shell | 38 lines | Missing default description/og meta, verification tokens are placeholders |
| `src/lib/schema.ts` | JSON-LD builders | 7 functions | `Organization`, `Service`, `LocalBusiness`, `Breadcrumb`, `FAQPage`, `Article`, `BlogPosting` |
| `src/components/SchemaOrg.tsx` | `<script type="application/ld+json">` injector | 12 lines | Fine |
| `scripts/prerender.mjs` | Static HTML generator | ~600 lines | Inlines JSON-LD + meta tags per route |

### 2.2 Schema coverage by page type

| Page type | Route(s) | Schemas injected today | Gaps |
|---|---|---|---|
| Home | `/` | `Organization`, `BreadcrumbList` | No `WebSite` + `SearchAction`, no `sameAs` to social profiles |
| About | `/about` | `Organization` | Same as above |
| Team hub | `/team` | `Organization` | **No `Person` schemas** for team members |
| Team member | *(none - no per-person route yet)* | - | No individual expert pages |
| Services hub | `/services` | - (runtime); prerender uses `Service` | Organization should list `makesOffer` pointing to each service |
| Service pillar | `/services/:slug` | `Service`, `BreadcrumbList` | No `provider.@id` linkage, no `serviceOutput`/`offers` |
| Service × State | `/services/:svc/:state` | - (runtime); prerender uses generic `WebPage` | Should be `Service` with `areaServed: AdministrativeArea` |
| Service × City | `/services/:svc/:st/:city` | - (runtime); prerender uses generic `WebPage` | Should be `Service` with `areaServed: City` |
| State hub | `/locations/:state` | `LocalBusiness`, `BreadcrumbList` | OK. Consider `ProfessionalService` (more specific) |
| City page | `/locations/:state/:city` | `LocalBusiness`, `BreadcrumbList` | Same as above |
| Knowledge pillar | `/knowledge/:slug` | `Article` | No `dateModified`, no `Person` author, no `mainEntityOfPage`, no `about` entity linking |
| Insight post | `/insights/:slug` | `BlogPosting` | Same; also no `wordCount`, `keywords` |
| FAQ | `/resources/faq` | `FAQPage` | Good |
| Contact | `/contact` | `LocalBusiness` | No `ContactPoint` with `contactType` |
| Case studies | `/case-studies` | - (runtime) | Could use `Article` per case study |

### 2.3 Bot/crawler posture (robots.txt today)

```
User-agent: *
Allow: /

Sitemap: https://kwvrs.com/sitemap.xml
```

**Observed behavior:**
- All bots implicitly allowed. This includes ingesting bots like CCBot (Common Crawl), GPTBot, and ClaudeBot - **which is what we want**, since the goal is AI discoverability.
- No per-agent rule means no explicit *signal* either. Some operators (notably Google-Extended) respect explicit `Allow` directives and treat absence as ambiguous.
- Not currently blocking any AI agent. If that changes (e.g., a legal hold), it would need explicit disallows.

### 2.4 llms.txt posture

`llms.txt` follows the emerging convention ([llmstxt.org](https://llmstxt.org)) and contains the firm's elevator pitch, services, geography, credentials, contact, and case types. It's well-formed Markdown.

`llms-full.txt` is 169 lines - thin compared to what's possible. It should include: FAQ content verbatim, knowledge pillar excerpts (4 pillars), service-level depth with caseTypes, state-by-state service matrix, and expert bios with credentials.

### 2.5 Meta tags (`index.html` shell)

Currently present:
- `charset`, `viewport`, `theme-color`
- Font preconnect/preload
- `<link rel="alternate" hreflang="en">`
- `<link rel="manifest">`
- **Placeholder** Google Search Console verification (`REPLACE_WITH_YOUR_VERIFICATION_CODE`)
- **Placeholder** GA4 tag (`G-XXXXXXXXXX`)
- Static `<title>`

Missing from the SPA shell (added per-route by prerender, but not in the JS-rendered shell):
- Default `<meta name="description">`
- Default Open Graph (og:title, og:description, og:image, og:type, og:url, og:site_name)
- Twitter Card (`twitter:card`, `twitter:title`, etc.)
- Bing Webmaster verification
- Default canonical

### 2.6 Sitemap structure

- Single `urlset`, 1,076+ `<url>` entries.
- Uses `<changefreq>` and `<priority>` but **no `<lastmod>`** - which is what Google uses to prioritize recrawls.
- No image sitemap (`<image:image>`) — team headshots, service images, and location photos aren't advertised.
- No news sitemap for `/insights/*`.
- Sitemap is referenced in `robots.txt` ✓.

---

## 3. Gap analysis, by priority

### P0 — Quick wins (~30-60 min total)

#### 3.1 `robots.txt`: add explicit AI-bot `Allow` entries

**Why:** Makes policy legible. Some operators (e.g., Google-Extended, which controls Gemini training/grounding) respect explicit rules even when `*` would have allowed.

**What to add:** Explicit `User-agent` blocks for: `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `anthropic-ai`, `PerplexityBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`, `Bytespider`, `Amazonbot`. Each with `Allow: /` until/unless the business decides to restrict.

Also advertise the future IndexNow key file.

#### 3.2 IndexNow integration

**Why:** Bing, Yandex, and Seznam consume IndexNow signals. ChatGPT Search and Copilot use Bing's index. Announcing URL changes via IndexNow gets content into those graphs in hours instead of days.

**What to do:** Generate a key (GUID), host `<key>.txt` at the site root containing the key, and hit `https://api.indexnow.org/indexnow?url=<page>&key=<key>` after every deploy (or better: after each page changes, via a CI hook).

#### 3.3 Bing Webmaster Tools submission

**Why:** Separate index from Google. Directly relevant to ChatGPT Search / Copilot discovery.

**What to do:** Add Bing verification meta tag to `index.html`, verify ownership at bing.com/webmasters, submit `sitemap.xml`.

#### 3.4 Replace placeholder tokens

**Why:** Both `REPLACE_WITH_YOUR_VERIFICATION_CODE` and `G-XXXXXXXXXX` are unset. Site has no measurement and no Search Console verification.

**What to do:** Collect the real Google Search Console verification code and GA4 Measurement ID from Chris and wire them in.

### P1 — Schema depth work (~1-2 days)

#### 3.5 Add `Person` schema for team members

**Why:** AI systems build entity graphs. A `Person` with `hasCredential`, `jobTitle`, `worksFor` (linked via `@id` back to the Organization), `knowsAbout`, and `sameAs` (LinkedIn, ORCID) is the format AI bots expect for "who are the experts at X firm."

**What to do:** Extend `src/lib/schema.ts` with a `personSchema(member)` builder. On `/team`, inject one per team member (or aggregate into an `ItemList` of `Person`). Fields to populate from `team.ts`:
- `name`, `jobTitle` (from `title`)
- `worksFor: { "@id": "https://kwvrs.com/#org" }` (needs stable Organization `@id`)
- `hasCredential: [{ "@type": "EducationalOccupationalCredential", "name": "CRC" }, ...]` from `credentials`
- `knowsAbout` from `specialties`
- `image` from `imageUrl`
- `description` from `bio`

#### 3.6 Add stable `@id` anchors to every entity

**Why:** Without `@id`, each JSON-LD block is an island. With `@id`, all references across the site become a single linked graph that AI crawlers can reassemble.

**Canonical IDs to introduce:**
- Organization: `https://kwvrs.com/#org`
- Website: `https://kwvrs.com/#website`
- Each Service: `https://kwvrs.com/services/<slug>#service`
- Each Person: `https://kwvrs.com/team#<slug>` (until per-person pages exist)
- Each Article/Blog: `<url>#article`

#### 3.7 Organization enrichment

Extend `organizationSchema()` with:
- Stable `@id`
- `makesOffer`: `Offer` wrappers around each `Service` `@id`
- `contactPoint`: `ContactPoint` with `telephone`, `contactType: "customer service"`, `areaServed: "US"`, `availableLanguage: "en"`
- `founder`: `Person` reference to Dan Wolstein (and optionally co-founders)
- `foundingDate` if available
- `sameAs`: LinkedIn company page URL, Google Business Profile URL, and any other social profile (need these URLs from Chris)
- `logo`: absolute URL to the KWVRS logo image
- Keep `knowsAbout` (already present)

#### 3.8 Article / BlogPosting enrichment

Every `articleSchema()` / `blogPostingSchema()` call should include:
- `dateModified` (fall back to `datePublished` if not separately tracked)
- `author` as `Person` with `@id` pointing to the member's Team anchor
- `mainEntityOfPage` = the page URL
- `image` = an absolute URL to a hero/featured image
- `wordCount` (can be computed at prerender time)
- `about` / `mentions` = linked service `@id`s when an article is about a specific service

#### 3.9 Service page enrichment

Each `serviceSchema()` call should include:
- Stable `@id`
- `provider: { "@id": "https://kwvrs.com/#org" }` instead of inlining the Organization
- `serviceType`: one of the schema.org service types or a string matching the practice area
- `areaServed`: for `:state` pages, `AdministrativeArea` with `name: "New Jersey"`; for `:city` pages, `City` with `name` and `containedInPlace: AdministrativeArea`
- `audience`: `Audience` with `audienceType: "Attorneys"` and `geographicArea: US`

### P2 — Content and crawl optimization (~1-2 days)

#### 3.10 `<lastmod>` in sitemap

Without `<lastmod>`, Google downgrades the sitemap as a crawl hint. Set it to the git `committer-date` of the most recent file that renders into that URL (e.g., service × state page takes the max of `services.ts` and `cities/<state>.ts` mtime).

#### 3.11 Image sitemap entries

Add `<image:image>` children for pages with meaningful imagery - `/team` and each city page if we have a location photo. Exposes team photos to Google Image Search and reverse-image-lookup.

#### 3.12 News sitemap for `/insights/*`

A separate `insights-sitemap.xml` using the `news` namespace. Google News and AI crawlers consume this differently from the main sitemap.

#### 3.13 Expand `llms-full.txt`

Grow it to include:
- All 8 service pillar summaries verbatim (one H2 per service, ~150 words each)
- All FAQ Q&A pairs
- Team roster grouped by role, with credentials and specialties
- State-by-state coverage grid
- The 4 knowledge pillar intros

Script: add a generator to `scripts/` that rebuilds `llms-full.txt` from the same source-of-truth data files the site uses, so it can never drift.

#### 3.14 Canonical + default OG in `index.html`

Add baseline OG/Twitter card tags to the SPA shell. The prerender script already overrides per-page, but the shell currently has none — which matters for pages accessed before prerender HTML exists (e.g., a new route) and for social preview quality.

### P3 — Aspirational (multi-day)

- **Per-expert pages** at `/team/:slug` with full `Person` schema, bio, credentials, case types, states served. This is the single biggest AI-discoverability unlock because it gives ChatGPT/Claude/Perplexity a URL to cite when asked "who is a CRC in [state]".
- **Speakable schema** on FAQ and short answer pages (for voice-assistant surfacing).
- **Accessibility + Core Web Vitals audit** (Lighthouse >95 on all metrics). Already reasonable, but measure before claiming.
- **Open Graph images** - auto-generate per-page social cards (e.g., using `@vercel/og` or a build-time image pipeline) so every page has a differentiated share image.
- **Schema validation in CI** - run the Google Rich Results Test programmatically on a sampled set of routes each build; fail the build on structured data errors.

---

## 4. AI-bot coverage matrix (reference)

Comprehensive list of crawler user-agents we care about, for `robots.txt` and bot-policy decisions. All currently allowed by the permissive default.

| User-agent | Operator | Purpose | Current posture | Recommended |
|---|---|---|---|---|
| `Googlebot` | Google Search | Traditional search indexing | Allow | Allow (explicit) |
| `Bingbot` | Microsoft Bing | Traditional search; feeds Copilot and ChatGPT Search | Allow | Allow (explicit) |
| `Google-Extended` | Google | Gemini training/grounding | Allow | Allow (explicit) |
| `GPTBot` | OpenAI | Training data for GPT models | Allow | Allow (explicit) |
| `OAI-SearchBot` | OpenAI | ChatGPT Search crawling | Allow | Allow (explicit) |
| `ChatGPT-User` | OpenAI | Live fetches when a user asks ChatGPT to browse | Allow | Allow (explicit) |
| `ClaudeBot` | Anthropic | Crawl for Claude's search/research features | Allow | Allow (explicit) |
| `anthropic-ai` | Anthropic | Training data (legacy naming) | Allow | Allow (explicit) |
| `PerplexityBot` | Perplexity | Search index for Perplexity answers | Allow | Allow (explicit) |
| `Applebot-Extended` | Apple | Apple Intelligence training | Allow | Allow (explicit) |
| `Amazonbot` | Amazon | Alexa + search | Allow | Allow (explicit) |
| `CCBot` | Common Crawl | Feeds most open-source/training pipelines | Allow | Allow (explicit) |
| `Bytespider` | ByteDance/TikTok | TikTok/Doubao training | Allow | Allow (explicit) - discretionary |
| `FacebookExternalHit` | Meta | Open Graph preview generation | Allow | Allow (explicit) |

> **Discretionary note:** `Bytespider` is sometimes blocked by enterprise sites on privacy grounds. KWVRS has no stated objection, so leave allowed - revisit if a policy reason emerges.

---

## 5. Recommended build sequence

When work starts, execute in this order. Each step is independent enough to ship as its own commit.

1. **P0 bundle** (one commit):
   - New `robots.txt` with explicit per-agent blocks + IndexNow key line
   - Generated IndexNow key file at `public/<guid>.txt`
   - Real Search Console + Bing verification meta tags + GA4 ID in `index.html`
   - Submit sitemap to Google Search Console and Bing Webmaster
2. **Schema graph foundation** (one commit):
   - Add stable `@id`s across all schema builders in `src/lib/schema.ts`
   - Organization enrichment (`makesOffer`, `contactPoint`, `logo`, `sameAs`)
3. **Person schema** (one commit):
   - `personSchema(member)` builder
   - Emit per-member `Person` in `Team.tsx` + in prerender for `/team`
4. **Article/BlogPosting enrichment** (one commit):
   - `dateModified`, Person author, `mainEntityOfPage`, `image`, `wordCount`
5. **Service schema enrichment** (one commit):
   - `@id`, `serviceType`, typed `areaServed` for state/city variants, `audience`
6. **llms-full.txt regeneration** (one commit):
   - Build script that assembles from site data, committed output
7. **Sitemap upgrades** (one commit):
   - `<lastmod>` dates, image sitemap, news sitemap for insights
8. **IndexNow auto-ping** (one commit):
   - Post-deploy hook (or Railway cron) that notifies IndexNow of changed URLs
9. **P3 aspirationals** - as separate projects with their own specs.

---

## 6. Metrics to watch

After each phase ships, monitor:

| Metric | Where | What "good" looks like |
|---|---|---|
| Indexed pages (Google) | Google Search Console → Coverage | Approaches ~1,280 over weeks |
| Indexed pages (Bing) | Bing Webmaster Tools | Approaches ~1,280 over weeks |
| Rich Results errors | Google Search Console → Enhancements | Zero critical errors |
| Impressions by query | Search Console | "vocational expert [state]" queries rising |
| Referrals from AI surfaces | GA4 referrer report | `chat.openai.com`, `perplexity.ai`, `claude.ai`, `copilot.microsoft.com` appearing |
| Branded-query impressions | Search Console | "kwvrs", "kincaid wolstein" impressions rising |

---

## 7. Open questions (need answers before P0 ships)

1. Google Search Console verification code?
2. GA4 Measurement ID (`G-XXXXXXXXXX`)?
3. Bing Webmaster verification code?
4. LinkedIn company page URL? Other official social profiles (X/Twitter, Facebook, YouTube)?
5. Google Business Profile URL / place ID?
6. Absolute URL for the firm's logo (for Organization schema)?
7. Any AI bots the firm wants explicitly blocked?
8. Is the Virginia office a distinct business location with its own hours / phone, or a satellite only?

---

## 8. Change log

| Date | Change | Author |
|---|---|---|
| 2026-04-20 | Initial audit | Claude (paired with Chris) |
| 2026-04-20 | Phase 0 Foundation complete: robots.txt with 14 explicit bot allows, IndexNow key (`bff179733706429ca64477d1bfed2630.txt`), Google/Bing verification stubs, OG/Twitter/robots meta defaults, schema `@id` graph with `Person`/`Credential`/`HowTo` builders, typed scaffolds for case types (12), credentials (12), methods (10), guides, comparisons, journeys. 11 page templates + 7 new hubs wired into router. Data-driven sitemap (1,592 URLs pre-content). Prerender generates 2,852 static pages. | Claude |
| 2026-04-21 | Phase 2 content populated: all 12 case types, all 12 credentials, all 10 methodologies fully authored with summaries, FAQs, and authoritative sources. 5 pillar guides drafted (Daubert for VEs, hiring VEs, what is a life care plan, when you need an expert, VE cost + engagement). 5 comparisons drafted (CLCP vs case manager, CRC vs CVE, VE vs career counselor, LCP vs medical chronology, VE vs rehab counselor). 2 flagship journey stages drafted (retaining-medical-malpractice, retaining-personal-injury). All content follows objective tone, cites government and organization sources, uses hyphens not em dashes. | Claude |
| 2026-04-21 | Phase 2 expanded to full spec target: **20 pillar guides, 15 comparisons, 14 journey stages**. Guides cover Daubert standard, hiring VEs, LCP fundamentals, expert witness necessity, VE cost and engagement, earning capacity vs lost earnings, TSA, future medical costs, evaluation timeline, worklife, household services, records needed, collateral source, fed vs state court, hedonic damages, Rule 26, self-employed damages, standard of care, SSA disability, and VR services. Journey "retaining" stages drafted for all 7 flagship case types (TBI, SCI, amputation, wrongful death, workers' comp, LTD, wrongful termination, matrimonial, MVA, burn injury, med mal, PI), plus 2 "considering" stages (med mal, PI). **All Phase 2 entity-authority pages have publishable content.** Remaining: 34 journey stages (non-flagship case-type × stage combos), expert profiles (awaiting Chris's bio data), service cost/process/timeline (awaiting Chris's pricing data). | Claude |
| 2026-04-21 | **All 48 attorney-journey stages populated.** Added 10 remaining "considering" stages, all 12 "preparing-deposition" stages, all 12 "trial" stages. Each stage includes case-type-specific intro, checklist, questions to ask, timeline, required documents, pitfalls, FAQs, and sources. AI-draftable entity-authority content for Phases 1-2 is complete end-to-end. Only human-supplied content remains: 30 expert bios, 24 service cost/process/timeline entries, verification codes. | Claude |
