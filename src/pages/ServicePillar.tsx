import { useParams, Navigate, Link } from "react-router-dom";
import SchemaOrg from "@/components/SchemaOrg";
import { serviceSchema, breadcrumbSchema } from "@/lib/schema";
import { getServiceBySlug } from "@/data/services";
import { states } from "@/data/states";
import { usePageMeta } from "@/hooks/use-page-meta";
import BreadcrumbNav from "@/components/layout/BreadcrumbNav";
import ContactCTA from "@/components/ContactCTA";
import LocationCard from "@/components/LocationCard";
import { ArrowRight, ExternalLink } from "lucide-react";

const REGIONS: { key: "northeast" | "southeast" | "midwest" | "west"; label: string }[] = [
  { key: "northeast", label: "Northeast" },
  { key: "southeast", label: "Southeast" },
  { key: "midwest", label: "Midwest" },
  { key: "west", label: "West" },
];

export default function ServicePillar() {
  const { serviceSlug } = useParams<{ serviceSlug: string }>();
  const service = serviceSlug ? getServiceBySlug(serviceSlug) : undefined;

  usePageMeta({
    title: service
      ? `${service.name} | KW Life Care Planning - Nationwide Expert Services`
      : "Service | KW Life Care Planning",
    description: service?.description ?? "",
    canonical: `https://kwlifecareplanning.com/services/${serviceSlug ?? ""}`,
  });

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const stateOnly = states.filter((s) => s.type === "state");

  return (
    <div className="min-h-screen bg-neutral-50">
      <SchemaOrg data={serviceSchema({ slug: service.slug, name: service.name, description: service.description })} />
      <SchemaOrg data={breadcrumbSchema([
        { name: "Home", url: "https://kwlifecareplanning.com/" },
        { name: "Services", url: "https://kwlifecareplanning.com/services" },
        { name: service.name, url: `https://kwlifecareplanning.com/services/${service.slug}` },
      ])} />
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BreadcrumbNav
          items={[
            { label: "Services", href: "/services" },
            { label: service.name },
          ]}
        />
      </div>

      {/* Hero */}
      <section className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <h1 className="font-serif text-4xl lg:text-5xl text-navy font-bold mb-4">
            {service.name}
          </h1>
          <p className="text-lg text-neutral-600 max-w-3xl mb-6">
            {service.description}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-teal hover:bg-teal-dark text-white font-medium px-6 py-3 rounded-lg transition-colors"
            >
              Request a Consultation <ArrowRight className="w-4 h-4" />
            </Link>
            {service.externalUrl && (
              <a
                href={service.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-teal text-teal hover:bg-teal/10 font-medium px-6 py-3 rounded-lg transition-colors"
              >
                Visit {new URL(service.externalUrl).hostname.replace(/^www\./, "")}
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Main two-column layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="lg:grid lg:grid-cols-3 lg:gap-10">

          {/* Main content - 2/3 */}
          <main className="lg:col-span-2 space-y-10">

            {/* Case Types */}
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

            {/* State Directory */}
            <section>
              <h2 className="font-serif text-2xl font-bold text-navy mb-6">
                {service.shortName} by State
              </h2>
              <div className="space-y-8">
                {REGIONS.map(({ key, label }) => {
                  const regionStates = stateOnly.filter((s) => s.region === key);
                  if (regionStates.length === 0) return null;
                  return (
                    <div key={key}>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-3">
                        {label}
                      </h3>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {regionStates.map((state) => (
                          <LocationCard
                            key={state.slug}
                            name={state.name}
                            href={`/services/${service.slug}/${state.slug}`}
                            subtitle={state.abbreviation}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Contact CTA */}
            <ContactCTA context={service.shortName} />
          </main>

          {/* Sidebar - 1/3 */}
          <aside className="mt-10 lg:mt-0 space-y-8">

            {/* Relevant Credentials */}
            <div className="bg-white rounded-xl border border-neutral-200 p-6">
              <h3 className="font-serif text-lg font-bold text-navy mb-4">
                Relevant Credentials
              </h3>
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

            {/* Keywords */}
            <div className="bg-white rounded-xl border border-neutral-200 p-6">
              <h3 className="font-serif text-lg font-bold text-navy mb-4">
                Related Terms
              </h3>
              <div className="flex flex-wrap gap-2">
                {service.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="inline-block bg-neutral-100 text-neutral-600 text-sm px-3 py-1 rounded-full border border-neutral-200"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div className="bg-white rounded-xl border border-neutral-200 p-6">
              <h3 className="font-serif text-lg font-bold text-navy mb-4">
                Explore Services
              </h3>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-teal hover:text-teal-dark font-medium text-sm transition-colors"
              >
                View All Services <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
