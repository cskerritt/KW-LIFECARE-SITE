import type { Source } from "@/data/types";

const TYPE_LABEL: Record<Source["type"], string> = {
  "peer-reviewed": "Peer-Reviewed",
  gov: "Government",
  "case-law": "Case Law",
  org: "Organization",
};

export default function SourcesBlock({ sources }: { sources: Source[] }) {
  if (!sources.length) return null;
  return (
    <section aria-labelledby="sources-heading" className="mt-12 border-t border-neutral-200 pt-8">
      <h2 id="sources-heading" className="font-serif text-2xl text-navy mb-4">Sources</h2>
      <ol className="list-decimal ml-5 space-y-2 text-neutral-700">
        {sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener" className="text-teal hover:underline">{s.title}</a>
            <span className="ml-2 text-xs uppercase text-neutral-500">{TYPE_LABEL[s.type]}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
