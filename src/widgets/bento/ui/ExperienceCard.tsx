"use client";

import { ArrowUpRight, BriefcaseBusiness } from "lucide-react";

import { cvData } from "@/entities/cv/cv.const";
import { getExternalLinkProps } from "@/entities/cv/socials.const";
import { translateWithFallback } from "@/entities/project/lib";
import { useLanguage } from "@/features/language-switcher/LanguageContext";
import { BentoCard, BentoLabel } from "@/shared/ui/bento-card";

const { personalInfo } = cvData;
const [currentJob] = cvData.experience;

export const ExperienceCard = () => {
  const { t } = useLanguage();

  return (
    <BentoCard className="flex h-[252px] flex-col justify-between p-4">
      <span
        aria-hidden
        className="pointer-events-none absolute -right-2 -top-6 select-none font-display text-[10rem] font-semibold leading-none tracking-tighter text-white/[0.04]"
      >
        {personalInfo.yearsOfExperience}
      </span>
      <BentoLabel icon={BriefcaseBusiness}>{t("home.yearsLabel")}</BentoLabel>
      <div className="relative">
        <p className="font-display text-6xl font-medium tracking-tight text-white">
          {personalInfo.yearsOfExperience}
          <span className="ml-2 text-xl font-normal text-slate-300">{t("home.years")}</span>
        </p>
        <p className="mt-2 text-sm text-slate-400">{t("home.yearsCaption")}</p>
        <a
          href={currentJob.companyUrl}
          {...getExternalLinkProps()}
          className="group mt-4 inline-flex items-center gap-1 text-xs text-slate-300 hover:text-emerald-300"
        >
          {translateWithFallback(t, `${currentJob.i18nKey}.position`, currentJob.position)} ·{" "}
          {currentJob.company}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </BentoCard>
  );
};
