import { Link } from "react-router-dom";
import { guides } from "@/data/guides";
import Breadcrumbs from "@/components/Breadcrumbs";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, articleSchema, breadcrumbSchema, ORG_URL } from "@/lib/schema";

export default function GuidesHubPage() {
  const url = `${ORG_URL}/guides`;
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ name: "Home", url: "/" }, { name: "Guides", url: "/guides" }]} />
      <h1 className="font-serif text-4xl text-navy mb-4">Guides</h1>
      <p className="text-lg text-neutral-700 mb-8">
        In-depth guides on vocational rehabilitation, life care planning, forensic economics, and expert witness practice.
      </p>
      {guides.length === 0 ? (
        <p className="text-neutral-500">Guides coming soon.</p>
      ) : (
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {guides.map((g) => (
            <li key={g.slug}>
              <Link to={`/guides/${g.slug}`} className="block rounded-lg border border-neutral-200 p-4 hover:border-navy hover:shadow transition">
                <div className="font-semibold text-navy">{g.title}</div>
                <div className="text-sm text-neutral-600 mt-1 line-clamp-2">{g.tldr}</div>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <SchemaOrg data={graphSchema([
        articleSchema({ title: "Guides", description: "In-depth guides from KW Life Care Planning.", url }),
        breadcrumbSchema([{ name: "Home", url: "https://kwlifecareplanning.com/" }, { name: "Guides", url }]),
      ])} />
    </div>
  );
}
