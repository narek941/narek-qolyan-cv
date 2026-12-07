import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export interface SectionHeaderProps {
  icon: LucideIcon;
  label: string;
  title: string;
  description?: string;
  action?: ReactNode;
}
