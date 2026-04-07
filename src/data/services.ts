import type { Service } from "@/types";

export const services: Service[] = [
  {
    slug: "vocational-expert",
    name: "Vocational Expert Services",
    shortName: "Vocational Expert",
    description: "Comprehensive earning capacity evaluations and vocational assessments for litigation. Our vocational experts analyze an individual's ability to work, earn wages, and sustain employment given their education, training, experience, and medical restrictions.",
    icon: "Briefcase",
    keywords: ["vocational expert", "earning capacity evaluation", "vocational assessment", "employability analysis", "labor market survey", "transferable skills analysis"],
    caseTypes: ["Personal Injury", "Workers' Compensation", "Wrongful Termination", "Discrimination", "Long Term Disability"],
    relevantCredentials: ["CRC", "CVE", "ABVE/D", "FVE", "IPEC"],
  },
  {
    slug: "life-care-planning",
    name: "Life Care Planning",
    shortName: "Life Care Plan",
    description: "Individualized, evidence-based life care plans that project the future medical and non-medical needs of individuals with catastrophic injuries or chronic conditions. Each plan details the cost of care across a patient's remaining life expectancy.",
    icon: "HeartPulse",
    keywords: ["life care plan", "life care planning", "future medical costs", "catastrophic injury", "long term care assessment"],
    caseTypes: ["Personal Injury", "Medical Malpractice", "Traumatic Brain Injury", "Workers' Compensation"],
    relevantCredentials: ["CLCP", "CRC", "RN"],
  },
  {
    slug: "forensic-economics",
    name: "Forensic Economic Evaluations",
    shortName: "Forensic Economics",
    description: "Financial impact analysis quantifying economic damages including lost earnings, lost earning capacity, lost household services, and other economic losses. Our economists provide present-value calculations and expert testimony.",
    icon: "Calculator",
    keywords: ["forensic economist", "economic damages", "lost earnings", "present value calculation", "economic analysis"],
    caseTypes: ["Personal Injury", "Wrongful Death", "Medical Malpractice", "Wrongful Termination"],
    relevantCredentials: ["Ph.D.", "CPA", "CFE"],
    externalUrl: "https://kweconomics.com",
  },
  {
    slug: "loss-of-household-services",
    name: "Loss of Household Services",
    shortName: "Household Services",
    description: "Evaluation and quantification of lost household services - the unpaid domestic work an injured person can no longer perform. Assessments cover childcare, home maintenance, meal preparation, and other household production activities.",
    icon: "Home",
    keywords: ["loss of household services", "household production", "domestic services valuation", "unpaid work"],
    caseTypes: ["Personal Injury", "Wrongful Death", "Motor Vehicle Accident"],
    relevantCredentials: ["CRC", "CVE", "OT"],
  },
  {
    slug: "occupational-therapy",
    name: "Occupational Therapy Services",
    shortName: "Occupational Therapy",
    description: "Expert occupational therapy evaluations including functional capacity evaluations, ergonomic assessments, and return-to-work analysis. Our OTs assess an individual's ability to perform work-related and daily living activities.",
    icon: "Activity",
    keywords: ["occupational therapy", "functional capacity evaluation", "FCE", "ergonomic assessment", "return to work"],
    caseTypes: ["Personal Injury", "Workers' Compensation", "Motor Vehicle Accident"],
    relevantCredentials: ["OTR/L", "CHT", "CDMS"],
  },
  {
    slug: "matrimonial",
    name: "Matrimonial & Family Law Services",
    shortName: "Matrimonial",
    description: "Vocational assessments for matrimonial and family law matters. We evaluate the employability and earning potential of spouses in divorce proceedings, providing objective analysis of vocational capacity for alimony and equitable distribution determinations.",
    icon: "Scale",
    keywords: ["matrimonial vocational assessment", "divorce earning capacity", "spousal employability", "alimony evaluation", "family law vocational expert"],
    caseTypes: ["Matrimonial", "Family Law", "Divorce"],
    relevantCredentials: ["CRC", "CVE", "ABVE/D"],
  },
  {
    slug: "standard-of-care",
    name: "Standard of Care Reviews",
    shortName: "Standard of Care",
    description: "Medical-legal standard of care analysis and adherence reviews conducted by board-certified physicians. We evaluate whether the care provided met accepted medical standards, supporting medical malpractice and professional liability cases.",
    icon: "ShieldCheck",
    keywords: ["standard of care review", "medical malpractice review", "clinical standard analysis", "medical expert review"],
    caseTypes: ["Medical Malpractice", "Professional Liability"],
    relevantCredentials: ["M.D.", "Board Certified"],
  },
  {
    slug: "expert-witness-testimony",
    name: "Expert Witness Testimony",
    shortName: "Expert Testimony",
    description: "Qualified expert witness testimony for depositions and trial. Our experts have provided testimony in state and federal courts across the country on vocational, economic, life care planning, and occupational therapy matters.",
    icon: "Gavel",
    keywords: ["expert witness", "expert testimony", "deposition", "trial testimony", "forensic expert"],
    caseTypes: ["Personal Injury", "Workers' Compensation", "Medical Malpractice", "Wrongful Death", "Wrongful Termination", "Matrimonial"],
    relevantCredentials: ["Ph.D.", "CRC", "CLCP", "CVE", "ABVE/D"],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return services.map((s) => s.slug);
}
