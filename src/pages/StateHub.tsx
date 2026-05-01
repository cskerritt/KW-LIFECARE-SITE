import { useParams, Navigate } from "react-router-dom";
import SchemaOrg from "@/components/SchemaOrg";
import { localBusinessSchema, breadcrumbSchema } from "@/lib/schema";
import { getStateBySlug } from "@/data/states";
import { services } from "@/data/services";
import { getCitiesByState } from "@/data/cities";
import { getLaborByState } from "@/data/labor/state-labor";
import { getCourtsByState } from "@/data/courts/state-courts";
import { getRegulationsByState } from "@/data/regulations/state-regs";
import { getLocalContent } from "@/data/local-content";
import { usePageMeta } from "@/hooks/use-page-meta";
import BreadcrumbNav from "@/components/layout/BreadcrumbNav";
import ServiceCard from "@/components/ServiceCard";
import LocationCard from "@/components/LocationCard";
import LaborDataWidget from "@/components/LaborDataWidget";
import CourtInfoPanel from "@/components/CourtInfoPanel";
import ContactCTA from "@/components/ContactCTA";
import { BookOpen, Scale, Award, Users } from "lucide-react";

export default function StateHub() {
  const { stateSlug } = useParams<{ stateSlug: string }>();
  const state = stateSlug ? getStateBySlug(stateSlug) : undefined;

  if (!state) {
    return <Navigate to="/locations" replace />;
  }

  usePageMeta({
    title: `Vocational & Rehabilitation Experts in ${state.name} | KW Life Care Planning`,
    description: `KW Life Care Planning provides vocational expert services, life care planning, forensic economics, and expert witness testimony throughout ${state.name}. Jurisdiction-specific expertise for ${state.name} courts and practitioners.`,
    canonical: `https://kwlifecareplanning.com/locations/${state.slug}`,
  });

  const coreServices = services.filter(
    (s) => !["standard-of-care", "expert-witness-testimony"].includes(s.slug)
  );

  const cities = getCitiesByState(state.slug);
  const laborData = getLaborByState(state.slug);
  const courts = getCourtsByState(state.slug);
  const regulations = getRegulationsByState(state.slug);
  const localContent = getLocalContent(state.slug);


  return (
    <>
      <SchemaOrg data={localBusinessSchema(undefined, state.name)} />
      <SchemaOrg data={breadcrumbSchema([
        { name: "Home", url: "https://kwlifecareplanning.com/" },
        { name: "Locations", url: "https://kwlifecareplanning.com/locations" },
        { name: state.name, url: `https://kwlifecareplanning.com/locations/${state.slug}` },
      ])} />
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy via-navy to-navy-dark text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <BreadcrumbNav
              items={[
                { label: "Locations", href: "/locations" },
                { label: state.name },
              ]}
            />
          </div>
          <div className="max-w-3xl">
            <p className="text-teal-light text-sm font-semibold uppercase tracking-wider mb-3">
              {state.region !== "territory" ? state.region.charAt(0).toUpperCase() + state.region.slice(1) : "U.S. Territory"} &middot; {state.abbreviation}
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight mb-4">
              Vocational &amp; Rehabilitation Experts in {state.name}
            </h1>
            <p className="text-lg text-neutral-300 leading-relaxed">
              KW Life Care Planning provides objective vocational evaluations, life care plans, and forensic economic analyses for {state.name} attorneys. Engagements address {state.name} courts, regulations, and labor market conditions.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Main Column (2/3) */}
          <main className="lg:col-span-2 space-y-12">

            {/* Services Grid */}
            <section>
              <div className="mb-6">
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy mb-2">
                  Expert Services in {state.name}
                </h2>
                <p className="text-neutral-600">
                  Our team provides comprehensive vocational and rehabilitation consulting services for {state.name} litigation. Each evaluation is tailored to jurisdiction-specific standards.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {coreServices.map((service) => (
                  <ServiceCard
                    key={service.slug}
                    name={service.name}
                    shortName={service.shortName}
                    description={service.description}
                    icon={service.icon}
                    href={`/services/${service.slug}/${state.slug}`}
                  />
                ))}
              </div>
            </section>

            {/* Cities / Locations */}
            {cities.length > 0 && (
              <section>
                <div className="mb-6">
                  <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy mb-2">
                    Cities We Serve in {state.name}
                  </h2>
                  <p className="text-neutral-600">
                    KW Life Care Planning accepts cases from attorneys across {state.name}. Select a city to explore local labor market data and jurisdiction-specific information.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {cities.map((city) => (
                    <LocationCard
                      key={city.slug}
                      name={city.name}
                      href={`/locations/${state.slug}/${city.slug}`}
                      subtitle={city.county}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* VR Regulations Section */}
            {regulations && (
              <section>
                <div className="mb-6">
                  <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy mb-2">
                    Vocational Rehabilitation in {state.name}
                  </h2>
                  <p className="text-neutral-600">
                    Understanding {state.name}'s regulatory framework is essential for credible vocational expert opinions. Our experts are familiar with state agency requirements, expert testimony standards, and relevant statutes.
                  </p>
                </div>

                <div className="space-y-5">
                  {/* VR Agency */}
                  <div className="bg-white rounded-xl border border-neutral-200 p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-teal/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Users className="w-5 h-5 text-teal" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-navy mb-1">Vocational Rehabilitation Agency</h3>
                        <p className="text-neutral-700 text-sm leading-relaxed">{regulations.vocationalRehabAgency}</p>
                      </div>
                    </div>
                  </div>

                  {/* Licensing Requirements */}
                  <div className="bg-white rounded-xl border border-neutral-200 p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-teal/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Award className="w-5 h-5 text-teal" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-navy mb-1">Licensing &amp; Credentialing Requirements</h3>
                        <p className="text-neutral-700 text-sm leading-relaxed">{regulations.licensingRequirements}</p>
                      </div>
                    </div>
                  </div>

                  {/* Expert Testimony Standards */}
                  <div className="bg-white rounded-xl border border-neutral-200 p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-teal/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Scale className="w-5 h-5 text-teal" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-navy mb-1">Expert Testimony Standards</h3>
                        <p className="text-neutral-700 text-sm leading-relaxed">{regulations.notableRules}</p>
                      </div>
                    </div>
                  </div>

                  {/* Key Statutes */}
                  {regulations.relevantStatutes.length > 0 && (
                    <div className="bg-white rounded-xl border border-neutral-200 p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg bg-teal/10 flex items-center justify-center shrink-0 mt-0.5">
                          <BookOpen className="w-5 h-5 text-teal" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-navy mb-2">Key Statutes &amp; Rules</h3>
                          <ul className="space-y-1">
                            {regulations.relevantStatutes.map((statute) => (
                              <li key={statute} className="text-sm text-neutral-700 flex items-start gap-2">
                                <span className="text-teal mt-1 shrink-0">&bull;</span>
                                <span>{statute}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Local Market Content */}
            {localContent && (
              <section>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy mb-4">
                  {localContent.headline}
                </h2>
                <div className="prose prose-neutral max-w-none space-y-4">
                  {localContent.content.split("\n\n").map((para, i) => (
                    <p key={i} className="text-neutral-700 leading-relaxed">{para}</p>
                  ))}
                </div>
                {localContent.localCourts && (
                  <div className="mt-6 bg-neutral-50 rounded-xl border border-neutral-200 p-5">
                    <h3 className="font-semibold text-navy text-sm mb-2">Key Courts &amp; Venues</h3>
                    <p className="text-sm text-neutral-600">{localContent.localCourts}</p>
                  </div>
                )}
                {localContent.commonCaseTypes && localContent.commonCaseTypes.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {localContent.commonCaseTypes.map((ct) => (
                      <span key={ct} className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-teal/10 text-teal border border-teal/20">
                        {ct}
                      </span>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* Contact CTA */}
            <ContactCTA context={`${state.name} cases`} />
          </main>

          {/* Sidebar (1/3) */}
          <aside className="lg:col-span-1 space-y-6">

            {/* Labor Data Widget */}
            {laborData && (
              <LaborDataWidget data={laborData} areaName={state.name} />
            )}

            {/* Court Info Panel */}
            {courts && (
              <CourtInfoPanel courts={courts} stateName={state.name} />
            )}

            {/* State Quick Facts */}
            <div className="bg-neutral-50 rounded-xl border border-neutral-200 p-6">
              <h3 className="font-serif text-lg font-semibold text-navy mb-4">{state.name} Quick Facts</h3>
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-neutral-500">Abbreviation</dt>
                  <dd className="font-medium text-navy">{state.abbreviation}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-neutral-500">Capital</dt>
                  <dd className="font-medium text-navy">{state.capital}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-neutral-500">Largest City</dt>
                  <dd className="font-medium text-navy">{state.largestCity}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
