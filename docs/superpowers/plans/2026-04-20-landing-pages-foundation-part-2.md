# Landing Pages — Foundation Plan (Phase 0) — Part 2

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans. Continuation of `2026-04-20-landing-pages-foundation.md`. Assumes Sections A-D of Part 1 are complete (vitest, robots.txt, IndexNow key, schema `@id` graph, 3 data files, 6 shared components).

**Scope:** 11 page templates, 7 hub pages, router wiring, prerender updates, data-driven sitemap, final verification.

**Tech Stack:** same as Part 1.

---

## Section E — 11 page templates

Every template follows the same skeleton:

```
<Breadcrumbs />
<h1>
<AuthorByline />
<TLDR / answer-first lede>     (main content)
<TOCSidebar />                  (on long pages)
...body sections with <h2 id="..."> anchors...
<FAQBlock />
<RelatedContent />
<SourcesBlock />
<SchemaOrg data={graphSchema([...])} />
```

### Task E1: `PillarGuide.tsx` (archetype 1)

**Files:** Create `src/pages/templates/PillarGuide.tsx`.

- [ ] **Step 1: Write component**

```tsx
import { useParams } from "react-router-dom";
import { guides } from "@/data/guides";  // to be populated in Phase 1
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQBlock from "@/components/FAQBlock";
import SourcesBlock from "@/components/SourcesBlock";
import AuthorByline from "@/components/AuthorByline";
import TOCSidebar from "@/components/TOCSidebar";
import RelatedContent from "@/components/RelatedContent";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, articleSchema, faqPageSchema, breadcrumbSchema } from "@/lib/schema";

export default function PillarGuide() {
  const { slug = "" } = useParams();
  const guide = guides?.find((g) => g.slug === slug);
  if (!guide) return <div className="p-8">Guide not found.</div>;

  const url = `https://kwvrs.com/guides/${guide.slug}`;
  const tocItems = guide.sections?.map((s) => ({ id: s.id, label: s.heading })) ?? [];

  return (
    <article className="max-w-6xl mx-auto px-4 py-8 lg:grid lg:grid-cols-[1fr_16rem] lg:gap-8">
      <div>
        <Breadcrumbs items={[
          { name: "Home", url: "/" },
          { name: "Guides", url: "/guides" },
          { name: guide.title, url: `/guides/${guide.slug}` },
        ]} />
        <h1 className="font-serif text-4xl text-navy mb-4">{guide.title}</h1>
        <AuthorByline slug={guide.authorSlug} dateModified={guide.dateModified} />
        <p className="text-lg text-neutral-700 mb-8">{guide.tldr}</p>

        {guide.sections?.map((s) => (
          <section key={s.id} id={s.id} className="mb-8">
            <h2 className="font-serif text-2xl text-navy mb-3">{s.heading}</h2>
            <div className="prose prose-neutral max-w-none" dangerouslySetInnerHTML={{ __html: s.bodyHtml }} />
          </section>
        ))}

        <FAQBlock faqs={guide.faqs ?? []} />
        <RelatedContent items={guide.related ?? []} />
        <SourcesBlock sources={guide.sources ?? []} />
      </div>
      <TOCSidebar items={tocItems} />

      <SchemaOrg data={graphSchema([
        articleSchema({
          title: guide.title,
          description: guide.tldr,
          url,
          dateModified: guide.dateModified,
          authorSlug: guide.authorSlug,
          image: guide.image,
        }),
        faqPageSchema(guide.faqs ?? [], url),
        breadcrumbSchema([
          { name: "Home", url: "https://kwvrs.com/" },
          { name: "Guides", url: "https://kwvrs.com/guides" },
          { name: guide.title, url },
        ]),
      ])} />
    </article>
  );
}
```

- [ ] **Step 2: Create placeholder `src/data/guides.ts`**

This file will be populated during Phase 1 content. Scaffold the type now:

```ts
import type { Faq, Source } from "./types";
import type { RelatedItem } from "@/components/RelatedContent";

export interface GuideSection {
  id: string;
  heading: string;
  bodyHtml: string;
}

export interface Guide {
  slug: string;
  title: string;
  tldr: string;
  authorSlug?: string;
  dateModified?: string;
  image?: string;
  sections?: GuideSection[];
  faqs?: Faq[];
  sources?: Source[];
  related?: RelatedItem[];
}

export const guides: Guide[] = [];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}
```

- [ ] **Step 3: Verify build**

```bash
npm run build
```

Expected: compiles (empty guides array, route resolves to "not found" at runtime which is fine for scaffold).

- [ ] **Step 4: Commit**

```bash
git add src/pages/templates/PillarGuide.tsx src/data/guides.ts
git commit -m "feat(templates): add PillarGuide + guides data scaffold"
```

---

### Task E2: `Comparison.tsx` (archetype 2)

**Files:** Create `src/pages/templates/Comparison.tsx` and `src/data/comparisons.ts`.

- [ ] **Step 1: Create `src/data/comparisons.ts`**

```ts
import type { Faq, Source } from "./types";

export interface ComparisonRow {
  dimension: string;
  a: string;
  b: string;
}

export interface Comparison {
  slug: string;                   // "clcp-vs-case-manager"
  title: string;                  // "Certified Life Care Planner vs. Case Manager"
  a: { label: string; summary: string; url?: string };
  b: { label: string; summary: string; url?: string };
  rows: ComparisonRow[];
  whenUseA: string;
  whenUseB: string;
  overlap: string;
  faqs: Faq[];
  sources: Source[];
  dateModified?: string;
  authorSlug?: string;
}

export const comparisons: Comparison[] = [];

export function getComparison(slug: string): Comparison | undefined {
  return comparisons.find((c) => c.slug === slug);
}
```

- [ ] **Step 2: Create `src/pages/templates/Comparison.tsx`**

```tsx
import { useParams } from "react-router-dom";
import { comparisons } from "@/data/comparisons";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQBlock from "@/components/FAQBlock";
import SourcesBlock from "@/components/SourcesBlock";
import AuthorByline from "@/components/AuthorByline";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, articleSchema, faqPageSchema, breadcrumbSchema } from "@/lib/schema";

