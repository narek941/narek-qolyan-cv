import type { LucideIcon } from "lucide-react";

import type { Project } from "@/entities/project/projects.types";

import type { ShowcaseEntry } from "./showcase.const";

export interface ProjectCardData {
  entry: ShowcaseEntry;
  project: Project;
}

export type ProjectCardProps = ProjectCardData;

export interface ProjectPreviewProps {
  entry: ShowcaseEntry;
}

export interface ProjectLink {
  href: string;
  label: string;
  Icon: LucideIcon;
}
