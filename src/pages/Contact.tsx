import { useState } from "react";
import { usePageMeta } from "@/hooks/use-page-meta";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import SchemaOrg from "@/components/SchemaOrg";
import { localBusinessSchema } from "@/lib/schema";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const raw = new FormData(form);
    const firstName = raw.get("first-name") as string;
    const lastName = raw.get("last-name") as string;
    const data = {
      name: `${firstName} ${lastName}`.trim(),
      email: raw.get("email"),
      phone: raw.get("phone"),
      caseType: raw.get("case-type"),
      message: raw.get("message"),
    };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  usePageMeta({
    title: "Contact Us | KW Life Care Planning",
    description:
      "Contact KW Life Care Planning to discuss life care plans, medical cost projections, plan reviews, or expert witness testimony. Offices in NJ and VA.",
    canonical: "https://kwlifecareplanning.com/contact",
  });

  return (
    <>
      <SchemaOrg data={localBusinessSchema()} />
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy via-navy to-navy-dark text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-teal-light text-sm font-semibold uppercase tracking-wider mb-4">
              Get in Touch
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight mb-6">
              Contact KW Life Care Planning
            </h1>
            <p className="text-lg text-neutral-300 leading-relaxed">
              Ready to discuss your case? The team responds quickly to inquiries from attorneys
              and insurers seeking life care plans, medical cost projections, plan reviews, and
              expert witness testimony.
            </p>
          </div>
        </div>
      </section>

      {/* Visual break */}
      <section className="py-10 md:py-14 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <img
            src="/images/legal-contract.jpg"
            alt="Attorney reviewing legal contract and case documents"
            width={1200}
            height={400}
            className="rounded-2xl shadow-xl w-full object-cover max-h-72"
            loading="lazy"
          />
        </div>
      </section>

      {/* Two-column layout */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-start">

            {/* Left: Office Info */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-navy mb-8">Our Offices</h2>

              {/* NJ Office */}
              <div className="bg-white rounded-xl border border-neutral-200 p-6 mb-6">
                <h3 className="font-serif text-lg font-bold text-navy mb-4">
                  New Jersey - Headquarters
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-neutral-700">
                    <MapPin className="w-5 h-5 text-teal shrink-0 mt-0.5" />
                    <span>Hackensack, New Jersey</span>
                  </li>
                  <li className="flex items-center gap-3 text-neutral-700">
                    <Phone className="w-5 h-5 text-teal shrink-0" />
                    <a href="tel:+12013430700" className="hover:text-teal transition-colors font-medium">
                      (201) 343-0700
                    </a>
                  </li>
                  <li className="flex items-center gap-3 text-neutral-700">
                    <Mail className="w-5 h-5 text-teal shrink-0" />
                    <a href="mailto:info@kwlifecareplanning.com" className="hover:text-teal transition-colors">
                      info@kwlifecareplanning.com
                    </a>
                  </li>
                </ul>
              </div>

              {/* VA Office */}
              <div className="bg-white rounded-xl border border-neutral-200 p-6 mb-6">
                <h3 className="font-serif text-lg font-bold text-navy mb-4">
                  Virginia - Richmond Office
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-neutral-700">
                    <MapPin className="w-5 h-5 text-teal shrink-0 mt-0.5" />
                    <span>Richmond, Virginia</span>
                  </li>
                  <li className="flex items-center gap-3 text-neutral-700">
                    <Phone className="w-5 h-5 text-teal shrink-0" />
                    <a href="tel:+18042824199" className="hover:text-teal transition-colors font-medium">
                      (804) 282-4199
                    </a>
                  </li>
                </ul>
              </div>

              {/* Hours */}
              <div className="bg-white rounded-xl border border-neutral-200 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-teal" />
                  <h3 className="font-serif text-lg font-bold text-navy">Office Hours</h3>
                </div>
                <ul className="space-y-2 text-sm text-neutral-700">
                  <li className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span className="font-medium">9:00 AM - 5:00 PM ET</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Saturday - Sunday</span>
                    <span className="font-medium text-neutral-500">Closed</span>
                  </li>
                </ul>
                <p className="text-xs text-neutral-500 mt-4">
                  After-hours inquiries are accepted via email and will be responded to the next business day.
                </p>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="mt-10 lg:mt-0">
              <h2 className="font-serif text-2xl font-bold text-navy mb-8">Request a Consultation</h2>
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-xl border border-neutral-200 p-6 lg:p-8 space-y-5"
              >
                {status === "sent" && (
                  <div className="rounded-lg bg-teal/10 border border-teal/30 text-teal px-4 py-3 text-sm font-medium">
                    Thank you - your request has been received. We will follow up within one business day.
                  </div>
                )}
                {status === "error" && (
                  <div className="rounded-lg bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-sm font-medium">
                    Something went wrong. Please try again or contact us directly at info@kwlifecareplanning.com.
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="first-name" className="block text-sm font-medium text-neutral-700 mb-1.5">
                      First Name <span className="text-amber">*</span>
                    </label>
                    <input
                      id="first-name"
                      name="first-name"
                      type="text"
                      required
                      autoComplete="given-name"
                      className="w-full border border-neutral-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent"
                      placeholder="Jane"
                    />
                  </div>
                  <div>
                    <label htmlFor="last-name" className="block text-sm font-medium text-neutral-700 mb-1.5">
                      Last Name <span className="text-amber">*</span>
                    </label>
                    <input
                      id="last-name"
                      name="last-name"
                      type="text"
                      required
                      autoComplete="family-name"
                      className="w-full border border-neutral-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent"
                      placeholder="Smith"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-1.5">
                    Email Address <span className="text-amber">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="w-full border border-neutral-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent"
                    placeholder="jane@lawfirm.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    className="w-full border border-neutral-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent"
                    placeholder="(201) 555-0100"
                  />
                </div>

                <div>
                  <label htmlFor="case-type" className="block text-sm font-medium text-neutral-700 mb-1.5">
                    Case Type <span className="text-amber">*</span>
                  </label>
                  <select
                    id="case-type"
                    name="case-type"
                    className="w-full border border-neutral-300 rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent"
                    defaultValue=""
                  >
                    <option value="" disabled>Select a case type</option>
                    <option>Personal Injury</option>
                    <option>Medical Malpractice</option>
                    <option>Birth Injury / Pediatric</option>
                    <option>Traumatic Brain Injury</option>
                    <option>Spinal Cord Injury</option>
                    <option>Workers' Compensation</option>
                    <option>Wrongful Death</option>
                    <option>Long Term Disability</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-1.5">
                    Message <span className="text-amber">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="w-full border border-neutral-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent resize-none"
                    placeholder="Briefly describe the matter and the services you need..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full bg-amber hover:bg-amber-dark text-white font-semibold px-6 py-3 rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "sending" ? "Sending..." : "Send Request"}
                </button>

                <p className="text-xs text-neutral-500 text-center">
                  Submissions are typically reviewed within one business day.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
