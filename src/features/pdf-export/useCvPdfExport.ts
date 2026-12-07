"use client";

import { useCallback, useState } from "react";

import { exportCvPdf } from "./PDFExport";

/** Download the CV PDF with an in-progress flag for the triggering button. */
export const useCvPdfExport = () => {
  const [isExporting, setIsExporting] = useState(false);

  const exportCv = useCallback(async () => {
    setIsExporting(true);
    try {
      await exportCvPdf();
    } catch (error) {
      console.error("CV PDF export failed", error);
    } finally {
      setIsExporting(false);
    }
  }, []);

  return { exportCv, isExporting };
};
