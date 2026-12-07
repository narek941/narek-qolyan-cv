"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness, Download } from "lucide-react";

import { cvData } from "@/entities/cv/cv.const";
import { useLanguage } from "@/features/language-switcher/LanguageContext";
import { useCvPdfExport } from "@/features/pdf-export";
import { revealOnScroll } from "@/shared/lib/motion";
import { SECTION_ACTION_CLASS_NAME, SectionHeader } from "@/shared/ui/section-header";

import { EducationItem } from "./ui/EducationItem";
import { ExperienceItem } from "./ui/ExperienceItem";
import { Highlights } from "./ui/Highlights";
import { Toolbox } from "./ui/Toolbox";

export const ExperienceSection = () => {
  const { t } = useLanguage();
  const { exportCv, isExporting } = useCvPdfExport();

  return (
    <section id="experience" className="scroll-mt-8 py-24 sm:py-32">
      <motion.div {...revealOnScroll()}>
        <SectionHeader
          icon={BriefcaseBusiness}
          label={t("home.experienceLabel")}
          title={t("home.experienceTitle")}
          description={t("cv.professionalSummaryText")}
          action={
            <button
              type="button"
              onClick={() => void exportCv()}
              disabled={isExporting}
              aria-busy={isExporting}
              className={SECTION_ACTION_CLASS_NAME}
            >
              {isExporting ? t("home.preparingCv") : t("home.downloadCv")}
              <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden />
            </button>
          }
        />
      </motion.div>

      <ol className="mt-12 border-t border-white/[0.08]">
        {cvData.experience.map((job) => (
          <ExperienceItem key={job.company} job={job} />
        ))}
        <EducationItem />
      </ol>

      <div className="mt-16 grid gap-12 lg:grid-cols-2">
        <Highlights />
        <Toolbox />
      </div>
    </section>
  );
};
