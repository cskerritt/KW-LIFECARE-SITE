import type { Faq, Source } from "./types";

export interface Methodology {
  slug: string;
  name: string;
  summary: string;
  whenUsed: string;
  steps: string[];
  dataSources: string[];
  limitations: string;
  daubertHistory: string;
  relevantServices: string[];
  faqs: Faq[];
  sources: Source[];
}

const EMPTY: Omit<Methodology, "slug" | "name"> = {
  summary: "",
  whenUsed: "",
  steps: [],
  dataSources: [],
  limitations: "",
  daubertHistory: "",
  relevantServices: [],
  faqs: [],
  sources: [],
};

export const methods: Methodology[] = [
  { slug: "transferable-skills-analysis", name: "Transferable Skills Analysis", ...EMPTY },
  { slug: "labor-market-survey", name: "Labor Market Survey", ...EMPTY },
  { slug: "worklife-expectancy", name: "Worklife Expectancy", ...EMPTY },
  { slug: "present-value-analysis", name: "Present Value Analysis", ...EMPTY },
  { slug: "hedonic-damages", name: "Hedonic Damages", ...EMPTY },
  { slug: "collateral-source", name: "Collateral Source Analysis", ...EMPTY },
  { slug: "dictionary-of-occupational-titles", name: "Dictionary of Occupational Titles", ...EMPTY },
  { slug: "onet-analysis", name: "O*NET Analysis", ...EMPTY },
  { slug: "life-care-plan-development", name: "Life Care Plan Development", ...EMPTY },
  { slug: "functional-capacity-evaluation", name: "Functional Capacity Evaluation", ...EMPTY },
];

export function getMethod(slug: string): Methodology | undefined {
  return methods.find((m) => m.slug === slug);
}
