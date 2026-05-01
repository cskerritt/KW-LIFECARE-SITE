import { useParams } from "react-router-dom";
import { comparisons } from "@/data/comparisons";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQBlock from "@/components/FAQBlock";
import SourcesBlock from "@/components/SourcesBlock";
import AuthorByline from "@/components/AuthorByline";
import PaginateNav from "@/components/PaginateNav";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, articleSchema, faqPageSchema, breadcrumbSchema } from "@/lib/schema";

export default function Comparison() {
  const { slug = "" } = useParams();
  const c = comparisons.find((x) => x.slug === slug);
  if (!c) return <div className="p-8">Comparison not found.</div>;
  const url = `https://kwlifecareplanning.com/compare/${c.slug}`;
  const idx = comparisons.findIndex((x) => x.slug === slug);
  const prev = idx > 0 ? { label: comparisons[idx - 1].title, href: `/compare/${comparisons[idx - 1].slug}` } : undefined;
  const next = idx < comparisons.length - 1 ? { label: comparisons[idx + 1].title, href: `/compare/${comparisons[idx + 1].slug}` } : undefined;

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
      <PaginateNav prev={prev} next={next} />

      <SchemaOrg data={graphSchema([
        articleSchema({ title: c.title, description: c.overlap, url, dateModified: c.dateModified, authorSlug: c.authorSlug }),
        faqPageSchema(c.faqs, url),
        breadcrumbSchema([
          { name: "Home", url: "https://kwlifecareplanning.com/" },
          { name: "Compare", url: "https://kwlifecareplanning.com/compare" },
          { name: c.title, url },
        ]),
      ])} />
    </article>
  );
}
