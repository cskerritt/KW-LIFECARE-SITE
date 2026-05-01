import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const serviceLinks = [
  { name: "Life Care Planning", href: "/services/life-care-planning" },
  { name: "Pediatric LCP", href: "/services/pediatric-life-care-planning" },
  { name: "Catastrophic Injury", href: "/services/catastrophic-injury-planning" },
  { name: "Medical Cost Projection", href: "/services/medical-cost-projection" },
  { name: "Workers' Comp LCP", href: "/services/workers-compensation-lcp" },
  { name: "Plan Update / Review", href: "/services/plan-update-and-review" },
  { name: "Expert Testimony", href: "/services/expert-witness-testimony" },
];

const locationLinks = [
  { name: "New York", href: "/locations/new-york" },
  { name: "New Jersey", href: "/locations/new-jersey" },
  { name: "California", href: "/locations/california" },
  { name: "Texas", href: "/locations/texas" },
  { name: "Florida", href: "/locations/florida" },
  { name: "Pennsylvania", href: "/locations/pennsylvania" },
  { name: "Massachusetts", href: "/locations/massachusetts" },
  { name: "Virginia", href: "/locations/virginia" },
];

const resourceLinks = [
  { name: "FAQ", href: "/resources/faq", external: false },
];

const companyLinks = [
  { name: "About", href: "/about", external: false },
  { name: "Team", href: "/team", external: false },
  { name: "Schedule Consultation", href: "/schedule-consultation", external: false },
  { name: "Contact", href: "/contact", external: false },
  { name: "KWVRS (Vocational)", href: "https://kwvrs.com", external: true },
  { name: "KW Economics (Forensic)", href: "https://kweconomics.com", external: true },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Column 1: Company Info */}
          <div>
            <Link to="/">
              <img src="/images/logo.svg" alt="KW Life Care Planning" className="h-8 brightness-0 invert" />
            </Link>
            <p className="mt-3 text-sm text-neutral-400 leading-relaxed">
              KW Life Care Planning - the life care planning division of the Kincaid Wolstein professional services group. Independent, evidence-based life care plans for plaintiff and defense counsel nationwide.
            </p>
            <div className="mt-5 space-y-2">
              <div className="flex items-center gap-2 text-sm text-neutral-400">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>Hackensack, NJ (HQ)</span>
              </div>
              <a href="tel:+12013430700" className="flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors">
                <Phone className="w-4 h-4 shrink-0" />
                <span>(201) 343-0700</span>
              </a>
              <a href="tel:+18042824199" className="flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors">
                <Phone className="w-4 h-4 shrink-0" />
                <span>(804) 282-4199</span>
              </a>
              <a href="mailto:info@kwlifecareplanning.com" className="flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors">
                <Mail className="w-4 h-4 shrink-0" />
                <span>info@kwlifecareplanning.com</span>
              </a>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Services</h3>
            <ul className="mt-4 space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-neutral-400 hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Locations */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Locations</h3>
            <ul className="mt-4 space-y-2">
              {locationLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-neutral-400 hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/locations" className="text-sm text-amber hover:text-amber-light transition-colors font-medium">
                  View All Locations &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Resources */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Resources</h3>
            <ul className="mt-4 space-y-2">
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-neutral-400 hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Company */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Company</h3>
            <ul className="mt-4 space-y-2">
              {companyLinks.map((link) =>
                link.external ? (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-neutral-400 hover:text-white transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ) : (
                  <li key={link.href}>
                    <Link to={link.href} className="text-sm text-neutral-400 hover:text-white transition-colors">
                      {link.name}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <p className="text-xs text-neutral-500">
              &copy; {currentYear} KW Life Care Planning. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/privacy" className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors">
                Terms of Service
              </Link>
              <p className="text-xs text-neutral-600">
                M.D. &middot; CLCP
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
