import type { Faq, Source } from "./types";

export interface ComparisonRow {
  dimension: string;
  a: string;
  b: string;
}

export interface Comparison {
  slug: string;
  title: string;
  a: { label: string; summary: string; url?: string };
  b: { label: string; summary: string; url?: string };
  rows: ComparisonRow[];
  whenUseA: string;
  whenUseB: string;
  overlap: string;
  faqs: Faq[];
  sources: Source[];
  dateModified?: string;
  authorSlug?: string;
}

export const comparisons: Comparison[] = [
  {
    slug: "life-care-plan-vs-medical-chronology",
    title: "Life Care Plan vs. Medical Chronology",
    dateModified: "2026-04-20",
    a: {
      label: "Life Care Plan",
      summary: "Forward-looking projection of future medical and non-medical care costs across the claimant's expected lifespan.",
      url: "/methods/life-care-plan-development",
    },
    b: {
      label: "Medical Chronology",
      summary: "Backward-looking organized summary of the claimant's medical history drawn from treatment records.",
    },
    rows: [
      { dimension: "Direction in time", a: "Future (prospective projection)", b: "Past (historical summary)" },
      { dimension: "Primary output", a: "Itemized plan with costs and frequencies", b: "Date-organized narrative summary" },
      { dimension: "Prepared by", a: "CLCP with clinical background", b: "Medical chronologist, often RN" },
      { dimension: "Typical use", a: "Damages quantification", b: "Case understanding, deposition prep, expert support" },
    ],
    whenUseA:
      "Use a life care plan to quantify future care costs for trial, settlement, or mediation in catastrophic injury or chronic disease cases.",
    whenUseB:
      "Use a medical chronology to summarize the record for internal review, deposition preparation, or to support other experts preparing opinions.",
    overlap:
      "Both rely on careful record review, and the same clinical record is often the primary source. The life care plan and chronology are complementary: the chronology informs the plan by establishing the clinical trajectory.",
    faqs: [
      {
        question: "Should every catastrophic case have both?",
        answer:
          "Not categorically, but many benefit from both. The chronology is often assembled first and provides the clinical foundation for the life care plan.",
      },
    ],
    sources: [
      { title: "IALCP Standards of Practice", url: "https://www.aanlcp.org/", type: "org" },
    ],
  },
  {
    slug: "vocational-expert-vs-rehabilitation-counselor",
    title: "Forensic Vocational Expert vs. Rehabilitation Counselor",
    dateModified: "2026-04-20",
    a: {
      label: "Forensic Vocational Expert",
      summary: "A credentialed professional who provides opinion testimony on earning capacity, employability, and labor market issues for litigation.",
      url: "/services/vocational-expert",
    },
    b: {
      label: "Rehabilitation Counselor",
      summary: "A CRC-credentialed professional who provides rehabilitation counseling, case management, and placement services to individuals with disabilities.",
    },
    rows: [
      { dimension: "Primary purpose", a: "Forensic opinion for litigation", b: "Rehabilitation services for clients" },
      { dimension: "Typical credential", a: "CRC + forensic experience (ABVE/D or F)", b: "CRC" },
      { dimension: "Output", a: "Expert report, deposition, trial testimony", b: "Service plan, ongoing counseling" },
      { dimension: "Independence", a: "Independent of either party's narrative", b: "Client-advocating" },
    ],
    whenUseA:
      "Retain a forensic vocational expert when earning capacity, employability, or vocational damages are at issue in litigation.",
    whenUseB:
      "Engage a rehabilitation counselor when the goal is to help an individual return to work or access rehabilitation services outside of litigation.",
    overlap:
      "Both hold CRC credentials. The distinction is forensic role and independence. Many experts transition between both roles across careers.",
    faqs: [
      {
        question: "Can a rehabilitation counselor serve as a forensic expert?",
        answer:
          "A CRC with forensic training and experience can serve as a forensic expert. Not every CRC has forensic experience - ask about prior expert engagements, prior testimony, and Daubert history.",
      },
    ],
    sources: [
      { title: "CRCC", url: "https://crccertification.com/", type: "org" },
      { title: "ABVE", url: "https://abve.net/", type: "org" },
    ],
  },
  {
    slug: "clcp-vs-case-manager",
    title: "Certified Life Care Planner (CLCP) vs. Case Manager",
    dateModified: "2026-04-20",
    a: {
      label: "Certified Life Care Planner (CLCP)",
      summary: "A credentialed life care planner who projects future medical and non-medical care needs and costs across the lifespan for litigation or settlement.",
      url: "/credentials/clcp",
    },
    b: {
      label: "Case Manager",
      summary: "A healthcare professional who coordinates ongoing services, providers, and insurance authorizations to support day-to-day care.",
    },
    rows: [
      { dimension: "Primary purpose", a: "Forensic projection of future needs", b: "Coordination of current care" },
      { dimension: "Time horizon", a: "Lifetime (expected life expectancy)", b: "Active case period" },
      { dimension: "Output", a: "Written plan with itemized costs", b: "Ongoing service coordination notes" },
      { dimension: "Certification", a: "CLCP via ICHCC, with prior clinical credential", b: "CCM (Commission for Case Manager Certification) or similar" },
      { dimension: "Litigation role", a: "Expert witness", b: "Fact witness (sometimes)" },
      { dimension: "Methodology source", a: "IALCP / IARP standards", b: "Case management standards (CMSA, etc.)" },
    ],
    whenUseA:
      "Retain a CLCP when projecting lifetime care costs for a catastrophic injury or chronic condition, typically for trial, mediation, or settlement purposes.",
    whenUseB:
      "Engage a case manager when coordinating active medical care, provider access, or insurance authorizations during the active treatment period.",
    overlap:
      "Both professionals may hold nursing or rehabilitation backgrounds, and CLCPs often have prior case management experience. The distinction is scope and purpose: forensic lifetime projection (CLCP) versus active care coordination (case manager).",
    faqs: [
      {
        question: "Can one person serve as both?",
        answer:
          "The same professional sometimes performs both functions at different times, though it is uncommon within the same case - the treating case manager typically does not serve as the forensic life care planner to preserve independence.",
      },
      {
        question: "Do case managers testify in litigation?",
        answer:
          "Sometimes as fact witnesses regarding coordination they performed. Expert testimony on future needs is generally the life care planner's role.",
      },
    ],
    sources: [
      { title: "ICHCC - CLCP", url: "https://www.ichcc.org/the-clcp", type: "org" },
      { title: "CCMC - Case Manager Certification", url: "https://ccmcertification.org/", type: "org" },
    ],
  },
  {
    slug: "crc-vs-cve",
    title: "CRC vs. CVE: Certified Rehabilitation Counselor vs. Certified Vocational Evaluator",
    dateModified: "2026-04-20",
    a: {
      label: "Certified Rehabilitation Counselor (CRC)",
      summary: "Broad rehabilitation counseling credential issued by CRCC covering assessment, counseling, case management, and vocational opinion.",
      url: "/credentials/crc",
    },
    b: {
      label: "Certified Vocational Evaluator (CVE)",
      summary: "Specialized vocational evaluation credential issued by CCWAVES focused on standardized testing, work samples, and situational assessment.",
      url: "/credentials/cve",
    },
    rows: [
      { dimension: "Issuer", a: "CRCC", b: "CCWAVES" },
      { dimension: "Scope", a: "Counseling + vocational opinion + case management", b: "Vocational evaluation, emphasizing standardized testing" },
      { dimension: "Typical use", a: "Forensic earning capacity, employability, expert testimony", b: "In-depth vocational assessment, often alongside CRC" },
      { dimension: "Prerequisites", a: "Master's in rehabilitation counseling", b: "Master's in a relevant field + supervised eval experience" },
      { dimension: "Renewal", a: "Every 5 years with CE", b: "Renewal per CCWAVES requirements" },
    ],
    whenUseA:
      "Retain a CRC when the case requires earning capacity opinion, labor market analysis, employability assessment, or expert testimony on vocational issues.",
    whenUseB:
      "Retain a CVE when in-depth standardized testing, work-sample evaluation, or situational assessment is needed to characterize aptitudes and work behaviors.",
    overlap:
      "Many vocational experts hold both CRC and CVE credentials. The credentials are complementary: CRC provides the breadth of rehabilitation counseling, CVE adds depth in vocational evaluation methodology.",
    faqs: [
      {
        question: "Is one credential required for forensic vocational testimony?",
        answer:
          "Neither is categorically required. CRC is the most widely recognized vocational credential for forensic testimony; CVE is an accepted alternative or complement when testing is central to the opinion.",
      },
      {
        question: "Can a single expert hold both?",
        answer:
          "Yes, and this is common among experienced forensic vocational experts.",
      },
    ],
    sources: [
      { title: "CRCC", url: "https://crccertification.com/", type: "org" },
      { title: "CCWAVES", url: "https://ccwavesnet.org/", type: "org" },
    ],
  },
  {
    slug: "vocational-expert-vs-career-counselor",
    title: "Vocational Expert vs. Career Counselor",
    dateModified: "2026-04-20",
    a: {
      label: "Vocational Expert",
      summary: "A credentialed forensic professional who opines on earning capacity, employability, and labor market availability for litigation.",
      url: "/services/vocational-expert",
    },
    b: {
      label: "Career Counselor",
      summary: "A professional who advises individuals on career choice, job search, and professional development.",
    },
    rows: [
      { dimension: "Primary purpose", a: "Forensic opinion for litigation", b: "Client-directed career guidance" },
      { dimension: "Output", a: "Written report + expert testimony", b: "Career plan and coaching" },
      { dimension: "Methodology basis", a: "TSA, LMS, DOT/O*NET, FCE integration", b: "Interest inventories, goal setting, job search" },
      { dimension: "Typical credential", a: "CRC, CVE, ABVE", b: "NCC, GCDF, career coach certifications" },
      { dimension: "Audience", a: "Retaining attorney and court", b: "Individual client" },
    ],
    whenUseA:
      "Retain a vocational expert when earning capacity, employability, or labor market questions are contested in litigation.",
    whenUseB:
      "Engage a career counselor when an individual needs help with career choice, job search, or professional transition outside of a litigation context.",
    overlap:
      "Both involve labor market knowledge and assessment. The distinction is audience and purpose: forensic opinion (vocational expert) versus personal career guidance (career counselor).",
    faqs: [
      {
        question: "Can a career counselor testify as a vocational expert?",
        answer:
          "Without forensic credentials and methodology (TSA, LMS, accepted references), a career counselor is unlikely to be qualified or persuasive as a forensic vocational expert.",
      },
    ],
    sources: [
      { title: "CRCC", url: "https://crccertification.com/", type: "org" },
      { title: "NBCC", url: "https://www.nbcc.org/", type: "org" },
    ],
  },
];

export function getComparison(slug: string): Comparison | undefined {
  return comparisons.find((c) => c.slug === slug);
}
