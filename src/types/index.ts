export interface State {
  slug: string;
  name: string;
  abbreviation: string;
  fips: string;
  type: "state" | "district" | "territory";
  region: "northeast" | "southeast" | "midwest" | "west" | "territory";
  capital: string;
  largestCity: string;
  population: number;
  phoneAreaCodes: string[];
}

export interface City {
  slug: string;
  name: string;
  stateSlug: string;
  stateAbbreviation: string;
  county: string;
  population: number;
  latitude: number;
  longitude: number;
  isStateCapital: boolean;
  msaCode?: string;
  msaName?: string;
}

export interface Service {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  keywords: string[];
  caseTypes: string[];
  relevantCredentials: string[];
  externalUrl?: string;
}

export interface TeamMember {
  slug: string;
  name: string;
  title: string;
  credentials: string[];
  role: string;
  bio: string;
  specialties: string[];
  statesServed: string[];
  imageUrl?: string;
}

export interface StateLaborData {
  stateSlug: string;
  unemploymentRate: number;
  medianHouseholdIncome: number;
  medianHourlyWage: number;
  laborForce: number;
  topIndustries: { name: string; employment: number }[];
  dataYear: number;
  dataSource: string;
}

export interface MetroLaborData {
  citySlug: string;
  stateSlug: string;
  msaCode: string;
  unemploymentRate: number;
  medianHourlyWage: number;
  topEmployers: string[];
  topIndustries: { name: string; employment: number }[];
  dataYear: number;
}

export interface StateCourtSystem {
  stateSlug: string;
  trialCourts: { name: string; description: string }[];
  appellateCourts: { name: string; description: string }[];
  supremeCourt: string;
  federalDistricts: { name: string; abbreviation: string }[];
  filingPortalUrl?: string;
}

export interface StateRegulation {
  stateSlug: string;
  vocationalRehabAgency: string;
  licensingRequirements: string;
  relevantStatutes: string[];
  notableRules: string;
}

export interface PageMeta {
  title: string;
  description: string;
  canonical: string;
  ogImage?: string;
}
