"use client";

import { motion } from "framer-motion";

import { cvData } from "@/entities/cv/cv.const";
import { useLanguage } from "@/features/language-switcher/LanguageContext";
import { revealOnScroll } from "@/shared/lib/motion";

import { SKILL_GROUPS, SUBHEADING_CLASS_NAME } from "../const";
import { Tag } from "./Tag";

export const Toolbox = () => {
  const { t } = useLanguage();

  return (
    <motion.div {...revealOnScroll()}>
      <h3 className={SUBHEADING_CLASS_NAME}>{t("home.toolbox")}</h3>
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
  );
};
