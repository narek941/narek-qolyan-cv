"use client";

import { Languages } from "lucide-react";

import { useLanguage } from "@/features/language-switcher/LanguageContext";
import { BentoCard, BentoLabel } from "@/shared/ui/bento-card";

import { LANGUAGE_ROWS } from "../const";

export const LanguagesCard = () => {
  const { t } = useLanguage();

  return (
    <BentoCard className="flex h-[132px] flex-col justify-between p-4">
      <BentoLabel icon={Languages}>{t("home.languagesTitle")}</BentoLabel>
      <ul className="space-y-1.5">
        {LANGUAGE_ROWS.map((row) => (
          <li key={row.nameKey} className="flex items-center gap-3 text-xs">
            <span className="w-24 shrink-0 text-slate-200">{t(row.nameKey)}</span>
            <span aria-hidden className="h-1 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
              <span
                className="block h-full rounded-full bg-emerald-400/80"
                style={{ width: `${row.fill * 100}%` }}
              />
            </span>
            <span className="w-14 shrink-0 text-right font-mono text-[11px] text-slate-400">
              {row.levelKey ? t(row.levelKey) : row.level}
            </span>
          </li>
        ))}
      </ul>
    </BentoCard>
  );
};
