import { Link } from "react-router-dom";
import { team } from "@/data/team";

export default function AuthorByline({ slug, dateModified }: { slug?: string; dateModified?: string }) {
  const member = slug ? team.find((m) => m.slug === slug) : undefined;
  const displayName = member?.name ?? "KW Life Care Planning Editorial Team";
  const linkTo = member ? `/team/${member.slug}` : "/team";
  return (
    <div className="text-sm text-neutral-600 mb-6">
      <span>Reviewed by </span>
      <Link to={linkTo} className="text-navy hover:underline">{displayName}</Link>
      {dateModified && (
        <>
          <span> · Last updated </span>
          <time dateTime={dateModified}>{dateModified}</time>
        </>
      )}
    </div>
  );
}
