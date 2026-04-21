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
