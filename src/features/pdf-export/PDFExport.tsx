"use client";

/**
 * Renders the hidden `.pdf-export-content` résumé (see PDFExportContent)
 * to an A4 PDF and downloads it. PDFExportContent must be mounted on the page.
 */
export const exportCvPdf = async () => {
  const element = document.querySelector(".pdf-export-content") as HTMLElement | null;
  if (!element) return;

  const html2pdf = (await import("html2pdf.js")).default;

  const options = {
    margin: 0,
    filename: "Narek_Kolyan_CV.pdf",
    image: { type: "jpeg" as const, quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
      removeContainer: true,
      letterRendering: true,
      fontFamily: "Arial, sans-serif",
      scrollX: 0,
      scrollY: 0,
    },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" as const },
    pagebreak: { mode: "avoid-all" as const },
  };

  html2pdf().set(options).from(element).save();
};
