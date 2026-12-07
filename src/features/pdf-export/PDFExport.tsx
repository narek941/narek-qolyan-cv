"use client";

import { PDF_FILE_NAME } from "./const";
import type { ExportCvPdfOptions } from "./types";

let pendingExport: Promise<void> | null = null;

const downloadBlob = (blob: Blob, fileName: string) => {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  // Give the browser a moment to start the download before revoking.
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
};

const renderPdf = async ({ content, fontsBaseUrl }: ExportCvPdfOptions) => {
  // react-pdf is large; load it only when someone downloads the CV.
  const [{ pdf }, { CvDocument }, { registerPdfFonts }] = await Promise.all([
    import("@react-pdf/renderer"),
    import("./ui/CvDocument"),
    import("./lib/registerPdfFonts"),
  ]);

  registerPdfFonts(fontsBaseUrl);
  const blob = await pdf(<CvDocument content={content} />).toBlob();
  downloadBlob(blob, PDF_FILE_NAME);
};

/** Builds the text-based CV PDF and downloads it. Concurrent calls share one export. */
export const exportCvPdf = (options: ExportCvPdfOptions) => {
  pendingExport ??= renderPdf(options).finally(() => {
    pendingExport = null;
  });
  return pendingExport;
};
