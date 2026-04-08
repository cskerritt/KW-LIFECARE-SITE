// IMPORTANT: All testimonials marked isPlaceholder: true are SAMPLE CONTENT ONLY.
// These must be replaced with real testimonials before launch.
// Do not present placeholder testimonials as genuine client reviews.

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  title: string;
  firm: string;
  caseType: string;
  isPlaceholder: boolean; // true until replaced with real testimonials
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    quote: "[Placeholder - Replace with real testimonial] The vocational evaluation provided by KWVRS was thorough and well-documented. The expert's testimony was clear and persuasive - the report held up well under cross-examination.",
    author: "[Client Name]",
    title: "Attorney",
    firm: "[Firm Name]",
    caseType: "Personal Injury",
    isPlaceholder: true,
  },
  {
    id: "2",
    quote: "[Placeholder - Replace with real testimonial] We retained KWVRS for a complex medical malpractice matter. The life care plan was detailed, methodologically sound, and the expert communicated clearly with the jury. We will retain them again.",
    author: "[Client Name]",
    title: "Trial Attorney",
    firm: "[Firm Name]",
    caseType: "Medical Malpractice",
    isPlaceholder: true,
  },
  {
    id: "3",
    quote: "[Placeholder - Replace with real testimonial] KWVRS provided a vocational assessment for a workers' compensation dispute. Their analysis of transferable skills and labor market conditions was rigorous and defensible. Opposing counsel found little to challenge.",
    author: "[Client Name]",
    title: "Managing Partner",
    firm: "[Firm Name]",
    caseType: "Workers' Compensation",
    isPlaceholder: true,
  },
  {
    id: "4",
    quote: "[Placeholder - Replace with real testimonial] We use KWVRS on matrimonial matters where earning capacity is contested. Their vocational assessments are objective and thorough - equally credible whether our client is the payor or the recipient.",
    author: "[Client Name]",
    title: "Family Law Attorney",
    firm: "[Firm Name]",
    caseType: "Matrimonial",
    isPlaceholder: true,
  },
  {
    id: "5",
    quote: "[Placeholder - Replace with real testimonial] The life care plan prepared by KWVRS for our catastrophic injury client was comprehensive and persuasively presented. The expert's credentials and deposition demeanor made a significant difference in negotiations.",
    author: "[Client Name]",
    title: "Partner",
    firm: "[Firm Name]",
    caseType: "Life Care Planning",
    isPlaceholder: true,
  },
  {
    id: "6",
    quote: "[Placeholder - Replace with real testimonial] KWVRS handled a wrongful death matter for our firm. The combination of vocational analysis and forensic economic quantification was exactly what we needed. The expert was available, responsive, and well-prepared for deposition.",
    author: "[Client Name]",
    title: "Senior Attorney",
    firm: "[Firm Name]",
    caseType: "Wrongful Death",
    isPlaceholder: true,
  },
];
