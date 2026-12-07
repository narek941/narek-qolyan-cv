import type { LucideIcon } from "lucide-react";
import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/shared/lib/cn";

export const BentoCard = ({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement> & { children: ReactNode }) => (
  <div
    className={cn(
      "relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0e1014] transition-colors duration-300 hover:border-white/[0.14]",
      className
    )}
    {...props}
  >
    {children}
  </div>
);

/** Small pill shown in a card's corner, e.g. "Location". */
export const BentoLabel = ({
  icon: Icon,
  children,
  className,
}: {
  icon: LucideIcon;
  children: ReactNode;
  className?: string;
}) => (
  <span
    className={cn(
      "inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs text-slate-200 backdrop-blur",
      className
    )}
  >
    <Icon className="h-3.5 w-3.5 text-slate-400" aria-hidden />
    {children}
  </span>
);
