import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

export interface KeycapLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
}

export interface KeycapButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}
