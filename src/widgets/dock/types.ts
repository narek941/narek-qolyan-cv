import type { LucideIcon } from "lucide-react";

import type { DOCK_SECTION_IDS } from "./const";

export type DockSectionId = (typeof DOCK_SECTION_IDS)[number];

export interface DockItem {
  id: DockSectionId;
  labelKey: string;
  Icon: LucideIcon;
}

export interface DockTooltipProps {
  children: string;
}
