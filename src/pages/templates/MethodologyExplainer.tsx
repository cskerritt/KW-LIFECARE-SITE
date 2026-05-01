import { useParams } from "react-router-dom";
import { methods, getMethod } from "@/data/methods";
import PaginateNav from "@/components/PaginateNav";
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
  const idx = methods.findIndex((x) => x.slug === slug);
  const prev = idx > 0 ? { label: methods[idx - 1].name, href: `/methods/${methods[idx - 1].slug}` } : undefined;
  const next = idx < methods.length - 1 ? { label: methods[idx + 1].name, href: `/methods/${methods[idx + 1].slug}` } : undefined;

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
      <PaginateNav prev={prev} next={next} />

      <SchemaOrg data={graphSchema([
        articleSchema({ title: m.name, description: m.summary, url }),
        howToSchema({ name: m.name, description: m.summary, steps: m.steps }),
        faqPageSchema(m.faqs, url),
        breadcrumbSchema([
          { name: "Home", url: "https://kwlifecareplanning.com/" },
          { name: "Methods", url: "https://kwlifecareplanning.com/methods" },
          { name: m.name, url },
        ]),
      ])} />
    </article>
  );
}
