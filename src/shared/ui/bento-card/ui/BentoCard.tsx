import { cn } from "@/shared/lib/cn";

import { BENTO_SURFACE_CLASS_NAME } from "../const";
import type { BentoCardProps } from "../types";

export const BentoCard = ({ className, children, ...props }: BentoCardProps) => (
  <div className={cn("relative overflow-hidden", BENTO_SURFACE_CLASS_NAME, className)} {...props}>
    {children}
  </div>
);
