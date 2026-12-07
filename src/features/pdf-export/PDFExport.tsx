"use client";

import { PDF_EXPORT_OPTIONS, PDF_EXPORT_SELECTOR } from "./const";

let pendingExport: Promise<void> | null = null;

const renderPdf = async () => {
  const element = document.querySelector<HTMLElement>(PDF_EXPORT_SELECTOR);
  if (!element) {
    throw new Error("PDF export source is not mounted");
  }

  const html2pdf = (await import("html2pdf.js")).default;
  await html2pdf().set(PDF_EXPORT_OPTIONS).from(element).save();
};

/**
 * Renders the hidden `.pdf-export-content` résumé (see PDFExportContent)
 * to an A4 PDF and downloads it. Concurrent calls share one export.
 */
export const exportCvPdf = () => {
  pendingExport ??= renderPdf().finally(() => {
    pendingExport = null;
  });
  return pendingExport;
};
