"use client";

import { useCallback, useState } from "react";

import { useLanguage } from "@/features/language-switcher/LanguageContext";

import { buildCvPdfContent } from "./lib/buildCvPdfContent";
import { exportCvPdf } from "./PDFExport";

/** Download the CV PDF in the current language, with an in-progress flag for the button. */
export const useCvPdfExport = () => {
  const { t, locale } = useLanguage();
  const [isExporting, setIsExporting] = useState(false);

  const exportCv = useCallback(async () => {
    setIsExporting(true);
    try {
      await exportCvPdf({ content: buildCvPdfContent(t, locale) });
    } catch (error) {
      console.error("CV PDF export failed", error);
    } finally {
      setIsExporting(false);
    }
  }, [t, locale]);

  return { exportCv, isExporting };
};
