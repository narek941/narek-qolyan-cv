import type { LucideIcon } from "lucide-react";
import type { HTMLAttributes, ReactNode } from "react";

export interface BentoCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export interface BentoLabelProps {
  icon: LucideIcon;
  children: ReactNode;
  className?: string;
}
