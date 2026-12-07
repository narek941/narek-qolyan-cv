import type { DockTooltipProps } from "../types";

/** Visual hint only; the button carries the accessible name. */
export const DockTooltip = ({ children }: DockTooltipProps) => (
  <span
    aria-hidden
    className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-zinc-900 px-2 py-1 text-[11px] text-slate-200 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
  >
    {children}
  </span>
);
