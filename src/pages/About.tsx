import { Link } from "react-router-dom";
import { usePageMeta } from "@/hooks/use-page-meta";
import ContactCTA from "@/components/ContactCTA";
import SchemaOrg from "@/components/SchemaOrg";
import TestimonialSection from "@/components/TestimonialSection";
import { organizationSchema } from "@/lib/schema";

export default function About() {
  usePageMeta({
    title: "About KW Life Care Planning - Certified Life Care Planners",
    description:
      "KW Life Care Planning produces independent, evidence-based life care plans, pediatric LCPs, catastrophic injury projections, and medical cost projections for attorneys nationwide.",
    canonical: "https://kwlifecareplanning.com/about",
  });

  return (
    <>
      <SchemaOrg data={organizationSchema()} />
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy via-navy to-navy-dark text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-teal-light text-sm font-semibold uppercase tracking-wider mb-4">
              Who We Are
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight mb-6">
              About KW Life Care Planning
            </h1>
            <p className="text-lg text-neutral-300 leading-relaxed">
              KW Life Care Planning is the life care planning division of the Kincaid Wolstein
              professional services group. The practice produces independent, evidence-based life
              care plans, medical cost projections, and expert witness testimony for attorneys and
              their clients across all U.S. jurisdictions.
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-start">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-6">
                The Practice
              </h2>
              <div className="space-y-4 text-neutral-700 leading-relaxed">
                <p>
                  KW Life Care Planning is a team of certified life care planners (CLCP and CNLCP)
                  working alongside rehabilitation counselors, registered nurses, occupational
                  therapists, and forensic economists. Plans are grounded in accepted life care
                  planning methodology, peer-reviewed clinical sources, and geographic-specific
                  cost research.
                </p>
                <p>
                  The practice accepts plaintiff and defense engagements equally. Plans document
                  what the evidence supports, not what the retaining party hopes to see.
                </p>
                <p>
                  Headquartered in Hackensack, NJ with an office in Richmond, VA, KW Life Care
                  Planning provides services in all 50 states, the District of Columbia, and U.S.
                  territories.
                </p>
              </div>
            </div>
            <div className="mt-10 lg:mt-0 space-y-6">
              {/* Photo */}
              <img
                src="/images/mentor-trainee.jpg"
                alt="KW Life Care Planning professional consultation"
                width={800}
                height={533}
                className="rounded-xl shadow-lg w-full object-cover"
                loading="lazy"
              />
              {/* Mission */}
              <div className="bg-navy-dark text-white rounded-xl p-8">
                <h3 className="font-serif text-xl font-bold mb-3">Our Mission</h3>
                <p className="text-neutral-300 leading-relaxed">
                  To document the future of care for individuals living with catastrophic injury or
                  chronic conditions, with plans that support courts and parties in reaching
                  informed outcomes.
                </p>
              </div>
              {/* Values */}
              <div className="bg-white rounded-xl border border-neutral-200 p-8">
                <h3 className="font-serif text-xl font-bold text-navy mb-4">Core Values</h3>
                <ul className="space-y-3">
                  {[
                    { title: "Objectivity", text: "Plaintiff and defense engagements accepted. Plans follow the medical evidence." },
                    { title: "Rigor", text: "Accepted life care planning methodology, peer-reviewed sources, and Daubert-grounded opinions." },
                    { title: "Responsiveness", text: "Documented timelines and clear communication with retaining counsel." },
                    { title: "Integrity", text: "The practice documents the foundation for every recommendation. It does not advocate for outcomes." },
                  ].map((v) => (
                    <li key={v.title} className="flex items-start gap-3">
                      <span className="w-2 h-2 rounded-full bg-teal mt-2 shrink-0" />
                      <div>
                        <span className="font-semibold text-navy">{v.title}: </span>
                        <span className="text-neutral-600">{v.text}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Teaser */}
      <section className="py-16 bg-neutral-50 border-y border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl font-bold text-navy mb-4">Leadership</h2>
          <p className="text-neutral-600 max-w-2xl mx-auto mb-8">
            KW Life Care Planning is led by Jesse Wolstein, M.D., M.A., CLCP - a board-certified
            emergency medicine physician and Certified Life Care Planner who develops plans
            grounded in direct clinical experience and reviews each plan before delivery.
          </p>
          <Link
            to="/team"
            className="inline-flex items-center gap-2 bg-teal hover:bg-teal-dark text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Meet the Team
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialSection indices={[3, 4, 5]} />

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactCTA />
        </div>
      </section>
    </>
  );
}
