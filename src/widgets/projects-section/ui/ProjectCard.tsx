"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ExternalLink, Github, Package } from "lucide-react";
import { useId, useState } from "react";

import { getExternalLinkProps } from "@/entities/cv/socials.const";
import { translateProjectDescription, translateProjectFeatures } from "@/entities/project/lib";
import { useLanguage } from "@/features/language-switcher/LanguageContext";
import { cn } from "@/shared/lib/cn";
import { revealOnScroll } from "@/shared/lib/motion";

import { PROJECT_TYPE_KEYS } from "../const";
import type { ProjectCardProps, ProjectLink } from "../types";
import { ProjectPreview } from "./ProjectPreview";

export const ProjectCard = ({ entry, project }: ProjectCardProps) => {
  const { t } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);
  const detailsId = useId();

  const description = translateProjectDescription(t, project.id, project.description);
  const features = translateProjectFeatures(t, project.id, project.features);

  const links: ProjectLink[] = [
    project.link && { href: project.link, label: t("projects.liveDemo"), Icon: ExternalLink },
    project.github && { href: project.github, label: t("projects.viewGithub"), Icon: Github },
    project.npm && { href: project.npm, label: t("projects.viewNpm"), Icon: Package },
  ].filter((link): link is ProjectLink => Boolean(link));

  return (
    <motion.article layout="position" {...revealOnScroll()} className="group/card flex flex-col">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0e1014] transition-colors duration-300 group-hover/card:border-white/20">
        <ProjectPreview entry={entry} />
      </div>

      <p className="mt-5 text-sm text-slate-300">
        {t(PROJECT_TYPE_KEYS[project.type])}
        <span aria-hidden className="mx-2 text-slate-500">•</span>
        <span className="text-slate-400">{t(`projects.status.${project.status}`)}</span>
      </p>
      <h3 className="mt-3 font-display text-lg font-medium leading-snug text-white">{project.name}</h3>
      <p className={cn("mt-2 text-sm leading-relaxed text-slate-400", !isExpanded && "line-clamp-2")}>
        {description}
      </p>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            id={detailsId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <h4 className="pt-4 text-xs font-medium uppercase tracking-wider text-slate-400">
              {t("projects.features")}
            </h4>
            <ul>
              {features.map((feature) => (
                <li key={feature} className="mt-2 flex gap-2.5 text-sm text-slate-300">
                  <span aria-hidden className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                  {feature}
                </li>
              ))}
            </ul>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {project.technologies.map((technology) => (
                <li
                  key={technology}
                  className="rounded-md bg-white/[0.05] px-2 py-0.5 font-mono text-[11px] text-slate-400"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
        <button
          type="button"
          onClick={() => setIsExpanded((value) => !value)}
          aria-expanded={isExpanded}
          aria-controls={detailsId}
          className="group inline-flex items-center gap-1 text-sm text-emerald-400 hover:text-emerald-300"
        >
          {isExpanded ? t("home.readLess") : t("home.readMore")}
          <ArrowRight
            aria-hidden
            className={cn(
              "h-3.5 w-3.5 transition-transform",
              isExpanded ? "-rotate-90" : "group-hover:translate-x-0.5"
            )}
          />
        </button>
        {links.map(({ href, label, Icon }) => (
          <a
            key={href}
            href={href}
            {...getExternalLinkProps()}
            className="inline-flex items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-white"
          >
            <Icon className="h-3.5 w-3.5" aria-hidden />
            {label}
          </a>
        ))}
      </div>
    </motion.article>
  );
};
