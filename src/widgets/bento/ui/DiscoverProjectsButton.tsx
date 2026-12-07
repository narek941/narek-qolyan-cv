"use client";

import { ArrowRight } from "lucide-react";

import { useLanguage } from "@/features/language-switcher/LanguageContext";
import { cn } from "@/shared/lib/cn";
import { useSmoothScroll } from "@/shared/lib/smooth-scroll";
import { BENTO_SURFACE_CLASS_NAME } from "@/shared/ui/bento-card";

export const DiscoverProjectsButton = () => {
  const { t } = useLanguage();
  const { scrollToId } = useSmoothScroll();

  return (
    <button
      type="button"
      onClick={() => scrollToId("projects")}
      className={cn(
        BENTO_SURFACE_CLASS_NAME,
        "group flex h-[66px] items-center justify-between px-5 text-sm font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60"
      )}
    >
      {t("home.discoverProjects")}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
    </button>
  );
};
