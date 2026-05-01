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
const ScheduleConsultation = lazy(() => import("@/pages/ScheduleConsultation"));
const Privacy = lazy(() => import("@/pages/Privacy"));
const Terms = lazy(() => import("@/pages/Terms"));
const NotFound = lazy(() => import("@/pages/NotFound"));

const ExpertProfile = lazy(() => import("@/pages/templates/ExpertProfile"));
const ServiceTransactional = lazy(() => import("@/pages/templates/ServiceTransactional"));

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
            <Route path="/team/:slug" element={<ExpertProfile />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/services" element={<ServicesHub />} />
            <Route path="/services/:serviceSlug" element={<ServicePillar />} />
            <Route path="/services/:serviceSlug/:stateSlug" element={<ServiceState />} />
            <Route path="/services/:serviceSlug/:stateSlug/:citySlug" element={<ServiceStateCity />} />
            <Route path="/services/:serviceSlug/cost" element={<ServiceTransactional variant="cost" />} />
            <Route path="/services/:serviceSlug/process" element={<ServiceTransactional variant="process" />} />
            <Route path="/services/:serviceSlug/timeline" element={<ServiceTransactional variant="timeline" />} />
            <Route path="/locations" element={<LocationsHub />} />
            <Route path="/locations/:stateSlug" element={<StateHub />} />
            <Route path="/locations/:stateSlug/:citySlug" element={<CityPage />} />
            <Route path="/resources/faq" element={<FAQ />} />
            <Route path="/schedule-consultation" element={<ScheduleConsultation />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
