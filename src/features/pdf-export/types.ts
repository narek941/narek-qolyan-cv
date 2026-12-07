import type { Locale } from "@/shared/i18n-messages/config";

export interface CvPdfLink {
  label: string;
  href: string;
}

export interface CvPdfExperience {
  position: string;
  company: string;
  period: string;
  location: string;
  description: string;
  bullets: string[];
}

export interface CvPdfProject {
  name: string;
  description: string;
  links: CvPdfLink[];
}

export interface CvPdfContent {
  locale: Locale;
  name: string;
  /** Latin spelling shown next to a localized name, for ATS matching. */
  latinName?: string;
  headline: string;
  location: string;
  contacts: CvPdfLink[];
  headings: {
    summary: string;
    experience: string;
    projects: string;
    skills: string;
    education: string;
    languages: string;
  };
  summary: string;
  experience: CvPdfExperience[];
  projects: CvPdfProject[];
  skills: { label: string; items: string[] }[];
  education: { degree: string; institution: string; period: string; location: string };
  languages: { name: string; level: string }[];
}

export interface CvDocumentProps {
  content: CvPdfContent;
}

export interface ExportCvPdfOptions {
  content: CvPdfContent;
  fontsBaseUrl?: string;
}
