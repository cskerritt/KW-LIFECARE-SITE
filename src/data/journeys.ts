import type { Faq, Source } from "./types";

export type JourneyStageSlug = "considering" | "retaining" | "preparing-deposition" | "trial";

export interface JourneyStage {
  stage: JourneyStageSlug;
  caseTypeSlug: string;
  intro: string;
  checklist: string[];
  questionsToAsk: string[];
  timeline: string;
  requiredDocuments: string[];
  pitfalls: string[];
  faqs: Faq[];
  sources: Source[];
  dateModified?: string;
}

export const journeys: JourneyStage[] = [
  {
    stage: "retaining",
    caseTypeSlug: "medical-malpractice",
    dateModified: "2026-04-20",
    intro:
      "Retaining a vocational, life care planning, or forensic economic expert in a medical malpractice matter requires early coordination with standard-of-care and causation experts. The retained expert should be briefed on the alleged breach, the but-for baseline, and the incremental injury attributable to the breach so that vocational, life-care, and economic opinions are properly scoped.",
    checklist: [
      "Confirm the case theory (alleged breach and causation) before expert retention",
      "Send the engagement letter outlining scope, hourly rate, retainer, and deliverables",
      "Provide all medical records, imaging, and prior expert reports",
      "Coordinate with standard-of-care and causation experts to align scope",
      "Schedule an initial conference to discuss methodology and deliverable timeline",
      "Confirm deposition and trial dates as early as possible to preserve expert availability",
    ],
    questionsToAsk: [
      "What is your credentialing and prior testimony history in medical malpractice cases?",
      "How will you isolate incremental harm from baseline medical needs?",
      "What peer-reviewed literature supports your methodology in this case type?",
      "How do you coordinate with physician experts on causation-dependent conclusions?",
      "What is your Daubert history and have you ever been excluded?",
    ],
    timeline:
      "Typical engagement from retention to report: 45-90 days depending on records volume and whether in-person evaluation is needed. Plan for deposition 30-60 days after report, and trial testimony based on the court's calendar.",
    requiredDocuments: [
      "Complete certified medical records (pre- and post-event)",
      "Imaging, pathology, and lab results",
      "Treating provider depositions (if available)",
      "Standard-of-care expert reports",
      "Causation expert reports",
      "Claimant's employment history, tax returns, W-2s",
      "Prior vocational testing (if any)",
    ],
    pitfalls: [
      "Retaining too late and truncating the records review period",
      "Scope ambiguity between the vocational expert, life care planner, and economist",
      "Failing to isolate incremental harm from baseline care",
      "Overlapping or conflicting opinions among retained experts",
    ],
    faqs: [
      {
        question: "Do I need all three (vocational, life care planner, economist) on a med mal case?",
        answer:
          "Not always. Catastrophic outcomes typically benefit from the full combination; less severe injuries may only require one or two.",
      },
      {
        question: "Who coordinates between the retained experts?",
        answer:
          "Retaining counsel coordinates, though KWVRS can set up inter-expert communication protocols when engaged for multiple services on the same case.",
      },
    ],
    sources: [
      { title: "Federal Rule of Evidence 702", url: "https://www.law.cornell.edu/rules/fre/rule_702", type: "gov" },
      { title: "AHRQ - Patient Safety Resources", url: "https://www.ahrq.gov/", type: "gov" },
    ],
  },
  {
    stage: "retaining",
    caseTypeSlug: "personal-injury",
    dateModified: "2026-04-20",
    intro:
      "Retaining an expert in a personal injury case should follow a decision that earning capacity, employability, or future care is meaningfully contested. Early retention allows the expert to inform FCE referrals, deposition questions, and medical records collection.",
    checklist: [
      "Confirm the contested damages issue (earning capacity, future care, household services)",
      "Send the engagement letter and retainer",
      "Provide medical records, employment history, educational records",
      "Schedule any needed FCE and neuropsychological evaluation",
      "Set an initial call to align on methodology and deliverable timeline",
      "Preserve expert availability for deposition and trial",
    ],
    questionsToAsk: [
      "What is your experience in cases involving this injury type?",
      "How will you apply the claimant's medical restrictions to labor market options?",
      "What labor market data do you use for this geographic area?",
      "How will you coordinate with my life care planner or forensic economist?",
      "How do you handle a pre-injury earning history that is not fully documented?",
    ],
    timeline:
      "Typical engagement from retention to report: 30-60 days. Rush timelines can be accommodated when records are complete and evaluation is not required.",
    requiredDocuments: [
      "Complete medical records",
      "Functional capacity evaluation (if performed)",
      "Employment records, W-2s, tax returns",
      "Educational records",
      "Prior vocational testing (if any)",
      "Deposition transcripts of the claimant and treating providers",
    ],
    pitfalls: [
      "Late retention compressing the evaluation window",
      "Incomplete employment history reducing the earning capacity base",
      "Missing FCE or neuropsychological data required to set restrictions",
      "Scope ambiguity when life care planner or economist are also retained",
    ],
    faqs: [
      {
        question: "How early should I retain a vocational expert?",
        answer:
          "As soon as it becomes clear earning capacity is contested. Early retention lets the expert inform discovery and avoid gaps in the record.",
      },
      {
        question: "What if pre-injury income was not fully reported?",
        answer:
          "Experts can use labor market data and education-based earnings tables to establish a reasonable pre-injury base, with clear documentation of the approach.",
      },
    ],
    sources: [
      { title: "BLS Occupational Employment Statistics", url: "https://www.bls.gov/oes/", type: "gov" },
      { title: "O*NET OnLine", url: "https://www.onetonline.org/", type: "gov" },
    ],
  },
];

export function getJourney(stage: string, caseTypeSlug: string): JourneyStage | undefined {
  return journeys.find((j) => j.stage === stage && j.caseTypeSlug === caseTypeSlug);
}
