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
        Licensing and practice information for {cred.name} in {state.name}, and KW Life Care Planning experts holding the credential who serve {state.name}.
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
                <span className="text-neutral-600"> - {m.title}</span>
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
          { name: "Home", url: "https://kwlifecareplanning.com/" },
          { name: "Credentials", url: "https://kwlifecareplanning.com/credentials" },
          { name: cred.abbreviation, url: `https://kwlifecareplanning.com/credentials/${cred.slug}` },
          { name: state.name, url },
        ]),
      ])} />
    </article>
  );
}
