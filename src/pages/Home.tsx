import { Link } from "react-router-dom";
import { ArrowRight, Shield, Users, MapPin, Award } from "lucide-react";
import { services } from "@/data/services";
import { states } from "@/data/states";
import { usePageMeta } from "@/hooks/use-page-meta";
import ServiceCard from "@/components/ServiceCard";
import ContactCTA from "@/components/ContactCTA";
import SchemaOrg from "@/components/SchemaOrg";
import TestimonialSection from "@/components/TestimonialSection";
import { organizationSchema, breadcrumbSchema } from "@/lib/schema";

export default function Home() {
  usePageMeta({
    title: "KW Life Care Planning - Independent, Evidence-Based Life Care Plans Nationwide",
    description: "KW Life Care Planning produces independent, evidence-based life care plans, medical cost projections, and expert witness testimony for plaintiff and defense counsel in all 50 states.",
    canonical: "https://kwlifecareplanning.com/",
  });

  const coreServices = services.filter(
    (s) => !["expert-witness-testimony", "forensic-economics"].includes(s.slug)
  );

  return (
    <>
      <SchemaOrg data={organizationSchema()} />
      <SchemaOrg data={breadcrumbSchema([{ name: "Home", url: "https://kwlifecareplanning.com/" }])} />
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy via-navy to-navy-dark text-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-teal-light text-sm font-semibold uppercase tracking-wider mb-4">Certified Life Care Planners</p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">Life Care Plans That Document the Future of Care</h1>
              <p className="text-lg md:text-xl text-neutral-300 mb-8 leading-relaxed">KW Life Care Planning produces independent, evidence-based life care plans and medical cost projections for plaintiff and defense counsel in all 50 states, the District of Columbia, and U.S. territories.</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="inline-flex items-center justify-center gap-2 bg-amber hover:bg-amber-dark text-white font-semibold px-8 py-4 rounded-lg text-lg transition-colors">
                  Request a Consultation <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/services" className="inline-flex items-center justify-center gap-2 border border-white/30 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-colors">
                  Our Services
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <img src="/images/hero-office-meeting.jpg" alt="KW Life Care Planning team consultation" width={800} height={533} className="rounded-2xl shadow-2xl w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-4">Services</h2>
            <p className="text-neutral-600 max-w-2xl mx-auto">Adult and pediatric life care plans, catastrophic injury projections, medical cost projections, workers' compensation LCPs, and plan updates and reviews.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreServices.map((service) => (
              <ServiceCard key={service.slug} name={service.name} shortName={service.shortName} description={service.description} icon={service.icon} href={`/services/${service.slug}`} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/services" className="inline-flex items-center gap-2 text-teal font-semibold hover:text-teal-dark transition-colors">View All Services <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </section>

      {/* Geographic Coverage */}
      <section className="py-16 md:py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-4">Nationwide Coverage</h2>
            <p className="text-neutral-600 max-w-2xl mx-auto">KW Life Care Planning serves clients in all 50 states, the District of Columbia, and U.S. territories. Select a state to see local cost research and provider context.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {states.filter((s) => s.type === "state").map((state) => (
              <Link key={state.slug} to={`/locations/${state.slug}`} className="bg-white rounded-lg border border-neutral-200 px-4 py-3 text-center text-sm font-medium text-navy hover:border-teal hover:text-teal transition-colors">
                {state.abbreviation}
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/locations" className="inline-flex items-center gap-2 text-teal font-semibold hover:text-teal-dark transition-colors">View All Locations <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-4">How We Work</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: "Objective Analysis", text: "Plaintiff and defense engagements accepted. Plans are evidence-based and document the foundation for every recommendation." },
              { icon: Award, title: "Physician-Led Planning", text: "Plans are developed and reviewed by a board-certified physician who is also a Certified Life Care Planner (CLCP)." },
              { icon: Users, title: "Clinical Foundation", text: "Direct emergency medicine clinical experience grounds every recommendation in the plan." },
              { icon: MapPin, title: "Nationwide Practice", text: "Engagements in all 50 states, the District of Columbia, and U.S. territories with state-specific cost research." },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="w-14 h-14 rounded-full bg-teal/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-teal" />
                </div>
                <h3 className="font-semibold text-navy text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-neutral-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialSection />

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactCTA />
        </div>
      </section>
    </>
  );
}
