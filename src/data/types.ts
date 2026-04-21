export type SourceType = "peer-reviewed" | "gov" | "case-law" | "org";

export interface Source {
  title: string;
  url: string;
  type: SourceType;
}

export interface Faq {
  question: string;
  answer: string;
}
