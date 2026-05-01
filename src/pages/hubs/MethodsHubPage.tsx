import { Link } from "react-router-dom";
import { methods } from "@/data/methods";
import Breadcrumbs from "@/components/Breadcrumbs";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, articleSchema, breadcrumbSchema, ORG_URL } from "@/lib/schema";

export default function MethodsHubPage() {
  const url = `${ORG_URL}/methods`;
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ name: "Home", url: "/" }, { name: "Methods", url: "/methods" }]} />
      <h1 className="font-serif text-4xl text-navy mb-4">Methods</h1>
      <p className="text-lg text-neutral-700 mb-8">
        Methodologies KW Life Care Planning experts use in vocational, life care planning, and forensic economic analysis.
      </p>
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {methods.map((m) => (
          <li key={m.slug}>
            <Link to={`/methods/${m.slug}`} className="block rounded-lg border border-neutral-200 p-4 hover:border-navy hover:shadow transition">
              <div className="font-semibold text-navy">{m.name}</div>
              {m.summary && <div className="text-sm text-neutral-600 mt-1 line-clamp-2">{m.summary}</div>}
            </Link>
          </li>
        ))}
      </ul>

      <SchemaOrg data={graphSchema([
        articleSchema({ title: "Methods", description: "KW Life Care Planning methodologies.", url }),
        breadcrumbSchema([{ name: "Home", url: "https://kwlifecareplanning.com/" }, { name: "Methods", url }]),
      ])} />
    </div>
  );
}
