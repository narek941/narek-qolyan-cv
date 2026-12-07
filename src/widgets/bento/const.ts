import {
  siDocker,
  siExpo,
  siGraphql,
  siNextdotjs,
  siNodedotjs,
  siReact,
  siReactquery,
  siRedux,
  siShopify,
  siTailwindcss,
  siTypescript,
  siVite,
  type SimpleIcon,
} from "simple-icons";

import type { SocialLinkId } from "@/entities/cv/socials.const";

import type { ContributionLevel, LanguageRow } from "./types";

export const FEATURED_PROJECT_ID = "mobile-health-device-app";

export const BENTO_SOCIAL_IDS: readonly SocialLinkId[] = ["linkedin", "github", "medium"];

export const LANGUAGE_ROWS: readonly LanguageRow[] = [
  { nameKey: "home.langArmenian", levelKey: "home.levelNative", fill: 1 },
  { nameKey: "home.langRussian", level: "C1", fill: 0.85 },
  { nameKey: "home.langEnglish", level: "B2", fill: 0.7 },
];

/* Location */

/** Yerevan as [-longitude, -latitude] so the globe faces it. */
export const YEREVAN_ROTATION: [number, number] = [-44.51, -40.18];
export const YEREVAN_TIME_ZONE = "Asia/Yerevan";
export const LOCAL_TIME_REFRESH_MS = 30_000;

/* GitHub activity */

export const GITHUB_USERNAME = "narek941";
export const GITHUB_CONTRIBUTIONS_URL = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`;
/** A full year, so sparse activity is still visible. */
export const CONTRIBUTION_WEEKS = 53;
export const DAYS_PER_WEEK = 7;

export const CONTRIBUTION_LEVEL_CLASS_NAMES: Record<ContributionLevel, string> = {
  0: "bg-white/[0.05]",
  1: "bg-emerald-900/80",
  2: "bg-emerald-700/80",
  3: "bg-emerald-500/80",
  4: "bg-emerald-300",
};

/* Tech stack */

export const TECH_ICONS: readonly SimpleIcon[] = [
  siReact,
  siTypescript,
  siNextdotjs,
  siRedux,
  siReactquery,
  siExpo,
  siTailwindcss,
  siGraphql,
  siNodedotjs,
  siShopify,
  siVite,
  siDocker,
];
