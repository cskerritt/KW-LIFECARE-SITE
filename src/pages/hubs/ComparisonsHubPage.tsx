import { Link } from "react-router-dom";
import { comparisons } from "@/data/comparisons";
import Breadcrumbs from "@/components/Breadcrumbs";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, articleSchema, breadcrumbSchema, ORG_URL } from "@/lib/schema";

export default function ComparisonsHubPage() {
  const url = `${ORG_URL}/compare`;
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ name: "Home", url: "/" }, { name: "Compare", url: "/compare" }]} />
      <h1 className="font-serif text-4xl text-navy mb-4">Comparisons</h1>
      <p className="text-lg text-neutral-700 mb-8">
        Side-by-side comparisons of expert disciplines, credentials, and methodologies to help attorneys select the right resource.
      </p>
      {comparisons.length === 0 ? (
        <p className="text-neutral-500">Comparisons coming soon.</p>
      ) : (
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {comparisons.map((c) => (
            <li key={c.slug}>
              <Link to={`/compare/${c.slug}`} className="block rounded-lg border border-neutral-200 p-4 hover:border-navy hover:shadow transition">
                <div className="font-semibold text-navy">{c.title}</div>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <SchemaOrg data={graphSchema([
        articleSchema({ title: "Comparisons", description: "KW Life Care Planning expert discipline comparisons.", url }),
        breadcrumbSchema([{ name: "Home", url: "https://kwlifecareplanning.com/" }, { name: "Compare", url }]),
      ])} />
    </div>
  );
}
