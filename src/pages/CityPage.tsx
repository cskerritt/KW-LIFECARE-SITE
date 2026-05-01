import { useParams, Navigate, Link } from "react-router-dom";
import SchemaOrg from "@/components/SchemaOrg";
import { localBusinessSchema, breadcrumbSchema } from "@/lib/schema";
import { getStateBySlug } from "@/data/states";
import { getCityBySlug, getCitiesByState } from "@/data/cities";
import { services } from "@/data/services";
import { getMetroLabor } from "@/data/labor/metro-labor";
import { getLocalContent } from "@/data/local-content";
import { usePageMeta } from "@/hooks/use-page-meta";
import BreadcrumbNav from "@/components/layout/BreadcrumbNav";
import LaborDataWidget from "@/components/LaborDataWidget";
import ContactCTA from "@/components/ContactCTA";
import LocationCard from "@/components/LocationCard";
import RelatedServices from "@/components/RelatedServices";
import { ArrowRight } from "lucide-react";

const EXCLUDED_SERVICES = new Set(["standard-of-care", "expert-witness-testimony"]);

export default function CityPage() {
  const { stateSlug, citySlug } = useParams<{ stateSlug: string; citySlug: string }>();

  const state = stateSlug ? getStateBySlug(stateSlug) : undefined;
  const city = stateSlug && citySlug ? getCityBySlug(stateSlug, citySlug) : undefined;

  if (!state) return <Navigate to="/locations" replace />;
  if (!city) return <Navigate to={`/locations/${stateSlug}`} replace />;

  const metroLabor = getMetroLabor(stateSlug!, citySlug!);
  const localContent = getLocalContent(stateSlug!, citySlug!);

  const filteredServices = services.filter((s) => !EXCLUDED_SERVICES.has(s.slug));

  const nearbyCities = getCitiesByState(stateSlug!)
    .filter((c) => c.slug !== citySlug)
    .slice(0, 6);

  usePageMeta({
    title: `Vocational & Rehabilitation Experts in ${city.name}, ${state.abbreviation} | KW Life Care Planning`,
    description: `KW Life Care Planning provides vocational expert services, life care planning, and forensic economic evaluations in ${city.name}, ${state.abbreviation}. Serving attorneys and insurers throughout ${state.name}.`,
    canonical: `https://kwlifecareplanning.com/locations/${stateSlug}/${citySlug}`,
  });

  return (
    <div className="min-h-screen bg-neutral-50">
      <SchemaOrg data={localBusinessSchema(city.name, state.name)} />
      <SchemaOrg data={breadcrumbSchema([
        { name: "Home", url: "https://kwlifecareplanning.com/" },
        { name: "Locations", url: "https://kwlifecareplanning.com/locations" },
        { name: state.name, url: `https://kwlifecareplanning.com/locations/${state.slug}` },
        { name: city.name, url: `https://kwlifecareplanning.com/locations/${state.slug}/${city.slug}` },
      ])} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BreadcrumbNav
          items={[
            { label: "Locations", href: "/locations" },
            { label: state.name, href: `/locations/${state.slug}` },
            { label: city.name },
          ]}
        />
      </div>

      {/* Hero */}
      <div className="bg-navy text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-teal text-sm font-medium uppercase tracking-widest mb-2">
            {state.name}
          </p>
          <h1 className="font-serif text-4xl lg:text-5xl font-bold mb-3">
            {city.name}, {state.abbreviation}
          </h1>
          <p className="text-neutral-300 text-lg max-w-2xl">
            Vocational and rehabilitation expert services for attorneys and insurers in {city.name} and the surrounding {city.county} area.
          </p>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="lg:grid lg:grid-cols-3 lg:gap-12">

          {/* Main column (2/3) */}
          <div className="lg:col-span-2 space-y-12">

            {/* Services */}
            <section>
              <h2 className="font-serif text-2xl font-bold text-navy mb-6">
                Services in {city.name}
              </h2>
              <div className="space-y-3">
                {filteredServices.map((service) => (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}/${state.slug}`}
                    className="group flex items-center justify-between bg-white rounded-xl border border-neutral-200 px-6 py-5 hover:border-teal hover:shadow-md transition-all"
                  >
                    <div>
                      <span className="font-semibold text-navy group-hover:text-teal transition-colors">
                        {service.name}
                      </span>
                      <p className="text-sm text-neutral-500 mt-0.5 line-clamp-1">
                        {service.description}
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-neutral-400 group-hover:text-teal transition-colors shrink-0 ml-4" />
                  </Link>
                ))}
              </div>
            </section>

            {/* About */}
            <section className="bg-white rounded-xl border border-neutral-200 p-8">
              <h2 className="font-serif text-2xl font-bold text-navy mb-6">
                About {city.name}
              </h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <dt className="text-xs text-neutral-500 uppercase tracking-wider mb-1">County</dt>
                  <dd className="font-semibold text-navy">{city.county}</dd>
                </div>
                {city.msaName && (
                  <div>
                    <dt className="text-xs text-neutral-500 uppercase tracking-wider mb-1">Metropolitan Area</dt>
                    <dd className="font-semibold text-navy text-sm">{city.msaName}</dd>
                  </div>
                )}
              </dl>
              {city.isStateCapital && (
                <p className="mt-4 text-sm text-teal font-medium">
                  State capital of {state.name}
                </p>
              )}
            </section>

            {/* Local Market Content */}
            {localContent && (
              <section>
                <h2 className="font-serif text-2xl font-bold text-navy mb-4">
                  {localContent.headline}
                </h2>
                <div className="space-y-4">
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

            {/* Related Services */}
            <RelatedServices
              caseTypes={localContent?.commonCaseTypes ?? ["Personal Injury", "Workers' Compensation", "Medical Malpractice"]}
              stateSlug={stateSlug!}
            />

            {/* Contact CTA */}
            <ContactCTA context={`${city.name}, ${state.abbreviation}`} />
          </div>

          {/* Sidebar (1/3) */}
          <aside className="mt-12 lg:mt-0 space-y-8">

            {/* Metro labor data */}
            {metroLabor && (
              <LaborDataWidget data={metroLabor} areaName={city.name} />
            )}

            {/* Nearby cities */}
            {nearbyCities.length > 0 && (
              <div>
                <h3 className="font-serif text-lg font-semibold text-navy mb-4">
                  Nearby Cities in {state.name}
                </h3>
                <div className="space-y-2">
                  {nearbyCities.map((nearbyCity) => (
                    <LocationCard
                      key={nearbyCity.slug}
                      name={nearbyCity.name}
                      href={`/locations/${stateSlug}/${nearbyCity.slug}`}
                      subtitle={nearbyCity.county}
                    />
                  ))}
                </div>
                <Link
                  to={`/locations/${stateSlug}`}
                  className="inline-flex items-center gap-1 mt-4 text-sm text-teal hover:underline font-medium"
                >
                  All {state.name} locations <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
