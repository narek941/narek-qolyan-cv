"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BriefcaseBusiness, FolderGit2, Hand, LayoutGrid, type LucideIcon } from "lucide-react";
import { useState } from "react";

import { useLanguage } from "@/features/language-switcher/LanguageContext";
import { locales, localeNames } from "@/shared/i18n-messages/config";
import { cn } from "@/shared/lib/cn";
import { useActiveSection } from "@/shared/lib/hooks";

export const DOCK_SECTION_IDS = ["home", "about", "experience", "projects"] as const;

const DOCK_ITEMS: { id: (typeof DOCK_SECTION_IDS)[number]; labelKey: string; Icon: LucideIcon }[] = [
  { id: "home", labelKey: "home.navHome", Icon: Hand },
  { id: "about", labelKey: "home.navAbout", Icon: LayoutGrid },
  { id: "experience", labelKey: "home.navExperience", Icon: BriefcaseBusiness },
  { id: "projects", labelKey: "home.navProjects", Icon: FolderGit2 },
];

const Tooltip = ({ children }: { children: string }) => (
  <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-zinc-900 px-2 py-1 text-[11px] text-slate-200 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
    {children}
  </span>
);

/** Floating bottom navigation with an active-section indicator and language menu. */
export const Dock = () => {
  const { t, locale, setLocale } = useLanguage();
  const { activeSection, scrollToSection } = useActiveSection(DOCK_SECTION_IDS);
  const [languageOpen, setLanguageOpen] = useState(false);

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-5 z-50 flex justify-center px-4"
    >
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center gap-1 rounded-2xl border border-white/10 bg-black/70 p-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.5)] backdrop-blur-xl"
      >
        {DOCK_ITEMS.map(({ id, labelKey, Icon }) => {
          const active = activeSection === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => scrollToSection(id)}
              aria-label={t(labelKey)}
              aria-current={active ? "true" : undefined}
              className={cn(
                "group relative flex h-10 w-10 items-center justify-center rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60",
                active ? "text-white" : "text-slate-400 hover:bg-white/[0.06] hover:text-white"
              )}
            >
              <Icon className="h-[18px] w-[18px]" />
              {active && (
                <motion.span
                  layoutId="dock-active"
                  className="absolute bottom-1 h-1 w-1 rounded-full bg-white"
                />
              )}
              <Tooltip>{t(labelKey)}</Tooltip>
            </button>
          );
        })}

        <span className="mx-1 h-6 w-px bg-white/10" aria-hidden />

        <div className="relative">
          <button
            type="button"
            onClick={() => setLanguageOpen((open) => !open)}
            aria-label={t("nav.changeLanguage")}
            aria-expanded={languageOpen}
            className="group relative flex h-10 w-10 items-center justify-center rounded-xl font-mono text-[11px] font-medium uppercase text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60"
          >
            {locale}
            {!languageOpen && <Tooltip>{t("nav.changeLanguage")}</Tooltip>}
          </button>
          <AnimatePresence>
            {languageOpen && (
              <>
                <div className="fixed inset-0 -z-10" onClick={() => setLanguageOpen(false)} />
                <motion.ul
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                  className="absolute bottom-full right-0 mb-3 min-w-[140px] overflow-hidden rounded-xl border border-white/10 bg-zinc-900/95 p-1 backdrop-blur-xl"
                >
                  {locales.map((option) => (
                    <li key={option}>
                      <button
                        type="button"
                        onClick={() => {
                          setLocale(option);
                          setLanguageOpen(false);
                        }}
                        className={cn(
                          "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors",
                          option === locale
                            ? "bg-white/[0.08] text-white"
                            : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
                        )}
                      >
                        {localeNames[option]}
                        <span className="font-mono text-[10px] uppercase text-slate-500">{option}</span>
                      </button>
                    </li>
                  ))}
                </motion.ul>
              </>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </nav>
  );
};
