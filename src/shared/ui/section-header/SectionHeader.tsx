import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface SectionHeaderProps {
  icon: LucideIcon;
  label: string;
  title: string;
  description?: string;
  action?: ReactNode;
}

/** Pill label, large title and supporting copy, with an optional action on the right. */
export const SectionHeader = ({
  icon: Icon,
  label,
  title,
  description,
  action,
}: SectionHeaderProps) => (
  <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
    <div className="max-w-xl">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
        <Icon className="h-3.5 w-3.5" aria-hidden />
        {label}
      </span>
      <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight text-white sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-6 text-[15px] leading-relaxed text-slate-400">{description}</p>
      )}
    </div>
    {action && <div className="shrink-0 sm:mt-[4.5rem]">{action}</div>}
  </div>
);
