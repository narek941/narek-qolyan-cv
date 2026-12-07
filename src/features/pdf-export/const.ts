import type { cvData } from "@/entities/cv/cv.const";

export const PDF_FILE_NAME = "Narek_Kolyan_CV.pdf";

/**
 * Noto Sans merged with Noto Sans Armenian (see public/fonts/README.md): one font
 * covers EN/RU/HY, so lines never break at a font-fallback boundary. Fonts are
 * embedded, so the text stays selectable and ATS-readable.
 */
export const PDF_FONT_FAMILY = "Noto Sans CV";

export const PDF_FONT_FILES = {
  regular: "NotoSansCV-Regular.ttf",
  bold: "NotoSansCV-Bold.ttf",
} as const;

export const PDF_FONTS_BASE_URL = "/fonts";

export const PDF_COLORS = {
  text: "#1f2328",
  muted: "#57606a",
  accent: "#0f766e",
  rule: "#d0d7de",
} as const;

/** Most relevant projects, in the order they appear on the CV. */
export const PDF_PROJECT_IDS = [
  "mobile-health-device-app",
  "mobile-ecommerce-solution",
  "ai-social-media-generator",
  "rv-rental-platform",
  "git-cli-tool",
] as const;

export const PDF_SKILL_GROUPS: readonly { key: keyof typeof cvData.skills; labelKey: string }[] = [
  { key: "frontend", labelKey: "skills.frontend" },
  { key: "mobile", labelKey: "skills.mobile" },
  { key: "backend", labelKey: "skills.backend" },
  { key: "ecommerce", labelKey: "skills.ecommerce" },
  { key: "tools", labelKey: "skills.tools" },
];

export const PDF_LANGUAGE_ROWS = [
  { nameKey: "home.langArmenian", levelKey: "cv.languages.armenian" },
  { nameKey: "home.langRussian", levelKey: "cv.languages.russian" },
  { nameKey: "home.langEnglish", levelKey: "cv.languages.english" },
] as const;
