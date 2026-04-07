import { useParams, Navigate, Link } from "react-router-dom";
import { getServiceBySlug, services } from "@/data/services";
import { getStateBySlug } from "@/data/states";
import { getCitiesByState } from "@/data/cities";
import { getLaborByState } from "@/data/labor/state-labor";
import { getCourtsByState } from "@/data/courts/state-courts";
import { getRegulationsByState } from "@/data/regulations/state-regs";
import { usePageMeta } from "@/hooks/use-page-meta";
import BreadcrumbNav from "@/components/layout/BreadcrumbNav";
import LaborDataWidget from "@/components/LaborDataWidget";
import CourtInfoPanel from "@/components/CourtInfoPanel";
import ContactCTA from "@/components/ContactCTA";
import LocationCard from "@/components/LocationCard";
import { ArrowRight } from "lucide-react";

const EXCLUDED_SERVICES = new Set(["standard-of-care", "expert-witness-testimony"]);

export default function ServiceState() {
  const { serviceSlug, stateSlug } = useParams<{ serviceSlug: string; stateSlug: string }>();

  const service = serviceSlug ? getServiceBySlug(serviceSlug) : undefined;
  const state = stateSlug ? getStateBySlug(stateSlug) : undefined;

  usePageMeta({
    title: service && state
      ? `${service.shortName} in ${state.name} | KWVRS`
      : "Service | KWVRS",
    description:
      service && state
        ? `KWVRS provides ${service.name.toLowerCase()} in ${state.name}. Qualified vocational and rehabilitation expert services for attorneys and insurers across ${state.name}.`
        : "",
    canonical: `https://kwvrs.com/services/${serviceSlug ?? ""}/${stateSlug ?? ""}`,
  });

  if (!service || !state) {
    return <Navigate to="/services" replace />;
  }

  const laborData = getLaborByState(state.slug);
  const courts = getCourtsByState(state.slug);
  const regulations = getRegulationsByState(state.slug);
  const cities = getCitiesByState(state.slug).slice(0, 10);

  const relatedServices = services.filter(
    (s) => s.slug !== service.slug && !EXCLUDED_SERVICES.has(s.slug)
  );

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BreadcrumbNav
          items={[
            { label: "Services", href: "/services" },
            { label: service.name, href: `/services/${service.slug}` },
            { label: state.name },
          ]}
        />
      </div>

      {/* Hero */}
      <section className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex items-center gap-2 text-sm text-teal font-medium mb-3 uppercase tracking-wider">
            {state.name} &middot; {state.abbreviation}
          </div>
          <h1 className="font-serif text-4xl lg:text-5xl text-navy font-bold mb-4">
            {service.shortName} in {state.name}
          </h1>
          <p className="text-lg text-neutral-600 max-w-3xl mb-6">
            KWVRS provides qualified {service.name.toLowerCase()} throughout {state.name}, supporting attorneys, insurers,
            and claimants with expert vocational and rehabilitation analysis.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-teal hover:bg-teal-dark text-white font-medium px-6 py-3 rounded-lg transition-colors"
            >
              Request a Consultation <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to={`/services/${service.slug}`}
              className="inline-flex items-center gap-2 border border-teal text-teal hover:bg-teal/10 font-medium px-6 py-3 rounded-lg transition-colors"
            >
              All {service.shortName} Locations
            </Link>
          </div>
        </div>
      </section>

      {/* Main two-column layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="lg:grid lg:grid-cols-3 lg:gap-10">

          {/* Main content - 2/3 */}
          <main className="lg:col-span-2 space-y-10">

            {/* Service description + state-specific regulation context */}
            <section className="bg-white rounded-xl border border-neutral-200 p-6 lg:p-8">
              <h2 className="font-serif text-2xl font-bold text-navy mb-4">
                {service.shortName} in {state.name}
              </h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                {service.description}
              </p>
              {regulations && (
                <>
                  <p className="text-neutral-700 leading-relaxed mb-4">
                    In {state.name}, vocational and rehabilitation experts operate within the framework
                    established by the <strong>{regulations.vocationalRehabAgency}</strong>.{" "}
                    {regulations.licensingRequirements}
                  </p>
                  {regulations.notableRules && (
                    <div className="bg-navy/5 border border-navy/10 rounded-lg p-4">
                      <h3 className="text-sm font-semibold text-navy mb-1">
                        {state.name} Expert Witness Standards
                      </h3>
                      <p className="text-sm text-neutral-700 leading-relaxed">
                        {regulations.notableRules}
                      </p>
                    </div>
                  )}
                  {regulations.relevantStatutes.length > 0 && (
                    <div className="mt-4">
                      <h3 className="text-sm font-semibold text-neutral-700 mb-2">
                        Relevant {state.name} Statutes
                      </h3>
                      <ul className="space-y-1">
                        {regulations.relevantStatutes.map((statute) => (
                          <li key={statute} className="text-sm text-neutral-600 flex items-start gap-2">
                            <span className="text-teal mt-0.5 shrink-0">&#8250;</span>
                            {statute}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              )}
            </section>

            {/* Case type badges */}
            <section>
              <h2 className="font-serif text-2xl font-bold text-navy mb-4">
                Case Types
              </h2>
              <div className="flex flex-wrap gap-2">
                {service.caseTypes.map((ct) => (
                  <span
                    key={ct}
                    className="inline-block bg-teal/10 text-teal font-medium text-sm px-4 py-1.5 rounded-full border border-teal/20"
                  >
                    {ct}
                  </span>
                ))}
              </div>
            </section>

            {/* Cities */}
            {cities.length > 0 && (
              <section>
                <h2 className="font-serif text-2xl font-bold text-navy mb-2">
                  {service.shortName} Across {state.name}
                </h2>
                <p className="text-neutral-600 mb-5">
                  Our experts serve clients throughout {state.name}, including the following communities.
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {cities.map((city) => (
                    <LocationCard
                      key={city.slug}
                      name={city.name}
                      href={`/locations/${state.slug}/${city.slug}`}
                      subtitle={`${city.county} County`}
                      stat={
                        city.population > 0
                          ? { label: "Population", value: city.population.toLocaleString() }
                          : undefined
                      }
                    />
                  ))}
                </div>
                {getCitiesByState(state.slug).length > 10 && (
                  <div className="mt-4">
                    <Link
                      to={`/locations/${state.slug}`}
                      className="inline-flex items-center gap-2 text-teal hover:text-teal-dark font-medium text-sm transition-colors"
                    >
                      View all {state.name} locations <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                )}
              </section>
            )}

            {/* Related services in this state */}
            {relatedServices.length > 0 && (
              <section>
                <h2 className="font-serif text-2xl font-bold text-navy mb-2">
                  Related Services in {state.name}
                </h2>
                <p className="text-neutral-600 mb-5">
                  KWVRS offers complementary services to support your {state.name} cases.
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {relatedServices.map((s) => (
                    <Link
                      key={s.slug}
                      to={`/services/${s.slug}/${state.slug}`}
                      className="group flex items-center justify-between bg-white rounded-lg border border-neutral-200 px-5 py-4 hover:border-teal hover:shadow-md transition-all"
                    >
                      <span className="font-medium text-navy group-hover:text-teal transition-colors">
                        {s.shortName}
                      </span>
                      <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-teal transition-colors" />
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Contact CTA */}
            <ContactCTA context={`${service.shortName} in ${state.name}`} />
          </main>

          {/* Sidebar - 1/3 */}
          <aside className="mt-10 lg:mt-0 space-y-6">

            {/* Labor Data Widget */}
            {laborData && (
              <LaborDataWidget data={laborData} areaName={state.name} />
            )}

            {/* Court Info Panel */}
            {courts && (
              <CourtInfoPanel courts={courts} stateName={state.name} />
            )}

            {/* Credentials */}
            <div className="bg-white rounded-xl border border-neutral-200 p-6">
              <h3 className="font-serif text-lg font-bold text-navy mb-4">
                Expert Credentials
              </h3>
              <p className="text-sm text-neutral-600 mb-3">
                Our {state.name} {service.shortName.toLowerCase()} experts hold recognized certifications, including:
              </p>
              <div className="flex flex-wrap gap-2">
                {service.relevantCredentials.map((cred) => (
                  <span
                    key={cred}
                    className="inline-block bg-forest/10 text-forest font-medium text-sm px-3 py-1 rounded-full border border-forest/20"
                  >
                    {cred}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div className="bg-white rounded-xl border border-neutral-200 p-6 space-y-3">
              <h3 className="font-serif text-lg font-bold text-navy mb-1">Quick Links</h3>
              <Link
                to={`/services/${service.slug}`}
                className="flex items-center gap-2 text-teal hover:text-teal-dark font-medium text-sm transition-colors"
              >
                <ArrowRight className="w-4 h-4" /> All {service.shortName} Locations
              </Link>
              <Link
                to={`/locations/${state.slug}`}
                className="flex items-center gap-2 text-teal hover:text-teal-dark font-medium text-sm transition-colors"
              >
                <ArrowRight className="w-4 h-4" /> {state.name} Locations Hub
              </Link>
              <Link
                to="/services"
                className="flex items-center gap-2 text-teal hover:text-teal-dark font-medium text-sm transition-colors"
              >
                <ArrowRight className="w-4 h-4" /> All Services
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
