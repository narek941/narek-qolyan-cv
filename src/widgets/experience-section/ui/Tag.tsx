import type { TagProps } from "../types";

export const Tag = ({ children }: TagProps) => (
  <li className="rounded-md bg-white/[0.05] px-2 py-0.5 font-mono text-[11px] text-slate-400">
    {children}
  </li>
);
