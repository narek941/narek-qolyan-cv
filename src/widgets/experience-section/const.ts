import { cvData } from "@/entities/cv/cv.const";

import type { SkillGroup } from "./types";

export const ACHIEVEMENT_KEYS = cvData.keyEngineeringAchievements.map((key) => `cv.${key}`);

export const SKILL_GROUPS: readonly SkillGroup[] = [
  { key: "frontend", labelKey: "skills.frontend" },
  { key: "mobile", labelKey: "skills.mobile" },
  { key: "backend", labelKey: "skills.backend" },
  { key: "ecommerce", labelKey: "skills.ecommerce" },
  { key: "tools", labelKey: "skills.tools" },
];

export const TIMELINE_ROW_CLASS_NAME =
  "grid gap-5 border-b border-white/[0.08] py-8 sm:grid-cols-[200px_1fr] sm:gap-8";

export const TIMELINE_THUMB_CLASS_NAME =
  "relative hidden aspect-[3/2] items-center justify-center overflow-hidden rounded-2xl border border-white/[0.06] sm:flex";

export const SUBHEADING_CLASS_NAME = "font-mono text-xs uppercase tracking-[0.2em] text-slate-400";
