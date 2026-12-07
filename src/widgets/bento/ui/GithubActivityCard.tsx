"use client";

import { ArrowUpRight, Github } from "lucide-react";
import { useEffect, useState } from "react";

import { SOCIAL_LINKS, getExternalLinkProps } from "@/entities/cv/socials.const";
import { useLanguage } from "@/features/language-switcher/LanguageContext";
import { cn } from "@/shared/lib/cn";
import { BentoCard, BentoLabel } from "@/shared/ui/bento-card";

import {
  CONTRIBUTION_LEVEL_CLASS_NAMES,
  CONTRIBUTION_WEEKS,
  DAYS_PER_WEEK,
  GITHUB_CONTRIBUTIONS_URL,
} from "../const";
import { EMPTY_CONTRIBUTION_DAYS, toCalendarWeeks } from "../lib";
import type { BentoTileProps, ContributionDay, ContributionsResponse } from "../types";

export const GithubActivityCard = ({ className }: BentoTileProps) => {
  const { t, locale } = useLanguage();
  const [days, setDays] = useState<ContributionDay[]>(EMPTY_CONTRIBUTION_DAYS);
  const [total, setTotal] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(GITHUB_CONTRIBUTIONS_URL, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : Promise.reject(response.status)))
      .then((data: ContributionsResponse) => {
        const today = new Date().toISOString().slice(0, 10);
        setDays(toCalendarWeeks(data.contributions, today));
        setTotal(data.total.lastYear ?? null);
      })
      .catch(() => {
        // Keep the empty grid; the card still links to the profile.
      });

    return () => controller.abort();
  }, []);

  return (
    <BentoCard className={cn("flex flex-col gap-5 p-4 sm:p-5", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <BentoLabel icon={Github}>{t("home.githubActivity")}</BentoLabel>
        {total !== null && (
          <p className="text-xs text-slate-300">
            {t("home.contributions").replace("{count}", total.toLocaleString(locale))}
          </p>
        )}
      </div>

      <div
        aria-hidden
        className="grid min-w-0 flex-1 content-center gap-[2px] sm:gap-[3px]"
        style={{
          gridTemplateColumns: `repeat(${CONTRIBUTION_WEEKS}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${DAYS_PER_WEEK}, auto)`,
          gridAutoFlow: "column",
        }}
      >
        {days.map((day) => (
          <span
            key={day.date}
            title={day.count ? `${day.count} · ${day.date}` : undefined}
            className={cn("aspect-square w-full rounded-[2px]", CONTRIBUTION_LEVEL_CLASS_NAMES[day.level])}
          />
        ))}
      </div>

      <a
        href={SOCIAL_LINKS.github.href}
        {...getExternalLinkProps()}
        className="group inline-flex w-fit items-center gap-1 text-xs text-slate-400 transition-colors hover:text-emerald-300"
      >
        {t("home.githubFallback")}
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>
    </BentoCard>
  );
};
