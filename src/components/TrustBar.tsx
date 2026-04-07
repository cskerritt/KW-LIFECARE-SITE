const credentials = [
  { abbr: "ABVE/D", full: "American Board of Vocational Experts" },
  { abbr: "CRC", full: "Certified Rehabilitation Counselor" },
  { abbr: "CLCP", full: "Certified Life Care Planner" },
  { abbr: "CVE", full: "Certified Vocational Evaluator" },
  { abbr: "IPEC", full: "International Psychometric Evaluation Certification" },
  { abbr: "FVE", full: "Fellow, Vocational Expert" },
  { abbr: "LRC", full: "Licensed Rehabilitation Counselor" },
];

export default function TrustBar() {
  return (
    <div className="bg-neutral-50 border-y border-neutral-200 py-4 overflow-x-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-6 md:gap-10 min-w-max">
          {credentials.map((c) => (
            <div key={c.abbr} className="text-center" title={c.full}>
              <span className="text-sm font-bold text-navy">{c.abbr}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
