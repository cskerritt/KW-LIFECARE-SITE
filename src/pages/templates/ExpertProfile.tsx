import { useParams, Link } from "react-router-dom";
import { team } from "@/data/team";
import Breadcrumbs from "@/components/Breadcrumbs";
import AuthorByline from "@/components/AuthorByline";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, personSchema, organizationSchema, breadcrumbSchema, ORG_URL } from "@/lib/schema";

export default function ExpertProfile() {
  const { slug = "" } = useParams();
  const m = team.find((t) => t.slug === slug);
  if (!m) return <div className="p-8">Expert not found.</div>;
  const url = `${ORG_URL}/team/${m.slug}`;

  return (
    <article className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumbs items={[
        { name: "Home", url: "/" },
        { name: "Team", url: "/team" },
        { name: m.name, url: `/team/${m.slug}` },
      ]} />

      <div className="flex flex-col md:flex-row gap-6 mb-8">
        {m.imageUrl && (
          <img src={m.imageUrl} alt={m.name} className="w-48 h-64 object-cover object-top rounded-lg" />
        )}
        <div>
          <h1 className="font-serif text-4xl text-navy mb-2">{m.name}</h1>
          <p className="text-lg text-teal mb-2">{m.title}</p>
          {m.credentials.length > 0 && (
            <p className="text-sm text-neutral-600 mb-4">{m.credentials.join(", ")}</p>
          )}
          <AuthorByline />
        </div>
      </div>

      <section id="bio" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">Biography</h2>
        <p className="text-neutral-700 whitespace-pre-line">{m.fullBio || m.bio}</p>
      </section>

      {m.education && m.education.length > 0 && (
        <section id="education" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">Education</h2>
          <ul className="list-disc ml-5 text-neutral-700">
            {m.education.map((e) => (
              <li key={`${e.degree}-${e.institution}`}>
                {e.degree}, {e.institution}{e.year ? ` (${e.year})` : ""}
              </li>
            ))}
          </ul>
        </section>
      )}

      {m.specialties.length > 0 && (
        <section id="specialties" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">Specialties</h2>
          <ul className="flex flex-wrap gap-2">
            {m.specialties.map((s) => (
              <li key={s} className="px-3 py-1 bg-neutral-100 rounded text-sm">{s}</li>
            ))}
          </ul>
        </section>
      )}

      {m.statesServed.length > 0 && (
        <section id="states" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">States served</h2>
          <p className="text-neutral-700">{m.statesServed.join(", ")}</p>
        </section>
      )}

      {m.publications && m.publications.length > 0 && (
        <section id="publications" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">Publications</h2>
          <ul className="list-disc ml-5 text-neutral-700">
            {m.publications.map((p) => (
              <li key={p.title}>
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener" className="text-teal hover:underline">{p.title}</a>
                ) : p.title}
                <span className="text-neutral-500"> - {p.venue} ({p.year})</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {m.priorTestimony && (
        <section id="testimony" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">Prior testimony</h2>
          <p className="text-neutral-700 whitespace-pre-line">{m.priorTestimony}</p>
        </section>
      )}

      {m.cvUrl && (
        <p className="mb-6">
          <a href={m.cvUrl} target="_blank" rel="noopener" className="text-teal hover:underline">Download CV (PDF)</a>
        </p>
      )}

      <div className="mt-8">
        <Link to="/schedule-consultation" className="inline-block px-6 py-3 bg-navy text-white rounded-lg hover:bg-navy/90">
          Schedule a consultation
        </Link>
      </div>

      <SchemaOrg data={graphSchema([
        organizationSchema(),
        personSchema({
          slug: m.slug, name: m.name, jobTitle: m.title,
          credentials: m.credentials, specialties: m.specialties,
          imageUrl: m.imageUrl, bio: m.bio,
        }),
        breadcrumbSchema([
          { name: "Home", url: "https://kwvrs.com/" },
          { name: "Team", url: "https://kwvrs.com/team" },
          { name: m.name, url },
        ]),
      ])} />
    </article>
  );
}
