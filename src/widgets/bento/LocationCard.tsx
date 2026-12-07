"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";

import { useLanguage } from "@/features/language-switcher/LanguageContext";
import { BentoCard, BentoLabel } from "@/shared/ui/bento-card";

/** d3 + world atlas load lazily, client only. */
const GlobeWireframe = dynamic(
  () => import("@/shared/ui/globe-wireframe/GlobeWireframe"),
  { ssr: false }
);

/** Yerevan as [-longitude, -latitude] so the globe faces it. */
const YEREVAN_ROTATION: [number, number] = [-44.51, -40.18];

const formatYerevanTime = () =>
  new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Yerevan",
  }).format(new Date());

export const LocationCard = ({ className }: { className?: string }) => {
  const { t } = useLanguage();
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    setTime(formatYerevanTime());
    const timer = window.setInterval(() => setTime(formatYerevanTime()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <BentoCard className={className}>
      <div className="absolute inset-0 flex items-center justify-center text-emerald-200/40">
        <GlobeWireframe
          className="aspect-square w-[150%] max-w-none shrink-0"
          initialRotation={YEREVAN_ROTATION}
          autoRotate={false}
          enableInteraction={false}
          strokeWidth={0.8}
          graticuleOpacity={0.08}
          scale={1.05}
        />
      </div>

      {/* Pin on Yerevan, the globe's centre */}
      <span className="pointer-events-none absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center">
        <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400/20 [animation-duration:2.4s] motion-reduce:hidden" />
        <span className="absolute h-10 w-10 rounded-full bg-emerald-400/25 blur-[2px]" />
        <span className="relative h-3 w-3 rounded-full border-2 border-[#0e1014] bg-emerald-400" />
      </span>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e1014] via-transparent to-[#0e1014]/40" />

      <div className="relative flex h-full flex-col justify-between p-4">
        <BentoLabel icon={MapPin} className="w-fit">{t("home.location")}</BentoLabel>
        <div className="flex items-end justify-between gap-2">
          <p className="font-display text-lg font-medium text-white">
            {t("cv.education.location")}
          </p>
          {time && (
            <p className="text-right text-xs text-slate-400">
              {t("home.localTime")}
              <span className="ml-1.5 font-mono text-slate-200">{time}</span>
            </p>
          )}
        </div>
      </div>
    </BentoCard>
  );
};
