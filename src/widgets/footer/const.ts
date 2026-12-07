import type { SocialLinkId } from "@/entities/cv/socials.const";

export const SOURCE_CODE_URL = "https://github.com/narek941/narek-qolyan-cv";

export const FOOTER_SOCIAL_IDS: readonly SocialLinkId[] = ["github", "linkedin", "medium", "email"];

export const FOOTER_LINK_CLASS_NAME =
  "text-sm text-slate-400 transition-colors hover:text-white disabled:cursor-wait";