export default function Comparison() {
  const { slug = "" } = useParams();
  const c = comparisons.find((x) => x.slug === slug);
  if (!c) return <div className="p-8">Comparison not found.</div>;
  const url = `https://kwvrs.com/compare/${c.slug}`;

  return (
    <article className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumbs items={[
        { name: "Home", url: "/" },
        { name: "Compare", url: "/compare" },
        { name: c.title, url: `/compare/${c.slug}` },
      ]} />
      <h1 className="font-serif text-4xl text-navy mb-4">{c.title}</h1>
      <AuthorByline slug={c.authorSlug} dateModified={c.dateModified} />

      <div className="grid md:grid-cols-2 gap-4 mb-8">
        <div className="border border-neutral-200 rounded-lg p-4">
          <h2 className="font-semibold text-navy">{c.a.label}</h2>
          <p className="text-sm text-neutral-700 mt-2">{c.a.summary}</p>
        </div>
        <div className="border border-neutral-200 rounded-lg p-4">
          <h2 className="font-semibold text-navy">{c.b.label}</h2>
          <p className="text-sm text-neutral-700 mt-2">{c.b.summary}</p>
        </div>
      </div>

      <table className="w-full border border-neutral-200 mb-8">
        <thead className="bg-neutral-50">
          <tr>
            <th className="text-left p-2">Dimension</th>
            <th className="text-left p-2">{c.a.label}</th>
            <th className="text-left p-2">{c.b.label}</th>
          </tr>
        </thead>
        <tbody>
          {c.rows.map((r) => (
            <tr key={r.dimension} className="border-t border-neutral-200">
              <td className="p-2 font-medium">{r.dimension}</td>
              <td className="p-2">{r.a}</td>
              <td className="p-2">{r.b}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <section id="when-a" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">When to use {c.a.label}</h2>
        <p className="text-neutral-700">{c.whenUseA}</p>
      </section>
      <section id="when-b" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">When to use {c.b.label}</h2>
        <p className="text-neutral-700">{c.whenUseB}</p>
      </section>
      <section id="overlap" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">Where they overlap</h2>
        <p className="text-neutral-700">{c.overlap}</p>
      </section>

      <FAQBlock faqs={c.faqs} />
      <SourcesBlock sources={c.sources} />

      <SchemaOrg data={graphSchema([
        articleSchema({ title: c.title, description: c.overlap, url, dateModified: c.dateModified, authorSlug: c.authorSlug }),
        faqPageSchema(c.faqs, url),
        breadcrumbSchema([
          { name: "Home", url: "https://kwvrs.com/" },
          { name: "Compare", url: "https://kwvrs.com/compare" },
          { name: c.title, url },
        ]),
      ])} />
    </article>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/pages/templates/Comparison.tsx src/data/comparisons.ts
git commit -m "feat(templates): add Comparison + comparisons data scaffold"
```

---

### Task E3: `CaseTypeHub.tsx` (archetype 3)

**Files:** Create `src/pages/templates/CaseTypeHub.tsx`.

- [ ] **Step 1: Write component**

```tsx
import { useParams, Link } from "react-router-dom";
import { getCaseType } from "@/data/caseTypes";
import { services } from "@/data/services";
import { credentials as allCredentials } from "@/data/credentials";
import { team } from "@/data/team";
import { states } from "@/data/states";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQBlock from "@/components/FAQBlock";
import SourcesBlock from "@/components/SourcesBlock";
import AuthorByline from "@/components/AuthorByline";
import RelatedContent from "@/components/RelatedContent";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, articleSchema, faqPageSchema, breadcrumbSchema, ORG_URL } from "@/lib/schema";

export default function CaseTypeHub() {
  const { slug = "" } = useParams();
  const caseType = getCaseType(slug);
  if (!caseType) return <div className="p-8">Case type not found.</div>;
  const url = `${ORG_URL}/case-types/${caseType.slug}`;

  const linkedServices = services.filter((s) => caseType.relevantServices.includes(s.slug));
  const linkedCredentials = allCredentials.filter((c) => caseType.relevantCredentials.includes(c.slug));
  const relevantExperts = team.filter((m) => m.specialties.some((sp) => sp.toLowerCase().includes(caseType.name.toLowerCase())));

  const related = linkedServices.slice(0, 3).map((s) => ({
    title: `${s.name} for ${caseType.name}`,
    href: `/services/${s.slug}/case/${caseType.slug}`,
    description: s.shortName,
  }));

  return (
    <article className="max-w-5xl mx-auto px-4 py-8">
      <Breadcrumbs items={[
        { name: "Home", url: "/" },
        { name: "Case Types", url: "/case-types" },
        { name: caseType.name, url: `/case-types/${caseType.slug}` },
      ]} />
      <h1 className="font-serif text-4xl text-navy mb-4">{caseType.name}</h1>
      <AuthorByline />
      <p className="text-lg text-neutral-700 mb-8">{caseType.summary}</p>

      <section id="vocational-impact" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">Vocational impact</h2>
        <p className="text-neutral-700">{caseType.vocationalImpact}</p>
      </section>
      <section id="economic-exposure" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">Economic exposure</h2>
        <p className="text-neutral-700">{caseType.economicExposure}</p>
      </section>
      {caseType.lifeCareImpact && (
        <section id="life-care" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">Life care planning considerations</h2>
          <p className="text-neutral-700">{caseType.lifeCareImpact}</p>
        </section>
      )}

      {linkedCredentials.length > 0 && (
        <section id="credentials" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">Relevant credentials</h2>
          <ul className="list-disc ml-5 text-neutral-700">
            {linkedCredentials.map((c) => (
              <li key={c.slug}>
                <Link to={`/credentials/${c.slug}`} className="text-teal hover:underline">
                  {c.name} ({c.abbreviation})
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {relevantExperts.length > 0 && (
        <section id="experts" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">KWVRS experts</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {relevantExperts.map((m) => (
              <li key={m.slug}>
                <Link to={`/team/${m.slug}`} className="text-teal hover:underline">{m.name}</Link>
                <span className="text-neutral-600"> — {m.title}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section id="by-state" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">{caseType.name} services by state</h2>
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
          {states.map((s) => (
            <li key={s.slug}>
              <Link to={`/case-types/${caseType.slug}/${s.slug}`} className="text-teal hover:underline">
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <FAQBlock faqs={caseType.faqs} />
      <RelatedContent items={related} heading="Related services" />
      <SourcesBlock sources={caseType.sources} />

      <SchemaOrg data={graphSchema([
        articleSchema({ title: caseType.name, description: caseType.summary, url }),
        faqPageSchema(caseType.faqs, url),
        breadcrumbSchema([
          { name: "Home", url: "https://kwvrs.com/" },
          { name: "Case Types", url: "https://kwvrs.com/case-types" },
          { name: caseType.name, url },
        ]),
      ])} />
    </article>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/templates/CaseTypeHub.tsx
git commit -m "feat(templates): add CaseTypeHub"
```

---

### Task E4: `CaseTypeState.tsx` (archetype 4)

**Files:** Create `src/pages/templates/CaseTypeState.tsx`.

- [ ] **Step 1: Write component**

```tsx
import { useParams, Link } from "react-router-dom";
import { getCaseType } from "@/data/caseTypes";
import { states } from "@/data/states";
import { team } from "@/data/team";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQBlock from "@/components/FAQBlock";
import SourcesBlock from "@/components/SourcesBlock";
import AuthorByline from "@/components/AuthorByline";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, serviceSchema, localBusinessSchema, faqPageSchema, breadcrumbSchema, ORG_URL } from "@/lib/schema";

export default function CaseTypeState() {
  const { typeSlug = "", stateSlug = "" } = useParams();
  const caseType = getCaseType(typeSlug);
  const state = states.find((s) => s.slug === stateSlug);
  if (!caseType || !state) return <div className="p-8">Not found.</div>;

  const url = `${ORG_URL}/case-types/${caseType.slug}/${state.slug}`;
  const expertsInState = team.filter((m) => m.statesServed.includes(state.abbreviation));

  const localizedFaqs = caseType.faqs.slice(0, 4).map((f) => ({
    question: f.question.replace(/in your state|nationwide/gi, `in ${state.name}`),
    answer: f.answer.replace(/in your state|nationwide/gi, `in ${state.name}`),
  }));

  return (
    <article className="max-w-5xl mx-auto px-4 py-8">
      <Breadcrumbs items={[
        { name: "Home", url: "/" },
        { name: "Case Types", url: "/case-types" },
        { name: caseType.name, url: `/case-types/${caseType.slug}` },
        { name: state.name, url: `/case-types/${caseType.slug}/${state.slug}` },
      ]} />
      <h1 className="font-serif text-4xl text-navy mb-4">
        {caseType.name} Expert Services in {state.name}
      </h1>
      <AuthorByline />
      <p className="text-lg text-neutral-700 mb-8">
        KWVRS provides {caseType.name.toLowerCase()} vocational, life care planning, and forensic economic analysis for attorneys handling cases in {state.name}.
      </p>

      <section id="overview" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">Overview</h2>
        <p className="text-neutral-700">{caseType.summary}</p>
      </section>
      <section id="jurisdictional-notes" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">{state.name} jurisdictional notes</h2>
        <p className="text-neutral-700">
          Matters involving {caseType.name.toLowerCase()} in {state.name} are typically venued in state trial courts, with expert testimony governed by the state's applicable evidentiary standard. KWVRS experts have testified in {state.name} and are familiar with local procedural requirements.
        </p>
      </section>

      {expertsInState.length > 0 && (
        <section id="experts" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">Experts serving {state.name}</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {expertsInState.slice(0, 6).map((m) => (
              <li key={m.slug}>
                <Link to={`/team/${m.slug}`} className="text-teal hover:underline">{m.name}</Link>
                <span className="text-neutral-600"> — {m.title}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <FAQBlock faqs={localizedFaqs} />
      <SourcesBlock sources={caseType.sources.slice(0, 5)} />

      <SchemaOrg data={graphSchema([
        serviceSchema({
          slug: `${caseType.slug}/${state.slug}`,
          name: `${caseType.name} Expert Services in ${state.name}`,
          description: `Vocational, life care planning, and forensic economic services for ${caseType.name.toLowerCase()} cases in ${state.name}.`,
          areaServed: { "@type": "AdministrativeArea", name: state.name },
        }),
        localBusinessSchema(undefined, state.name),
        faqPageSchema(localizedFaqs, url),
        breadcrumbSchema([
          { name: "Home", url: "https://kwvrs.com/" },
          { name: "Case Types", url: "https://kwvrs.com/case-types" },
          { name: caseType.name, url: `https://kwvrs.com/case-types/${caseType.slug}` },
          { name: state.name, url },
        ]),
      ])} />
    </article>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/templates/CaseTypeState.tsx
git commit -m "feat(templates): add CaseTypeState (archetype 4)"
```

---

### Task E5: `ServiceCaseType.tsx` (archetype 5)

**Files:** Create `src/pages/templates/ServiceCaseType.tsx`.

- [ ] **Step 1: Write component**

```tsx
import { useParams } from "react-router-dom";
import { services } from "@/data/services";
import { getCaseType } from "@/data/caseTypes";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQBlock from "@/components/FAQBlock";
import SourcesBlock from "@/components/SourcesBlock";
import AuthorByline from "@/components/AuthorByline";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, serviceSchema, faqPageSchema, breadcrumbSchema, ORG_URL } from "@/lib/schema";

export default function ServiceCaseType() {
  const { serviceSlug = "", typeSlug = "" } = useParams();
  const service = services.find((s) => s.slug === serviceSlug);
  const caseType = getCaseType(typeSlug);
  if (!service || !caseType) return <div className="p-8">Not found.</div>;

  const url = `${ORG_URL}/services/${service.slug}/case/${caseType.slug}`;
  const title = `${service.name} for ${caseType.name} Cases`;

  return (
    <article className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumbs items={[
        { name: "Home", url: "/" },
        { name: "Services", url: "/services" },
        { name: service.name, url: `/services/${service.slug}` },
        { name: caseType.name, url: `/services/${service.slug}/case/${caseType.slug}` },
      ]} />
      <h1 className="font-serif text-4xl text-navy mb-4">{title}</h1>
      <AuthorByline />
      <p className="text-lg text-neutral-700 mb-8">
        {service.shortName} applied to {caseType.name.toLowerCase()} litigation: methodology, deliverables, and case-specific considerations.
      </p>

      <section id="application" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">How {service.name} applies to {caseType.name}</h2>
        <p className="text-neutral-700">{caseType.vocationalImpact || service.description}</p>
      </section>
      <section id="deliverables" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">Typical deliverables</h2>
        <p className="text-neutral-700">
          A written expert report, supporting data appendices, and, when retained, deposition and trial testimony.
        </p>
      </section>

      <FAQBlock faqs={caseType.faqs.slice(0, 4)} />
      <SourcesBlock sources={caseType.sources.slice(0, 5)} />

      <SchemaOrg data={graphSchema([
        serviceSchema({
          slug: `${service.slug}/case/${caseType.slug}`,
          name: title,
          description: `${service.name} methodology applied to ${caseType.name.toLowerCase()} cases.`,
        }),
        faqPageSchema(caseType.faqs.slice(0, 4), url),
        breadcrumbSchema([
          { name: "Home", url: "https://kwvrs.com/" },
          { name: "Services", url: "https://kwvrs.com/services" },
          { name: service.name, url: `https://kwvrs.com/services/${service.slug}` },
          { name: caseType.name, url },
        ]),
      ])} />
    </article>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/templates/ServiceCaseType.tsx
git commit -m "feat(templates): add ServiceCaseType (archetype 5)"
```

---

### Task E6: `CredentialHub.tsx` (archetype 6)

**Files:** Create `src/pages/templates/CredentialHub.tsx`.

- [ ] **Step 1: Write component**

```tsx
import { useParams, Link } from "react-router-dom";
import { getCredential } from "@/data/credentials";
import { team } from "@/data/team";
import { states } from "@/data/states";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQBlock from "@/components/FAQBlock";
import SourcesBlock from "@/components/SourcesBlock";
import AuthorByline from "@/components/AuthorByline";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, credentialSchema, faqPageSchema, breadcrumbSchema, ORG_URL } from "@/lib/schema";

export default function CredentialHub() {
  const { slug = "" } = useParams();
  const cred = getCredential(slug);
  if (!cred) return <div className="p-8">Credential not found.</div>;
  const url = `${ORG_URL}/credentials/${cred.slug}`;
  const experts = team.filter((m) => m.credentials.some((c) => c.toLowerCase() === cred.abbreviation.toLowerCase()));

  return (
    <article className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumbs items={[
        { name: "Home", url: "/" },
        { name: "Credentials", url: "/credentials" },
        { name: cred.abbreviation, url: `/credentials/${cred.slug}` },
      ]} />
      <h1 className="font-serif text-4xl text-navy mb-4">{cred.name} ({cred.abbreviation})</h1>
      <AuthorByline />
      <p className="text-lg text-neutral-700 mb-8">{cred.scope}</p>

      <section id="issuer" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">Issued by</h2>
        <p className="text-neutral-700">
          {cred.issuerUrl ? (
            <a href={cred.issuerUrl} target="_blank" rel="noopener" className="text-teal hover:underline">
              {cred.issuer}
            </a>
          ) : cred.issuer}
        </p>
      </section>

      {cred.requirements.length > 0 && (
        <section id="requirements" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">Requirements</h2>
          <ul className="list-disc ml-5 text-neutral-700">
            {cred.requirements.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </section>
      )}

      {cred.daubertHistory && (
        <section id="daubert" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">Daubert admissibility</h2>
          <p className="text-neutral-700">{cred.daubertHistory}</p>
        </section>
      )}

      {experts.length > 0 && (
        <section id="experts" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">KWVRS experts holding {cred.abbreviation}</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {experts.map((m) => (
              <li key={m.slug}>
                <Link to={`/team/${m.slug}`} className="text-teal hover:underline">{m.name}</Link>
                <span className="text-neutral-600"> — {m.title}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section id="by-state" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">{cred.abbreviation} by state</h2>
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
          {states.map((s) => (
            <li key={s.slug}>
              <Link to={`/credentials/${cred.slug}/${s.slug}`} className="text-teal hover:underline">
                {cred.abbreviation} in {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <FAQBlock faqs={cred.faqs} />
      <SourcesBlock sources={cred.sources} />

      <SchemaOrg data={graphSchema([
        credentialSchema({
          slug: cred.slug, name: cred.name, abbreviation: cred.abbreviation,
          issuer: cred.issuer, issuerUrl: cred.issuerUrl, scope: cred.scope,
        }),
        faqPageSchema(cred.faqs, url),
        breadcrumbSchema([
          { name: "Home", url: "https://kwvrs.com/" },
          { name: "Credentials", url: "https://kwvrs.com/credentials" },
          { name: cred.abbreviation, url },
        ]),
      ])} />
    </article>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/templates/CredentialHub.tsx
git commit -m "feat(templates): add CredentialHub (archetype 6)"
```

---

### Task E7: `CredentialState.tsx` (archetype 7)

**Files:** Create `src/pages/templates/CredentialState.tsx`.

- [ ] **Step 1: Write component**

```tsx
import { useParams, Link } from "react-router-dom";
import { getCredential } from "@/data/credentials";
import { states } from "@/data/states";
import { team } from "@/data/team";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQBlock from "@/components/FAQBlock";
import SourcesBlock from "@/components/SourcesBlock";
import AuthorByline from "@/components/AuthorByline";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, credentialSchema, localBusinessSchema, faqPageSchema, breadcrumbSchema, ORG_URL } from "@/lib/schema";

export default function CredentialState() {
  const { credSlug = "", stateSlug = "" } = useParams();
  const cred = getCredential(credSlug);
  const state = states.find((s) => s.slug === stateSlug);
  if (!cred || !state) return <div className="p-8">Not found.</div>;

  const url = `${ORG_URL}/credentials/${cred.slug}/${state.slug}`;
  const reciprocity = cred.stateReciprocity[state.slug] ?? "na";
  const experts = team.filter(
    (m) => m.statesServed.includes(state.abbreviation) && m.credentials.some((c) => c.toLowerCase() === cred.abbreviation.toLowerCase())
  );

  return (
    <article className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumbs items={[
        { name: "Home", url: "/" },
        { name: "Credentials", url: "/credentials" },
        { name: cred.abbreviation, url: `/credentials/${cred.slug}` },
        { name: state.name, url: `/credentials/${cred.slug}/${state.slug}` },
      ]} />
      <h1 className="font-serif text-4xl text-navy mb-4">{cred.abbreviation} in {state.name}</h1>
      <AuthorByline />
      <p className="text-lg text-neutral-700 mb-8">
        Licensing and practice information for {cred.name} in {state.name}, and KWVRS experts holding the credential who serve {state.name}.
      </p>

      <section id="reciprocity" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">Reciprocity status</h2>
        <p className="text-neutral-700">Reciprocity: <strong>{reciprocity}</strong>.</p>
      </section>

      {experts.length > 0 && (
        <section id="experts" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">{cred.abbreviation} experts serving {state.name}</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {experts.map((m) => (
              <li key={m.slug}>
                <Link to={`/team/${m.slug}`} className="text-teal hover:underline">{m.name}</Link>
                <span className="text-neutral-600"> — {m.title}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <FAQBlock faqs={cred.faqs.slice(0, 4)} />
      <SourcesBlock sources={cred.sources.slice(0, 5)} />

      <SchemaOrg data={graphSchema([
        credentialSchema({ slug: cred.slug, name: cred.name, abbreviation: cred.abbreviation, issuer: cred.issuer, issuerUrl: cred.issuerUrl, scope: cred.scope }),
        localBusinessSchema(undefined, state.name),
        faqPageSchema(cred.faqs.slice(0, 4), url),
        breadcrumbSchema([
          { name: "Home", url: "https://kwvrs.com/" },
          { name: "Credentials", url: "https://kwvrs.com/credentials" },
          { name: cred.abbreviation, url: `https://kwvrs.com/credentials/${cred.slug}` },
          { name: state.name, url },
        ]),
      ])} />
    </article>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/templates/CredentialState.tsx
git commit -m "feat(templates): add CredentialState (archetype 7)"
```

---

### Task E8: `ExpertProfile.tsx` (archetype 8)

**Files:** Create `src/pages/templates/ExpertProfile.tsx`.

- [ ] **Step 1: Write component**

```tsx
import { useParams, Link } from "react-router-dom";
import { team } from "@/data/team";
import Breadcrumbs from "@/components/Breadcrumbs";
import AuthorByline from "@/components/AuthorByline";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, personSchema, organizationSchema, breadcrumbSchema, ORG_URL } from "@/lib/schema";

export default function ExpertProfile() {
  const { slug = "" } = useParams();
  const m = team.find((t) => t.slug === slug);
  if (!m) return <div className="p-8">Expert not found.</div>;
  const url = `${ORG_URL}/team/${m.slug}`;

  return (
    <article className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumbs items={[
        { name: "Home", url: "/" },
        { name: "Team", url: "/team" },
        { name: m.name, url: `/team/${m.slug}` },
      ]} />

      <div className="flex flex-col md:flex-row gap-6 mb-8">
        {m.imageUrl && (
          <img src={m.imageUrl} alt={m.name} className="w-48 h-64 object-cover object-top rounded-lg" />
        )}
        <div>
          <h1 className="font-serif text-4xl text-navy mb-2">{m.name}</h1>
          <p className="text-lg text-teal mb-2">{m.title}</p>
          {m.credentials.length > 0 && (
            <p className="text-sm text-neutral-600 mb-4">{m.credentials.join(", ")}</p>
          )}
          <AuthorByline />
        </div>
      </div>

      <section id="bio" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">Biography</h2>
        <p className="text-neutral-700 whitespace-pre-line">{m.fullBio || m.bio}</p>
      </section>

      {m.education && m.education.length > 0 && (
        <section id="education" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">Education</h2>
          <ul className="list-disc ml-5 text-neutral-700">
            {m.education.map((e) => (
              <li key={`${e.degree}-${e.institution}`}>
                {e.degree}, {e.institution}{e.year ? ` (${e.year})` : ""}
              </li>
            ))}
          </ul>
        </section>
      )}

      {m.specialties.length > 0 && (
        <section id="specialties" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">Specialties</h2>
          <ul className="flex flex-wrap gap-2">
            {m.specialties.map((s) => (
              <li key={s} className="px-3 py-1 bg-neutral-100 rounded text-sm">{s}</li>
            ))}
          </ul>
        </section>
      )}

      {m.statesServed.length > 0 && (
        <section id="states" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">States served</h2>
          <p className="text-neutral-700">{m.statesServed.join(", ")}</p>
        </section>
      )}

      {m.publications && m.publications.length > 0 && (
        <section id="publications" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">Publications</h2>
          <ul className="list-disc ml-5 text-neutral-700">
            {m.publications.map((p) => (
              <li key={p.title}>
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener" className="text-teal hover:underline">{p.title}</a>
                ) : p.title}
                <span className="text-neutral-500"> — {p.venue} ({p.year})</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {m.priorTestimony && (
        <section id="testimony" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">Prior testimony</h2>
          <p className="text-neutral-700 whitespace-pre-line">{m.priorTestimony}</p>
        </section>
      )}

      {m.cvUrl && (
        <p className="mb-6">
          <a href={m.cvUrl} target="_blank" rel="noopener" className="text-teal hover:underline">Download CV (PDF)</a>
        </p>
      )}

      <div className="mt-8">
        <Link to="/schedule-consultation" className="inline-block px-6 py-3 bg-navy text-white rounded-lg hover:bg-navy/90">
          Schedule a consultation
        </Link>
      </div>

      <SchemaOrg data={graphSchema([
        organizationSchema(),
        personSchema({
          slug: m.slug, name: m.name, jobTitle: m.title,
          credentials: m.credentials, specialties: m.specialties,
          imageUrl: m.imageUrl, bio: m.bio,
        }),
        breadcrumbSchema([
          { name: "Home", url: "https://kwvrs.com/" },
          { name: "Team", url: "https://kwvrs.com/team" },
          { name: m.name, url },
        ]),
      ])} />
    </article>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/templates/ExpertProfile.tsx
git commit -m "feat(templates): add ExpertProfile (archetype 8)"
```

---

### Task E9: `JourneyStage.tsx` (archetype 9)

**Files:** Create `src/pages/templates/JourneyStage.tsx` and `src/data/journeys.ts`.

- [ ] **Step 1: Create `src/data/journeys.ts`**

```ts
import type { Faq, Source } from "./types";

export type JourneyStageSlug = "considering" | "retaining" | "preparing-deposition" | "trial";

export interface JourneyStage {
  stage: JourneyStageSlug;
  caseTypeSlug: string;
  intro: string;
  checklist: string[];
  questionsToAsk: string[];
  timeline: string;
  requiredDocuments: string[];
  pitfalls: string[];
  faqs: Faq[];
  sources: Source[];
  dateModified?: string;
}

export const journeys: JourneyStage[] = [];

export function getJourney(stage: string, caseTypeSlug: string): JourneyStage | undefined {
  return journeys.find((j) => j.stage === stage && j.caseTypeSlug === caseTypeSlug);
}
```

- [ ] **Step 2: Create `src/pages/templates/JourneyStage.tsx`**

```tsx
import { useParams } from "react-router-dom";
import { getJourney } from "@/data/journeys";
import { getCaseType } from "@/data/caseTypes";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQBlock from "@/components/FAQBlock";
import SourcesBlock from "@/components/SourcesBlock";
import AuthorByline from "@/components/AuthorByline";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, howToSchema, faqPageSchema, breadcrumbSchema, ORG_URL } from "@/lib/schema";

const STAGE_LABELS: Record<string, string> = {
  considering: "Considering an Expert",
  retaining: "Retaining an Expert",
  "preparing-deposition": "Preparing for Deposition",
  trial: "Trial Testimony",
};

export default function JourneyStage() {
  const { stage = "", caseTypeSlug = "" } = useParams();
  const j = getJourney(stage, caseTypeSlug);
  const caseType = getCaseType(caseTypeSlug);
  if (!j || !caseType) return <div className="p-8">Not found.</div>;

  const stageLabel = STAGE_LABELS[stage] ?? stage;
  const title = `${stageLabel} for ${caseType.name} Cases`;
  const url = `${ORG_URL}/attorneys/${stage}/${caseTypeSlug}`;

  return (
    <article className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumbs items={[
        { name: "Home", url: "/" },
        { name: "Attorneys", url: "/attorneys" },
        { name: stageLabel, url: `/attorneys/${stage}` },
        { name: caseType.name, url: `/attorneys/${stage}/${caseTypeSlug}` },
      ]} />
      <h1 className="font-serif text-4xl text-navy mb-4">{title}</h1>
      <AuthorByline dateModified={j.dateModified} />
      <p className="text-lg text-neutral-700 mb-8">{j.intro}</p>

      <section id="checklist" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">Checklist</h2>
        <ol className="list-decimal ml-5 text-neutral-700 space-y-1">
          {j.checklist.map((c, i) => <li key={i}>{c}</li>)}
        </ol>
      </section>
      <section id="questions" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">Questions to ask the expert</h2>
        <ul className="list-disc ml-5 text-neutral-700 space-y-1">
          {j.questionsToAsk.map((q, i) => <li key={i}>{q}</li>)}
        </ul>
      </section>
      <section id="timeline" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">Timeline</h2>
        <p className="text-neutral-700">{j.timeline}</p>
      </section>
      <section id="documents" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">Required documents</h2>
        <ul className="list-disc ml-5 text-neutral-700 space-y-1">
          {j.requiredDocuments.map((d, i) => <li key={i}>{d}</li>)}
        </ul>
      </section>
      <section id="pitfalls" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">Common pitfalls</h2>
        <ul className="list-disc ml-5 text-neutral-700 space-y-1">
          {j.pitfalls.map((p, i) => <li key={i}>{p}</li>)}
        </ul>
      </section>

      <FAQBlock faqs={j.faqs} />
      <SourcesBlock sources={j.sources} />

      <SchemaOrg data={graphSchema([
        howToSchema({ name: title, description: j.intro, steps: j.checklist }),
        faqPageSchema(j.faqs, url),
        breadcrumbSchema([
          { name: "Home", url: "https://kwvrs.com/" },
          { name: "Attorneys", url: "https://kwvrs.com/attorneys" },
          { name: stageLabel, url: `https://kwvrs.com/attorneys/${stage}` },
          { name: caseType.name, url },
        ]),
      ])} />
    </article>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/pages/templates/JourneyStage.tsx src/data/journeys.ts
git commit -m "feat(templates): add JourneyStage + journeys data scaffold"
```

---

### Task E10: `ServiceTransactional.tsx` (archetype 10)

**Files:** Create `src/pages/templates/ServiceTransactional.tsx`.

- [ ] **Step 1: Write component**

```tsx
import { useParams, Link } from "react-router-dom";
import { services } from "@/data/services";
import Breadcrumbs from "@/components/Breadcrumbs";
import AuthorByline from "@/components/AuthorByline";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, serviceSchema, breadcrumbSchema, ORG_URL } from "@/lib/schema";

type Variant = "cost" | "process" | "timeline";

const LABEL: Record<Variant, string> = {
  cost: "Cost",
  process: "Process",
  timeline: "Timeline",
};

export default function ServiceTransactional({ variant }: { variant: Variant }) {
  const { serviceSlug = "" } = useParams();
  const s = services.find((x) => x.slug === serviceSlug);
  if (!s) return <div className="p-8">Service not found.</div>;
  const url = `${ORG_URL}/services/${s.slug}/${variant}`;
  const title = `${s.name} ${LABEL[variant]}`;

  return (
    <article className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumbs items={[
        { name: "Home", url: "/" },
        { name: "Services", url: "/services" },
        { name: s.name, url: `/services/${s.slug}` },
        { name: LABEL[variant], url: `/services/${s.slug}/${variant}` },
      ]} />
      <h1 className="font-serif text-4xl text-navy mb-4">{title}</h1>
      <AuthorByline />

      {variant === "cost" && s.cost && (
        <>
          <section id="range" className="mb-6">
            <h2 className="font-serif text-2xl text-navy mb-2">Typical range</h2>
            <p className="text-neutral-700">{s.cost.range}</p>
          </section>
          <section id="drivers" className="mb-6">
            <h2 className="font-serif text-2xl text-navy mb-2">What drives cost</h2>
            <ul className="list-disc ml-5 text-neutral-700 space-y-1">
              {s.cost.drivers.map((d, i) => <li key={i}>{d}</li>)}
            </ul>
          </section>
          <section id="billing" className="mb-6">
            <h2 className="font-serif text-2xl text-navy mb-2">Billing structure</h2>
            <p className="text-neutral-700">{s.cost.billingStructure}</p>
          </section>
        </>
      )}

      {variant === "process" && s.process && (
        <section id="process" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">Engagement process</h2>
          <ol className="list-decimal ml-5 text-neutral-700 space-y-2">
            {s.process.map((step) => (
              <li key={step.step}>
                <strong>{step.step}:</strong> {step.description}
              </li>
            ))}
          </ol>
        </section>
      )}

      {variant === "timeline" && s.timeline && (
        <section id="timeline" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">Typical timeline</h2>
          <ul className="divide-y divide-neutral-200">
            {s.timeline.map((p) => (
              <li key={p.phase} className="py-3">
                <strong>{p.phase}</strong>
                <span className="text-neutral-500 ml-2">{p.duration}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-8">
        <Link to="/schedule-consultation" className="inline-block px-6 py-3 bg-navy text-white rounded-lg hover:bg-navy/90">
          Schedule a consultation
        </Link>
      </div>

      <SchemaOrg data={graphSchema([
        serviceSchema({
          slug: `${s.slug}/${variant}`,
          name: title,
          description: `${s.name} ${LABEL[variant].toLowerCase()} details.`,
        }),
        breadcrumbSchema([
          { name: "Home", url: "https://kwvrs.com/" },
          { name: "Services", url: "https://kwvrs.com/services" },
          { name: s.name, url: `https://kwvrs.com/services/${s.slug}` },
          { name: LABEL[variant], url },
        ]),
      ])} />
    </article>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/templates/ServiceTransactional.tsx
git commit -m "feat(templates): add ServiceTransactional (archetype 10)"
```

---

### Task E11: `MethodologyExplainer.tsx` (archetype 11)

**Files:** Create `src/pages/templates/MethodologyExplainer.tsx`.

- [ ] **Step 1: Write component**

```tsx
import { useParams } from "react-router-dom";
import { getMethod } from "@/data/methods";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQBlock from "@/components/FAQBlock";
import SourcesBlock from "@/components/SourcesBlock";
import AuthorByline from "@/components/AuthorByline";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, articleSchema, howToSchema, faqPageSchema, breadcrumbSchema, ORG_URL } from "@/lib/schema";

export default function MethodologyExplainer() {
  const { slug = "" } = useParams();
  const m = getMethod(slug);
  if (!m) return <div className="p-8">Method not found.</div>;
  const url = `${ORG_URL}/methods/${m.slug}`;

  return (
    <article className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumbs items={[
        { name: "Home", url: "/" },
        { name: "Methods", url: "/methods" },
        { name: m.name, url: `/methods/${m.slug}` },
      ]} />
      <h1 className="font-serif text-4xl text-navy mb-4">{m.name}</h1>
      <AuthorByline />
      <p className="text-lg text-neutral-700 mb-8">{m.summary}</p>

      <section id="when-used" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">When it is used</h2>
        <p className="text-neutral-700">{m.whenUsed}</p>
      </section>
      {m.steps.length > 0 && (
        <section id="steps" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">Step-by-step</h2>
          <ol className="list-decimal ml-5 text-neutral-700 space-y-2">
            {m.steps.map((s, i) => <li key={i}>{s}</li>)}
          </ol>
        </section>
      )}
      {m.dataSources.length > 0 && (
        <section id="data-sources" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">Data sources</h2>
          <ul className="list-disc ml-5 text-neutral-700 space-y-1">
            {m.dataSources.map((d, i) => <li key={i}>{d}</li>)}
          </ul>
        </section>
      )}
      <section id="limitations" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">Limitations</h2>
        <p className="text-neutral-700">{m.limitations}</p>
      </section>
      <section id="daubert" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">Daubert admissibility</h2>
        <p className="text-neutral-700">{m.daubertHistory}</p>
      </section>

      <FAQBlock faqs={m.faqs} />
      <SourcesBlock sources={m.sources} />

      <SchemaOrg data={graphSchema([
        articleSchema({ title: m.name, description: m.summary, url }),
        howToSchema({ name: m.name, description: m.summary, steps: m.steps }),
        faqPageSchema(m.faqs, url),
        breadcrumbSchema([
          { name: "Home", url: "https://kwvrs.com/" },
          { name: "Methods", url: "https://kwvrs.com/methods" },
          { name: m.name, url },
        ]),
      ])} />
    </article>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/templates/MethodologyExplainer.tsx
git commit -m "feat(templates): add MethodologyExplainer (archetype 11)"
```

---

## Section F — 7 new hub pages

Each hub lists its children from data. Pattern: `Breadcrumbs` → `<h1>` → intro paragraph → grid of cards linking to children.

### Task F1: `CaseTypesHubPage.tsx`

**Files:** Create `src/pages/hubs/CaseTypesHubPage.tsx`.

- [ ] **Step 1: Write component**

```tsx
import { Link } from "react-router-dom";
import { caseTypes } from "@/data/caseTypes";
import Breadcrumbs from "@/components/Breadcrumbs";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, articleSchema, breadcrumbSchema, ORG_URL } from "@/lib/schema";

export default function CaseTypesHubPage() {
  const url = `${ORG_URL}/case-types`;
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ name: "Home", url: "/" }, { name: "Case Types", url: "/case-types" }]} />
      <h1 className="font-serif text-4xl text-navy mb-4">Case Types</h1>
      <p className="text-lg text-neutral-700 mb-8">
        KWVRS provides vocational, life care planning, and forensic economic analysis across the most common case types in civil litigation.
      </p>
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {caseTypes.map((c) => (
          <li key={c.slug}>
            <Link to={`/case-types/${c.slug}`} className="block rounded-lg border border-neutral-200 p-4 hover:border-navy hover:shadow transition">
              <div className="font-semibold text-navy">{c.name}</div>
              {c.summary && <p className="text-sm text-neutral-600 mt-1 line-clamp-2">{c.summary}</p>}
            </Link>
          </li>
        ))}
      </ul>

      <SchemaOrg data={graphSchema([
        articleSchema({ title: "Case Types", description: "Directory of case types KWVRS experts support.", url }),
        breadcrumbSchema([
          { name: "Home", url: "https://kwvrs.com/" },
          { name: "Case Types", url },
        ]),
      ])} />
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/hubs/CaseTypesHubPage.tsx
git commit -m "feat(hubs): add CaseTypesHubPage"
```

---

### Tasks F2-F7: Remaining hubs

Each is the same pattern as F1 with the child list swapped. Write one file per hub:

- **F2 `CredentialsHubPage.tsx`** — iterates `credentials` from `@/data/credentials`, URL `/credentials`.
- **F3 `GuidesHubPage.tsx`** — iterates `guides` from `@/data/guides`, URL `/guides`.
- **F4 `ComparisonsHubPage.tsx`** — iterates `comparisons` from `@/data/comparisons`, URL `/compare`.
- **F5 `MethodsHubPage.tsx`** — iterates `methods` from `@/data/methods`, URL `/methods`.
- **F6 `JurisdictionsHubPage.tsx`** — iterates `states` from `@/data/states` plus a static section for federal circuits, URL `/jurisdictions`.
- **F7 `AttorneysHubPage.tsx`** — lists 4 journey stages × 12 case types as a grid, URL `/attorneys`.

For each, copy `CaseTypesHubPage.tsx`, change:
1. Import the correct data array.
2. Change `url`, `<h1>`, intro text, and iteration body.
3. Commit as its own task.

Full code for F7 (the most varied one):

```tsx
import { Link } from "react-router-dom";
import { caseTypes } from "@/data/caseTypes";
import Breadcrumbs from "@/components/Breadcrumbs";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, articleSchema, breadcrumbSchema, ORG_URL } from "@/lib/schema";

const STAGES: { slug: string; label: string }[] = [
  { slug: "considering", label: "Considering an Expert" },
  { slug: "retaining", label: "Retaining an Expert" },
  { slug: "preparing-deposition", label: "Preparing for Deposition" },
  { slug: "trial", label: "Trial Testimony" },
];

export default function AttorneysHubPage() {
  const url = `${ORG_URL}/attorneys`;
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ name: "Home", url: "/" }, { name: "Attorneys", url: "/attorneys" }]} />
      <h1 className="font-serif text-4xl text-navy mb-4">Resources for Attorneys</h1>
      <p className="text-lg text-neutral-700 mb-8">
        Stage-by-stage guides for retaining, preparing, and using KWVRS experts across each major case type.
      </p>

      {STAGES.map((stage) => (
        <section key={stage.slug} className="mb-8">
          <h2 className="font-serif text-2xl text-navy mb-4">{stage.label}</h2>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {caseTypes.map((c) => (
              <li key={c.slug}>
                <Link to={`/attorneys/${stage.slug}/${c.slug}`} className="block rounded-lg border border-neutral-200 p-3 hover:border-navy hover:shadow transition">
                  <div className="font-semibold text-navy">{c.name}</div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <SchemaOrg data={graphSchema([
        articleSchema({ title: "Resources for Attorneys", description: "Stage-by-stage guides for retaining KWVRS experts.", url }),
        breadcrumbSchema([{ name: "Home", url: "https://kwvrs.com/" }, { name: "Attorneys", url }]),
      ])} />
    </div>
  );
}
```

- [ ] **Step 1-6: One commit per hub file**

```bash
git add src/pages/hubs/CredentialsHubPage.tsx && git commit -m "feat(hubs): add CredentialsHubPage"
git add src/pages/hubs/GuidesHubPage.tsx && git commit -m "feat(hubs): add GuidesHubPage"
git add src/pages/hubs/ComparisonsHubPage.tsx && git commit -m "feat(hubs): add ComparisonsHubPage"
git add src/pages/hubs/MethodsHubPage.tsx && git commit -m "feat(hubs): add MethodsHubPage"
git add src/pages/hubs/JurisdictionsHubPage.tsx && git commit -m "feat(hubs): add JurisdictionsHubPage"
git add src/pages/hubs/AttorneysHubPage.tsx && git commit -m "feat(hubs): add AttorneysHubPage"
```

---

## Section G — Router + prerender + sitemap

### Task G1: Wire routes in `src/App.tsx`

**Files:** Modify `src/App.tsx`.

- [ ] **Step 1: Add lazy imports for new pages**

After the existing lazy imports block:

```tsx
const PillarGuide = lazy(() => import("@/pages/templates/PillarGuide"));
const Comparison = lazy(() => import("@/pages/templates/Comparison"));
const CaseTypeHub = lazy(() => import("@/pages/templates/CaseTypeHub"));
const CaseTypeState = lazy(() => import("@/pages/templates/CaseTypeState"));
const ServiceCaseType = lazy(() => import("@/pages/templates/ServiceCaseType"));
const CredentialHub = lazy(() => import("@/pages/templates/CredentialHub"));
const CredentialState = lazy(() => import("@/pages/templates/CredentialState"));
const ExpertProfile = lazy(() => import("@/pages/templates/ExpertProfile"));
const JourneyStage = lazy(() => import("@/pages/templates/JourneyStage"));
const ServiceTransactional = lazy(() => import("@/pages/templates/ServiceTransactional"));
const MethodologyExplainer = lazy(() => import("@/pages/templates/MethodologyExplainer"));

const CaseTypesHubPage = lazy(() => import("@/pages/hubs/CaseTypesHubPage"));
const CredentialsHubPage = lazy(() => import("@/pages/hubs/CredentialsHubPage"));
const GuidesHubPage = lazy(() => import("@/pages/hubs/GuidesHubPage"));
const ComparisonsHubPage = lazy(() => import("@/pages/hubs/ComparisonsHubPage"));
const MethodsHubPage = lazy(() => import("@/pages/hubs/MethodsHubPage"));
const JurisdictionsHubPage = lazy(() => import("@/pages/hubs/JurisdictionsHubPage"));
const AttorneysHubPage = lazy(() => import("@/pages/hubs/AttorneysHubPage"));
```

- [ ] **Step 2: Add routes inside `<Routes>` (above the `NotFound` catch-all)**

```tsx
{/* Hubs */}
<Route path="/case-types" element={<CaseTypesHubPage />} />
<Route path="/credentials" element={<CredentialsHubPage />} />
<Route path="/guides" element={<GuidesHubPage />} />
<Route path="/compare" element={<ComparisonsHubPage />} />
<Route path="/methods" element={<MethodsHubPage />} />
<Route path="/jurisdictions" element={<JurisdictionsHubPage />} />
<Route path="/attorneys" element={<AttorneysHubPage />} />

{/* Templates */}
<Route path="/guides/:slug" element={<PillarGuide />} />
<Route path="/compare/:slug" element={<Comparison />} />
<Route path="/case-types/:slug" element={<CaseTypeHub />} />
<Route path="/case-types/:typeSlug/:stateSlug" element={<CaseTypeState />} />
<Route path="/services/:serviceSlug/case/:typeSlug" element={<ServiceCaseType />} />
<Route path="/credentials/:slug" element={<CredentialHub />} />
<Route path="/credentials/:credSlug/:stateSlug" element={<CredentialState />} />
<Route path="/team/:slug" element={<ExpertProfile />} />
<Route path="/attorneys/:stage/:caseTypeSlug" element={<JourneyStage />} />
<Route path="/services/:serviceSlug/cost" element={<ServiceTransactional variant="cost" />} />
<Route path="/services/:serviceSlug/process" element={<ServiceTransactional variant="process" />} />
<Route path="/services/:serviceSlug/timeline" element={<ServiceTransactional variant="timeline" />} />
<Route path="/methods/:slug" element={<MethodologyExplainer />} />
```

- [ ] **Step 3: Verify dev server routes**

```bash
npm run dev
```

Visit each new URL (e.g., `/case-types`, `/credentials`, `/guides`). Empty data means hubs render empty grids and leaf routes show "not found" — that's expected until Phase 1 content ships.

- [ ] **Step 4: Commit**

```bash
git add src/App.tsx
git commit -m "feat(router): register 7 hubs + 11 template routes"
```

---

### Task G2: Add a data-driven sitemap generator

**Files:** Create `scripts/generate-sitemap.mjs`.

- [ ] **Step 1: Write script**

```mjs
import { readFileSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { execSync } from "child_process";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const SRC_DATA = join(ROOT, "src", "data");
const BASE = "https://kwvrs.com";

function extractSlugs(file) {
  const content = readFileSync(join(SRC_DATA, file), "utf-8");
  return [...content.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
}

function gitLastMod(file) {
  try {
    const raw = execSync(`git log -1 --format=%cI -- "${file}"`, { cwd: ROOT }).toString().trim();
    return raw || new Date().toISOString();
  } catch {
    return new Date().toISOString();
  }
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
```

- [ ] **Step 2: Wire into `package.json`**

Change the `build` script to:

```json
"build": "node scripts/generate-sitemap.mjs && tsc -b && vite build && node scripts/prerender.mjs",
```

- [ ] **Step 3: Run build, verify sitemap**

```bash
npm run build
```

Expected output includes "Sitemap generated: <N> URLs" where N reflects the added routes (~2,800+ once case-type × state and credential × state pages are counted).

- [ ] **Step 4: Commit**

```bash
git add scripts/generate-sitemap.mjs package.json
git commit -m "feat(seo): add data-driven sitemap generator"
```

---

### Task G3: Teach `prerender.mjs` about the new route types

**Files:** Modify `scripts/prerender.mjs`.

The existing prerender script generates HTML for the original ~1,280 routes. Extend it to also emit HTML for the 11 new templates × their data.

- [ ] **Step 1: Add new data extractions at the top of the script**

After the existing city/service/knowledge/insights extraction block, append:

```mjs
const caseTypeData = extractPairs(readFileSync(join(SRC_DATA, "caseTypes.ts"), "utf-8"), /slug:\s*"([^"]+)"/g, /\bname:\s*"([^"]+)"/g);
const credentialData = extractPairs(readFileSync(join(SRC_DATA, "credentials.ts"), "utf-8"), /slug:\s*"([^"]+)"/g, /\bname:\s*"([^"]+)"/g);
const methodData = extractPairs(readFileSync(join(SRC_DATA, "methods.ts"), "utf-8"), /slug:\s*"([^"]+)"/g, /\bname:\s*"([^"]+)"/g);
const teamData = extractPairs(readFileSync(join(SRC_DATA, "team.ts"), "utf-8"), /slug:\s*"([^"]+)"/g, /\bname:\s*"([^"]+)"/g);
```

- [ ] **Step 2: Add the generation loops**

After the existing generation blocks, add:

```mjs
// Hubs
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

// Case type hubs
for (const c of caseTypeData) {
  writePage(`/case-types/${c.slug}`, buildPage({
    path: `/case-types/${c.slug}`,
    title: `${c.name} Expert Services | KWVRS`,
    description: `Vocational, life care planning, and forensic economic services for ${c.name.toLowerCase()} cases.`,
    innerHtml: `<h1>${c.name}</h1>`,
    schemaType: "Service",
  }));
  counts.core++;
  // Case type × state
  for (const s of stateData) {
    writePage(`/case-types/${c.slug}/${s.slug}`, buildPage({
      path: `/case-types/${c.slug}/${s.slug}`,
      title: `${c.name} Experts in ${s.name} | KWVRS`,
      description: `${c.name} expert services in ${s.name}.`,
      innerHtml: `<h1>${c.name} in ${s.name}</h1>`,
      schemaType: "LocalBusiness",
    }));
    counts.city++;
  }
}

// Credential hubs + credential × state
for (const c of credentialData) {
  writePage(`/credentials/${c.slug}`, buildPage({
    path: `/credentials/${c.slug}`,
    title: `${c.name} | KWVRS`,
    description: `${c.name} — scope, requirements, and KWVRS experts holding this credential.`,
    innerHtml: `<h1>${c.name}</h1>`,
    schemaType: "Article",
  }));
  counts.core++;
  for (const s of stateData) {
    writePage(`/credentials/${c.slug}/${s.slug}`, buildPage({
      path: `/credentials/${c.slug}/${s.slug}`,
      title: `${c.name} in ${s.name} | KWVRS`,
      description: `${c.name} licensing and reciprocity in ${s.name}.`,
      innerHtml: `<h1>${c.name} in ${s.name}</h1>`,
      schemaType: "LocalBusiness",
    }));
    counts.city++;
  }
}

// Methods
for (const m of methodData) {
  writePage(`/methods/${m.slug}`, buildPage({
    path: `/methods/${m.slug}`,
    title: `${m.name} | KWVRS`,
    description: `${m.name} methodology explained.`,
    innerHtml: `<h1>${m.name}</h1>`,
    schemaType: "Article",
  }));
  counts.core++;
}

// Team profiles
for (const t of teamData) {
  writePage(`/team/${t.slug}`, buildPage({
    path: `/team/${t.slug}`,
    title: `${t.name} | KWVRS`,
    description: `${t.name} — KWVRS expert profile.`,
    innerHtml: `<h1>${t.name}</h1>`,
    schemaType: "WebPage",
  }));
  counts.core++;
}

// Service transactional
for (const s of serviceData) {
  for (const variant of ["cost", "process", "timeline"]) {
    writePage(`/services/${s.slug}/${variant}`, buildPage({
      path: `/services/${s.slug}/${variant}`,
      title: `${s.name} ${variant.charAt(0).toUpperCase() + variant.slice(1)} | KWVRS`,
      description: `${s.name} ${variant} details.`,
      innerHtml: `<h1>${s.name} ${variant}</h1>`,
      schemaType: "Service",
    }));
    counts.core++;
  }
  // Service × case type
  for (const c of caseTypeData) {
    writePage(`/services/${s.slug}/case/${c.slug}`, buildPage({
      path: `/services/${s.slug}/case/${c.slug}`,
      title: `${s.name} for ${c.name} | KWVRS`,
      description: `${s.name} applied to ${c.name.toLowerCase()} cases.`,
      innerHtml: `<h1>${s.name} for ${c.name}</h1>`,
      schemaType: "Service",
    }));
    counts.core++;
  }
}

// Attorney journey stages × case types
for (const stage of ["considering", "retaining", "preparing-deposition", "trial"]) {
  for (const c of caseTypeData) {
    writePage(`/attorneys/${stage}/${c.slug}`, buildPage({
      path: `/attorneys/${stage}/${c.slug}`,
      title: `${stage.replace("-", " ")} — ${c.name} | KWVRS`,
      description: `Attorney guidance for ${stage.replace("-", " ")} in ${c.name.toLowerCase()} cases.`,
      innerHtml: `<h1>${c.name}: ${stage}</h1>`,
      schemaType: "Article",
    }));
    counts.core++;
  }
}
```

- [ ] **Step 3: Build and verify**

```bash
npm run build
```

Expected: prerender reports a total page count well above the current 1,280 (roughly 2,800+). No errors.

- [ ] **Step 4: Commit**

```bash
git add scripts/prerender.mjs
git commit -m "feat(prerender): generate HTML for all new route types"
```

---

## Section H — Final verification

### Task H1: Run full build + smoke test

- [ ] **Step 1: Clean build**

```bash
cd "/Users/chrisskerritt/Documents/New project/KWVRS"
rm -rf dist
npm run build
```

Expected: no errors, sitemap lists ~2,800+ URLs, prerender emits ~2,800+ HTML files.

- [ ] **Step 2: Sanity-check a few generated pages**

```bash
ls dist/case-types/traumatic-brain-injury/index.html
ls dist/credentials/crc/index.html
ls dist/methods/transferable-skills-analysis/index.html
ls dist/team/daniel-wolstein/index.html
ls dist/attorneys/retaining/medical-malpractice/index.html
```

All five should exist.

- [ ] **Step 3: Validate schema on one sample**

Open `dist/team/daniel-wolstein/index.html` and confirm it contains `"@type":"Person"` and `"@id":"https://kwvrs.com/team/daniel-wolstein#person"`.

- [ ] **Step 4: Run dev server and click through hubs**

```bash
npm run dev
```

Visit `/case-types`, `/credentials`, `/methods`, `/guides`, `/compare`, `/jurisdictions`, `/attorneys`. Each should render a hub page (possibly with empty child grids for guides/compare — that's expected).

- [ ] **Step 5: Commit any tweaks**

```bash
git add -A
git commit -m "chore: finalize foundation phase 0"
```

---

### Task H2: Update SEO audit doc with Phase-0-done status

- [ ] **Step 1: Edit `docs/SEO_AUDIT.md` §5 sequence**

Mark Phase 0 items complete:
- `robots.txt` ✓
- IndexNow key file ✓ (automation in Phase 4)
- `@id` graph + Person schema ✓
- Organization enrichment ✓

- [ ] **Step 2: Commit**

```bash
git add docs/SEO_AUDIT.md
git commit -m "docs(seo): mark Phase 0 foundation items as complete"
```

---

## Definition of done for this plan

- [ ] vitest installed, `schema.test.ts` passes 3 tests.
- [ ] `robots.txt` lists 14 explicit user-agents + IndexNow key reference + sitemap.
- [ ] IndexNow key file present at `public/<key>.txt`.
- [ ] `index.html` has OG defaults + robots meta + Bing/Google verification slots.
- [ ] `src/lib/schema.ts` exports `ORG_ID`, `WEBSITE_ID`, `graphSchema`, `personSchema`, `credentialSchema`, `howToSchema`, and updated signatures for existing builders.
- [ ] All existing schema call sites updated to new signatures. Build still generates 1,280 legacy pages without regression.
- [ ] `/team` emits `Person` entities for all ~30 team members in its `@graph`.
- [ ] `src/data/types.ts`, `caseTypes.ts`, `credentials.ts`, `methods.ts`, `guides.ts`, `comparisons.ts`, `journeys.ts` exist with type definitions and scaffolded entries.
- [ ] `Service` and `TeamMember` types extended with cost/process/timeline + education/publications/fullBio fields (all optional, backward-compatible).
- [ ] 6 shared components exist: `Breadcrumbs`, `FAQBlock`, `SourcesBlock`, `AuthorByline`, `TOCSidebar`, `RelatedContent`.
- [ ] 11 page templates exist and type-check.
- [ ] 7 hub pages exist and type-check.
- [ ] `src/App.tsx` has routes for all 7 hubs + 11 templates, above the catch-all.
- [ ] `scripts/generate-sitemap.mjs` runs before build; sitemap has ~2,800+ entries.
- [ ] `scripts/prerender.mjs` generates static HTML for all new routes.
- [ ] `npm run build` succeeds end-to-end.
- [ ] Dev server serves `/case-types`, `/credentials`, `/guides`, `/compare`, `/methods`, `/jurisdictions`, `/attorneys` without error.

At this point the framework is ready for Phase 1 content authoring (56 pages). That plan gets written next.
