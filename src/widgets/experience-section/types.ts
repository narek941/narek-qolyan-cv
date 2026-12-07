import type { cvData } from "@/entities/cv/cv.const";

export type ExperienceEntry = (typeof cvData.experience)[number];

export interface ExperienceItemProps {
  job: ExperienceEntry;
}

export interface SkillGroup {
  key: keyof typeof cvData.skills;
  labelKey: string;
}

export interface TagProps {
  children: string;
}
