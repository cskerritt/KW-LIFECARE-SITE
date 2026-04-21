import { team, getTeamByRole } from "@/data/team";
import { usePageMeta } from "@/hooks/use-page-meta";
import ContactCTA from "@/components/ContactCTA";
import SchemaOrg from "@/components/SchemaOrg";
import { organizationSchema, personSchema, graphSchema } from "@/lib/schema";
import type { TeamMember } from "@/types";

function TeamCard({ member }: { member: TeamMember }) {
  const initials = member.name
    .split(" ")
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  return (
    <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden hover:shadow-lg transition-shadow">
      {/* Photo or initials */}
      <div className="aspect-[3/4] bg-neutral-100 relative overflow-hidden">
        {member.imageUrl ? (
          <img
            src={member.imageUrl}
            alt={member.name}
            width={400}
            height={533}
            className="w-full h-full object-cover object-top"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-navy/5">
            <span className="text-5xl font-bold text-navy/20">{initials}</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="font-serif text-lg font-bold text-navy leading-tight">
          {member.name}
        </h3>
        <p className="text-teal font-medium text-sm mt-1">{member.title}</p>

        {/* Credentials */}
        {member.credentials.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3">
            {member.credentials.slice(0, 6).map((cred) => (
              <span
                key={cred}
                className="inline-block bg-forest/10 text-forest text-xs font-semibold px-2 py-0.5 rounded"
              >
                {cred}
              </span>
            ))}
            {member.credentials.length > 6 && (
              <span className="text-xs text-neutral-400">
                +{member.credentials.length - 6} more
              </span>
            )}
          </div>
        )}

        {/* Specialties */}
        {member.specialties.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {member.specialties.slice(0, 3).map((s) => (
              <span
                key={s}
                className="text-xs text-neutral-500"
              >
                {s}{member.specialties.indexOf(s) < Math.min(member.specialties.length, 3) - 1 ? " /" : ""}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function TeamSection({
  title,
  description,
  members,
  columns = "lg:grid-cols-4",
}: {
  title: string;
  description: string;
  members: TeamMember[];
  columns?: string;
}) {
  if (members.length === 0) return null;
  return (
    <div className="mb-16">
      <div className="mb-8">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy">{title}</h2>
        <p className="text-neutral-600 mt-2">{description}</p>
      </div>
      <div className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 ${columns} gap-6`}>
        {members.map((member) => (
          <TeamCard key={member.slug} member={member} />
        ))}
      </div>
    </div>
  );
}

export default function Team() {
  usePageMeta({
    title: "Our Team | KWVRS - Kincaid Wolstein Vocational & Rehabilitation Services",
    description:
      "Meet the KWVRS team - doctoral-level vocational evaluators, certified life care planners, forensic economists, occupational therapists, and board-certified physicians serving all 50 states.",
    canonical: "https://kwvrs.com/team",
  });

  const leadership = getTeamByRole("leadership");
  const experts = getTeamByRole("expert");
  const bizdev = getTeamByRole("business-development");
  const support = getTeamByRole("support");
  const interns = getTeamByRole("intern");

  return (
    <>
      <SchemaOrg data={graphSchema([
        organizationSchema(),
        ...team.map((m) => personSchema({
          slug: m.slug,
          name: m.name,
          jobTitle: m.title,
          credentials: m.credentials,
          specialties: m.specialties,
          imageUrl: m.imageUrl,
          bio: m.bio,
        })),
      ])} />
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy via-navy to-navy-dark text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-teal-light text-sm font-semibold uppercase tracking-wider mb-4">
              Our People
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight mb-6">
              The KWVRS Team
            </h1>
            <p className="text-lg text-neutral-300 leading-relaxed">
              Kincaid Wolstein Vocational and Rehabilitation Services is built on a
              team of credentialed professionals spanning vocational rehabilitation,
              life care planning, forensic economics, and medicine. Our experts are qualified to provide testimony in state and
              federal courts nationwide.
            </p>
          </div>
        </div>
      </section>

      {/* Team Sections */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TeamSection
            title="Leadership"
            description="The executive team guiding KWVRS operations, strategy, and service delivery."
            members={leadership}
            columns="lg:grid-cols-3"
          />

          <TeamSection
            title="Expert Team"
            description="Our credentialed vocational evaluators, life care planners, occupational therapists, and specialists who conduct evaluations and provide expert testimony."
            members={experts}
            columns="lg:grid-cols-4"
          />

          <TeamSection
            title="Marketing & Business Development"
            description="Expanding KWVRS's reach and building relationships with law firms nationwide."
            members={bizdev}
            columns="lg:grid-cols-4"
          />

          <TeamSection
            title="Medical Chronology & Administration"
            description="The team supporting case operations - medical chronologists, expert liaisons, life care plan administrators, and research staff."
            members={support}
            columns="lg:grid-cols-5"
          />

          {interns.length > 0 && (
            <TeamSection
              title="Interns"
              description="Supporting team members gaining experience in vocational rehabilitation services."
              members={interns}
              columns="lg:grid-cols-5"
            />
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-neutral-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactCTA />
        </div>
      </section>
    </>
  );
}
