import { team } from "@/data/team";
import { usePageMeta } from "@/hooks/use-page-meta";
import ContactCTA from "@/components/ContactCTA";

export default function Team() {
  usePageMeta({
    title: "Our Team | KWVRS",
    description:
      "Meet the KWVRS expert team — doctoral-level vocational evaluators, certified life care planners, forensic economists, occupational therapists, and board-certified physicians.",
    canonical: "https://kwvrs.com/team",
  });

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy via-navy to-navy-dark text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-teal-light text-sm font-semibold uppercase tracking-wider mb-4">
              The People
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight mb-6">
              Our Expert Team
            </h1>
            <p className="text-lg text-neutral-300 leading-relaxed">
              KWVRS is staffed by credentialed professionals across vocational rehabilitation,
              life care planning, forensic economics, occupational therapy, and medicine. Every
              member of our expert team is qualified to provide testimony in state and federal court.
            </p>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {team.map((member) => {
              const initials = member.name
                .split(" ")
                .filter((w) => /^[A-Z]/.test(w))
                .slice(0, 2)
                .map((w) => w[0])
                .join("");

              return (
                <div
                  key={member.slug}
                  className="bg-white rounded-xl border border-neutral-200 p-6 lg:p-8 flex gap-6"
                >
                  {/* Avatar */}
                  <div className="w-16 h-16 rounded-full bg-navy flex items-center justify-center text-white font-bold text-xl shrink-0">
                    {initials}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h2 className="font-serif text-xl font-bold text-navy leading-tight">
                      {member.name}
                    </h2>
                    <p className="text-teal font-medium text-sm mt-0.5">{member.title}</p>

                    {/* Credentials */}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {member.credentials.map((cred) => (
                        <span
                          key={cred}
                          className="inline-block bg-forest/10 text-forest text-xs font-semibold px-2.5 py-0.5 rounded-full border border-forest/20"
                        >
                          {cred}
                        </span>
                      ))}
                    </div>

                    {/* Bio */}
                    <p className="text-neutral-600 text-sm leading-relaxed mt-4">{member.bio}</p>

                    {/* Specialties */}
                    {member.specialties.length > 0 && (
                      <div className="mt-4">
                        <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                          Specialties
                        </span>
                        <div className="flex flex-wrap gap-1.5 mt-1.5">
                          {member.specialties.map((s) => (
                            <span
                              key={s}
                              className="inline-block bg-teal/10 text-teal text-xs font-medium px-2.5 py-0.5 rounded-full border border-teal/20"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* States */}
                    {member.statesServed.length > 0 && (
                      <div className="mt-3 text-xs text-neutral-500">
                        <span className="font-semibold">States: </span>
                        {member.statesServed.join(", ")}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Experts Note */}
      <section className="py-10 bg-neutral-50 border-y border-neutral-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-neutral-600 leading-relaxed">
            KWVRS maintains a broader network of affiliated vocational evaluators, occupational
            therapists, and forensic economists available for case assignment nationwide. Contact
            us to discuss expert availability in your jurisdiction.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactCTA />
        </div>
      </section>
    </>
  );
}
