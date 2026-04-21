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
    caseTypeSlug: "burn-injury",
    dateModified: "2026-04-21",
    intro:
      "Burn injury expert retention centers on a life care plan that addresses staged reconstructive surgery, compression garments, scar management, and psychological services. Vocational analysis accounts for heat and sun tolerance and public-facing work considerations.",
    checklist: [
      "Document total body surface area burned, depth, and location",
      "Retain CLCP with burn-specific experience",
      "Coordinate with treating burn team on projected reconstruction schedule",
      "Retain vocational expert when return-to-work is contested",
      "Plan for mental health services in the life care plan",
    ],
    questionsToAsk: [
      "How do you project compression garment replacement costs?",
      "How do you account for staged reconstructive surgery?",
      "What vocational factors apply to burn survivors in this occupation?",
      "How do you incorporate mental health treatment?",
    ],
    timeline:
      "60-90 days from retention to report given complexity of staged reconstruction.",
    requiredDocuments: [
      "Burn center and reconstructive surgery records",
      "Current photos documenting scarring (when appropriate)",
      "Employment history",
      "Psychology/psychiatry records if applicable",
    ],
    pitfalls: [
      "Omitting compression garment recurring costs",
      "Underprojecting mental health services",
      "Ignoring occupational heat and sun exposure factors",
    ],
    faqs: [
      {
        question: "Why are mental health services so important in burn cases?",
        answer:
          "Peer-reviewed literature documents high incidence of PTSD, depression, and body image concerns in burn survivors. Plans routinely include individual therapy, group therapy, and psychiatric medication management.",
      },
    ],
    sources: [
      { title: "American Burn Association", url: "https://ameriburn.org/", type: "org" },
      { title: "Phoenix Society for Burn Survivors", url: "https://www.phoenix-society.org/", type: "org" },
    ],
  },
  {
    stage: "retaining",
    caseTypeSlug: "long-term-disability",
    dateModified: "2026-04-21",
    intro:
      "LTD engagements focus on applying the policy's disability definition to the claimant's documented functional capacity and transferable skills. ERISA procedural constraints apply to most group LTD plans.",
    checklist: [
      "Obtain the LTD policy and definitions (own occupation, any occupation, reasonable occupation)",
      "Review the administrative record and claim file",
      "Obtain FCE and medical records documenting functional capacity",
      "Retain vocational expert for transferable skills analysis",
      "Document labor market evidence for any identified suitable occupations",
    ],
    questionsToAsk: [
      "How do you apply the specific policy definition to the functional profile?",
      "Do you use published labor market data for the claimant's area?",
      "How do you handle ERISA's limited record constraints?",
    ],
    timeline:
      "30-45 days for most LTD vocational engagements.",
    requiredDocuments: [
      "Policy and definitions",
      "Administrative record",
      "Medical records and FCE",
      "Employment and salary history",
    ],
    pitfalls: [
      "Confusing own-occupation and any-occupation analyses",
      "Failing to confirm ERISA applicability",
      "Omitting labor market viability in any-occupation analyses",
    ],
    faqs: [
      {
        question: "Does ERISA limit expert involvement?",
        answer:
          "ERISA cases have constrained administrative records. Expert reports are typically offered in support of claim files or in later litigation depending on the procedural posture.",
      },
    ],
    sources: [
      { title: "U.S. DOL - ERISA", url: "https://www.dol.gov/general/topic/retirement/erisa", type: "gov" },
    ],
  },
  {
    stage: "retaining",
    caseTypeSlug: "wrongful-termination",
    dateModified: "2026-04-21",
    intro:
      "Wrongful termination expert retention supports back pay, front pay, and mitigation analyses. The vocational expert evaluates the claimant's job search and the labor market for comparable employment.",
    checklist: [
      "Document the termination date and comparable-occupation salary baseline",
      "Obtain employment records for the terminated position and subsequent employment",
      "Retain vocational expert for job search and market analysis",
      "Retain economist for back pay and front pay projection",
      "Document mitigation efforts",
    ],
    questionsToAsk: [
      "How do you evaluate mitigation efforts?",
      "What labor market data supports the expected time to comparable employment?",
      "How do you project front pay and to what end point?",
    ],
    timeline:
      "30-60 days typical.",
    requiredDocuments: [
      "Pre-termination and post-termination pay records",
      "Job application and interview records",
      "Employment history and performance reviews",
      "Educational and credential records",
    ],
    pitfalls: [
      "Thin mitigation documentation inviting offset arguments",
      "Inadequate front pay horizon justification",
      "Missing lost benefits in the damages projection",
    ],
    faqs: [
      {
        question: "How long a front pay period is typical?",
        answer:
          "Front pay extends to expected comparable re-employment, supported by labor market data. Exact horizons vary by jurisdiction and case.",
      },
    ],
    sources: [
      { title: "EEOC", url: "https://www.eeoc.gov/", type: "gov" },
    ],
  },
  {
    stage: "retaining",
    caseTypeSlug: "matrimonial",
    dateModified: "2026-04-21",
    intro:
      "Matrimonial vocational expert retention supports earning capacity imputation for support purposes. The analysis reconstructs earning capacity from education, training, and work history, with a realistic re-entry timeline where applicable.",
    checklist: [
      "Identify whether imputation is at issue (voluntary underemployment, career interruption)",
      "Obtain educational records, employment history, and any current earnings",
      "Retain vocational expert with matrimonial experience in the jurisdiction",
      "Scope any labor market survey to the relevant geographic area",
      "Plan for deposition and potentially trial testimony",
    ],
    questionsToAsk: [
      "Have you testified in this state's family court?",
      "How do you handle career interruption and re-entry timelines?",
      "What labor market data supports your earning capacity opinion?",
    ],
    timeline:
      "30-45 days typical.",
    requiredDocuments: [
      "Educational records",
      "Employment history and wage records",
      "Current earnings documentation",
      "Any prior vocational testing",
    ],
    pitfalls: [
      "Applying personal-injury methodology unchanged to matrimonial context",
      "Ignoring re-entry timelines for long career gaps",
    ],
    faqs: [
      {
        question: "Are matrimonial vocational opinions different from personal injury opinions?",
        answer:
          "Methodology is similar; application differs. Matrimonial focuses on prospective earning capacity for support; personal injury focuses on effect of injury on earning capacity.",
      },
    ],
    sources: [
      { title: "BLS OES", url: "https://www.bls.gov/oes/", type: "gov" },
    ],
  },
  {
    stage: "retaining",
    caseTypeSlug: "motor-vehicle-accident",
    dateModified: "2026-04-21",
    intro:
      "MVA expert retention scales to injury severity. Soft-tissue cases may use a vocational expert alone; catastrophic cases typically use vocational, life care planning, and economic experts together.",
    checklist: [
      "Assess injury severity and damages magnitude",
      "Match expert mix to severity (vocational only for minor, full complement for catastrophic)",
      "Obtain complete medical records and any FCE",
      "Coordinate with orthopedic, neurological, or rehabilitation treating providers as relevant",
    ],
    questionsToAsk: [
      "How does the injury mix affect your methodology?",
      "How do you handle chronic pain in vocational analysis?",
      "When do you recommend a life care plan for MVA cases?",
    ],
    timeline:
      "30-60 days for non-catastrophic cases; 60-90 days for catastrophic.",
    requiredDocuments: [
      "Medical records, imaging, FCE",
      "Employment history",
      "Accident report and records",
    ],
    pitfalls: [
      "Overscoping smaller cases with unnecessary experts",
      "Underscoping catastrophic cases by omitting life care planning",
    ],
    faqs: [
      {
        question: "Are MVA life care plans different?",
        answer:
          "Methodology is the same. Injury mix often blends orthopedic, neurological, and chronic pain elements, which the plan addresses in coordination with treating specialists.",
      },
    ],
    sources: [
      { title: "NHTSA", url: "https://www.nhtsa.gov/", type: "gov" },
    ],
  },
  {
    stage: "retaining",
    caseTypeSlug: "traumatic-brain-injury",
    dateModified: "2026-04-21",
    intro:
      "Retaining experts in TBI cases typically involves a neuropsychologist, vocational expert, life care planner, and forensic economist. Early coordination ensures the neuropsychological battery addresses the vocationally relevant domains.",
    checklist: [
      "Identify severity (mild, moderate, severe) from clinical records",
      "Confirm neuropsychological evaluation has been ordered or completed",
      "Retain vocational expert, life care planner, and economist together when possible",
      "Provide all neurological and neuropsych records, imaging, and prior FCEs",
      "Coordinate between experts on the injury profile and damages scope",
    ],
    questionsToAsk: [
      "How do you incorporate neuropsychological findings into your vocational opinion?",
      "What peer-reviewed literature do you use on TBI severity and worklife?",
      "How do you distinguish pre-existing from TBI-attributable limitations?",
      "Have you testified in moderate-to-severe TBI cases?",
    ],
    timeline:
      "45-90 days from retention to report, extending longer when neuropsychological evaluation is pending.",
    requiredDocuments: [
      "Neurological and neuropsychological evaluations",
      "Imaging (CT, MRI, DTI when available)",
      "Acute care and rehabilitation records",
      "Employment history, W-2s, tax returns",
      "Prior cognitive or vocational testing",
    ],
    pitfalls: [
      "Retaining before neuropsychological evaluation is complete, leading to incomplete opinion",
      "Overlooking mild TBI in cognitively demanding occupations",
      "Scope overlap between neuropsychologist and vocational expert",
    ],
    faqs: [
      {
        question: "Is a neuropsychological evaluation required?",
        answer:
          "Neuropsychological evaluation is strongly recommended in moderate-to-severe TBI. Mild TBI cases often benefit but may proceed without, depending on symptom persistence.",
      },
      {
        question: "Can TBI shorten worklife expectancy?",
        answer:
          "Peer-reviewed literature supports reduced worklife expectancy in moderate-to-severe TBI. Adjustments should be documented and tied to severity.",
      },
    ],
    sources: [
      { title: "CDC Traumatic Brain Injury", url: "https://www.cdc.gov/traumaticbraininjury/", type: "gov" },
      { title: "NIH NINDS TBI Information", url: "https://www.ninds.nih.gov/health-information/disorders/traumatic-brain-injury-tbi", type: "gov" },
    ],
  },
  {
    stage: "retaining",
    caseTypeSlug: "spinal-cord-injury",
    dateModified: "2026-04-21",
    intro:
      "SCI cases require coordination between treating physiatrist, life care planner, vocational expert, and economist. The life care plan typically anchors the damages case given the extensive future care.",
    checklist: [
      "Confirm ASIA Impairment Scale classification and neurological level",
      "Retain CLCP with SCI-specific experience",
      "Coordinate with treating physiatrist on future care recommendations",
      "Retain vocational expert and economist for earning capacity and present value",
      "Plan for periodic life care plan updates if settlement is distant",
    ],
    questionsToAsk: [
      "How does neurological level affect your vocational opinion?",
      "How do you cost equipment replacement intervals?",
      "What attendant care methodology do you use?",
      "How do you address reduced worklife expectancy for this level of injury?",
    ],
    timeline:
      "60-90 days from retention to a comprehensive life care plan. Vocational and economic reports can run in parallel.",
    requiredDocuments: [
      "Acute care, rehabilitation, and outpatient records",
      "ASIA examinations and imaging",
      "Durable medical equipment history",
      "Home and vehicle configuration details",
      "Employment history and earnings records",
    ],
    pitfalls: [
      "Underestimating attendant care needs by skipping a functional assessment",
      "Omitting periodic equipment replacements",
      "Inadequate home modification planning",
    ],
    faqs: [
      {
        question: "Do all SCI cases need a life care plan?",
        answer:
          "Nearly all SCI cases with residual neurological deficit benefit from a life care plan. Very minor incomplete injuries may not require one.",
      },
    ],
    sources: [
      { title: "National Spinal Cord Injury Statistical Center", url: "https://www.nscisc.uab.edu/", type: "gov" },
      { title: "Christopher & Dana Reeve Foundation", url: "https://www.christopherreeve.org/", type: "org" },
    ],
  },
  {
    stage: "retaining",
    caseTypeSlug: "amputation",
    dateModified: "2026-04-21",
    intro:
      "Amputation cases require prosthetic cost projections and vocational analysis tailored to the level of amputation and the physical demands of the claimant's pre-injury occupation.",
    checklist: [
      "Document level of amputation and dominant versus non-dominant side",
      "Identify prosthetic technology being used or recommended",
      "Retain CLCP familiar with prosthetic cost projection",
      "Retain vocational expert for earning capacity opinion",
      "Plan replacements for prosthetic components per manufacturer intervals",
    ],
    questionsToAsk: [
      "How do you project prosthetic replacement intervals?",
      "Do you account for advanced technology (myoelectric, osseointegration)?",
      "How do you address residual limb care and therapy?",
      "What vocational options remain given the claimant's work history?",
    ],
    timeline:
      "45-75 days depending on prosthetic complexity and cost-quote collection time.",
    requiredDocuments: [
      "Surgical and prosthetist records",
      "Current prosthetic device specifications",
      "Employment history and physical job demands",
      "Any FCE or return-to-work assessments",
    ],
    pitfalls: [
      "Omitting socket replacements or skin care supplies",
      "Using national averages where local cost data is available",
      "Failing to scope bilateral extremity amputations appropriately",
    ],
    faqs: [
      {
        question: "Do myoelectric prosthetics materially change damages?",
        answer:
          "Yes, because of higher acquisition cost and shorter component service life. Documentation of treating prosthetist recommendation is required.",
      },
    ],
    sources: [
      { title: "Amputee Coalition", url: "https://www.amputee-coalition.org/", type: "org" },
      { title: "American Academy of Orthotists & Prosthetists", url: "https://www.oandp.org/", type: "org" },
    ],
  },
  {
    stage: "retaining",
    caseTypeSlug: "wrongful-death",
    dateModified: "2026-04-21",
    intro:
      "Wrongful death engagements typically involve a forensic economist (primary) and a vocational expert (when earning capacity reconstruction is complex). The economist projects and discounts lost earnings net of personal consumption.",
    checklist: [
      "Gather decedent's employment history, tax returns, W-2s",
      "Confirm jurisdictional rules on personal consumption and collateral sources",
      "Retain forensic economist; consider vocational expert for complex cases",
      "Document household services performed by the decedent",
      "Identify surviving dependents and applicable jurisdictional damages",
    ],
    questionsToAsk: [
      "How do you apply personal consumption?",
      "What worklife tables and discount rates will you use?",
      "Can you project for a decedent with limited earnings history?",
      "How do you quantify lost household services?",
    ],
    timeline:
      "30-60 days from retention to report when records are complete.",
    requiredDocuments: [
      "Birth certificate, death certificate",
      "Tax returns (3-5 years)",
      "W-2s and pay stubs",
      "Employer benefits summary",
      "Household composition and dependents information",
    ],
    pitfalls: [
      "Overlooking fringe benefits in the projection",
      "Applying a generic personal consumption percentage without household-specific adjustment",
      "Missing jurisdictional collateral source rules",
    ],
    faqs: [
      {
        question: "Do we always need both a vocational expert and an economist?",
        answer:
          "Economist is typically required. Vocational expert is added when earning capacity reconstruction requires vocational opinion (e.g., episodic employment history).",
      },
    ],
    sources: [
      { title: "BLS American Time Use Survey", url: "https://www.bls.gov/tus/", type: "gov" },
      { title: "U.S. Treasury Yield Curves", url: "https://home.treasury.gov/", type: "gov" },
    ],
  },
  {
    stage: "retaining",
    caseTypeSlug: "workers-compensation",
    dateModified: "2026-04-21",
    intro:
      "Workers' compensation vocational engagements focus on return-to-work planning, job analysis, and, where applicable, permanent partial or total disability analysis within the state's statutory framework.",
    checklist: [
      "Identify the jurisdiction's workers' compensation statute and process",
      "Obtain treating physician restrictions and any FCE",
      "Perform job analysis of pre-injury position",
      "Identify alternative work within restrictions",
      "Consider retraining or vocational rehabilitation if return to prior occupation is not feasible",
    ],
    questionsToAsk: [
      "Are you familiar with this state's workers' compensation vocational rules?",
      "Do you coordinate with the insurer's nurse case manager?",
      "How do you document job search efforts for mitigation purposes?",
    ],
    timeline:
      "30-45 days for most workers' compensation vocational engagements.",
    requiredDocuments: [
      "Claim file and wage statements",
      "Treating physician records and restrictions",
      "FCE if performed",
      "Pre-injury job description",
    ],
    pitfalls: [
      "Ignoring state-specific statutory procedure",
      "Overlooking the claimant's transferable skills",
      "Insufficient documentation of the labor market survey",
    ],
    faqs: [
      {
        question: "Does workers' compensation vocational work overlap with civil litigation?",
        answer:
          "Some overlap in methodology. Civil litigation tends to be more evaluative; workers' compensation tends to be more rehabilitation-oriented.",
      },
    ],
    sources: [
      { title: "U.S. DOL OWCP", url: "https://www.dol.gov/agencies/owcp", type: "gov" },
    ],
  },
  {
    stage: "considering",
    caseTypeSlug: "medical-malpractice",
    dateModified: "2026-04-21",
    intro:
      "Before retaining vocational, life care planning, or economic experts in a medical malpractice case, confirm standard-of-care and causation positions and identify the damages categories likely to require quantification.",
    checklist: [
      "Confirm standard-of-care expert opinion",
      "Confirm causation expert opinion",
      "Identify damages categories (earning capacity, future care, household services)",
      "Identify whether incremental-harm analysis is required",
      "Budget for expert fees across records review, reports, and testimony",
    ],
    questionsToAsk: [
      "What vocational or life care planning expertise is needed for this injury profile?",
      "Will incremental-harm analysis require coordination across multiple experts?",
      "What is the expected timeline from retention to report?",
    ],
    timeline:
      "Typically 2-4 weeks between first considering retention and executing engagement letters, depending on expert availability.",
    requiredDocuments: [
      "Preliminary medical records summary",
      "Standard-of-care and causation expert draft opinions",
      "Claimant's employment and educational background",
    ],
    pitfalls: [
      "Retaining before causation is clear, wasting expert fees on speculative scope",
      "Missing the FCE or neuropsychological evaluation window",
      "Underestimating the incremental-harm analysis complexity",
    ],
    faqs: [
      {
        question: "How early should I start considering expert retention?",
        answer:
          "As soon as standard-of-care and causation theories are articulated. Early consideration preserves flexibility in expert selection.",
      },
    ],
    sources: [
      { title: "Federal Rule of Evidence 702", url: "https://www.law.cornell.edu/rules/fre/rule_702", type: "gov" },
    ],
  },
  {
    stage: "considering",
    caseTypeSlug: "personal-injury",
    dateModified: "2026-04-21",
    intro:
      "Before retaining a vocational, life care planning, or economic expert in a personal injury case, evaluate whether earning capacity, future care, or household services losses are meaningfully contested and at what magnitude.",
    checklist: [
      "Quantify the likely magnitude of future losses",
      "Identify which damages categories are actually disputed",
      "Budget for expert engagement",
      "Confirm expert availability against case calendar",
    ],
    questionsToAsk: [
      "Is earning capacity contested, or will stipulated figures suffice?",
      "Is the future care need significant enough to warrant a life care plan?",
      "What is the expert's Daubert history in this injury type?",
    ],
    timeline:
      "1-3 weeks between first consideration and engagement.",
    requiredDocuments: [
      "Injury severity summary",
      "Preliminary damages estimate",
      "Expert CVs for candidates under consideration",
    ],
    pitfalls: [
      "Retaining experts prematurely on soft-tissue cases where damages are small",
      "Delaying retention past the records completion point",
    ],
    faqs: [
      {
        question: "Do all personal injury cases need a vocational expert?",
        answer:
          "No. The test is whether earning capacity is meaningfully contested and whether the magnitude warrants expert involvement.",
      },
    ],
    sources: [
      { title: "Federal Rule of Evidence 702", url: "https://www.law.cornell.edu/rules/fre/rule_702", type: "gov" },
    ],
  },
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
