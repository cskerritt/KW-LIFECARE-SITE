import { Link } from "react-router-dom";
import { usePageMeta } from "@/hooks/use-page-meta";
import ContactCTA from "@/components/ContactCTA";
import SchemaOrg from "@/components/SchemaOrg";
import TestimonialSection from "@/components/TestimonialSection";
import { organizationSchema } from "@/lib/schema";

export default function About() {
  usePageMeta({
    title: "About KWVRS - Vocational & Rehabilitation Experts",
    description:
      "KWVRS is a tech-driven, client-focused vocational and rehabilitation expert firm. Learn about our mission, leadership, and nationwide expert team.",
    canonical: "https://kwvrs.com/about",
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
              About KWVRS
            </h1>
            <p className="text-lg text-neutral-300 leading-relaxed">
              KWVRS is a vocational and rehabilitation expert firm built for the demands of modern
              litigation. We combine doctoral-level expertise, rigorous methodology, and efficient
              technology to deliver analysis attorneys can rely on - in every jurisdiction, for every
              case type.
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
                A Firm Built for Litigation
              </h2>
              <div className="space-y-4 text-neutral-700 leading-relaxed">
                <p>
                  Kincaid Wolstein Vocational and Rehabilitation Services (KWVRS) was founded on a simple premise: attorneys
                  deserve vocational and rehabilitation experts who combine academic rigor with
                  practical litigation experience. That means reports that withstand deposition, experts
                  who testify clearly, and analysis grounded in real labor market data.
                </p>
                <p>
                  Today, KWVRS fields a multidisciplinary team of vocational evaluators, certified life
                  care planners, forensic economists, occupational therapists, and board-certified
                  physicians. We accept plaintiff and defense work equally - our opinion follows the
                  evidence, not the retaining party.
                </p>
                <p>
                  Headquartered in Hackensack, NJ with offices in Richmond, VA, KWVRS is licensed and
                  able to provide expert services in all 50 states, DC, and U.S. territories.
                </p>
              </div>
            </div>
            <div className="mt-10 lg:mt-0 space-y-6">
              {/* Photo */}
              <img
                src="/images/mentor-trainee.jpg"
                alt="KWVRS professional mentorship and expert guidance"
                width={800}
                height={533}
                className="rounded-xl shadow-lg w-full object-cover"
                loading="lazy"
              />
              {/* Mission */}
              <div className="bg-navy-dark text-white rounded-xl p-8">
                <h3 className="font-serif text-xl font-bold mb-3">Our Mission</h3>
                <p className="text-neutral-300 leading-relaxed">
                  To provide objective, evidence-based vocational and rehabilitation analysis that helps
                  courts and clients reach fair, well-informed outcomes - delivered with the professionalism
                  and precision that complex litigation demands.
                </p>
              </div>
              {/* Values */}
              <div className="bg-white rounded-xl border border-neutral-200 p-8">
                <h3 className="font-serif text-xl font-bold text-navy mb-4">Core Values</h3>
                <ul className="space-y-3">
                  {[
                    { title: "Objectivity", text: "We serve both plaintiff and defense. Our analysis follows the data." },
                    { title: "Rigor", text: "Doctoral-level methodology, peer-reviewed resources, and Daubert-ready opinions." },
                    { title: "Responsiveness", text: "Clear communication, realistic timelines, and attorneys kept informed." },
                    { title: "Integrity", text: "We do not advocate for a position. We evaluate it." },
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
            KWVRS is led by doctoral-level rehabilitation professionals with decades of combined
            forensic experience. Dan Wolstein, Ph.D., CRC, ABVE/D served as President of the American
            Board of Vocational Experts (2023-2025) and leads a team that includes a Chief Medical
            Director, Chief Operating Officer, and Chief Strategy Officer.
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
