import { useParams, Navigate, Link } from "react-router-dom";
import { getServiceBySlug } from "@/data/services";
import { getStateBySlug } from "@/data/states";
import { getCityBySlug } from "@/data/cities";
import { usePageMeta } from "@/hooks/use-page-meta";
import BreadcrumbNav from "@/components/layout/BreadcrumbNav";
import ContactCTA from "@/components/ContactCTA";
import { ArrowRight } from "lucide-react";

export default function ServiceStateCity() {
  const { serviceSlug, stateSlug, citySlug } = useParams<{
    serviceSlug: string;
    stateSlug: string;
    citySlug: string;
  }>();

  const service = serviceSlug ? getServiceBySlug(serviceSlug) : undefined;
  const state = stateSlug ? getStateBySlug(stateSlug) : undefined;
  const city = stateSlug && citySlug ? getCityBySlug(stateSlug, citySlug) : undefined;

  usePageMeta({
    title:
      service && city && state
        ? `${service.shortName} in ${city.name}, ${state.abbreviation} | KW Life Care Planning`
        : "Service | KW Life Care Planning",
    description:
      service && city && state
        ? `KW Life Care Planning provides ${service.name.toLowerCase()} in ${city.name}, ${state.name}. Expert vocational and rehabilitation services for attorneys and insurers in ${city.name}.`
        : "",
    canonical: `https://kwlifecareplanning.com/services/${serviceSlug ?? ""}/${stateSlug ?? ""}/${citySlug ?? ""}`,
  });

  // Redirect up the chain if any segment is unresolvable
  if (!service) return <Navigate to="/services" replace />;
  if (!state) return <Navigate to={`/services/${service.slug}`} replace />;
  if (!city) return <Navigate to={`/services/${service.slug}/${state.slug}`} replace />;

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BreadcrumbNav
          items={[
            { label: "Services", href: "/services" },
            { label: service.name, href: `/services/${service.slug}` },
            { label: state.name, href: `/services/${service.slug}/${state.slug}` },
            { label: city.name },
          ]}
        />
      </div>

      {/* Hero */}
      <section className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex items-center gap-2 text-sm text-teal font-medium mb-3 uppercase tracking-wider">
            {city.name} &middot; {state.abbreviation}
          </div>
          <h1 className="font-serif text-4xl lg:text-5xl text-navy font-bold mb-4">
            {service.shortName} in {city.name}, {state.abbreviation}
          </h1>
          <p className="text-lg text-neutral-600 max-w-3xl mb-6">
            KW Life Care Planning provides qualified {service.name.toLowerCase()} in {city.name},{" "}
            {state.name}, supporting attorneys, insurers, and claimants with expert vocational and
            rehabilitation analysis.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-teal hover:bg-teal-dark text-white font-medium px-6 py-3 rounded-lg transition-colors"
            >
              Request a Consultation <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to={`/services/${service.slug}/${state.slug}`}
              className="inline-flex items-center gap-2 border border-teal text-teal hover:bg-teal/10 font-medium px-6 py-3 rounded-lg transition-colors"
            >
              {service.shortName} in {state.name}
            </Link>
          </div>
        </div>
      </section>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="lg:grid lg:grid-cols-3 lg:gap-10">

          {/* Main - 2/3 */}
          <main className="lg:col-span-2 space-y-10">

            {/* Service description in city context */}
            <section className="bg-white rounded-xl border border-neutral-200 p-6 lg:p-8">
              <h2 className="font-serif text-2xl font-bold text-navy mb-4">
                {service.shortName} in {city.name}
              </h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                {service.description}
              </p>
              <p className="text-neutral-700 leading-relaxed">
                KW Life Care Planning serves clients throughout {city.name} and the surrounding{" "}
                {city.county ? `${city.county} County` : state.name} area. Our experts are familiar
                with the local labor market, court system, and jurisdiction-specific requirements that
                affect {service.name.toLowerCase()} engagements in {state.name}.
              </p>
            </section>

            {/* Case types */}
            <section>
              <h2 className="font-serif text-2xl font-bold text-navy mb-4">Case Types</h2>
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

            <ContactCTA context={`${service.shortName} in ${city.name}`} />
          </main>

          {/* Sidebar - 1/3 */}
          <aside className="mt-10 lg:mt-0 space-y-6">

            {/* Credentials */}
            <div className="bg-white rounded-xl border border-neutral-200 p-6">
              <h3 className="font-serif text-lg font-bold text-navy mb-4">Expert Credentials</h3>
              <p className="text-sm text-neutral-600 mb-3">
                Our {service.shortName.toLowerCase()} experts hold recognized certifications,
                including:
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

            {/* Navigation links */}
            <div className="bg-white rounded-xl border border-neutral-200 p-6 space-y-3">
              <h3 className="font-serif text-lg font-bold text-navy mb-1">Related Pages</h3>
              <Link
                to={`/services/${service.slug}/${state.slug}`}
                className="flex items-center gap-2 text-teal hover:text-teal-dark font-medium text-sm transition-colors"
              >
                <ArrowRight className="w-4 h-4" /> {service.shortName} in {state.name}
              </Link>
              <Link
                to={`/locations/${state.slug}/${city.slug}`}
                className="flex items-center gap-2 text-teal hover:text-teal-dark font-medium text-sm transition-colors"
              >
                <ArrowRight className="w-4 h-4" /> {city.name} Location Page
              </Link>
              <Link
                to={`/locations/${state.slug}`}
                className="flex items-center gap-2 text-teal hover:text-teal-dark font-medium text-sm transition-colors"
              >
                <ArrowRight className="w-4 h-4" /> {state.name} Locations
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
