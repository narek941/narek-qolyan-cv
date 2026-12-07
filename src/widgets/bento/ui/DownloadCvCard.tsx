"use client";

import { ArrowDown, FileDown } from "lucide-react";

import { useLanguage } from "@/features/language-switcher/LanguageContext";
import { useCvPdfExport } from "@/features/pdf-export";
import { cn } from "@/shared/lib/cn";
import { BENTO_SURFACE_CLASS_NAME } from "@/shared/ui/bento-card";

export const DownloadCvCard = () => {
  const { t } = useLanguage();
  const { exportCv, isExporting } = useCvPdfExport();

  return (
    <button
      type="button"
      onClick={() => void exportCv()}
      disabled={isExporting}
      aria-busy={isExporting}
      className={cn(
        BENTO_SURFACE_CLASS_NAME,
        "group relative flex h-[66px] items-center gap-3 overflow-hidden bg-gradient-to-r from-[#0e1014] via-[#0e1014] to-emerald-900/40 px-4 text-left hover:border-emerald-400/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 disabled:cursor-wait"
      )}
    >
      <FileDown className="h-7 w-7 shrink-0 text-white" aria-hidden />
      <span className="flex flex-col">
        <span className="text-[11px] leading-tight text-slate-400">{t("home.downloadCvHint")}</span>
        <span className="font-display text-lg font-medium leading-tight text-white">
          {isExporting ? t("home.preparingCv") : t("home.downloadCv")}
        </span>
      </span>
      <span className="ml-auto flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/90 text-black shadow-[0_0_24px_rgba(52,211,153,0.35)] transition-transform group-hover:scale-105">
        <ArrowDown className={cn("h-4 w-4", isExporting && "animate-bounce")} aria-hidden />
      </span>
    </button>
  );
};
