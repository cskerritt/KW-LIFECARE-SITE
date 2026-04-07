import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import * as Icons from "lucide-react";

interface ServiceCardProps {
  name: string;
  shortName: string;
  description: string;
  icon: string;
  href: string;
}

export default function ServiceCard({ shortName, description, icon, href }: ServiceCardProps) {
  const IconComponent = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[icon] ?? Icons.Briefcase;
  return (
    <Link to={href} className="group block bg-white rounded-xl border border-neutral-200 p-6 hover:border-teal hover:shadow-lg transition-all">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-lg bg-teal/10 flex items-center justify-center shrink-0">
          <IconComponent className="w-6 h-6 text-teal" />
        </div>
        <div className="flex-1">
          <h3 className="font-serif text-lg font-semibold text-navy group-hover:text-teal transition-colors">{shortName}</h3>
          <p className="text-sm text-neutral-600 mt-1 line-clamp-2">{description}</p>
          <span className="inline-flex items-center gap-1 text-sm text-teal font-medium mt-3 group-hover:gap-2 transition-all">Learn More <ArrowRight className="w-4 h-4" /></span>
        </div>
      </div>
    </Link>
  );
}
