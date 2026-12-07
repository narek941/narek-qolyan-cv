"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ExternalLink, FolderGit2, Github, Package } from "lucide-react";
import { useState } from "react";

import { projects } from "@/entities/project/projects.const";
import type { Project } from "@/entities/project/projects.types";
import {
  translateProjectDescription,
  translateProjectFeatures,
} from "@/entities/project/lib";
import { useLanguage } from "@/features/language-switcher/LanguageContext";
import { cn } from "@/shared/lib/cn";
import { Iphone } from "@/shared/ui/iphone-frame";
import { SectionHeader } from "@/shared/ui/section-header";

import { renderDevicePreview } from "./renderDevicePreview";
import { SHOWCASE_ENTRIES, type ShowcaseEntry } from "./showcase.const";

const INITIAL_VISIBLE = 4;

const TYPE_KEYS: Record<Project["type"], string> = {
  web: "home.typeWeb",
  mobile: "home.typeMobile",
  cli: "home.typeCli",
  library: "home.typeLibrary",
};

/** One card per project: the first showcase entry wins. */
const CARDS = SHOWCASE_ENTRIES.reduce<{ entry: ShowcaseEntry; project: Project }[]>(
  (cards, entry) => {
    const project = projects.find((item) => item.id === entry.projectId);
    if (project && !cards.some((card) => card.project.id === project.id)) {
      cards.push({ entry, project });
    }
    return cards;
  },
  []
);

const ProjectPreview = ({ entry }: { entry: ShowcaseEntry }) => {
  if (entry.device === "iphone") {
    return (
      <div className="relative flex h-full items-start justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top,rgba(52,211,153,0.18),transparent_65%)]">
        <div className="mt-[7%] w-[34%] transition-transform duration-500 group-hover/card:-translate-y-2">
          <Iphone showHeader>{renderDevicePreview(entry.previewId)}</Iphone>
        </div>
      </div>
    );
  }

  const showChrome = entry.showBrowserChrome ?? true;
  return (
    <div className="flex h-full flex-col">
      {showChrome && (
        <div className="flex h-6 shrink-0 items-center gap-1.5 border-b border-white/[0.06] bg-[#13151b] px-3">
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="mx-auto font-mono text-[9px] text-white/30">{entry.addressBarText}</span>
        </div>
      )}
      <div className="relative min-h-0 flex-1 overflow-hidden">{renderDevicePreview(entry.previewId)}</div>
    </div>
  );
};

const ProjectCard = ({ entry, project }: { entry: ShowcaseEntry; project: Project }) => {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(false);

  const description = translateProjectDescription(t, project.id, project.description);
  const features = translateProjectFeatures(t, project.id, project.features);

  const links = [
    project.link && { href: project.link, label: t("projects.liveDemo"), Icon: ExternalLink },
    project.github && { href: project.github, label: t("projects.viewGithub"), Icon: Github },
    project.npm && { href: project.npm, label: t("projects.viewNpm"), Icon: Package },
  ].filter(Boolean) as { href: string; label: string; Icon: typeof Github }[];

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group/card flex flex-col"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0e1014] transition-colors duration-300 group-hover/card:border-white/20">
        <ProjectPreview entry={entry} />
      </div>

      <p className="mt-5 text-sm text-slate-300">
        {t(TYPE_KEYS[project.type])}
        <span className="mx-2 text-slate-600">•</span>
        <span className="text-slate-500">{t(`projects.status.${project.status}`)}</span>
      </p>
      <h3 className="mt-3 font-display text-lg font-medium leading-snug text-white">{project.name}</h3>
      <p className={cn("mt-2 text-sm leading-relaxed text-slate-400", !expanded && "line-clamp-2")}>
        {description}
      </p>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <li className="pt-4 text-xs font-medium uppercase tracking-wider text-slate-500">
              {t("projects.features")}
            </li>
            {features.map((feature) => (
              <li key={feature} className="mt-2 flex gap-2.5 text-sm text-slate-300">
                <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                {feature}
              </li>
            ))}
            <li className="mt-4 flex flex-wrap gap-1.5">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-md bg-white/[0.05] px-2 py-0.5 font-mono text-[11px] text-slate-400"
                >
                  {technology}
                </span>
              ))}
            </li>
          </motion.ul>
        )}
      </AnimatePresence>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          className="group inline-flex items-center gap-1 text-sm text-emerald-400 hover:text-emerald-300"
        >
          {expanded ? t("home.readLess") : t("home.readMore")}
          <ArrowRight
            className={cn(
              "h-3.5 w-3.5 transition-transform",
              expanded ? "-rotate-90" : "group-hover:translate-x-0.5"
            )}
          />
        </button>
        {links.map(({ href, label, Icon }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-white"
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </a>
        ))}
      </div>
    </motion.article>
  );
};

export const ProjectsShowcase = () => {
  const { t } = useLanguage();
  const [showAll, setShowAll] = useState(false);
  const visibleCards = showAll ? CARDS : CARDS.slice(0, INITIAL_VISIBLE);

  return (
    <section id="projects" className="scroll-mt-8 py-24 sm:py-32">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <SectionHeader
          icon={FolderGit2}
          label={t("home.projectsLabel")}
          title={t("home.projectsTitle")}
          description={t("projects.subtitle")}
          action={
            <button
              type="button"
              onClick={() => setShowAll((value) => !value)}
              aria-expanded={showAll}
              className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm text-white transition-colors hover:border-white/40 hover:bg-white/[0.04]"
            >
              {showAll ? t("home.showFewer") : t("home.viewAll")}
              <ArrowRight
                className={cn(
                  "h-4 w-4 transition-transform",
                  showAll ? "-rotate-90" : "group-hover:translate-x-0.5"
                )}
              />
            </button>
          }
        />
      </motion.div>

      <div className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2">
        {visibleCards.map(({ entry, project }) => (
          <ProjectCard key={project.id} entry={entry} project={project} />
        ))}
      </div>

      {!showAll && CARDS.length > INITIAL_VISIBLE && (
        <div className="mt-14 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="keycap inline-flex h-12 items-center gap-2 rounded-xl px-5 font-mono text-[11px] font-medium uppercase italic tracking-[0.18em] text-white/80 hover:text-white"
          >
            {t("home.viewAll")} ({CARDS.length})
          </button>
        </div>
      )}
    </section>
  );
};
