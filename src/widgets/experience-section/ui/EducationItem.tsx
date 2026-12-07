"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

import { cvData } from "@/entities/cv/cv.const";
import { translateWithFallback } from "@/entities/project/lib";
import { useLanguage } from "@/features/language-switcher/LanguageContext";
import { cn } from "@/shared/lib/cn";
import { revealOnScroll } from "@/shared/lib/motion";

import { TIMELINE_ROW_CLASS_NAME, TIMELINE_THUMB_CLASS_NAME } from "../const";

const [education] = cvData.education;

export const EducationItem = () => {
  const { t } = useLanguage();

  return (
    <motion.li {...revealOnScroll()} className={TIMELINE_ROW_CLASS_NAME}>
      <div
        aria-hidden
        className={cn(TIMELINE_THUMB_CLASS_NAME, "bg-gradient-to-br from-sky-900/30 via-[#0e1014] to-emerald-900/30")}
      >
        <GraduationCap className="h-10 w-10 text-white/70" />
      </div>
      <div>
        <p className="text-xs text-slate-400">
          {translateWithFallback(t, "cv.education.period", education.period)}
          {" "}
          <span aria-hidden className="mx-1.5">•</span>{" "}
          {t("home.education")}
        </p>
        <h3 className="mt-2 font-display text-lg font-medium text-white">
          {translateWithFallback(t, "cv.education.degree", education.degree)}
        </h3>
        <p className="mt-1 text-sm text-slate-400">
          {translateWithFallback(t, "cv.education.institution", education.institution)}
        </p>
        <p className="mt-3 text-sm text-slate-400">
          {translateWithFallback(t, "cv.education.coursework", education.note)}
        </p>
      </div>
    </motion.li>
  );
};
