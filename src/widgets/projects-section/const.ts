import { projects } from "@/entities/project/projects.const";
import type { Project } from "@/entities/project/projects.types";

import { SHOWCASE_ENTRIES } from "./showcase.const";
import type { ProjectCardData } from "./types";

export const INITIAL_VISIBLE_PROJECTS = 4;

export const PROJECT_TYPE_KEYS: Record<Project["type"], string> = {
  web: "home.typeWeb",
  mobile: "home.typeMobile",
  cli: "home.typeCli",
  library: "home.typeLibrary",
};

/** One card per project: the first showcase entry wins. */
export const PROJECT_CARDS = SHOWCASE_ENTRIES.reduce<ProjectCardData[]>((cards, entry) => {
  const project = projects.find((item) => item.id === entry.projectId);
  if (project && !cards.some((card) => card.project.id === project.id)) {
    cards.push({ entry, project });
  }
  return cards;
}, []);
