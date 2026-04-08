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
    title: "KWVRS - Vocational & Rehabilitation Experts | Nationwide Services",
    description: "KWVRS provides vocational expert services, life care planning, forensic economics, and expert witness testimony nationwide. Serving all states with credentialed experts.",
    canonical: "https://kwvrs.com/",
  });

  const coreServices = services.filter(
    (s) => !["standard-of-care", "expert-witness-testimony"].includes(s.slug)
  );

  return (
    <>
      <SchemaOrg data={organizationSchema()} />
      <SchemaOrg data={breadcrumbSchema([{ name: "Home", url: "https://kwvrs.com/" }])} />
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy via-navy to-navy-dark text-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-teal-light text-sm font-semibold uppercase tracking-wider mb-4">Vocational &amp; Rehabilitation Experts</p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">Expert Vocational Analysis for Every Jurisdiction</h1>
              <p className="text-lg md:text-xl text-neutral-300 mb-8 leading-relaxed">KWVRS delivers rigorous, objective vocational evaluations, life care plans, and forensic economic analyses. Trusted by plaintiff and defense attorneys in all 50 states.</p>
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
              <img src="/images/hero-office-meeting.jpg" alt="KWVRS team consultation" width={800} height={533} className="rounded-2xl shadow-2xl w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-4">Comprehensive Expert Services</h2>
            <p className="text-neutral-600 max-w-2xl mx-auto">From vocational evaluations to life care planning, our credentialed experts provide objective, evidence-based analysis for litigation and legal proceedings.</p>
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
            <p className="text-neutral-600 max-w-2xl mx-auto">KWVRS serves clients in all 50 states, the District of Columbia, and U.S. territories. Select a state to see how we can support your case.</p>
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

      {/* Why KWVRS */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-4">Why Attorneys Choose KWVRS</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: "Objective Analysis", text: "We serve both plaintiff and defense. Our evaluations are evidence-based and withstand cross-examination." },
              { icon: Award, title: "Credentialed Experts", text: "Ph.D.-level leadership with CRC, CLCP, CVE, ABVE/D, and IPEC certifications across the team." },
              { icon: Users, title: "Expert Team", text: "Vocational evaluators, life care planners, occupational therapists, economists, and physicians." },
              { icon: MapPin, title: "Nationwide Reach", text: "We accept cases in all 50 states and territories with expertise in jurisdiction-specific requirements." },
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
