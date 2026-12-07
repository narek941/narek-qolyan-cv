"use client";

import { motion } from "framer-motion";
import { ArrowRight, FolderGit2 } from "lucide-react";
import { useState } from "react";

import { useLanguage } from "@/features/language-switcher/LanguageContext";
import { cn } from "@/shared/lib/cn";
import { revealOnScroll } from "@/shared/lib/motion";
import { KEYCAP_LABEL_CLASS_NAME, KeycapButton } from "@/shared/ui/keycap";
import { SECTION_ACTION_CLASS_NAME, SectionHeader } from "@/shared/ui/section-header";

import { INITIAL_VISIBLE_PROJECTS, PROJECT_CARDS } from "./const";
import { ProjectCard } from "./ui/ProjectCard";

export const ProjectsShowcase = () => {
  const { t } = useLanguage();
  const [showAll, setShowAll] = useState(false);
  const visibleCards = showAll ? PROJECT_CARDS : PROJECT_CARDS.slice(0, INITIAL_VISIBLE_PROJECTS);
  const hasHiddenCards = PROJECT_CARDS.length > INITIAL_VISIBLE_PROJECTS;

  return (
    <section id="projects" className="scroll-mt-8 py-24 sm:py-32">
      <motion.div {...revealOnScroll()}>
        <SectionHeader
          icon={FolderGit2}
          label={t("home.projectsLabel")}
          title={t("home.projectsTitle")}
          description={t("projects.subtitle")}
          action={
            hasHiddenCards && (
              <button
                type="button"
                onClick={() => setShowAll((value) => !value)}
                aria-expanded={showAll}
                className={SECTION_ACTION_CLASS_NAME}
              >
                {showAll ? t("home.showFewer") : t("home.viewAll")}
                <ArrowRight
                  aria-hidden
                  className={cn(
                    "h-4 w-4 transition-transform",
                    showAll ? "-rotate-90" : "group-hover:translate-x-0.5"
                  )}
                />
              </button>
            )
          }
        />
      </motion.div>

      <div className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2">
        {visibleCards.map(({ entry, project }) => (
          <ProjectCard key={project.id} entry={entry} project={project} />
        ))}
      </div>

      {!showAll && hasHiddenCards && (
        <div className="mt-14 flex justify-center">
          <KeycapButton onClick={() => setShowAll(true)} className={KEYCAP_LABEL_CLASS_NAME}>
            {t("home.viewAll")} ({PROJECT_CARDS.length})
          </KeycapButton>
        </div>
      )}
    </section>
  );
};
