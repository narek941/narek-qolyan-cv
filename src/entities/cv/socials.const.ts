import { Github, Linkedin, Mail } from "lucide-react";
import type { ComponentType } from "react";

import { MediumIcon } from "@/shared/ui/tech-icons";

import { cvData } from "./cv.const";

export type SocialLinkId = "github" | "linkedin" | "medium" | "email";

export interface SocialLink {
  id: SocialLinkId;
  /** i18n key for the accessible label. */
  labelKey: string;
  href: string;
  Icon: ComponentType<{ className?: string }>;
  /** Opens in a new tab (false for mailto:). */
  isExternal: boolean;
}

const { personalInfo } = cvData;

export const SOCIAL_LINKS: Record<SocialLinkId, SocialLink> = {
  github: {
    id: "github",
    labelKey: "cv.github",
    href: personalInfo.github,
    Icon: Github,
    isExternal: true,
  },
  linkedin: {
    id: "linkedin",
    labelKey: "cv.linkedin",
    href: personalInfo.linkedin,
    Icon: Linkedin,
    isExternal: true,
  },
  medium: {
    id: "medium",
    labelKey: "cv.medium",
    href: personalInfo.medium,
    Icon: MediumIcon,
    isExternal: true,
  },
  email: {
    id: "email",
    labelKey: "home.email",
    href: `mailto:${personalInfo.email}`,
    Icon: Mail,
    isExternal: false,
  },
};

export const pickSocialLinks = (ids: readonly SocialLinkId[]): SocialLink[] =>
  ids.map((id) => SOCIAL_LINKS[id]);

/** Spread onto an <a> so external links open safely in a new tab. */
export const getExternalLinkProps = (isExternal = true) =>
  isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {};
