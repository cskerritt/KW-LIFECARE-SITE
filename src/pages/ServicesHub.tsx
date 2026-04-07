import { services } from "@/data/services";
import { usePageMeta } from "@/hooks/use-page-meta";
import ServiceCard from "@/components/ServiceCard";
import ContactCTA from "@/components/ContactCTA";

export default function ServicesHub() {
  usePageMeta({
    title: "Expert Services | KWVRS - Vocational & Rehabilitation Experts",
    description:
      "KWVRS offers 8 expert services including vocational evaluation, life care planning, forensic economics, occupational therapy, and expert witness testimony — serving all 50 states.",
    canonical: "https://kwvrs.com/services",
  });

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy via-navy to-navy-dark text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-teal-light text-sm font-semibold uppercase tracking-wider mb-4">
              What We Do
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight mb-6">
              Our Expert Services
            </h1>
            <p className="text-lg text-neutral-300 leading-relaxed">
              KWVRS provides a comprehensive suite of vocational, rehabilitation, and forensic
              expert services to attorneys, insurers, and claimants in every U.S. jurisdiction.
              Each service is delivered by credentialed professionals with extensive litigation
              support experience.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-4">
              All Expert Services
            </h2>
            <p className="text-neutral-600 max-w-2xl mx-auto">
              From initial assessment through expert testimony, our team supports every stage of
              litigation with objective, evidence-based analysis.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard
                key={service.slug}
                name={service.name}
                shortName={service.shortName}
                description={service.description}
                icon={service.icon}
                href={`/services/${service.slug}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why KWVRS callout */}
      <section className="py-12 bg-neutral-50 border-y border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="font-mono text-3xl font-bold text-amber mb-1">25+</div>
              <div className="text-sm text-neutral-600">Years of combined experience</div>
            </div>
            <div>
              <div className="font-mono text-3xl font-bold text-amber mb-1">3,000+</div>
              <div className="text-sm text-neutral-600">Cases completed nationwide</div>
            </div>
            <div>
              <div className="font-mono text-3xl font-bold text-amber mb-1">50</div>
              <div className="text-sm text-neutral-600">States served</div>
            </div>
          </div>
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
