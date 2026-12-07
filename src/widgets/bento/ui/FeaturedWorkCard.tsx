"use client";

import { Sparkles } from "lucide-react";

import { translateProjectDescription } from "@/entities/project/lib";
import { projects } from "@/entities/project/projects.const";
import { renderDevicePreview } from "@/entities/project/ui";
import { useLanguage } from "@/features/language-switcher/LanguageContext";
import { useSmoothScroll } from "@/shared/lib/smooth-scroll";
import { BentoCard, BentoLabel } from "@/shared/ui/bento-card";
import { Iphone } from "@/shared/ui/iphone-frame";

import { FEATURED_PROJECT_ID } from "../const";

const featuredProject = projects.find((project) => project.id === FEATURED_PROJECT_ID);

export const FeaturedWorkCard = () => {
  const { t } = useLanguage();
  const { scrollToId } = useSmoothScroll();

  if (!featuredProject) return null;

  const description = translateProjectDescription(t, featuredProject.id, featuredProject.description);

  return (
    <BentoCard className="group h-[236px]">
      <button
        type="button"
        onClick={() => scrollToId("projects")}
        aria-label={`${t("home.featured")}: ${featuredProject.name}`}
        className="absolute inset-0 z-20 rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60"
      />
      <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-emerald-500/20 blur-3xl" />
      <div className="pointer-events-none relative z-10 flex h-full max-w-[52%] flex-col p-4">
        <BentoLabel icon={Sparkles}>{t("home.featured")}</BentoLabel>
        <p className="mt-4 font-display text-base font-medium leading-snug text-white">
          {featuredProject.name}
        </p>
        <p className="mt-2 line-clamp-4 text-xs leading-relaxed text-slate-400">{description}</p>
      </div>
      {/* Decorative mock screen: inert keeps its buttons out of the tab order. */}
      <div
        aria-hidden
        inert
        className="pointer-events-none absolute -bottom-24 right-4 w-[42%] rotate-[4deg] transition-transform duration-500 group-hover:-translate-y-3 group-hover:rotate-[2deg]"
      >
        <Iphone>{renderDevicePreview("health")}</Iphone>
      </div>
    </BentoCard>
  );
};
