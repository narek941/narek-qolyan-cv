"use client";

import { Layers } from "lucide-react";

import { useLanguage } from "@/features/language-switcher/LanguageContext";
import { cn } from "@/shared/lib/cn";
import { BentoCard, BentoLabel } from "@/shared/ui/bento-card";
import { Marquee } from "@/shared/ui/marquee";

import { TECH_ICONS } from "../const";
import type { BentoTileProps } from "../types";

export const TechStackCard = ({ className }: BentoTileProps) => {
  const { t } = useLanguage();

  return (
    <BentoCard className={cn("flex flex-col justify-between gap-6 p-4 sm:p-5", className)}>
      <BentoLabel icon={Layers}>{t("home.techStack")}</BentoLabel>

      {/* Decorative; the same stack is listed as text in the Toolbox section. */}
      <div
        aria-hidden
        className="-mx-4 [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)] sm:-mx-5"
      >
        <Marquee duration="28s" repeat={3} applyMask={false} className="h-16">
          {TECH_ICONS.map((icon) => (
            <span
              key={icon.slug}
              title={icon.title}
              className="mx-3 flex h-14 w-14 items-center justify-center text-white/60 transition-colors hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="h-9 w-9" fill="currentColor">
                <path d={icon.path} />
              </svg>
            </span>
          ))}
        </Marquee>
      </div>

      <div>
        <p className="font-display text-base font-medium text-white">{t("home.techTitle")}</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">{t("home.techText")}</p>
      </div>
    </BentoCard>
  );
};
