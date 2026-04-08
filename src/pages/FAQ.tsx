import { useState, useEffect } from "react";
import { usePageMeta } from "@/hooks/use-page-meta";
import { ChevronDown, ChevronUp } from "lucide-react";
import ContactCTA from "@/components/ContactCTA";

const FAQS = [
  {
    question: "What is a vocational expert and what do they do?",
    answer:
      "A vocational expert (VE) is a credentialed professional who evaluates an individual's ability to work, earn wages, and sustain employment given their education, training, experience, and any medical restrictions. In litigation, vocational experts provide opinions on employability, earning capacity, and labor market conditions. KWVRS vocational experts hold credentials such as CRC, CVE, and ABVE/D.",
  },
  {
    question: "What types of cases does KWVRS accept?",
    answer:
      "KWVRS accepts cases across a wide range of practice areas, including personal injury, workers' compensation, medical malpractice, wrongful death, wrongful termination, long-term disability, and matrimonial/family law. We represent both plaintiff and defense, and our opinions are based solely on the evidence.",
  },
  {
    question: "What is a life care plan?",
    answer:
      "A life care plan is an individualized, evidence-based document that projects the future medical and non-medical care needs of a person with a catastrophic injury or chronic condition. It details the cost of all recommended care across the claimant's remaining life expectancy and is typically used to calculate future damages in litigation. KWVRS's certified life care planners (CLCPs) prepare plans that comply with IARP and IALMCP standards.",
  },
  {
    question: "What is forensic economic analysis?",
    answer:
      "Forensic economic analysis quantifies the economic damages resulting from injury or death. This includes lost earnings, lost earning capacity, lost household services, and fringe benefits - all calculated in present value. KWVRS's affiliated forensic economists at kweconomics.com provide these analyses for personal injury, wrongful death, and wrongful termination cases.",
  },
  {
    question: "How is an earning capacity evaluation different from a wage loss calculation?",
    answer:
      "Wage loss is a forensic economic calculation - the difference between what someone earned pre-injury and what they now earn or are expected to earn. Earning capacity evaluation is a vocational determination - it establishes what an injured person is vocationally capable of earning, given their transferable skills, labor market conditions, and medical restrictions. Both are typically needed in catastrophic injury cases.",
  },
  {
    question: "Are KWVRS experts qualified to testify in federal court?",
    answer:
      "Yes. KWVRS experts hold nationally recognized certifications and have provided testimony in state and federal courts throughout the country. Our vocational experts are prepared to withstand Daubert scrutiny and cross-examination on methodology, data sources, and professional standards.",
  },
  {
    question: "Does KWVRS work in all 50 states?",
    answer:
      "Yes. KWVRS accepts cases in all 50 states, the District of Columbia, and U.S. territories. Our experts are familiar with jurisdiction-specific vocational rehabilitation agency frameworks, court rules regarding expert testimony, and local labor market conditions.",
  },
  {
    question: "How long does it take to receive a vocational evaluation report?",
    answer:
      "Report turnaround time depends on the complexity of the case, availability of medical records, and whether an in-person evaluation is required. In most cases, we can deliver an initial evaluation report within 30-45 days of receiving complete case materials. Rush timelines may be available - contact us to discuss your deadline.",
  },
  {
    question: "What credentials should I look for in a vocational expert?",
    answer:
      "For litigation purposes, look for a Certified Rehabilitation Counselor (CRC), Certified Vocational Evaluator (CVE), or Diplomate of the American Board of Vocational Experts (ABVE/D). These credentials require a graduate degree, supervised experience, and passing a national examination. KWVRS's lead experts hold multiple credentials, including Ph.D.-level academic qualifications.",
  },
  {
    question: "Can KWVRS provide a life care plan and vocational evaluation for the same case?",
    answer:
      "Yes, and this is often the most efficient approach for catastrophic injury matters. KWVRS's multidisciplinary team can coordinate a vocational evaluation, life care plan, and forensic economic analysis for the same case, ensuring consistency across opinions and reducing the burden on the retaining attorney.",
  },
  {
    question: "What is the difference between a vocational expert and an occupational therapist?",
    answer:
      "A vocational expert evaluates labor market factors - what jobs someone can perform, what those jobs pay, and whether the person is competitively employable. An occupational therapist (OT) evaluates functional capacity - what physical and cognitive tasks a person can actually perform. In complex injury cases, both are often needed: the OT establishes functional limits, and the vocational expert translates those limits into labor market consequences.",
  },
  {
    question: "How do I retain KWVRS for a case?",
    answer:
      "Contact our office by phone at (201) 343-0700 or via the contact form on this website. A member of our intake team will follow up within one business day to discuss case details, required documentation, and expert availability. We accept cases from plaintiff counsel, defense counsel, insurance carriers, and self-represented claimants.",
  },
];

export default function FAQ() {
  usePageMeta({
    title: "Frequently Asked Questions | KWVRS",
    description:
      "Answers to common questions about KWVRS's vocational expert services, life care planning, forensic economics, expert credentials, and nationwide coverage.",
    canonical: "https://kwvrs.com/faq",
  });

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    // FAQPage schema markup
    const schema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "faq-schema";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      const existing = document.getElementById("faq-schema");
      if (existing) existing.remove();
    };
  }, []);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy via-navy to-navy-dark text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-teal-light text-sm font-semibold uppercase tracking-wider mb-4">
              Common Questions
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-neutral-300 leading-relaxed">
              Answers to common questions about our services, process, credentials, and geographic
              coverage. Don't see your question? Contact us directly.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl border border-neutral-200 overflow-hidden"
                >
                  <button
                    onClick={() => toggle(index)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-neutral-50 transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span className="font-semibold text-navy leading-snug">{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-teal shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-neutral-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-neutral-700 leading-relaxed border-t border-neutral-100 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactCTA />
        </div>
      </section>
    </>
  );
}
