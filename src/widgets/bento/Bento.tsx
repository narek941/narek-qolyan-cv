"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, FileDown, Github, Languages, Linkedin, Sparkles } from "lucide-react";

import { cvData } from "@/entities/cv/cv.const";
import { projects } from "@/entities/project/projects.const";
import { translateProjectDescription } from "@/entities/project/lib";
import { exportCvPdf } from "@/features/pdf-export/PDFExport";
import { useLanguage } from "@/features/language-switcher/LanguageContext";
import { useSmoothScroll } from "@/shared/lib/smooth-scroll";
import { BentoCard, BentoLabel } from "@/shared/ui/bento-card";
import { Iphone } from "@/shared/ui/iphone-frame";
import { MediumIcon } from "@/shared/ui/tech-icons/MediumIcon";
import { HealthDevicePreview } from "@/widgets/projects-section/ui/device-previews";

import { GithubActivityCard } from "./GithubActivityCard";
import { LocationCard } from "./LocationCard";
import { TechStackCard } from "./TechStackCard";

const FEATURED_PROJECT_ID = "mobile-health-device-app";

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

const LANGUAGE_ROWS = [
  { nameKey: "home.langArmenian", level: "home.levelNative", fill: 1 },
  { nameKey: "home.langRussian", level: "C1", fill: 0.85 },
  { nameKey: "home.langEnglish", level: "B2", fill: 0.7 },
];

export const Bento = () => {
  const { t } = useLanguage();
  const { scrollToId } = useSmoothScroll();
  const { personalInfo } = cvData;

  const featured = projects.find((project) => project.id === FEATURED_PROJECT_ID);
  const featuredDescription = featured
    ? translateProjectDescription(t, featured.id, featured.description)
    : "";

  const squareSocials = [
    { label: "LinkedIn", href: personalInfo.linkedin, Icon: Linkedin },
    { label: "GitHub", href: personalInfo.github, Icon: Github },
    { label: "Medium", href: personalInfo.medium, Icon: MediumIcon },
  ];

  return (
    <section id="about" className="scroll-mt-8 py-6">
      <div className="grid gap-4 md:grid-cols-3">
        {/* Column 1: location + socials */}
        <motion.div {...reveal(0)} className="flex flex-col gap-4">
          <LocationCard className="h-[300px]" />
          <div className="grid grid-cols-3 gap-4">
            {squareSocials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="group flex h-[84px] items-center justify-center rounded-3xl border border-white/[0.08] bg-[#0e1014] text-white/80 transition-all hover:-translate-y-0.5 hover:border-white/20 hover:text-white"
              >
                <Icon className="h-6 w-6 transition-transform group-hover:scale-110" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Column 2: featured work, CV, more projects */}
        <motion.div {...reveal(0.08)} className="flex flex-col gap-4">
          <div className="group relative h-[236px] overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0e1014] transition-colors hover:border-white/[0.16]">
            <button
              type="button"
              onClick={() => scrollToId("projects")}
              aria-label={`${t("home.featured")}: ${featured?.name ?? ""}`}
              className="absolute inset-0 z-20 rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60"
            />
            <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-emerald-500/20 blur-3xl" />
            <div className="pointer-events-none relative z-10 flex h-full max-w-[52%] flex-col p-4">
              <BentoLabel icon={Sparkles} className="w-fit">
                {t("home.featured")}
              </BentoLabel>
              <p className="mt-4 font-display text-base font-medium leading-snug text-white">
                {featured?.name}
              </p>
              <p className="mt-2 line-clamp-4 text-xs leading-relaxed text-slate-400">
                {featuredDescription}
              </p>
            </div>
            <div aria-hidden className="pointer-events-none absolute -bottom-24 right-4 w-[42%] rotate-[4deg] transition-transform duration-500 group-hover:-translate-y-3 group-hover:rotate-[2deg]">
              <Iphone>
                <HealthDevicePreview />
              </Iphone>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void exportCvPdf()}
            className="group relative flex h-[66px] items-center gap-3 overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-r from-[#0e1014] via-[#0e1014] to-emerald-900/40 px-4 text-left transition-colors hover:border-emerald-400/30"
          >
            <FileDown className="h-7 w-7 shrink-0 text-white" />
            <span className="flex flex-col">
              <span className="text-[11px] leading-tight text-slate-400">{t("home.downloadCvHint")}</span>
              <span className="font-display text-lg font-medium leading-tight text-white">
                {t("home.downloadCv")}
              </span>
            </span>
            <span className="ml-auto flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/90 text-black shadow-[0_0_24px_rgba(52,211,153,0.35)] transition-transform group-hover:scale-105">
              <ArrowRight className="h-4 w-4 rotate-90" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => scrollToId("projects")}
            className="group flex h-[66px] items-center justify-between rounded-3xl border border-white/[0.08] bg-[#0e1014] px-5 text-sm font-medium text-white transition-colors hover:border-white/[0.16]"
          >
            {t("home.discoverProjects")}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>

        {/* Column 3: languages + experience */}
        <motion.div {...reveal(0.16)} className="flex flex-col gap-4">
          <BentoCard className="flex h-[132px] flex-col justify-between p-4">
            <BentoLabel icon={Languages} className="w-fit">
              {t("home.languagesTitle")}
            </BentoLabel>
            <ul className="space-y-1.5">
              {LANGUAGE_ROWS.map((row) => (
                <li key={row.nameKey} className="flex items-center gap-3 text-xs">
                  <span className="w-24 shrink-0 text-slate-200">{t(row.nameKey)}</span>
                  <span className="h-1 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                    <span
                      className="block h-full rounded-full bg-emerald-400/80"
                      style={{ width: `${row.fill * 100}%` }}
                    />
                  </span>
                  <span className="w-14 shrink-0 text-right font-mono text-[11px] text-slate-400">
                    {row.level.startsWith("home.") ? t(row.level) : row.level}
                  </span>
                </li>
              ))}
            </ul>
          </BentoCard>

          <BentoCard className="flex h-[252px] flex-col justify-between p-4">
            <span
              aria-hidden
              className="pointer-events-none absolute -right-2 -top-6 select-none font-display text-[10rem] font-semibold leading-none tracking-tighter text-white/[0.04]"
            >
              {personalInfo.yearsOfExperience}
            </span>
            <BentoLabel icon={BriefcaseBusiness} className="w-fit">
              {t("home.yearsLabel")}
            </BentoLabel>
            <div className="relative">
              <p className="font-display text-6xl font-medium tracking-tight text-white">
                {personalInfo.yearsOfExperience}
                <span className="ml-2 text-xl font-normal text-slate-300">{t("home.years")}</span>
              </p>
              <p className="mt-2 text-sm text-slate-400">{t("home.yearsCaption")}</p>
              <a
                href={cvData.experience[0].companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-4 inline-flex items-center gap-1 text-xs text-slate-300 hover:text-emerald-300"
              >
                {cvData.experience[0].position} · {cvData.experience[0].company}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </BentoCard>
        </motion.div>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <motion.div {...reveal(0)}>
          <GithubActivityCard className="h-full min-h-[240px]" />
        </motion.div>
        <motion.div {...reveal(0.08)}>
          <TechStackCard className="h-full min-h-[240px]" />
        </motion.div>
      </div>
    </section>
  );
};
