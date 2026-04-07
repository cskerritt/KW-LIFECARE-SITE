import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import MobileNav from "./MobileNav";

const serviceLinks = [
  { name: "All Services", href: "/services" },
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

function Dropdown({
  label,
  links,
}: {
  label: string;
  links: { name: string; href: string }[];
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const location = useLocation();

  // Close on route change
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Close on click outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMouseEnter = () => {
    clearTimeout(timeoutRef.current);
    setOpen(true);
  };

  const handleMouseLeave = () => {
    // Longer delay so diagonal mouse movement doesn't kill the dropdown
    timeoutRef.current = setTimeout(() => setOpen(false), 300);
  };

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="text-sm hover:text-amber transition-colors flex items-center gap-1 py-4"
        aria-expanded={open}
        aria-haspopup="true"
      >
        {label} <ChevronDown className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <>
          {/* Invisible bridge between button and dropdown - prevents close on diagonal mouse */}
          <div className="absolute top-full left-0 w-64 h-3" />
          <div className="absolute top-full left-0 mt-3 w-64 bg-white rounded-lg shadow-xl border border-neutral-200 py-2 z-50">
            {links.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setOpen(false)}
                className="block px-4 py-2.5 text-sm text-neutral-700 hover:bg-neutral-50 hover:text-teal transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  // Close mobile nav on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center">
            <img src="/images/logo.svg" alt="Kincaid Wolstein Vocational and Rehabilitation Services" className="h-10 brightness-0 invert" />
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            <Link to="/about" className="text-sm hover:text-amber transition-colors">
              About
            </Link>
            <Dropdown label="Services" links={serviceLinks} />
            <Link to="/locations" className="text-sm hover:text-amber transition-colors">
              Locations
            </Link>
            <Link to="/team" className="text-sm hover:text-amber transition-colors">
              Team
            </Link>
            <Dropdown label="Resources" links={resourceLinks} />
            <Link to="/contact" className="text-sm hover:text-amber transition-colors">
              Contact
            </Link>
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+12013430700"
              className="flex items-center gap-2 text-sm text-neutral-300 hover:text-white"
            >
              <Phone className="w-4 h-4" />
              (201) 343-0700
            </a>
            <Link
              to="/schedule-consultation"
              className="bg-amber hover:bg-amber-dark text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              Schedule Consultation
            </Link>
          </div>

          <button
            className="lg:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <MobileNav
          serviceLinks={serviceLinks}
          resourceLinks={resourceLinks}
          onClose={() => setMobileOpen(false)}
        />
      )}
    </header>
  );
}
