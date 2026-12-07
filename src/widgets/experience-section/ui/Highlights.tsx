"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

import { useLanguage } from "@/features/language-switcher/LanguageContext";
import { revealOnScroll } from "@/shared/lib/motion";

import { ACHIEVEMENT_KEYS, SUBHEADING_CLASS_NAME } from "../const";

export const Highlights = () => {
  const { t } = useLanguage();

  return (
    <motion.div {...revealOnScroll()}>
      <h3 className={SUBHEADING_CLASS_NAME}>{t("home.highlights")}</h3>
      <ul className="mt-5 space-y-3">
        {ACHIEVEMENT_KEYS.map((key) => (
          <li key={key} className="flex gap-3 text-sm leading-relaxed text-slate-300">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden />
            {t(key)}
          </li>
        ))}
      </ul>
    </motion.div>
  );
};
