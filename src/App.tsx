import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const Home = lazy(() => import("@/pages/Home"));
const About = lazy(() => import("@/pages/About"));
const Team = lazy(() => import("@/pages/Team"));
const Contact = lazy(() => import("@/pages/Contact"));
const ServicesHub = lazy(() => import("@/pages/ServicesHub"));
const ServicePillar = lazy(() => import("@/pages/ServicePillar"));
const LocationsHub = lazy(() => import("@/pages/LocationsHub"));
const StateHub = lazy(() => import("@/pages/StateHub"));
const CityPage = lazy(() => import("@/pages/CityPage"));
const ServiceState = lazy(() => import("@/pages/ServiceState"));
const ServiceStateCity = lazy(() => import("@/pages/ServiceStateCity"));
const FAQ = lazy(() => import("@/pages/FAQ"));
const KnowledgeHub = lazy(() => import("@/pages/KnowledgeHub"));
const KnowledgeArticle = lazy(() => import("@/pages/KnowledgeArticle"));
const InsightsHub = lazy(() => import("@/pages/InsightsHub"));
const InsightPost = lazy(() => import("@/pages/InsightPost"));
const CaseStudies = lazy(() => import("@/pages/CaseStudies"));
const ScheduleConsultation = lazy(() => import("@/pages/ScheduleConsultation"));
const Privacy = lazy(() => import("@/pages/Privacy"));
const Terms = lazy(() => import("@/pages/Terms"));
const NotFound = lazy(() => import("@/pages/NotFound"));

const PillarGuide = lazy(() => import("@/pages/templates/PillarGuide"));
const Comparison = lazy(() => import("@/pages/templates/Comparison"));
const CaseTypeHub = lazy(() => import("@/pages/templates/CaseTypeHub"));
const CaseTypeState = lazy(() => import("@/pages/templates/CaseTypeState"));
const ServiceCaseType = lazy(() => import("@/pages/templates/ServiceCaseType"));
const CredentialHub = lazy(() => import("@/pages/templates/CredentialHub"));
const CredentialState = lazy(() => import("@/pages/templates/CredentialState"));
const ExpertProfile = lazy(() => import("@/pages/templates/ExpertProfile"));
const JourneyStage = lazy(() => import("@/pages/templates/JourneyStage"));
const ServiceTransactional = lazy(() => import("@/pages/templates/ServiceTransactional"));
const MethodologyExplainer = lazy(() => import("@/pages/templates/MethodologyExplainer"));

const CaseTypesHubPage = lazy(() => import("@/pages/hubs/CaseTypesHubPage"));
const CredentialsHubPage = lazy(() => import("@/pages/hubs/CredentialsHubPage"));
const GuidesHubPage = lazy(() => import("@/pages/hubs/GuidesHubPage"));
const ComparisonsHubPage = lazy(() => import("@/pages/hubs/ComparisonsHubPage"));
const MethodsHubPage = lazy(() => import("@/pages/hubs/MethodsHubPage"));
const JurisdictionsHubPage = lazy(() => import("@/pages/hubs/JurisdictionsHubPage"));
const AttorneysHubPage = lazy(() => import("@/pages/hubs/AttorneysHubPage"));
const Review = lazy(() => import("@/pages/Review"));

function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-pulse text-navy font-serif text-xl">Loading...</div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Suspense fallback={<Loading />}>
          <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/team" element={<Team />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<ServicesHub />} />
        <Route path="/services/:serviceSlug" element={<ServicePillar />} />
        <Route path="/services/:serviceSlug/:stateSlug" element={<ServiceState />} />
        <Route path="/services/:serviceSlug/:stateSlug/:citySlug" element={<ServiceStateCity />} />
        <Route path="/locations" element={<LocationsHub />} />
        <Route path="/locations/:stateSlug" element={<StateHub />} />
        <Route path="/locations/:stateSlug/:citySlug" element={<CityPage />} />
        <Route path="/resources/faq" element={<FAQ />} />
        <Route path="/knowledge" element={<KnowledgeHub />} />
        <Route path="/knowledge/:slug" element={<KnowledgeArticle />} />
        <Route path="/insights" element={<InsightsHub />} />
        <Route path="/insights/:slug" element={<InsightPost />} />
        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/schedule-consultation" element={<ScheduleConsultation />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />

        {/* New landing-page hubs */}
        <Route path="/case-types" element={<CaseTypesHubPage />} />
        <Route path="/credentials" element={<CredentialsHubPage />} />
        <Route path="/guides" element={<GuidesHubPage />} />
        <Route path="/compare" element={<ComparisonsHubPage />} />
        <Route path="/methods" element={<MethodsHubPage />} />
        <Route path="/jurisdictions" element={<JurisdictionsHubPage />} />
        <Route path="/attorneys" element={<AttorneysHubPage />} />
        <Route path="/review" element={<Review />} />

        {/* New landing-page templates */}
        <Route path="/guides/:slug" element={<PillarGuide />} />
        <Route path="/compare/:slug" element={<Comparison />} />
        <Route path="/case-types/:slug" element={<CaseTypeHub />} />
        <Route path="/case-types/:typeSlug/:stateSlug" element={<CaseTypeState />} />
        <Route path="/services/:serviceSlug/case/:typeSlug" element={<ServiceCaseType />} />
        <Route path="/credentials/:slug" element={<CredentialHub />} />
        <Route path="/credentials/:credSlug/:stateSlug" element={<CredentialState />} />
        <Route path="/team/:slug" element={<ExpertProfile />} />
        <Route path="/attorneys/:stage/:caseTypeSlug" element={<JourneyStage />} />
        <Route path="/services/:serviceSlug/cost" element={<ServiceTransactional variant="cost" />} />
        <Route path="/services/:serviceSlug/process" element={<ServiceTransactional variant="process" />} />
        <Route path="/services/:serviceSlug/timeline" element={<ServiceTransactional variant="timeline" />} />
        <Route path="/methods/:slug" element={<MethodologyExplainer />} />

        <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
