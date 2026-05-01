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
        KW Life Care Planning provides vocational, life care planning, and forensic economic analysis across the most common case types in civil litigation.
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
        articleSchema({ title: "Case Types", description: "Directory of case types KW Life Care Planning experts support.", url }),
        breadcrumbSchema([
          { name: "Home", url: "https://kwlifecareplanning.com/" },
          { name: "Case Types", url },
        ]),
      ])} />
    </div>
  );
}
