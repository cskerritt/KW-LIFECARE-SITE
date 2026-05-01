import { useParams, Link } from "react-router-dom";
import { getCaseType } from "@/data/caseTypes";
import { states } from "@/data/states";
import { team } from "@/data/team";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQBlock from "@/components/FAQBlock";
import SourcesBlock from "@/components/SourcesBlock";
import AuthorByline from "@/components/AuthorByline";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, serviceSchema, localBusinessSchema, faqPageSchema, breadcrumbSchema, ORG_URL } from "@/lib/schema";

export default function CaseTypeState() {
  const { typeSlug = "", stateSlug = "" } = useParams();
  const caseType = getCaseType(typeSlug);
  const state = states.find((s) => s.slug === stateSlug);
  if (!caseType || !state) return <div className="p-8">Not found.</div>;

  const url = `${ORG_URL}/case-types/${caseType.slug}/${state.slug}`;
  const expertsInState = team.filter((m) => m.statesServed.includes(state.abbreviation));

  const localizedFaqs = caseType.faqs.slice(0, 4).map((f) => ({
    question: f.question.replace(/in your state|nationwide/gi, `in ${state.name}`),
    answer: f.answer.replace(/in your state|nationwide/gi, `in ${state.name}`),
  }));

  return (
    <article className="max-w-5xl mx-auto px-4 py-8">
      <Breadcrumbs items={[
        { name: "Home", url: "/" },
        { name: "Case Types", url: "/case-types" },
        { name: caseType.name, url: `/case-types/${caseType.slug}` },
        { name: state.name, url: `/case-types/${caseType.slug}/${state.slug}` },
      ]} />
      <h1 className="font-serif text-4xl text-navy mb-4">
        {caseType.name} Expert Services in {state.name}
      </h1>
      <AuthorByline />
      <p className="text-lg text-neutral-700 mb-8">
        KW Life Care Planning provides {caseType.name.toLowerCase()} vocational, life care planning, and forensic economic analysis for attorneys handling cases in {state.name}.
      </p>

      <section id="overview" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">Overview</h2>
        <p className="text-neutral-700">{caseType.summary}</p>
      </section>
      <section id="jurisdictional-notes" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">{state.name} jurisdictional notes</h2>
        <p className="text-neutral-700">
          Matters involving {caseType.name.toLowerCase()} in {state.name} are typically venued in state trial courts, with expert testimony governed by the state's applicable evidentiary standard. KW Life Care Planning experts have testified in {state.name} and are familiar with local procedural requirements.
        </p>
      </section>

      {expertsInState.length > 0 && (
        <section id="experts" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">Experts serving {state.name}</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {expertsInState.slice(0, 6).map((m) => (
              <li key={m.slug}>
                <Link to={`/team/${m.slug}`} className="text-teal hover:underline">{m.name}</Link>
                <span className="text-neutral-600"> - {m.title}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <FAQBlock faqs={localizedFaqs} />
      <SourcesBlock sources={caseType.sources.slice(0, 5)} />

      <SchemaOrg data={graphSchema([
        serviceSchema({
          slug: `${caseType.slug}/${state.slug}`,
          name: `${caseType.name} Expert Services in ${state.name}`,
          description: `Vocational, life care planning, and forensic economic services for ${caseType.name.toLowerCase()} cases in ${state.name}.`,
          areaServed: { "@type": "AdministrativeArea", name: state.name },
        }),
        localBusinessSchema(undefined, state.name),
        faqPageSchema(localizedFaqs, url),
        breadcrumbSchema([
          { name: "Home", url: "https://kwlifecareplanning.com/" },
          { name: "Case Types", url: "https://kwlifecareplanning.com/case-types" },
          { name: caseType.name, url: `https://kwlifecareplanning.com/case-types/${caseType.slug}` },
          { name: state.name, url },
        ]),
      ])} />
    </article>
  );
}
