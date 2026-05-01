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
        Stage-by-stage guides for retaining, preparing, and using KW Life Care Planning experts across each major case type.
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
        articleSchema({ title: "Resources for Attorneys", description: "Stage-by-stage guides for retaining KW Life Care Planning experts.", url }),
        breadcrumbSchema([{ name: "Home", url: "https://kwlifecareplanning.com/" }, { name: "Attorneys", url }]),
      ])} />
    </div>
  );
}
