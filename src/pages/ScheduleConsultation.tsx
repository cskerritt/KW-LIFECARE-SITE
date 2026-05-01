import { useState } from "react";
import { usePageMeta } from "@/hooks/use-page-meta";
import { Phone, Mail, MapPin, Clock, CheckCircle } from "lucide-react";

const caseTypes = [
  "Personal Injury",
  "Workers' Compensation",
  "Medical Malpractice",
  "Wrongful Death",
  "Wrongful Termination",
  "Matrimonial / Family Law",
  "Long Term Disability",
  "Other",
];

const statesAndTerritories = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut",
  "Delaware", "District of Columbia", "Florida", "Georgia", "Hawaii", "Idaho", "Illinois",
  "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts",
  "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada",
  "New Hampshire", "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota",
  "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina",
  "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington",
  "West Virginia", "Wisconsin", "Wyoming",
  "Puerto Rico", "U.S. Virgin Islands", "Guam", "American Samoa", "Northern Mariana Islands",
];

const whatToExpect = [
  {
    step: "1",
    heading: "Initial Contact",
    body: "After submitting the form, a member of our team will review your inquiry and reach out within one business day to confirm receipt and clarify any initial questions about the matter.",
  },
  {
    step: "2",
    heading: "Preliminary Review",
    body: "We will conduct a brief conflict check and assess whether our services align with your needs. For most matters, this takes only a few hours once we have the basic case information.",
  },
  {
    step: "3",
    heading: "Consultation Call",
    body: "We will schedule a telephone or video consultation to discuss the case in more detail - the nature of the claims, the relevant records, the timeline, and which expert services are most appropriate. This call is typically 30-45 minutes.",
  },
  {
    step: "4",
    heading: "Engagement and Records",
    body: "If we proceed, we will provide a retainer agreement and records request list. Once the agreement is signed and materials received, our expert will begin the evaluation.",
  },
];

const infoToHaveReady = [
  "Nature of the matter (case type and jurisdiction)",
  "Date of injury, incident, or event at issue",
  "Plaintiff's age, education, and general occupational background",
  "Medical summary or diagnoses, if available",
  "Any deadlines - trial date, discovery cutoff, or expert disclosure date",
  "Whether you need a plaintiff-side or defense-side evaluation",
];

