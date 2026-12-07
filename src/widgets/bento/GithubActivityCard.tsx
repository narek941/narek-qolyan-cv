"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";

import { cvData } from "@/entities/cv/cv.const";
import { useLanguage } from "@/features/language-switcher/LanguageContext";
import { cn } from "@/shared/lib/cn";
import { BentoCard, BentoLabel } from "@/shared/ui/bento-card";

const GITHUB_USERNAME = "narek941";
const WEEKS_SHOWN = 22;
const DAYS_SHOWN = WEEKS_SHOWN * 7;

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionsResponse {
  total: { lastYear?: number };
  contributions: ContributionDay[];
}

const LEVEL_CLASS: Record<ContributionDay["level"], string> = {
  0: "bg-white/[0.05]",
  1: "bg-emerald-900/80",
  2: "bg-emerald-700/80",
  3: "bg-emerald-500/80",
  4: "bg-emerald-300",
};

const EMPTY_DAYS: ContributionDay[] = Array.from({ length: DAYS_SHOWN }, (_, index) => ({
  date: `empty-${index}`,
  count: 0,
  level: 0,
}));

export const GithubActivityCard = ({ className }: { className?: string }) => {
  const { t } = useLanguage();
  const [days, setDays] = useState<ContributionDay[]>(EMPTY_DAYS);
  const [total, setTotal] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`, {
      signal: controller.signal,
    })
      .then((response) => (response.ok ? response.json() : Promise.reject(response.status)))
      .then((data: ContributionsResponse) => {
        const today = new Date().toISOString().slice(0, 10);
        const past = data.contributions.filter((day) => day.date <= today);
        setDays(past.slice(-DAYS_SHOWN));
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
            {t("home.contributions").replace("{count}", total.toLocaleString())}
          </p>
        )}
      </div>

      <div
        className="grid flex-1 grid-flow-col grid-rows-7 gap-[3px] sm:gap-1"
        aria-hidden
      >
        {days.map((day) => (
          <span
            key={day.date}
            title={day.count ? `${day.count} · ${day.date}` : undefined}
            className={cn("aspect-square w-full rounded-[3px]", LEVEL_CLASS[day.level])}
          />
        ))}
      </div>

      <a
        href={cvData.personalInfo.github}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex w-fit items-center gap-1 text-xs text-slate-400 transition-colors hover:text-emerald-300"
      >
        {t("home.githubFallback")}
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>
    </BentoCard>
  );
};
