import type { Faq, Source } from "./types";

export type CaseTypeCategory =
  | "personal-injury"
  | "workers-comp"
  | "med-mal"
  | "matrimonial"
  | "employment"
  | "wrongful-death";

export interface CaseType {
  slug: string;
  name: string;
  category: CaseTypeCategory;
  summary: string;
  vocationalImpact: string;
  economicExposure: string;
  lifeCareImpact?: string;
  relevantServices: string[];
  relevantCredentials: string[];
  icdCodes?: string[];
  faqs: Faq[];
  sources: Source[];
}

const EMPTY: Omit<CaseType, "slug" | "name" | "category"> = {
  summary: "",
  vocationalImpact: "",
  economicExposure: "",
  relevantServices: [],
  relevantCredentials: [],
  faqs: [],
  sources: [],
};

export const caseTypes: CaseType[] = [
  { slug: "traumatic-brain-injury", name: "Traumatic Brain Injury", category: "personal-injury", ...EMPTY },
  { slug: "spinal-cord-injury", name: "Spinal Cord Injury", category: "personal-injury", ...EMPTY },
  { slug: "amputation", name: "Amputation", category: "personal-injury", ...EMPTY },
  { slug: "burn-injury", name: "Burn Injury", category: "personal-injury", ...EMPTY },
  { slug: "wrongful-death", name: "Wrongful Death", category: "wrongful-death", ...EMPTY },
  { slug: "medical-malpractice", name: "Medical Malpractice", category: "med-mal", ...EMPTY },
  { slug: "personal-injury", name: "Personal Injury", category: "personal-injury", ...EMPTY },
  { slug: "workers-compensation", name: "Workers' Compensation", category: "workers-comp", ...EMPTY },
  { slug: "long-term-disability", name: "Long Term Disability", category: "employment", ...EMPTY },
  { slug: "wrongful-termination", name: "Wrongful Termination", category: "employment", ...EMPTY },
  { slug: "matrimonial", name: "Matrimonial", category: "matrimonial", ...EMPTY },
  { slug: "motor-vehicle-accident", name: "Motor Vehicle Accident", category: "personal-injury", ...EMPTY },
];

export function getCaseType(slug: string): CaseType | undefined {
  return caseTypes.find((c) => c.slug === slug);
}
