import { Link } from "react-router-dom";
import { Phone, ArrowRight } from "lucide-react";

interface ContactCTAProps { context?: string; }

export default function ContactCTA({ context }: ContactCTAProps) {
  return (
    <div className="bg-gradient-to-r from-navy to-navy-light rounded-xl p-8 text-white">
      <h3 className="font-serif text-2xl font-bold mb-2">Ready to Get Started{context ? ` on ${context}` : ""}?</h3>
      <p className="text-neutral-300 mb-6">Contact our team to discuss how KW Life Care Planning can support your case with qualified vocational and rehabilitation expertise.</p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Link to="/contact" className="inline-flex items-center justify-center gap-2 bg-amber hover:bg-amber-dark text-white font-medium px-6 py-3 rounded-lg transition-colors">
          Request a Consultation <ArrowRight className="w-4 h-4" />
        </Link>
        <a href="tel:+12013430700" className="inline-flex items-center justify-center gap-2 border border-white/30 hover:bg-white/10 text-white font-medium px-6 py-3 rounded-lg transition-colors">
          <Phone className="w-4 h-4" />(201) 343-0700
        </a>
      </div>
    </div>
  );
}
