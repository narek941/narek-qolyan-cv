import { cvData } from "@/entities/cv/cv.const";
import {
  translateProjectDescription,
  translateWithFallback,
  type TranslateFunction,
} from "@/entities/project/lib";
import { projects } from "@/entities/project/projects.const";
import type { Locale } from "@/shared/i18n-messages/config";

import { PDF_LANGUAGE_ROWS, PDF_PROJECT_IDS, PDF_SKILL_GROUPS } from "../const";
import type { CvPdfContent, CvPdfLink } from "../types";

const stripProtocol = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

/** Collects every CV string for one locale into plain data for the PDF document. */
export const buildCvPdfContent = (t: TranslateFunction, locale: Locale): CvPdfContent => {
  const { personalInfo } = cvData;
  const [education] = cvData.education;
  const localizedName = translateWithFallback(t, "cv.name", personalInfo.name);

  const contacts: CvPdfLink[] = [
    { label: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { label: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    { label: stripProtocol(personalInfo.website), href: personalInfo.website },
    { label: stripProtocol(personalInfo.linkedin), href: personalInfo.linkedin },
    { label: stripProtocol(personalInfo.github), href: personalInfo.github },
    { label: stripProtocol(personalInfo.medium), href: personalInfo.medium },
  ];

  return {
    locale,
    name: localizedName,
    latinName: localizedName === personalInfo.name ? undefined : personalInfo.name,
    headline: t("cv.pdf.headline"),
    location: translateWithFallback(t, "home.city", personalInfo.location),
    contacts,
    headings: {
      summary: t("cv.pdf.summary"),
      experience: t("cv.pdf.experience"),
      projects: t("cv.pdf.projects"),
      skills: t("cv.pdf.skills"),
      education: t("cv.pdf.education"),
      languages: t("cv.pdf.languages"),
    },
    summary: translateWithFallback(t, "cv.professionalSummaryText", cvData.professionalSummary),
    experience: cvData.experience.map((job) => {
      const translate = (field: string, fallback: string) =>
        translateWithFallback(t, `${job.i18nKey}.${field}`, fallback);
      return {
        position: translate("position", job.position),
        company: job.company,
        period: translate("period", job.period),
        location: translate("location", job.location),
        description: translate("description", job.companyDescription),
        bullets: job.description.map((fallback, index) => translate(`work${index + 1}`, fallback)),
      };
    }),
    projects: PDF_PROJECT_IDS.flatMap((id) => {
      const project = projects.find((item) => item.id === id);
      if (!project) return [];
      const links: CvPdfLink[] = [project.npm, project.github, project.link]
        .filter((href): href is string => Boolean(href))
        .map((href) => ({ label: stripProtocol(href), href }));
      return [
        {
          name: project.name,
          description: translateProjectDescription(t, project.id, project.description),
          links,
        },
      ];
    }),
    skills: PDF_SKILL_GROUPS.map((group) => ({
      label: t(group.labelKey),
      items: [...cvData.skills[group.key]],
    })),
    education: {
      degree: translateWithFallback(t, "cv.education.degree", education.degree),
      institution: translateWithFallback(t, "cv.education.institution", education.institution),
      period: translateWithFallback(t, "cv.education.period", education.period),
      location: translateWithFallback(t, "cv.education.location", education.location),
    },
    languages: PDF_LANGUAGE_ROWS.map((row) => ({ name: t(row.nameKey), level: t(row.levelKey) })),
  };
};
