export const ORG_NAME = "KW Life Care Planning";
export const ORG_URL = "https://kwlifecareplanning.com";
export const ORG_PHONE = "+1-201-343-0700";
export const ORG_CITY = "Hackensack";
export const ORG_STATE = "NJ";
export const ORG_COUNTRY = "US";
export const ORG_LOGO = "https://kwlifecareplanning.com/kwlifecare-logo.png";

export const ORG_ID = `${ORG_URL}/#org`;
export const WEBSITE_ID = `${ORG_URL}/#website`;

type JsonLd = Record<string, unknown>;

export function organizationSchema(): JsonLd {
  return {
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: ORG_NAME,
    url: ORG_URL,
    telephone: ORG_PHONE,
    logo: ORG_LOGO,
    image: ORG_LOGO,
    address: {
      "@type": "PostalAddress",
      addressLocality: ORG_CITY,
      addressRegion: ORG_STATE,
      addressCountry: ORG_COUNTRY,
    },
    areaServed: { "@type": "Country", name: "United States" },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: ORG_PHONE,
      contactType: "customer service",
      areaServed: "US",
      availableLanguage: "en",
    },
    sameAs: ["https://kwvrs.com", "https://kweconomics.com"],
    knowsAbout: [
      "Life Care Planning",
      "Pediatric Life Care Planning",
      "Catastrophic Injury Cost Projection",
      "Medical Cost Projection",
      "Future Medical Care",
      "Expert Witness Testimony",
    ],
  };
}

export function websiteSchema(): JsonLd {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: ORG_URL,
    name: ORG_NAME,
    publisher: { "@id": ORG_ID },
  };
}

export function serviceSchema(args: {
  slug: string;
  name: string;
  description: string;
  areaServed?: JsonLd | string;
}): JsonLd {
  return {
    "@type": "Service",
    "@id": `${ORG_URL}/services/${args.slug}#service`,
    name: args.name,
    description: args.description,
    provider: { "@id": ORG_ID },
    areaServed: args.areaServed ?? { "@type": "Country", name: "United States" },
    url: `${ORG_URL}/services/${args.slug}`,
  };
}

export function localBusinessSchema(city?: string, state?: string): JsonLd {
  return {
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: ORG_NAME,
    url: ORG_URL,
    telephone: ORG_PHONE,
    address: {
      "@type": "PostalAddress",
      addressLocality: city ?? ORG_CITY,
      addressRegion: state ?? ORG_STATE,
      addressCountry: ORG_COUNTRY,
    },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]): JsonLd {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqPageSchema(faqs: { question: string; answer: string }[], pageUrl: string): JsonLd {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function articleSchema(args: {
  title: string;
  description: string;
  url: string;
  datePublished?: string;
  dateModified?: string;
  authorSlug?: string;
  image?: string;
}): JsonLd {
  return {
    "@type": "Article",
    "@id": `${args.url}#article`,
    headline: args.title,
    description: args.description,
    url: args.url,
    mainEntityOfPage: args.url,
    image: args.image ?? ORG_LOGO,
    ...(args.datePublished ? { datePublished: args.datePublished } : {}),
    ...(args.dateModified ? { dateModified: args.dateModified } : {}),
    author: args.authorSlug
      ? { "@id": `${ORG_URL}/team/${args.authorSlug}#person` }
      : { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}

export function blogPostingSchema(args: {
  title: string;
  description: string;
  url: string;
  datePublished?: string;
  dateModified?: string;
  authorSlug?: string;
  image?: string;
  wordCount?: number;
}): JsonLd {
  return {
    ...articleSchema(args),
    "@type": "BlogPosting",
    ...(args.wordCount ? { wordCount: args.wordCount } : {}),
  };
}

export function personSchema(args: {
  slug: string;
  name: string;
  jobTitle: string;
  credentials: string[];
  specialties: string[];
  imageUrl?: string;
  bio: string;
  sameAs?: string[];
}): JsonLd {
  return {
    "@type": "Person",
    "@id": `${ORG_URL}/team/${args.slug}#person`,
    name: args.name,
    jobTitle: args.jobTitle,
    description: args.bio,
    worksFor: { "@id": ORG_ID },
    hasCredential: args.credentials.map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c,
    })),
    knowsAbout: args.specialties,
    ...(args.imageUrl
      ? { image: args.imageUrl.startsWith("http") ? args.imageUrl : `${ORG_URL}${args.imageUrl}` }
      : {}),
    ...(args.sameAs && args.sameAs.length ? { sameAs: args.sameAs } : {}),
  };
}

export function credentialSchema(args: {
  slug: string;
  name: string;
  abbreviation: string;
  issuer: string;
  issuerUrl?: string;
  scope: string;
}): JsonLd {
  return {
    "@type": "EducationalOccupationalCredential",
    "@id": `${ORG_URL}/credentials/${args.slug}#credential`,
    name: args.name,
    alternateName: args.abbreviation,
    description: args.scope,
    credentialCategory: "Professional Certification",
    recognizedBy: {
      "@type": "Organization",
      name: args.issuer,
      ...(args.issuerUrl ? { url: args.issuerUrl } : {}),
    },
  };
}

export function howToSchema(args: {
  name: string;
  description: string;
  steps: string[];
}): JsonLd {
  return {
    "@type": "HowTo",
    name: args.name,
    description: args.description,
    step: args.steps.map((text, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      text,
    })),
  };
}

export function graphSchema(entities: JsonLd[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@graph": entities,
  };
}
