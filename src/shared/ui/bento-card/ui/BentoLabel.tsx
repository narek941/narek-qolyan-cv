import { cn } from "@/shared/lib/cn";

import type { BentoLabelProps } from "../types";

/** Small pill shown in a card's corner, e.g. "Location". */
export const BentoLabel = ({ icon: Icon, children, className }: BentoLabelProps) => (
  <span
    className={cn(
      "inline-flex w-fit items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs text-slate-200 backdrop-blur",
      className
    )}
  >
    <Icon className="h-3.5 w-3.5 text-slate-400" aria-hidden />
    {children}
  </span>
);
