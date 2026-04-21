import type { Faq, Source } from "./types";

export interface Credential {
  slug: string;
  name: string;
  abbreviation: string;
  issuer: string;
  issuerUrl?: string;
  scope: string;
  requirements: string[];
  daubertHistory: string;
  stateReciprocity: Record<string, "full" | "limited" | "none" | "na">;
  kwvrsExpertsSlugs: string[];
  faqs: Faq[];
  sources: Source[];
}

const EMPTY: Omit<Credential, "slug" | "name" | "abbreviation" | "issuer"> = {
  scope: "",
  requirements: [],
  daubertHistory: "",
  stateReciprocity: {},
  kwvrsExpertsSlugs: [],
  faqs: [],
  sources: [],
};

export const credentials: Credential[] = [
  { slug: "crc", name: "Certified Rehabilitation Counselor", abbreviation: "CRC", issuer: "Commission on Rehabilitation Counselor Certification", ...EMPTY },
  { slug: "clcp", name: "Certified Life Care Planner", abbreviation: "CLCP", issuer: "International Commission on Health Care Certification", ...EMPTY },
  { slug: "cve", name: "Certified Vocational Evaluator", abbreviation: "CVE", issuer: "Commission on Certification of Work Adjustment and Vocational Evaluation Specialists", ...EMPTY },
  { slug: "abve-d", name: "American Board of Vocational Experts Diplomate", abbreviation: "ABVE/D", issuer: "American Board of Vocational Experts", ...EMPTY },
  { slug: "abve-f", name: "American Board of Vocational Experts Fellow", abbreviation: "ABVE/F", issuer: "American Board of Vocational Experts", ...EMPTY },
  { slug: "lrc", name: "Licensed Rehabilitation Counselor", abbreviation: "LRC", issuer: "State Licensing Boards", ...EMPTY },
  { slug: "fve", name: "Fellow of Vocational Evaluation", abbreviation: "FVE", issuer: "Vocational Evaluation and Work Adjustment Association", ...EMPTY },
  { slug: "ipec", name: "International Psychometric Evaluation Certification", abbreviation: "IPEC", issuer: "International Association of Rehabilitation Professionals", ...EMPTY },
  { slug: "ceas", name: "Certified Ergonomic Assessment Specialist", abbreviation: "CEAS", issuer: "The Back School", ...EMPTY },
  { slug: "md", name: "Doctor of Medicine", abbreviation: "M.D.", issuer: "Accredited Medical Schools + State Boards", ...EMPTY },
  { slug: "phd", name: "Doctor of Philosophy", abbreviation: "Ph.D.", issuer: "Accredited Universities", ...EMPTY },
  { slug: "cprw", name: "Certified Professional Resume Writer", abbreviation: "CPRW", issuer: "Professional Association of Resume Writers", ...EMPTY },
];

export function getCredential(slug: string): Credential | undefined {
  return credentials.find((c) => c.slug === slug);
}
