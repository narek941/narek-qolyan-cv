import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/shared/lib/cn";

const KEYCAP_CLASS =
  "keycap group inline-flex h-12 min-w-12 items-center justify-center gap-2 rounded-xl px-3.5 text-white/80 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60";

type KeycapLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
};

/** Tactile, keyboard-key style link used for socials and primary actions. */
export const KeycapLink = ({ className, children, ...props }: KeycapLinkProps) => (
  <a className={cn(KEYCAP_CLASS, className)} {...props}>
    {children}
  </a>
);

type KeycapButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
};

export const KeycapButton = ({ className, children, ...props }: KeycapButtonProps) => (
  <button type="button" className={cn(KEYCAP_CLASS, className)} {...props}>
    {children}
  </button>
);
