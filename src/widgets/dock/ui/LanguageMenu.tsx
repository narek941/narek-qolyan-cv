"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { useLanguage } from "@/features/language-switcher/LanguageContext";
import { localeNames, locales } from "@/shared/i18n-messages/config";
import { cn } from "@/shared/lib/cn";

import { DOCK_BUTTON_CLASS_NAME } from "../const";
import { DockTooltip } from "./DockTooltip";

export const LanguageMenu = () => {
  const { t, locale, setLocale } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close on outside click or Escape. A document listener is used because a
  // fixed overlay would be clipped by the dock's backdrop-filter.
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      toggleRef.current?.focus();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (option: (typeof locales)[number]) => {
    setLocale(option);
    setIsOpen(false);
    toggleRef.current?.focus();
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={t("nav.changeLanguage")}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className={cn(
          DOCK_BUTTON_CLASS_NAME,
          "font-mono text-[11px] font-medium uppercase text-slate-300 hover:bg-white/[0.06] hover:text-white"
        )}
      >
        {locale}
        {!isOpen && <DockTooltip>{t("nav.changeLanguage")}</DockTooltip>}
      </button>

      <AnimatePresence>
        {isOpen && (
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
                  lang={option}
                  onClick={() => handleSelect(option)}
                  aria-current={option === locale ? "true" : undefined}
                  className={cn(
                    "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60",
                    option === locale
                      ? "bg-white/[0.08] text-white"
                      : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                  )}
                >
                  {localeNames[option]}
                  <span aria-hidden className="font-mono text-[10px] uppercase text-slate-400">
                    {option}
                  </span>
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};
