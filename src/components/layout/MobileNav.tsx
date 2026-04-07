import { Link } from "react-router-dom";
import { Phone } from "lucide-react";

interface MobileNavProps {
  serviceLinks: { name: string; href: string }[];
  onClose: () => void;
}

export default function MobileNav({ serviceLinks, onClose }: MobileNavProps) {
  return (
    <div className="lg:hidden bg-navy-dark border-t border-white/10">
      <div className="px-4 py-4 space-y-2">
        <Link to="/about" onClick={onClose} className="block py-2 text-sm text-neutral-300 hover:text-white">About</Link>
        <div className="py-2">
          <Link to="/services" onClick={onClose} className="block text-sm font-medium text-white mb-2">Services</Link>
          <div className="pl-4 space-y-1">
            {serviceLinks.map((link) => (
              <Link key={link.href} to={link.href} onClick={onClose} className="block py-1 text-sm text-neutral-400 hover:text-white">{link.name}</Link>
            ))}
          </div>
        </div>
        <Link to="/locations" onClick={onClose} className="block py-2 text-sm text-neutral-300 hover:text-white">Locations</Link>
        <Link to="/team" onClick={onClose} className="block py-2 text-sm text-neutral-300 hover:text-white">Team</Link>
        <Link to="/resources/faq" onClick={onClose} className="block py-2 text-sm text-neutral-300 hover:text-white">Resources</Link>
        <Link to="/contact" onClick={onClose} className="block py-2 text-sm text-neutral-300 hover:text-white">Contact</Link>
        <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
          <a href="tel:+12013430700" className="flex items-center gap-2 text-sm text-neutral-300"><Phone className="w-4 h-4" />(201) 343-0700</a>
          <Link to="/contact" onClick={onClose} className="bg-amber text-white text-sm font-medium px-4 py-2 rounded-lg text-center">Get Started</Link>
        </div>
      </div>
    </div>
  );
}
