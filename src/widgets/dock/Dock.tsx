"use client";

import { motion } from "framer-motion";

import { useLanguage } from "@/features/language-switcher/LanguageContext";
import { cn } from "@/shared/lib/cn";
import { useActiveSection } from "@/shared/lib/hooks";
import { EASE_OUT } from "@/shared/lib/motion";

import { DOCK_BUTTON_CLASS_NAME, DOCK_ITEMS, DOCK_SECTION_IDS } from "./const";
import { DockTooltip } from "./ui/DockTooltip";
import { LanguageMenu } from "./ui/LanguageMenu";

/** Floating bottom navigation with an active-section indicator and language menu. */
export const Dock = () => {
  const { t } = useLanguage();
  const { activeSection, scrollToSection } = useActiveSection(DOCK_SECTION_IDS);

  return (
    // The nav spans the viewport width; only the pill takes pointer events.
    <nav
      aria-label="Primary"
      className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4"
    >
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5, ease: EASE_OUT }}
        className="pointer-events-auto flex items-center gap-1 rounded-2xl border border-white/10 bg-black/70 p-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.5)] backdrop-blur-xl"
      >
        {DOCK_ITEMS.map(({ id, labelKey, Icon }) => {
          const isActive = activeSection === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => scrollToSection(id)}
              aria-label={t(labelKey)}
              aria-current={isActive ? "location" : undefined}
              className={cn(
                DOCK_BUTTON_CLASS_NAME,
                isActive ? "text-white" : "text-slate-400 hover:bg-white/[0.06] hover:text-white"
              )}
            >
              <Icon className="h-[18px] w-[18px]" aria-hidden />
              {isActive && (
                <motion.span
                  layoutId="dock-active"
                  className="absolute bottom-1 h-1 w-1 rounded-full bg-white"
                />
              )}
              <DockTooltip>{t(labelKey)}</DockTooltip>
            </button>
          );
        })}

        <span aria-hidden className="mx-1 h-6 w-px bg-white/10" />

        <LanguageMenu />
      </motion.div>
    </nav>
  );
};
