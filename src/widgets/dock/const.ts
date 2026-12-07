import { BriefcaseBusiness, FolderGit2, Hand, LayoutGrid } from "lucide-react";

import type { DockItem } from "./types";

export const DOCK_SECTION_IDS = ["home", "about", "experience", "projects"] as const;

export const DOCK_ITEMS: readonly DockItem[] = [
  { id: "home", labelKey: "home.navHome", Icon: Hand },
  { id: "about", labelKey: "home.navAbout", Icon: LayoutGrid },
  { id: "experience", labelKey: "home.navExperience", Icon: BriefcaseBusiness },
  { id: "projects", labelKey: "home.navProjects", Icon: FolderGit2 },
];

export const DOCK_BUTTON_CLASS_NAME =
  "group relative flex h-10 w-10 items-center justify-center rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60";
