"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { getExternalLinkProps } from "@/entities/cv/socials.const";
import { translateWithFallback } from "@/entities/project/lib";
import { useLanguage } from "@/features/language-switcher/LanguageContext";
import { cn } from "@/shared/lib/cn";
import { revealOnScroll } from "@/shared/lib/motion";

import { TIMELINE_ROW_CLASS_NAME, TIMELINE_THUMB_CLASS_NAME } from "../const";
import { getCompanyInitials, getCompanyShortName } from "../lib";
import type { ExperienceItemProps } from "../types";
import { Tag } from "./Tag";

export const ExperienceItem = ({ job }: ExperienceItemProps) => {
  const { t } = useLanguage();
  const translate = (field: string, fallback: string) =>
    translateWithFallback(t, `${job.i18nKey}.${field}`, fallback);

  const bullets = job.description.map((fallback, index) => translate(`work${index + 1}`, fallback));

  return (
    <motion.li {...revealOnScroll()} className={TIMELINE_ROW_CLASS_NAME}>
      <div
        aria-hidden
        className={cn(TIMELINE_THUMB_CLASS_NAME, "bg-gradient-to-br from-emerald-900/40 via-[#0e1014] to-sky-900/30")}
      >
        <span className="font-display text-4xl font-medium tracking-tight text-white/80">
          {getCompanyInitials(job.company)}
        </span>
      </div>
      <div className="flex flex-col">
        <p className="text-xs text-slate-400">
          {translate("period", job.period)}
          {" "}
          <span aria-hidden className="mx-1.5">•</span>{" "}
          {translate("location", job.location)}
        </p>
        <h3 className="mt-2 font-display text-lg font-medium text-white">
          {translate("position", job.position)}
          <span className="text-slate-400"> · {job.company}</span>
        </h3>
        <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-slate-400">
          {bullets.map((bullet) => (
            <li key={bullet} className="flex gap-2.5">
              <span aria-hidden className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-slate-500" />
              {bullet}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <a
            href={job.companyUrl}
            {...getExternalLinkProps()}
            className="group inline-flex items-center gap-1 text-sm text-emerald-400 hover:text-emerald-300"
          >
            {getCompanyShortName(job.company)}
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <ul className="flex flex-wrap gap-1.5">
            {job.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </ul>
        </div>
      </div>
    </motion.li>
  );
};
