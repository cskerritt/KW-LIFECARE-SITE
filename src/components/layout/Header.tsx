import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import MobileNav from "./MobileNav";

const serviceLinks = [
  { name: "Vocational Expert", href: "/services/vocational-expert" },
  { name: "Life Care Planning", href: "/services/life-care-planning" },
  { name: "Forensic Economics", href: "/services/forensic-economics" },
  { name: "Household Services", href: "/services/loss-of-household-services" },
  { name: "Occupational Therapy", href: "/services/occupational-therapy" },
  { name: "Matrimonial", href: "/services/matrimonial" },
  { name: "Standard of Care", href: "/services/standard-of-care" },
  { name: "Expert Testimony", href: "/services/expert-witness-testimony" },
];

const resourceLinks = [
  { name: "Knowledge Center", href: "/knowledge" },
  { name: "Insights", href: "/insights" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "FAQ", href: "/resources/faq" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="font-serif text-xl font-bold tracking-tight">
            KWVRS
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            <Link to="/about" className="text-sm hover:text-amber transition-colors">About</Link>
            <div className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
              <Link to="/services" className="text-sm hover:text-amber transition-colors flex items-center gap-1">
                Services <ChevronDown className="w-3 h-3" />
              </Link>
              {servicesOpen && (
                <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-lg shadow-xl border border-neutral-200 py-2">
                  {serviceLinks.map((link) => (
                    <Link key={link.href} to={link.href} className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 hover:text-teal">
                      {link.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link to="/locations" className="text-sm hover:text-amber transition-colors">Locations</Link>
            <Link to="/team" className="text-sm hover:text-amber transition-colors">Team</Link>
            <div className="relative" onMouseEnter={() => setResourcesOpen(true)} onMouseLeave={() => setResourcesOpen(false)}>
              <button className="text-sm hover:text-amber transition-colors flex items-center gap-1">
                Resources <ChevronDown className="w-3 h-3" />
              </button>
              {resourcesOpen && (
                <div className="absolute top-full left-0 mt-1 w-52 bg-white rounded-lg shadow-xl border border-neutral-200 py-2">
                  {resourceLinks.map((link) => (
                    <Link key={link.href} to={link.href} className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 hover:text-teal">
                      {link.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link to="/contact" className="text-sm hover:text-amber transition-colors">Contact</Link>
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:+12013430700" className="flex items-center gap-2 text-sm text-neutral-300 hover:text-white">
              <Phone className="w-4 h-4" />(201) 343-0700
            </a>
            <Link to="/schedule-consultation" className="bg-amber hover:bg-amber-dark text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
              Schedule Consultation
            </Link>
          </div>

          <button className="lg:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      {mobileOpen && <MobileNav serviceLinks={serviceLinks} resourceLinks={resourceLinks} onClose={() => setMobileOpen(false)} />}
    </header>
  );
}
