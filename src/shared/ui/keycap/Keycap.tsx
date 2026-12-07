import { cn } from "@/shared/lib/cn";

import { KEYCAP_CLASS_NAME } from "./const";
import type { KeycapButtonProps, KeycapLinkProps } from "./types";

/** Tactile, keyboard-key style link used for socials and primary actions. */
export const KeycapLink = ({ className, children, ...props }: KeycapLinkProps) => (
  <a className={cn(KEYCAP_CLASS_NAME, className)} {...props}>
    {children}
  </a>
);

export const KeycapButton = ({ className, children, ...props }: KeycapButtonProps) => (
  <button type="button" className={cn(KEYCAP_CLASS_NAME, className)} {...props}>
    {children}
  </button>
);
