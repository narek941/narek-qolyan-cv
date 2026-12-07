"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BriefcaseBusiness, Check, Download, GraduationCap } from "lucide-react";

import { cvData } from "@/entities/cv/cv.const";
import { translateWithFallback } from "@/entities/project/lib";
import { exportCvPdf } from "@/features/pdf-export/PDFExport";
import { useLanguage } from "@/features/language-switcher/LanguageContext";
import { SectionHeader } from "@/shared/ui/section-header";

const ACHIEVEMENT_KEYS = [1, 2, 3, 4, 5, 6].map((index) => `cv.achievement${index}`);

const SKILL_GROUPS = [
  { key: "frontend", labelKey: "skills.frontend" },
  { key: "mobile", labelKey: "skills.mobile" },
  { key: "backend", labelKey: "skills.backend" },
  { key: "ecommerce", labelKey: "skills.ecommerce" },
  { key: "tools", labelKey: "skills.tools" },
] as const;

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

/** "ShellLogix" -> "SL", "Opta Sports (by Stats Perform)" -> "OS". */
const initialsOf = (name: string) =>
  (name.split(" (")[0].match(/[A-Z]/g) ?? [name[0]]).slice(0, 2).join("");

const Tag = ({ children }: { children: string }) => (
  <li className="rounded-md bg-white/[0.05] px-2 py-0.5 font-mono text-[11px] text-slate-400">
    {children}
  </li>
);

export const ExperienceSection = () => {
  const { t } = useLanguage();
  const education = cvData.education[0];

  return (
    <section id="experience" className="scroll-mt-8 py-24 sm:py-32">
      <motion.div {...reveal}>
        <SectionHeader
          icon={BriefcaseBusiness}
          label={t("home.experienceLabel")}
          title={t("home.experienceTitle")}
          description={t("cv.professionalSummaryText")}
          action={
            <button
              type="button"
              onClick={() => void exportCvPdf()}
              className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm text-white transition-colors hover:border-white/40 hover:bg-white/[0.04]"
            >
              {t("home.downloadCv")}
              <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </button>
          }
        />
      </motion.div>

      <ol className="mt-12 border-t border-white/[0.08]">
        {cvData.experience.map((job) => {
          const bullets = job.description.map((fallback, index) =>
            translateWithFallback(t, `${job.i18nKey}.work${index + 1}`, fallback)
          );
          return (
            <motion.li
              key={job.company}
              {...reveal}
              className="grid gap-5 border-b border-white/[0.08] py-8 sm:grid-cols-[200px_1fr] sm:gap-8"
            >
              <div className="relative hidden aspect-[3/2] items-center justify-center overflow-hidden rounded-2xl border border-white/[0.06] bg-gradient-to-br from-emerald-900/40 via-[#0e1014] to-sky-900/30 sm:flex">
                <span className="font-display text-4xl font-medium tracking-tight text-white/80">
                  {initialsOf(job.company)}
                </span>
              </div>
              <div className="flex flex-col">
                <p className="text-xs text-slate-500">
                  {job.period} <span className="mx-1.5">•</span> {job.location}
                </p>
                <h3 className="mt-2 font-display text-lg font-medium text-white">
                  {job.position}
                  <span className="text-slate-400"> · {job.company}</span>
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-slate-400">
                  {bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2.5">
                      <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-slate-500" />
                      {bullet}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={job.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-sm text-emerald-400 hover:text-emerald-300"
                  >
                    {job.company.split(" (")[0]}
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
        })}

        <motion.li
          {...reveal}
          className="grid gap-5 border-b border-white/[0.08] py-8 sm:grid-cols-[200px_1fr] sm:gap-8"
        >
          <div className="relative hidden aspect-[3/2] items-center justify-center rounded-2xl border border-white/[0.06] bg-gradient-to-br from-sky-900/30 via-[#0e1014] to-emerald-900/30 sm:flex">
            <GraduationCap className="h-10 w-10 text-white/70" />
          </div>
          <div>
            <p className="text-xs text-slate-500">
              {t("cv.education.period")} <span className="mx-1.5">•</span> {t("home.education")}
            </p>
            <h3 className="mt-2 font-display text-lg font-medium text-white">
              {translateWithFallback(t, "cv.education.degree", education.degree)}
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              {translateWithFallback(t, "cv.education.institution", education.institution)}
            </p>
            <p className="mt-3 text-sm text-slate-500">{t("cv.education.coursework")}</p>
          </div>
        </motion.li>
      </ol>

      <div className="mt-16 grid gap-12 lg:grid-cols-2">
        <motion.div {...reveal}>
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
            {t("home.highlights")}
          </h3>
          <ul className="mt-5 space-y-3">
            {ACHIEVEMENT_KEYS.map((key) => (
              <li key={key} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                {t(key)}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div {...reveal}>
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
            {t("home.toolbox")}
          </h3>
          <dl className="mt-5 space-y-4">
            {SKILL_GROUPS.map((group) => (
              <div key={group.key} className="grid gap-2 sm:grid-cols-[110px_1fr]">
                <dt className="pt-0.5 text-sm text-slate-200">{t(group.labelKey)}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-1.5">
                    {cvData.skills[group.key].map((skill) => (
                      <Tag key={skill}>{skill}</Tag>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
};