export default function ScheduleConsultation() {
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
      firmName: raw.get("firm-name"),
      caseType: raw.get("case-type"),
      jurisdiction: raw.get("jurisdiction"),
      description: raw.get("description"),
      contactMethod: raw.get("contact-method"),
    };
    try {
      const res = await fetch("/api/consultation", {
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
    title: "Schedule a Consultation | KW Life Care Planning",
    description:
      "Contact KW Life Care Planning to discuss your case and schedule a consultation with a vocational, life care planning, or forensic economics expert.",
    canonical: "https://kwlifecareplanning.com/schedule-consultation",
  });

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy via-navy to-navy-dark text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-teal-light text-sm font-semibold uppercase tracking-wider mb-4">
              Get in Touch
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight mb-6">
              Schedule a Consultation
            </h1>
            <p className="text-lg text-neutral-300 leading-relaxed">
              Use the form below to describe your matter and request a consultation. Our team
              will respond within one business day to confirm receipt and discuss next steps.
            </p>
          </div>
        </div>
      </section>

      {/* Visual break */}
      <section className="py-10 md:py-14 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <img
            src="/images/mentor-trainee.jpg"
            alt="Expert guiding a client through the consultation process"
            width={1200}
            height={400}
            className="rounded-2xl shadow-xl w-full object-cover max-h-72"
            loading="lazy"
          />
        </div>
      </section>

      {/* Two-column content */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-start">

            {/* Left: Process + What to Prepare */}
            <div className="mb-12 lg:mb-0">
              <h2 className="font-serif text-2xl font-bold text-navy mb-6">What to Expect</h2>
              <div className="space-y-5 mb-10">
                {whatToExpect.map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-teal/10 text-teal flex items-center justify-center text-sm font-bold shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <h3 className="font-semibold text-navy text-sm mb-1">{item.heading}</h3>
                      <p className="text-sm text-neutral-600 leading-relaxed">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>

              <h2 className="font-serif text-2xl font-bold text-navy mb-4">
                Information to Have Ready
              </h2>
              <p className="text-sm text-neutral-600 mb-4">
                The consultation will be most productive if you can provide the following at the
                outset. Exact records are not required at this stage - a general summary is
                sufficient to get started.
              </p>
              <ul className="space-y-2.5">
                {infoToHaveReady.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-neutral-700">
                    <CheckCircle className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Form */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-navy mb-6">Request a Consultation</h2>
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-xl border border-neutral-200 p-6 lg:p-8 space-y-5"
              >
                {status === "sent" && (
                  <div className="rounded-lg bg-teal/10 border border-teal/30 text-teal px-4 py-3 text-sm font-medium">
                    Thank you - your consultation request has been received. We will follow up within one business day.
                  </div>
                )}
                {status === "error" && (
                  <div className="rounded-lg bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-sm font-medium">
                    Something went wrong. Please try again or contact us directly at info@kwlifecareplanning.com.
                  </div>
                )}

                {/* Name row */}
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

                {/* Email */}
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

                {/* Phone */}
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

                {/* Firm */}
                <div>
                  <label htmlFor="firm-name" className="block text-sm font-medium text-neutral-700 mb-1.5">
                    Firm / Organization Name
                  </label>
                  <input
                    id="firm-name"
                    name="firm-name"
                    type="text"
                    className="w-full border border-neutral-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent"
                    placeholder="Smith &amp; Associates, LLP"
                  />
                </div>

                {/* Case type + Jurisdiction row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="case-type" className="block text-sm font-medium text-neutral-700 mb-1.5">
                      Case Type <span className="text-amber">*</span>
                    </label>
                    <select
                      id="case-type"
                      name="case-type"
                      defaultValue=""
                      className="w-full border border-neutral-300 rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent"
                    >
                      <option value="" disabled>Select case type</option>
                      {caseTypes.map((ct) => (
                        <option key={ct}>{ct}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="jurisdiction" className="block text-sm font-medium text-neutral-700 mb-1.5">
                      Jurisdiction / State <span className="text-amber">*</span>
                    </label>
                    <select
                      id="jurisdiction"
                      name="jurisdiction"
                      defaultValue=""
                      className="w-full border border-neutral-300 rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent"
                    >
                      <option value="" disabled>Select state</option>
                      {statesAndTerritories.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-neutral-700 mb-1.5">
                    Brief Description of the Matter
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={4}
                    className="w-full border border-neutral-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent resize-none"
                    placeholder="Describe the nature of the case and the services you are looking for..."
                  />
                </div>

                {/* Preferred contact */}
                <div>
                  <fieldset>
                    <legend className="block text-sm font-medium text-neutral-700 mb-2">
                      Preferred Contact Method
                    </legend>
                    <div className="flex flex-wrap gap-5">
                      {["Email", "Phone", "Either"].map((method) => (
                        <label key={method} className="flex items-center gap-2 text-sm text-neutral-700 cursor-pointer">
                          <input
                            type="radio"
                            name="contact-method"
                            value={method.toLowerCase()}
                            defaultChecked={method === "Email"}
                            className="accent-teal"
                          />
                          {method}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full bg-amber hover:bg-amber-dark text-white font-semibold px-6 py-3 rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "sending" ? "Submitting..." : "Submit Consultation Request"}
                </button>

                <p className="text-xs text-neutral-500 text-center">
                  All submissions are reviewed within one business day. No commitment is
                  required at this stage.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Office info strip */}
      <section className="py-12 bg-neutral-50 border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-xl font-bold text-navy mb-6">Our Offices</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* NJ */}
            <div className="bg-white rounded-xl border border-neutral-200 p-5">
              <h3 className="font-semibold text-navy mb-3">New Jersey - Headquarters</h3>
              <ul className="space-y-2 text-sm text-neutral-700">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                  Hackensack, New Jersey
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-teal shrink-0" />
                  <a href="tel:+12013430700" className="hover:text-teal transition-colors font-medium">
                    (201) 343-0700
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-teal shrink-0" />
                  <a href="mailto:info@kwlifecareplanning.com" className="hover:text-teal transition-colors">
                    info@kwlifecareplanning.com
                  </a>
                </li>
              </ul>
            </div>

            {/* VA */}
            <div className="bg-white rounded-xl border border-neutral-200 p-5">
              <h3 className="font-semibold text-navy mb-3">Virginia - Richmond Office</h3>
              <ul className="space-y-2 text-sm text-neutral-700">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                  Richmond, Virginia
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-teal shrink-0" />
                  <a href="tel:+18042824199" className="hover:text-teal transition-colors font-medium">
                    (804) 282-4199
                  </a>
                </li>
              </ul>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-xl border border-neutral-200 p-5">
              <h3 className="font-semibold text-navy mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4 text-teal" />
                Office Hours
              </h3>
              <ul className="space-y-1.5 text-sm text-neutral-700">
                <li className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="font-medium">9:00 AM - 5:00 PM ET</span>
                </li>
                <li className="flex justify-between">
                  <span>Saturday - Sunday</span>
                  <span className="text-neutral-500">Closed</span>
                </li>
              </ul>
              <p className="text-xs text-neutral-500 mt-3">
                After-hours inquiries via email are responded to the next business day.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
