import { Font } from "@react-pdf/renderer";

import { PDF_FONT_FAMILY, PDF_FONT_FILES, PDF_FONTS_BASE_URL } from "../const";

let registeredBaseUrl: string | null = null;

/** Registers the embedded fonts once per base URL (a path in Node, a URL in the browser). */
export const registerPdfFonts = (baseUrl: string = PDF_FONTS_BASE_URL) => {
  if (registeredBaseUrl === baseUrl) return;

  Font.register({
    family: PDF_FONT_FAMILY,
    fonts: [
      { src: `${baseUrl}/${PDF_FONT_FILES.regular}`, fontWeight: 400 },
      { src: `${baseUrl}/${PDF_FONT_FILES.bold}`, fontWeight: 700 },
    ],
  });

  // Never split words with hyphens: it hurts readability and ATS keyword matching.
  Font.registerHyphenationCallback((word) => [word]);
  registeredBaseUrl = baseUrl;
};
