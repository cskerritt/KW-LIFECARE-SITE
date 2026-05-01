import type { Service } from "@/types";

export const services: Service[] = [
  {
    slug: "life-care-planning",
    name: "Life Care Planning",
    shortName: "Life Care Plan",
    description: "Individualized, evidence-based life care plans projecting the future medical, rehabilitation, and non-medical needs of individuals living with catastrophic injuries or chronic conditions. Each plan documents the items of care recommended across the patient's remaining life expectancy, with cost research grounded in geographic-specific provider data.",
    icon: "HeartPulse",
    keywords: ["life care plan", "certified life care planner", "future medical costs", "catastrophic injury", "long term care assessment", "life care planner"],
    caseTypes: ["Personal Injury", "Medical Malpractice", "Traumatic Brain Injury", "Spinal Cord Injury", "Workers' Compensation"],
    relevantCredentials: ["CLCP", "CNLCP", "CRC", "RN"],
  },
  {
    slug: "pediatric-life-care-planning",
    name: "Pediatric Life Care Planning",
    shortName: "Pediatric LCP",
    description: "Life care plans for minors with birth-related injuries, congenital conditions, or pediatric trauma. Plans address developmental considerations, transitions to adulthood, and lifetime care needs from current age through projected life expectancy.",
    icon: "Baby",
    keywords: ["pediatric life care plan", "birth injury life care plan", "cerebral palsy life care plan", "minor catastrophic injury"],
    caseTypes: ["Birth Injury", "Pediatric Medical Malpractice", "Cerebral Palsy", "Pediatric Personal Injury"],
    relevantCredentials: ["CLCP", "CNLCP", "RN"],
  },
  {
    slug: "catastrophic-injury-planning",
    name: "Catastrophic Injury Plans",
    shortName: "Catastrophic Injury",
    description: "Life care plans for adults with traumatic brain injury, spinal cord injury, severe burns, amputations, and other catastrophic injuries. Plans coordinate medical, attendant care, equipment, home modification, and transportation needs over the life span.",
    icon: "Activity",
    keywords: ["traumatic brain injury life care plan", "spinal cord injury life care plan", "catastrophic injury cost projection", "amputation life care plan"],
    caseTypes: ["Traumatic Brain Injury", "Spinal Cord Injury", "Burn Injury", "Amputation", "Personal Injury"],
    relevantCredentials: ["CLCP", "CNLCP", "CRC"],
  },
  {
    slug: "medical-cost-projection",
    name: "Medical Cost Projections",
    shortName: "Medical Cost Projection",
    description: "Future medical care cost projections for cases that do not require a full life care plan. Useful for settlement valuation, mediation, and matters where a focused future-medical analysis is appropriate.",
    icon: "Calculator",
    keywords: ["medical cost projection", "future medical costs", "future medical care", "cost of care analysis"],
    caseTypes: ["Personal Injury", "Workers' Compensation", "Medical Malpractice"],
    relevantCredentials: ["CLCP", "RN"],
  },
  {
    slug: "workers-compensation-lcp",
    name: "Workers' Compensation Life Care Plans",
    shortName: "Workers' Comp LCP",
    description: "Life care plans built for workers' compensation matters, including return-to-work and transferable skills considerations alongside future medical care, attendant care, and rehabilitation needs.",
    icon: "HardHat",
    keywords: ["workers compensation life care plan", "wc life care plan", "occupational injury life care plan"],
    caseTypes: ["Workers' Compensation", "Occupational Injury"],
    relevantCredentials: ["CLCP", "CRC", "CDMS"],
  },
  {
    slug: "plan-update-and-review",
    name: "Plan Updates and Reviews",
    shortName: "Plan Update / Review",
    description: "Updates of prior life care plans to reflect current medical condition, costs, and life expectancy data. Independent reviews and critiques of opposing-party life care plans for plaintiff or defense counsel.",
    icon: "RefreshCcw",
    keywords: ["life care plan update", "life care plan review", "life care plan rebuttal", "lcp critique"],
    caseTypes: ["Personal Injury", "Medical Malpractice", "Workers' Compensation"],
    relevantCredentials: ["CLCP", "CNLCP"],
  },
  {
    slug: "expert-witness-testimony",
    name: "Expert Witness Testimony",
    shortName: "Expert Testimony",
    description: "Qualified expert witness testimony for depositions and trial on life care planning, future medical costs, and standards of practice in the field. Experience in state and federal courts across jurisdictions.",
    icon: "Gavel",
    keywords: ["life care planner expert witness", "lcp expert testimony", "life care planning deposition", "future medical cost testimony"],
    caseTypes: ["Personal Injury", "Medical Malpractice", "Workers' Compensation", "Wrongful Death"],
    relevantCredentials: ["CLCP", "CNLCP", "CRC"],
  },
  {
    slug: "forensic-economics",
    name: "Forensic Economic Support",
    shortName: "Forensic Economics",
    description: "Present-value economic analysis of life care plan costs in coordination with the firm's forensic economists. Plans translate cleanly into damages calculations using accepted growth, discount, and life-expectancy assumptions.",
    icon: "TrendingUp",
    keywords: ["lcp present value", "future medical present value", "life care plan economist", "future damages calculation"],
    caseTypes: ["Personal Injury", "Wrongful Death", "Medical Malpractice"],
    relevantCredentials: ["Ph.D.", "CPA", "CFE"],
    externalUrl: "https://kweconomics.com",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return services.map((s) => s.slug);
}
