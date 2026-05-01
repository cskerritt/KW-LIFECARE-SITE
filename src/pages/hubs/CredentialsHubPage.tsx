import { Link } from "react-router-dom";
import { credentials } from "@/data/credentials";
import Breadcrumbs from "@/components/Breadcrumbs";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, articleSchema, breadcrumbSchema, ORG_URL } from "@/lib/schema";

export default function CredentialsHubPage() {
  const url = `${ORG_URL}/credentials`;
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ name: "Home", url: "/" }, { name: "Credentials", url: "/credentials" }]} />
      <h1 className="font-serif text-4xl text-navy mb-4">Credentials</h1>
      <p className="text-lg text-neutral-700 mb-8">
        Professional credentials held by KW Life Care Planning experts, with details on scope, requirements, and Daubert admissibility.
      </p>
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {credentials.map((c) => (
          <li key={c.slug}>
            <Link to={`/credentials/${c.slug}`} className="block rounded-lg border border-neutral-200 p-4 hover:border-navy hover:shadow transition">
              <div className="font-semibold text-navy">{c.abbreviation}</div>
              <div className="text-sm text-neutral-600 mt-1">{c.name}</div>
            </Link>
          </li>
        ))}
      </ul>

      <SchemaOrg data={graphSchema([
        articleSchema({ title: "Credentials", description: "Professional credentials held by KW Life Care Planning experts.", url }),
        breadcrumbSchema([{ name: "Home", url: "https://kwlifecareplanning.com/" }, { name: "Credentials", url }]),
      ])} />
    </div>
  );
}
