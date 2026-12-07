export const PDF_EXPORT_SELECTOR = ".pdf-export-content";

export const PDF_EXPORT_OPTIONS = {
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
