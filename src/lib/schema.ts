const ORG_NAME = "Kincaid Wolstein Vocational and Rehabilitation Services";
const ORG_URL = "https://kwvrs.com";
const ORG_PHONE = "+1-201-343-0700";
const ORG_CITY = "Hackensack";
const ORG_STATE = "NJ";
const ORG_COUNTRY = "US";

export function organizationSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: ORG_NAME,
    url: ORG_URL,
    telephone: ORG_PHONE,
    address: {
      "@type": "PostalAddress",
      addressLocality: ORG_CITY,
      addressRegion: ORG_STATE,
      addressCountry: ORG_COUNTRY,
    },
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    sameAs: ["https://kweconomics.com"],
    knowsAbout: [
      "Vocational Expert Services",
      "Life Care Planning",
      "Forensic Economic Evaluations",
      "Loss of Household Services",
      "Occupational Therapy",
      "Expert Witness Testimony",
    ],
  };
}

export function serviceSchema(
  serviceName: string,
  serviceDescription: string,
  areaServed?: string
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: serviceName,
    description: serviceDescription,
    provider: {
      "@type": "Organization",
      name: ORG_NAME,
      url: ORG_URL,
    },
    areaServed: areaServed ?? {
      "@type": "Country",
      name: "United States",
    },
    url: ORG_URL,
  };
}

export function localBusinessSchema(
  city?: string,
  state?: string
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: ORG_NAME,
    url: ORG_URL,
    telephone: ORG_PHONE,
    address: {
      "@type": "PostalAddress",
      addressLocality: city ?? ORG_CITY,
      addressRegion: state ?? ORG_STATE,
      addressCountry: ORG_COUNTRY,
    },
    hasMap: `https://maps.google.com/?q=${encodeURIComponent(
      [city, state, "United States"].filter(Boolean).join(", ")
    )}`,
    sameAs: [ORG_URL, "https://kweconomics.com"],
  };
}

export function breadcrumbSchema(
  items: { name: string; url: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqPageSchema(
  faqs: { question: string; answer: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function articleSchema(
  title: string,
  description: string,
  url: string,
  datePublished?: string
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url,
    ...(datePublished ? { datePublished } : {}),
    publisher: {
      "@type": "Organization",
      name: ORG_NAME,
      url: ORG_URL,
    },
  };
}

export function blogPostingSchema(
  title: string,
  description: string,
  url: string,
  datePublished?: string,
  author?: string
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    url,
    ...(datePublished ? { datePublished } : {}),
    author: {
      "@type": "Organization",
      name: author ?? ORG_NAME,
    },
    publisher: {
      "@type": "Organization",
      name: ORG_NAME,
      url: ORG_URL,
    },
  };
}
