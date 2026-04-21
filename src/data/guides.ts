import type { Faq, Source } from "./types";
import type { RelatedItem } from "@/components/RelatedContent";

export interface GuideSection {
  id: string;
  heading: string;
  bodyHtml: string;
}

export interface Guide {
  slug: string;
  title: string;
  tldr: string;
  authorSlug?: string;
  dateModified?: string;
  image?: string;
  sections?: GuideSection[];
  faqs?: Faq[];
  sources?: Source[];
  related?: RelatedItem[];
}

export const guides: Guide[] = [
  {
    slug: "expert-witness-disclosure-rules",
    title: "Expert Witness Disclosure Rules (Federal Rule 26 and State Analogs)",
    tldr:
      "Federal Rule of Civil Procedure 26(a)(2) requires retained experts to provide a written report containing opinions, bases, data considered, exhibits, qualifications, publications, prior testimony, and compensation. State rules vary but often mirror Rule 26. Missing a disclosure requirement is a common basis for expert exclusion.",
    dateModified: "2026-04-21",
    sections: [
      {
        id: "rule-26",
        heading: "Federal Rule 26(a)(2)",
        bodyHtml:
          "<p>A retained expert's written report must include (A) all opinions and basis; (B) facts or data considered; (C) exhibits to be used; (D) qualifications including publications in the prior 10 years; (E) a list of cases in which the witness testified in the prior 4 years; and (F) compensation.</p>",
      },
      {
        id: "timing",
        heading: "Timing",
        bodyHtml:
          "<p>Under Rule 26(a)(2)(D), disclosures must be made at the times and in the sequence ordered by the court. Absent a court order, at least 90 days before trial.</p>",
      },
      {
        id: "supplementation",
        heading: "Supplementation",
        bodyHtml:
          "<p>Rule 26(e) imposes a duty to supplement prior disclosures if the expert learns information that renders a prior disclosure incomplete or incorrect. Failure to supplement can result in exclusion.</p>",
      },
      {
        id: "state-analogs",
        heading: "State rules",
        bodyHtml:
          "<p>Most states have analogous disclosure rules but details differ. Always confirm the governing rule, the court's scheduling order, and any local rule requirements.</p>",
      },
    ],
    faqs: [
      {
        question: "Can I use an expert who did not produce a Rule 26 report?",
        answer:
          "In federal court, a retained expert without a Rule 26 report is routinely excluded. Non-retained experts (e.g., treating physicians) have reduced disclosure obligations under Rule 26(a)(2)(C).",
      },
      {
        question: "What counts as 'facts or data considered'?",
        answer:
          "All materials the expert reviewed in forming the opinion, including those the expert chose not to rely upon. Courts interpret this broadly.",
      },
    ],
    sources: [
      { title: "Federal Rules of Civil Procedure - Rule 26", url: "https://www.law.cornell.edu/rules/frcp/rule_26", type: "gov" },
    ],
    related: [
      { title: "Daubert Standard", href: "/guides/daubert-standard-vocational-experts" },
      { title: "How to Hire a Vocational Expert", href: "/guides/how-to-hire-vocational-expert" },
    ],
  },
  {
    slug: "economic-damages-self-employed-claimants",
    title: "Economic Damages for Self-Employed Claimants",
    tldr:
      "Self-employment damages analysis reconstructs lost income from tax returns, 1099s, bank records, and business documents, adjusting for business expenses and the distinction between owner compensation and return on capital. Expect disputes about profit versus wage components.",
    dateModified: "2026-04-21",
    sections: [
      {
        id: "challenges",
        heading: "Unique challenges",
        bodyHtml:
          "<p>Self-employed earnings are often variable and may be commingled with business profits. The economist separates owner compensation (replaceable by hiring) from return on capital (not lost when the owner is injured if the business continues).</p>",
      },
      {
        id: "documentation",
        heading: "Documentation",
        bodyHtml:
          "<p>Tax returns (Schedule C, Schedule K-1, corporate returns), bank statements, 1099s, and business operations documents establish the earnings base.</p>",
      },
      {
        id: "methodology",
        heading: "Methodology",
        bodyHtml:
          "<p>Economists apply before-and-after analysis, industry benchmarks, or replacement-cost analysis depending on the business structure and the injury's effect on operations.</p>",
      },
    ],
    faqs: [
      {
        question: "How are business expenses handled?",
        answer:
          "Expenses attributable to the injured owner's labor are reduced when that labor cannot be performed. Non-labor expenses generally continue and are not a damages component.",
      },
    ],
    sources: [
      { title: "IRS Schedule C", url: "https://www.irs.gov/forms-pubs/about-schedule-c-form-1040", type: "gov" },
      { title: "BLS Business Employment Dynamics", url: "https://www.bls.gov/bdm/", type: "gov" },
    ],
    related: [
      { title: "Forensic Economics", href: "/services/forensic-economics" },
    ],
  },
  {
    slug: "standard-of-care-analysis",
    title: "Standard of Care Analysis in Medical Litigation",
    tldr:
      "Standard of care analysis establishes whether a healthcare provider's conduct met the accepted standard of practice for the specialty at the time and place of treatment. It is the threshold opinion in medical malpractice litigation and requires a qualified physician expert.",
    dateModified: "2026-04-21",
    sections: [
      {
        id: "concept",
        heading: "The concept",
        bodyHtml:
          "<p>Standard of care is the degree of skill and care that a reasonable practitioner in the same specialty would apply in the same or similar circumstances. The analysis is jurisdiction-specific (some states use a national standard, others a locality rule).</p>",
      },
      {
        id: "who-provides",
        heading: "Who provides the opinion",
        bodyHtml:
          "<p>A physician expert, typically board-certified in the relevant specialty, provides the standard of care opinion. Expert qualifications are often specified by state statute.</p>",
      },
      {
        id: "coordination",
        heading: "Coordination with damages experts",
        bodyHtml:
          "<p>Standard of care and causation opinions set the framework for vocational, life care planning, and economic damages experts, who quantify the consequences of any established breach.</p>",
      },
    ],
    faqs: [
      {
        question: "Can a physician expert address standard of care outside their specialty?",
        answer:
          "Generally no, and many states have statutes requiring same-specialty standard of care experts.",
      },
    ],
    sources: [
      { title: "AHRQ Patient Safety Resources", url: "https://www.ahrq.gov/", type: "gov" },
    ],
    related: [
      { title: "Standard of Care Service", href: "/services/standard-of-care" },
      { title: "Medical Malpractice Case Type", href: "/case-types/medical-malpractice" },
    ],
  },
  {
    slug: "ssa-disability-and-vocational-evidence",
    title: "Social Security Disability and Vocational Evidence",
    tldr:
      "SSA disability adjudication uses a sequential evaluation process ending with vocational questions at steps 4 and 5. Vocational experts apply DOT terminology and SSA-specific frameworks that differ from civil-litigation vocational analysis.",
    dateModified: "2026-04-21",
    sections: [
      {
        id: "sequential-evaluation",
        heading: "The sequential evaluation",
        bodyHtml:
          "<p>SSA's five-step sequential evaluation asks: substantial gainful activity, severe impairment, listing equivalence, past relevant work, and other work. Steps 4 and 5 rely on vocational evidence.</p>",
      },
      {
        id: "vocational-role",
        heading: "Role of the vocational expert",
        bodyHtml:
          "<p>SSA vocational experts answer hypothetical questions from the ALJ regarding the claimant's ability to perform past relevant work or other work in the national economy given the residual functional capacity.</p>",
      },
      {
        id: "civil-litigation-contrast",
        heading: "Contrast with civil-litigation vocational work",
        bodyHtml:
          "<p>Civil litigation applies open-ended methodology (TSA, LMS, full labor market analysis). SSA testimony is constrained by the regulatory framework, DOT terminology, and SSA rulings.</p>",
      },
    ],
    faqs: [
      {
        question: "Can an SSA decision affect a civil case?",
        answer:
          "SSA decisions are evidentiary but not binding in civil litigation. Civil vocational experts perform independent analyses.",
      },
    ],
    sources: [
      { title: "SSA Listing of Impairments", url: "https://www.ssa.gov/disability/professionals/bluebook/", type: "gov" },
      { title: "SSA POMS", url: "https://secure.ssa.gov/poms.nsf/", type: "gov" },
    ],
    related: [
      { title: "CRC Credential", href: "/credentials/crc" },
      { title: "Forensic VE vs SSA VE", href: "/compare/vocational-expert-vs-ssa-ve" },
    ],
  },
  {
    slug: "vocational-rehabilitation-services-explained",
    title: "Vocational Rehabilitation Services Explained",
    tldr:
      "Vocational rehabilitation services help individuals with disabilities prepare for, obtain, maintain, or regain employment. State VR agencies provide services under the Rehabilitation Act. In litigation, vocational rehabilitation services can form part of a life care plan or workers' compensation remedy.",
    dateModified: "2026-04-21",
    sections: [
      {
        id: "public-system",
        heading: "The public VR system",
        bodyHtml:
          "<p>Each state operates a VR agency under the federal Rehabilitation Act of 1973, providing assessment, counseling, training, job placement, and supported employment services.</p>",
      },
      {
        id: "private-services",
        heading: "Private VR services",
        bodyHtml:
          "<p>Private rehabilitation providers deliver the same categories of services on a fee-for-service basis, typically through workers' compensation, long-term disability, or litigation funding.</p>",
      },
      {
        id: "damages-context",
        heading: "VR services in damages analysis",
        bodyHtml:
          "<p>Life care plans may include vocational rehabilitation services as part of the recovery plan when they support functional improvement. Workers' compensation often mandates VR services statutorily.</p>",
      },
    ],
    faqs: [
      {
        question: "Who pays for VR services in the public system?",
        answer:
          "State VR agencies fund services for eligible individuals; some services have financial participation requirements.",
      },
      {
        question: "Can VR services substitute for a vocational evaluation?",
        answer:
          "No. VR services are service delivery; vocational evaluation is an assessment and opinion process.",
      },
    ],
    sources: [
      { title: "Rehabilitation Services Administration", url: "https://rsa.ed.gov/", type: "gov" },
      { title: "Rehabilitation Act of 1973", url: "https://www.eeoc.gov/statutes/rehabilitation-act-1973", type: "gov" },
    ],
    related: [
      { title: "CRC Credential", href: "/credentials/crc" },
      { title: "Workers' Compensation", href: "/case-types/workers-compensation" },
    ],
  },
  {
    slug: "loss-of-household-services",
    title: "Loss of Household Services in Damages",
    tldr:
      "Loss of household services quantifies the unpaid work an injured person or decedent would have contributed to the household. It is valued using time-use survey data and local market wage rates for equivalent services such as childcare, home maintenance, meal preparation, and transportation.",
    dateModified: "2026-04-21",
    sections: [
      {
        id: "concept",
        heading: "The concept",
        bodyHtml:
          "<p>Even when a person does not work outside the home, they produce economic value through unpaid labor. When injury or death reduces that labor, the economic loss is compensable in most jurisdictions.</p>",
      },
      {
        id: "methodology",
        heading: "Methodology",
        bodyHtml:
          "<p>The economist uses time-use data (BLS American Time Use Survey) to establish typical hours by task, then applies local market wage rates for equivalent services. The projection is reduced to present value across the remaining life expectancy or worklife as applicable.</p>",
      },
      {
        id: "scope",
        heading: "Scope of tasks",
        bodyHtml:
          "<p>Typical categories include childcare, home maintenance, yard work, meal preparation, household management, and transportation. The scope reflects the household composition and the specific services the claimant actually performed.</p>",
      },
    ],
    faqs: [
      {
        question: "Is household services loss available in wrongful death cases?",
        answer:
          "In most jurisdictions, yes. It is often a substantial component of survivor damages.",
      },
      {
        question: "How are wage rates selected?",
        answer:
          "Rates reflect local market costs for the equivalent service (e.g., childcare providers, landscapers, housekeepers), drawn from BLS OES and similar sources.",
      },
    ],
    sources: [
      { title: "BLS American Time Use Survey", url: "https://www.bls.gov/tus/", type: "gov" },
      { title: "BLS OES", url: "https://www.bls.gov/oes/", type: "gov" },
    ],
    related: [
      { title: "Forensic Economics", href: "/services/forensic-economics" },
      { title: "Wrongful Death", href: "/case-types/wrongful-death" },
    ],
  },
  {
    slug: "what-records-does-vocational-expert-need",
    title: "What Records Does a Vocational Expert Need?",
    tldr:
      "A complete vocational evaluation typically requires medical records, educational records, employment history with wage documentation, any functional capacity evaluation, neuropsychological testing if applicable, and prior vocational testing or deposition transcripts when available.",
    dateModified: "2026-04-21",
    sections: [
      {
        id: "medical",
        heading: "Medical records",
        bodyHtml:
          "<p>All relevant pre- and post-injury medical records, imaging, and specialty consultations. Restrictions issued by treating providers are particularly important.</p>",
      },
      {
        id: "educational",
        heading: "Educational records",
        bodyHtml:
          "<p>Transcripts, degrees, certifications, and continuing education, supporting the pre-injury skill profile.</p>",
      },
      {
        id: "employment",
        heading: "Employment history",
        bodyHtml:
          "<p>Job titles, duties, dates of employment, wage history (W-2s, tax returns, pay stubs), and employer policies on fringe benefits. This establishes the pre-injury earnings base.</p>",
      },
      {
        id: "testing",
        heading: "Testing and prior evaluations",
        bodyHtml:
          "<p>Any functional capacity evaluation, neuropsychological evaluation, prior vocational assessments, and deposition transcripts from the claimant and treating providers.</p>",
      },
    ],
    faqs: [
      {
        question: "Can a vocational evaluation proceed without complete records?",
        answer:
          "It can, with clear documentation of what was and was not reviewed. Material gaps may limit the opinion's scope.",
      },
    ],
    sources: [
      { title: "CRCC Code of Professional Ethics", url: "https://crccertification.com/code-of-ethics-3/", type: "org" },
    ],
    related: [
      { title: "How to Hire a Vocational Expert", href: "/guides/how-to-hire-vocational-expert" },
    ],
  },
  {
    slug: "collateral-source-rule-explained",
    title: "The Collateral Source Rule, Explained",
    tldr:
      "The collateral source rule governs whether insurance, Medicare, Medicaid, or other third-party payments offset a defendant's liability for damages. Some jurisdictions preserve the traditional rule (no offset); others have modified or abrogated it by statute.",
    dateModified: "2026-04-21",
    sections: [
      {
        id: "traditional-rule",
        heading: "The traditional rule",
        bodyHtml:
          "<p>Under the traditional rule, a tortfeasor does not benefit from payments the plaintiff received from collateral sources such as insurance. Damages are calculated without offsetting those payments.</p>",
      },
      {
        id: "modifications",
        heading: "Modifications and exceptions",
        bodyHtml:
          "<p>Many jurisdictions have modified or abrogated the rule by statute, permitting or requiring offsets for specific types of collateral payments. The specifics vary widely by state and by category of payment.</p>",
      },
      {
        id: "medicare-medicaid",
        heading: "Medicare, Medicaid, and liens",
        bodyHtml:
          "<p>Federal and state programs have separate lien and reimbursement statutes (Medicare Secondary Payer Act, state Medicaid liens). These interact with, but are distinct from, the collateral source rule.</p>",
      },
    ],
    faqs: [
      {
        question: "Does the collateral source rule apply to future damages?",
        answer:
          "Generally yes, though offsets for anticipated collateral payments are imposed in some jurisdictions. Confirm state-specific rules.",
      },
    ],
    sources: [
      { title: "CMS Medicare Secondary Payer", url: "https://www.cms.gov/medicare/coordination-benefits-recovery/medicare-secondary-payer-agency", type: "gov" },
    ],
    related: [
      { title: "Collateral Source Analysis", href: "/methods/collateral-source" },
    ],
  },
  {
    slug: "federal-vs-state-court-daubert",
    title: "Federal vs. State Court: Daubert, Frye, and Hybrid Standards",
    tldr:
      "Federal courts apply Daubert. States vary: many follow Daubert, some retain Frye's 'general acceptance' standard, and others use hybrid tests. Experts should prepare testimony that satisfies the most demanding of the potentially applicable standards.",
    dateModified: "2026-04-21",
    sections: [
      {
        id: "federal-daubert",
        heading: "Federal Daubert",
        bodyHtml:
          "<p>Daubert v. Merrell Dow (1993), extended by Kumho Tire (1999), makes the trial judge gatekeeper for expert testimony under Federal Rule 702, considering testability, peer review, error rate, controlling standards, and general acceptance.</p>",
      },
      {
        id: "state-frye",
        heading: "State Frye jurisdictions",
        bodyHtml:
          "<p>Some states retain Frye, which focuses on general acceptance of the methodology in the relevant scientific community. The analysis is narrower than Daubert's multi-factor test.</p>",
      },
      {
        id: "hybrid",
        heading: "Hybrid and state-specific tests",
        bodyHtml:
          "<p>Several states have adopted hybrid or distinctive tests, sometimes codified by statute or adopted by case law. Always confirm the governing standard before preparing expert testimony.</p>",
      },
    ],
    faqs: [
      {
        question: "Do all federal courts apply Daubert identically?",
        answer:
          "The standard is uniform, but application varies by circuit and by trial judge. Prior exclusions in the same district are informative.",
      },
    ],
    sources: [
      { title: "Daubert v. Merrell Dow", url: "https://supreme.justia.com/cases/federal/us/509/579/", type: "case-law" },
      { title: "Kumho Tire v. Carmichael", url: "https://supreme.justia.com/cases/federal/us/526/137/", type: "case-law" },
      { title: "Federal Rule of Evidence 702", url: "https://www.law.cornell.edu/rules/fre/rule_702", type: "gov" },
    ],
    related: [
      { title: "Daubert for Vocational Experts", href: "/guides/daubert-standard-vocational-experts" },
    ],
  },
  {
    slug: "hedonic-damages-explained",
    title: "Hedonic Damages, Explained",
    tldr:
      "Hedonic damages compensate loss of enjoyment of life, distinct from economic losses. Methodology typically draws on value-of-statistical-life literature, but admissibility of quantified hedonic damages varies substantially by jurisdiction. Many courts admit qualitative testimony but exclude dollar quantification.",
    dateModified: "2026-04-21",
    sections: [
      {
        id: "concept",
        heading: "Concept",
        bodyHtml:
          "<p>Hedonic damages address the non-pecuniary value of life experiences lost due to injury or death. They are distinct from medical expenses, lost earnings, and pain and suffering.</p>",
      },
      {
        id: "methodology",
        heading: "Methodology",
        bodyHtml:
          "<p>Quantification draws on VSL literature from EPA, DOT, and peer-reviewed studies. Adjustments for the specific case context are documented. Methodology remains controversial in some courts.</p>",
      },
      {
        id: "admissibility",
        heading: "Admissibility",
        bodyHtml:
          "<p>Admissibility varies: some courts permit quantified hedonic damages testimony, others admit only qualitative testimony on loss of enjoyment of life, and some exclude the concept entirely. Confirm jurisdictional rules before relying on this category.</p>",
      },
    ],
    faqs: [
      {
        question: "Are hedonic damages part of pain and suffering?",
        answer:
          "They are distinct categories in most jurisdictions, though sometimes lumped together in jury instructions. Separation depends on jurisdictional practice.",
      },
    ],
    sources: [
      { title: "EPA Mortality Risk Valuation", url: "https://www.epa.gov/environmental-economics/mortality-risk-valuation", type: "gov" },
      { title: "DOT Value of a Statistical Life", url: "https://www.transportation.gov/resources/value-statistical-life-guidance", type: "gov" },
    ],
    related: [
      { title: "Hedonic Damages Methodology", href: "/methods/hedonic-damages" },
    ],
  },
  {
    slug: "earning-capacity-vs-lost-earnings",
    title: "Earning Capacity vs. Lost Earnings: What's the Difference?",
    tldr:
      "Lost earnings are actual wages the claimant did not receive. Lost earning capacity is a vocational concept measuring the reduction in ability to earn, whether or not that capacity was fully realized before injury. Catastrophic cases often need both.",
    dateModified: "2026-04-21",
    sections: [
      {
        id: "defining-lost-earnings",
        heading: "Lost earnings",
        bodyHtml:
          "<p>Lost earnings are the wages a claimant did not receive because of injury, typically measured from pay stubs, W-2s, tax returns, and employer records. Calculation is largely arithmetic once the records are complete.</p>",
      },
      {
        id: "defining-earning-capacity",
        heading: "Lost earning capacity",
        bodyHtml:
          "<p>Earning capacity is the claimant's vocational ability to earn, based on education, training, skills, and the labor market, applied to both pre- and post-injury profiles. Lost earning capacity is the reduction in that ability, regardless of whether the claimant was fully utilizing it before injury.</p>",
      },
      {
        id: "when-each-applies",
        heading: "When each concept applies",
        bodyHtml:
          "<p>Lost earnings are typically the baseline damages category in any lost-wage case. Lost earning capacity is added when the claimant's pre-injury employment was episodic, when they were underemployed, when future career growth was interrupted, or when catastrophic injury has reduced the range of occupations available.</p>",
      },
      {
        id: "who-opines",
        heading: "Who opines on each",
        bodyHtml:
          "<p>A forensic economist typically computes lost earnings arithmetically. A vocational expert opines on earning capacity. In most contested cases both experts are retained so that the economist can apply the vocational expert's earning capacity opinion to the economic projection.</p>",
      },
    ],
    faqs: [
      {
        question: "Can I claim earning capacity if my claimant was underemployed pre-injury?",
        answer:
          "Yes. Earning capacity is grounded in vocational ability, not actual pre-injury earnings, though the pre-injury earnings history is relevant evidence.",
      },
      {
        question: "Do courts accept earning capacity claims?",
        answer:
          "Most jurisdictions accept earning capacity as a distinct damages category when supported by a vocational expert and, typically, a forensic economist for present-value projection.",
      },
      {
        question: "How is earning capacity measured?",
        answer:
          "Through transferable skills analysis, labor market data, applicable medical restrictions, and comparison of pre- and post-injury occupational options.",
      },
    ],
    sources: [
      { title: "BLS Occupational Employment and Wage Statistics", url: "https://www.bls.gov/oes/", type: "gov" },
      { title: "O*NET OnLine", url: "https://www.onetonline.org/", type: "gov" },
      { title: "Journal of Forensic Economics", url: "https://nafe.net/publications", type: "org" },
    ],
    related: [
      { title: "Transferable Skills Analysis", href: "/methods/transferable-skills-analysis" },
      { title: "Forensic Economics Service", href: "/services/forensic-economics" },
    ],
  },
  {
    slug: "what-is-transferable-skills-analysis",
    title: "What is Transferable Skills Analysis (TSA)?",
    tldr:
      "TSA identifies occupations a person could perform based on skills developed in past work, applied to current medical restrictions and labor market conditions. It is the core methodology underlying most vocational expert opinions.",
    dateModified: "2026-04-21",
    sections: [
      {
        id: "purpose",
        heading: "Purpose",
        bodyHtml:
          "<p>TSA translates a person's work history and demonstrated skills into a universe of occupations they could theoretically perform, then filters that universe through current medical restrictions, functional capacity, and labor market viability.</p>",
      },
      {
        id: "process",
        heading: "Process",
        bodyHtml:
          "<p>The vocational expert documents the work history with DOT and O*NET codes, identifies skills and work fields, applies medical restrictions, searches for occupations within the retained skill set and tolerated physical and cognitive demands, and confirms labor market viability using BLS OES and local data.</p>",
      },
      {
        id: "dot-onet",
        heading: "DOT and O*NET as data sources",
        bodyHtml:
          "<p>The DOT provides detailed physical demand and SVP information; O*NET provides current task and skill information. Best practice is to cross-reference both when performing TSA.</p>",
      },
    ],
    faqs: [
      {
        question: "Does a TSA guarantee placement in the identified jobs?",
        answer:
          "No. A TSA establishes theoretical transferability. Whether those occupations actually exist in a hireable form in the claimant's market is tested by a labor market survey.",
      },
      {
        question: "Are computer-based TSA tools accepted in court?",
        answer:
          "Computer-based TSA tools (SkillTRAN, OASYS) are widely used. Courts accept them when the underlying methodology is transparent and the expert can explain the results.",
      },
    ],
    sources: [
      { title: "O*NET OnLine", url: "https://www.onetonline.org/", type: "gov" },
      { title: "Dictionary of Occupational Titles", url: "https://www.occupationalinfo.org/", type: "org" },
      { title: "BLS OES", url: "https://www.bls.gov/oes/", type: "gov" },
    ],
    related: [
      { title: "Labor Market Survey", href: "/methods/labor-market-survey" },
      { title: "DOT and O*NET", href: "/methods/dictionary-of-occupational-titles" },
    ],
  },
  {
    slug: "future-medical-costs-in-personal-injury",
    title: "Future Medical Costs in Personal Injury Cases",
    tldr:
      "Future medical costs are typically projected in a life care plan prepared by a CLCP, then reduced to present value by a forensic economist. Methodology combines treating-team recommendations, peer-reviewed duration literature, and geographically matched cost data.",
    dateModified: "2026-04-21",
    sections: [
      {
        id: "who-prepares",
        heading: "Who prepares the projection",
        bodyHtml:
          "<p>Certified Life Care Planners (CLCPs) prepare the itemized plan. Forensic economists reduce the plan to present value using appropriate discount and growth rates.</p>",
      },
      {
        id: "inputs",
        heading: "Inputs to the projection",
        bodyHtml:
          "<p>Core inputs include treating team recommendations, peer-reviewed duration literature, local provider cost quotations, and published rate data (Medicare, usual-and-customary compilations).</p>",
      },
      {
        id: "categories",
        heading: "Typical categories",
        bodyHtml:
          "<p>Categories include routine and specialty medical care, diagnostic testing, therapies, medications, durable medical equipment with replacement intervals, home modifications, transportation, and attendant care.</p>",
      },
      {
        id: "discounting",
        heading: "Reducing to present value",
        bodyHtml:
          "<p>The plan's annual costs are reduced to present value using a discount rate matched to the projection horizon and a growth rate reflecting medical cost inflation. Methodology is documented with sensitivity analysis.</p>",
      },
    ],
    faqs: [
      {
        question: "How far into the future do projections extend?",
        answer:
          "Projections extend across the claimant's expected life expectancy, drawing on published life tables and any adjustments supported by the record.",
      },
      {
        question: "Are collateral sources deducted?",
        answer:
          "Deduction depends on the jurisdiction's collateral source rule. Some jurisdictions require offset; others do not.",
      },
    ],
    sources: [
      { title: "CMS Physician Fee Schedule", url: "https://www.cms.gov/medicare/physician-fee-schedule", type: "gov" },
      { title: "IALCP Standards of Practice", url: "https://www.aanlcp.org/", type: "org" },
      { title: "CDC NCHS Life Tables", url: "https://www.cdc.gov/nchs/products/life_tables.htm", type: "gov" },
    ],
    related: [
      { title: "Life Care Planning Service", href: "/services/life-care-planning" },
      { title: "Life Care Plan Development", href: "/methods/life-care-plan-development" },
      { title: "Present Value Analysis", href: "/methods/present-value-analysis" },
    ],
  },
  {
    slug: "how-long-does-vocational-evaluation-take",
    title: "How Long Does a Vocational Evaluation Take?",
    tldr:
      "A complete vocational evaluation, from engagement to final report, typically runs 30-60 days depending on records volume, whether in-person evaluation is performed, and reviewer availability. Rush timelines can be accommodated when requested early.",
    dateModified: "2026-04-21",
    sections: [
      {
        id: "phases",
        heading: "Phases that make up the timeline",
        bodyHtml:
          "<p>Engagement and records intake (1-2 weeks), records review (1-3 weeks), optional in-person interview and testing (1 day plus travel), report drafting and quality review (1-2 weeks), and final delivery. Timelines overlap where possible.</p>",
      },
      {
        id: "drivers",
        heading: "What extends the timeline",
        bodyHtml:
          "<p>Incomplete records, pending FCE or neuropsychological testing, scheduling of the in-person evaluation, and coordination with multiple other experts each add time.</p>",
      },
      {
        id: "rush",
        heading: "Rush engagements",
        bodyHtml:
          "<p>Rush timelines are possible when records are complete and prioritized, when in-person evaluation is not required, and when the expert's schedule permits. Request rush status at engagement.</p>",
      },
    ],
    faqs: [
      {
        question: "Can we skip the in-person evaluation?",
        answer:
          "A records-only review is possible in some cases. The expert recommends in-person evaluation when direct observation, testing, or demeanor are material to the opinion.",
      },
      {
        question: "What is the fastest possible turnaround?",
        answer:
          "Emergency engagements have been completed in under two weeks when records were complete, no in-person evaluation was required, and the expert's schedule permitted.",
      },
    ],
    sources: [
      { title: "IARP Forensic Section Standards", url: "https://rehabpro.org/", type: "org" },
    ],
    related: [
      { title: "VE Cost and Engagement", href: "/guides/vocational-expert-cost-and-engagement" },
      { title: "Vocational Expert Process", href: "/services/vocational-expert/process" },
    ],
  },
  {
    slug: "worklife-expectancy-explained",
    title: "Worklife Expectancy: How Economists Project Remaining Work Years",
    tldr:
      "Worklife expectancy is the number of additional years a person of a given age, sex, education, and labor force status is expected to be economically active. Forensic economists use published tables (Skoog-Ciecka-Krueger and predecessors) as the foundation for future earnings projections.",
    dateModified: "2026-04-21",
    sections: [
      {
        id: "concept",
        heading: "The concept",
        bodyHtml:
          "<p>Rather than assuming a fixed retirement age, worklife expectancy applies transition probabilities between active and inactive labor force states. The result is expected remaining active years based on observed population patterns.</p>",
      },
      {
        id: "stratification",
        heading: "How it is stratified",
        bodyHtml:
          "<p>Tables are stratified by age, sex, education, and current labor force status. The interaction of these factors produces different expected worklives for otherwise similar claimants.</p>",
      },
      {
        id: "injury-adjustments",
        heading: "Injury-specific adjustments",
        bodyHtml:
          "<p>Peer-reviewed literature supports adjustments for catastrophic injuries including SCI and moderate-to-severe TBI, reflecting earlier labor-force withdrawal and reduced employment probability.</p>",
      },
    ],
    faqs: [
      {
        question: "Does worklife assume the claimant will retire at 65?",
        answer:
          "No. Worklife tables reflect observed active-inactive transitions across the population, which often extend past or end before age 65 depending on stratification.",
      },
      {
        question: "Are worklife projections adjustable for individual circumstances?",
        answer:
          "Yes, when the record supports an adjustment (e.g., documented plan to work past normal retirement, severity-specific published adjustments). Documentation is essential.",
      },
    ],
    sources: [
      { title: "BLS Current Population Survey", url: "https://www.bls.gov/cps/", type: "gov" },
      { title: "Journal of Forensic Economics", url: "https://nafe.net/publications", type: "org" },
    ],
    related: [
      { title: "Worklife Expectancy (method page)", href: "/methods/worklife-expectancy" },
      { title: "Present Value Analysis", href: "/methods/present-value-analysis" },
    ],
  },
  {
    slug: "when-do-you-need-expert-witness",
    title: "When Do You Need an Expert Witness in Your Case?",
    tldr:
      "An expert witness is warranted when the case involves earning capacity, employability, life care planning, forensic economics, or medical standard of care. Courts admit expert testimony where specialized knowledge will help the trier of fact understand evidence or determine a fact in issue. Retain early so the expert can inform discovery and strategy.",
    dateModified: "2026-04-20",
    sections: [
      {
        id: "governing-rule",
        heading: "The governing rule",
        bodyHtml:
          "<p>Federal Rule of Evidence 702 and analogous state rules permit expert testimony where specialized knowledge will help the trier of fact, the testimony is based on sufficient facts or data, it is the product of reliable principles and methods, and the expert has reliably applied those principles to the case.</p>",
      },
      {
        id: "common-categories",
        heading: "Common expert categories in civil litigation",
        bodyHtml:
          "<p>Vocational expert, life care planner, forensic economist, treating physician, physical medicine and rehabilitation specialist, standard of care expert, occupational therapist or physical therapist, and vocational rehabilitation counselor each address distinct questions that together quantify damages.</p>",
      },
      {
        id: "timing",
        heading: "When to retain",
        bodyHtml:
          "<p>Retain as early as practical. Early retention allows the expert to inform records collection, suggest FCE referrals, evaluate the claimant's medical trajectory, and provide input on deposition questions. Late retention risks gaps in the record and shortened report timelines.</p>",
      },
      {
        id: "signals",
        heading: "Signals that expert testimony is warranted",
        bodyHtml:
          "<p>Consider expert retention when earning capacity is contested, when a life care plan is disputed, when the case involves catastrophic injury with long-term care implications, when medical causation is at issue, when standard of care is disputed, or when the defense has retained opposing experts.</p>",
      },
    ],
    faqs: [
      {
        question: "Is a treating physician the same as an expert witness?",
        answer:
          "A treating physician can testify as both a fact witness (regarding treatment) and, in some jurisdictions, as an expert witness (regarding opinion), but limits apply. Retained experts are typically engaged specifically for expert opinion.",
      },
      {
        question: "How many experts does a typical case need?",
        answer:
          "It varies. Many catastrophic injury cases use a vocational expert, life care planner, and forensic economist together. Smaller cases may need only one or two.",
      },
      {
        question: "Can experts be designated and later withdrawn?",
        answer:
          "Yes, subject to jurisdictional disclosure rules. Early designation preserves flexibility; withdrawal procedures are governed by local rules.",
      },
    ],
    sources: [
      { title: "Federal Rule of Evidence 702", url: "https://www.law.cornell.edu/rules/fre/rule_702", type: "gov" },
      { title: "Daubert v. Merrell Dow Pharmaceuticals, Inc.", url: "https://supreme.justia.com/cases/federal/us/509/579/", type: "case-law" },
    ],
    related: [
      { title: "How to Hire a Vocational Expert", href: "/guides/how-to-hire-vocational-expert" },
      { title: "Daubert Standard", href: "/guides/daubert-standard-vocational-experts" },
    ],
  },
  {
    slug: "vocational-expert-cost-and-engagement",
    title: "Vocational Expert Cost and Engagement: What Attorneys Should Expect",
    tldr:
      "Vocational expert engagements are typically billed hourly across four phases: initial review, evaluation, report writing, and testimony. Total cost varies with case complexity, expert credentialing, and whether in-person evaluation and testimony are required. A written engagement letter should itemize hourly rates, retainer, and scope.",
    dateModified: "2026-04-20",
    sections: [
      {
        id: "engagement-structure",
        heading: "Engagement structure",
        bodyHtml:
          "<p>Engagements follow a typical arc: records review, optional in-person evaluation, report writing, deposition, and trial testimony. Each phase is billed hourly. A retainer is customary, with additional billing as work progresses.</p>",
      },
      {
        id: "cost-drivers",
        heading: "What drives cost",
        bodyHtml:
          "<p>Cost drivers include case complexity (catastrophic cases require more records review and more nuanced opinion), volume of records, number of depositions to review, whether an in-person evaluation is needed, travel requirements for testimony, and the expert's seniority and credentialing.</p>",
      },
      {
        id: "what-is-included",
        heading: "What an engagement typically includes",
        bodyHtml:
          "<p>A complete engagement includes review of medical and vocational records, optional interview and testing, written report meeting jurisdictional Rule 26 or equivalent requirements, deposition preparation and testimony, and trial testimony when required. Rebuttal reports are scoped separately when the defense discloses its expert report.</p>",
      },
      {
        id: "budgeting",
        heading: "Budgeting considerations",
        bodyHtml:
          "<p>Ask for a written scope and fee schedule before engagement. Reasonable practice includes periodic invoicing, a cap on initial review hours, and clarity on rates for deposition and trial days, including travel and standby time.</p>",
      },
    ],
    faqs: [
      {
        question: "Is there a rough range for vocational expert fees?",
        answer:
          "Fees vary widely based on seniority and credentialing. Ranges are discussed in the engagement letter, and invoices itemize time spent by phase.",
      },
      {
        question: "Are life care planner fees structured the same way?",
        answer:
          "Similarly, yes. Life care planning engagements are hourly across records review, evaluation, plan preparation, and testimony phases.",
      },
      {
        question: "Do experts take cases on contingency?",
        answer:
          "No. Expert opinions are not provided on contingency, which would create an ethical conflict. Experts are paid for their time regardless of outcome.",
      },
    ],
    sources: [
      { title: "CRCC Code of Professional Ethics", url: "https://crccertification.com/code-of-ethics-3/", type: "org" },
      { title: "IARP Forensic Section Standards", url: "https://rehabpro.org/", type: "org" },
    ],
    related: [
      { title: "Vocational Expert Cost Page", href: "/services/vocational-expert/cost" },
      { title: "How to Hire a Vocational Expert", href: "/guides/how-to-hire-vocational-expert" },
    ],
  },
  {
    slug: "daubert-standard-vocational-experts",
    title: "The Daubert Standard for Vocational Experts: A Practical Guide",
    tldr:
      "Vocational expert testimony must satisfy Federal Rule of Evidence 702 and the Daubert trilogy: reliable methodology, grounding in sufficient facts or data, and proper application to the case. Well-documented transferable skills analysis, labor market survey, and use of accepted references (DOT, O*NET, BLS) routinely meet these standards.",
    dateModified: "2026-04-20",
    sections: [
      {
        id: "what-is-daubert",
        heading: "What Daubert requires",
        bodyHtml:
          "<p>Daubert v. Merrell Dow Pharmaceuticals (1993), together with General Electric v. Joiner (1997) and Kumho Tire v. Carmichael (1999), establishes that the trial court is the gatekeeper of expert testimony. Under Federal Rule of Evidence 702, the court must determine that the testimony is based on sufficient facts or data, is the product of reliable principles and methods, and that the expert has reliably applied those principles to the facts of the case.</p><p>Courts consider non-exclusive factors: testability, peer review, known or potential error rate, standards controlling application, and general acceptance in the relevant scientific community.</p>",
      },
      {
        id: "applying-to-vocational-testimony",
        heading: "How Daubert applies to vocational testimony",
        bodyHtml:
          "<p>Vocational testimony is typically grounded in transferable skills analysis, labor market survey, and interpretation of functional capacity. Reliability is established by citing accepted methodology (widely used in the vocational rehabilitation profession), accepted references (DOT, O*NET, BLS OES, SCODDOT), and documented reasoning that traces the opinion from the claimant's history and medical restrictions through to the final conclusion.</p><p>General acceptance is evidenced through credentialing bodies (CRCC, ABVE, CCWAVES) and professional standards (CRCC Code of Professional Ethics, IARP Forensic Section standards).</p>",
      },
      {
        id: "common-objections",
        heading: "Common objections and how to address them",
        bodyHtml:
          "<p><strong>Reliance on DOT alone.</strong> The DOT has not been comprehensively updated since 1991. Best practice is to cross-reference with O*NET, explicitly acknowledge the DOT's limitations, and document the reasoning for relying on both.</p><p><strong>Anecdotal labor market survey.</strong> Surveys based on limited contacts or stale data invite exclusion. Courts accept surveys when documented with contact dates, employer names, and the search's geographic scope.</p><p><strong>Failure to consider the claimant's full vocational profile.</strong> Opinions that rely on incomplete records or omit relevant transferable skills can be excluded. Reviewing all medical and vocational records and documenting the basis for weighting them addresses this concern.</p>",
      },
      {
        id: "what-attorneys-should-ask",
        heading: "What attorneys should ask their vocational expert",
        bodyHtml:
          "<p>Expect your expert to articulate the methodology used (TSA, LMS, use of DOT and O*NET), the databases and published references relied upon, any objective testing performed, how restrictions were applied, and the reasoning supporting each conclusion. An expert who cannot walk an attorney through each step of the reasoning invites Daubert exclusion.</p>",
      },
    ],
    faqs: [
      {
        question: "Is Daubert the standard in state courts too?",
        answer:
          "Many states follow Daubert or variants of it; others retain the older Frye standard. Always confirm the governing standard in the jurisdiction of the case.",
      },
      {
        question: "Do all courts scrutinize vocational experts under Daubert?",
        answer:
          "Federal courts routinely apply Daubert to vocational experts. State court practice varies. Daubert-compliant methodology is a reliable baseline regardless of jurisdiction.",
      },
      {
        question: "What credentials are most persuasive for a vocational expert?",
        answer:
          "CRC is the most widely recognized vocational credential. ABVE Diplomate and Fellow designations add forensic-specific standing. CVE adds vocational-evaluation-specific expertise. Many experts hold multiple credentials.",
      },
    ],
    sources: [
      { title: "Daubert v. Merrell Dow Pharmaceuticals, Inc.", url: "https://supreme.justia.com/cases/federal/us/509/579/", type: "case-law" },
      { title: "Kumho Tire Co. v. Carmichael", url: "https://supreme.justia.com/cases/federal/us/526/137/", type: "case-law" },
      { title: "Federal Rule of Evidence 702", url: "https://www.law.cornell.edu/rules/fre/rule_702", type: "gov" },
      { title: "CRCC Code of Professional Ethics", url: "https://crccertification.com/code-of-ethics-3/", type: "org" },
      { title: "IARP Forensic Section Standards", url: "https://rehabpro.org/", type: "org" },
    ],
    related: [
      { title: "Certified Rehabilitation Counselor (CRC)", href: "/credentials/crc", description: "Scope, requirements, admissibility" },
      { title: "Transferable Skills Analysis", href: "/methods/transferable-skills-analysis", description: "Methodology and steps" },
      { title: "Labor Market Survey", href: "/methods/labor-market-survey", description: "How to survey the relevant market" },
    ],
  },
  {
    slug: "how-to-hire-vocational-expert",
    title: "How to Hire a Vocational Expert: A Practical Guide for Attorneys",
    tldr:
      "Selecting a vocational expert comes down to credentialing (CRC, CVE, ABVE/D or F), testifying experience in the relevant jurisdiction, case-type specialization, and clear methodology. Early retention matters. Expect a written engagement agreement, a scope that covers evaluation, report, and testimony, and defined deliverable timelines.",
    dateModified: "2026-04-20",
    sections: [
      {
        id: "when-to-retain",
        heading: "When to retain",
        bodyHtml:
          "<p>Retain a vocational expert as early as practical once earning capacity, employability, or vocational rehabilitation is likely to be at issue. Early involvement allows input on the medical record, functional capacity evaluation referrals, and deposition strategy.</p>",
      },
      {
        id: "credentials-to-look-for",
        heading: "Credentials to look for",
        bodyHtml:
          "<p>Core credentials include the CRC (Certified Rehabilitation Counselor), CVE (Certified Vocational Evaluator), and ABVE Diplomate or Fellow designations for advanced forensic work. State licensure may be separately relevant depending on jurisdiction.</p>",
      },
      {
        id: "scope-of-engagement",
        heading: "Scope of engagement",
        bodyHtml:
          "<p>A complete engagement typically covers records review, a file review or in-person evaluation, a written report, deposition, and trial testimony if needed. Each phase has a distinct deliverable and time commitment; scope is documented in the engagement letter.</p>",
      },
      {
        id: "what-to-provide-the-expert",
        heading: "What to provide the expert",
        bodyHtml:
          "<p>Typical materials include medical records, FCE reports, prior employment records (job descriptions, wage statements, W-2s), educational records, deposition transcripts of the claimant and treating providers, and any vocational testing previously performed.</p>",
      },
      {
        id: "red-flags",
        heading: "Red flags to avoid",
        bodyHtml:
          "<p>Be cautious of experts who cannot articulate methodology plainly, rely solely on DOT without cross-referencing O*NET, produce unsubstantiated labor market surveys, or have a history of Daubert exclusions.</p>",
      },
    ],
    faqs: [
      {
        question: "How much does a vocational expert cost?",
        answer:
          "Fees vary by case complexity and expert seniority. Engagements typically include initial review, evaluation, report writing, and testimony, each billed hourly. Detailed ranges are available on request.",
      },
      {
        question: "How long does an evaluation take?",
        answer:
          "Most evaluations, from engagement to report, run 30-60 days depending on records availability and whether in-person examination is required. Rush timelines can be accommodated when requested early.",
      },
      {
        question: "Can a vocational expert testify remotely?",
        answer:
          "Yes. Remote deposition and trial testimony are widely accepted, subject to jurisdictional rules and opposing counsel agreement.",
      },
      {
        question: "Should I use the same expert for evaluation and testimony?",
        answer:
          "Continuity is generally preferred so the testifying expert has complete familiarity with the record and the methodology applied.",
      },
    ],
    sources: [
      { title: "CRCC - Find a CRC", url: "https://crccertification.com/", type: "org" },
      { title: "ABVE Directory", url: "https://abve.net/", type: "org" },
      { title: "IARP Forensic Section Standards", url: "https://rehabpro.org/", type: "org" },
    ],
    related: [
      { title: "CRC Certification", href: "/credentials/crc" },
      { title: "Daubert Standard", href: "/guides/daubert-standard-vocational-experts" },
      { title: "Vocational Expert Cost", href: "/services/vocational-expert/cost" },
    ],
  },
  {
    slug: "what-is-life-care-plan",
    title: "What is a Life Care Plan?",
    tldr:
      "A life care plan is a dynamic document that projects the future medical and non-medical care needs of an individual with a catastrophic injury or chronic condition, with itemized frequencies and costs across the expected lifespan. Certified life care planners follow published standards (IALCP, IARP) and build plans from treating-team recommendations, peer-reviewed duration literature, and geographically matched cost data.",
    dateModified: "2026-04-20",
    sections: [
      {
        id: "definition",
        heading: "Definition",
        bodyHtml:
          "<p>A life care plan is a comprehensive, individualized roadmap of the future medical, rehabilitation, and non-medical care a person will need to manage a catastrophic injury or chronic condition. It quantifies the frequency, duration, and cost of each recommended item and aggregates them into annual and lifetime projections.</p>",
      },
      {
        id: "components",
        heading: "Components of a plan",
        bodyHtml:
          "<p>Typical categories include routine medical and specialty follow-up, diagnostic testing, therapies (PT, OT, speech, cognitive, mental health), medications, durable medical equipment with replacement intervals, home modifications, transportation or vehicle modifications, and attendant care.</p>",
      },
      {
        id: "who-writes-them",
        heading: "Who writes life care plans",
        bodyHtml:
          "<p>Life care plans are typically prepared by Certified Life Care Planners (CLCPs) with qualifying clinical backgrounds (RN, OT, PT, CRC, physician). The CLCP credential is issued by ICHCC; practice standards are published by IALCP and IARP.</p>",
      },
      {
        id: "methodology",
        heading: "Methodology",
        bodyHtml:
          "<p>Plans follow a standardized methodology: review records, collaborate with treating team, document treating team recommendations, identify needs across categories, apply peer-reviewed duration and frequency literature, collect geographically matched cost data, and compile the plan with documented sources.</p>",
      },
    ],
    faqs: [
      {
        question: "How is a life care plan different from a case management plan?",
        answer:
          "A case management plan coordinates ongoing services. A life care plan projects the full scope of future needs for litigation or settlement purposes, with quantified costs across the lifespan.",
      },
      {
        question: "Who pays for the services in a life care plan?",
        answer:
          "The plan projects costs; funding is a separate question answered by settlement, judgment, insurance, or public benefits depending on the case.",
      },
      {
        question: "Are life care plans admissible?",
        answer:
          "Yes, when prepared by a qualified practitioner following accepted methodology and supported by physician recommendations.",
      },
    ],
    sources: [
      { title: "ICHCC - CLCP Certification", url: "https://www.ichcc.org/the-clcp", type: "org" },
      { title: "IALCP Standards of Practice", url: "https://www.aanlcp.org/", type: "org" },
      { title: "IARP Life Care Planning Section", url: "https://rehabpro.org/sections/lcp", type: "org" },
    ],
    related: [
      { title: "CLCP Certification", href: "/credentials/clcp" },
      { title: "Life Care Plan Development Methodology", href: "/methods/life-care-plan-development" },
      { title: "Spinal Cord Injury Cases", href: "/case-types/spinal-cord-injury" },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}
