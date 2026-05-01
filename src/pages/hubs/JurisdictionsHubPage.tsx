import { Link } from "react-router-dom";
import { states } from "@/data/states";
import Breadcrumbs from "@/components/Breadcrumbs";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, articleSchema, breadcrumbSchema, ORG_URL } from "@/lib/schema";

const FEDERAL_CIRCUITS = [
  "First Circuit", "Second Circuit", "Third Circuit", "Fourth Circuit",
  "Fifth Circuit", "Sixth Circuit", "Seventh Circuit", "Eighth Circuit",
  "Ninth Circuit", "Tenth Circuit", "Eleventh Circuit", "D.C. Circuit",
  "Federal Circuit",
];

export default function JurisdictionsHubPage() {
  const url = `${ORG_URL}/jurisdictions`;
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ name: "Home", url: "/" }, { name: "Jurisdictions", url: "/jurisdictions" }]} />
      <h1 className="font-serif text-4xl text-navy mb-4">Jurisdictions</h1>
      <p className="text-lg text-neutral-700 mb-8">
        State and federal jurisdictions where KW Life Care Planning experts practice.
      </p>

      <section className="mb-8">
        <h2 className="font-serif text-2xl text-navy mb-4">Federal Circuits</h2>
        <ul className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
          {FEDERAL_CIRCUITS.map((c) => (
            <li key={c} className="text-neutral-700">{c}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="font-serif text-2xl text-navy mb-4">States & Territories</h2>
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
          {states.map((s) => (
            <li key={s.slug}>
              <Link to={`/locations/${s.slug}`} className="text-teal hover:underline">{s.name}</Link>
            </li>
          ))}
        </ul>
      </section>

      <SchemaOrg data={graphSchema([
        articleSchema({ title: "Jurisdictions", description: "Federal and state jurisdictions KW Life Care Planning serves.", url }),
        breadcrumbSchema([{ name: "Home", url: "https://kwlifecareplanning.com/" }, { name: "Jurisdictions", url }]),
      ])} />
    </div>
  );
}
