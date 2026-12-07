"use client";

import { getExternalLinkProps, pickSocialLinks } from "@/entities/cv/socials.const";
import { useLanguage } from "@/features/language-switcher/LanguageContext";
import { cn } from "@/shared/lib/cn";
import { BENTO_SURFACE_CLASS_NAME } from "@/shared/ui/bento-card";

import { BENTO_SOCIAL_IDS } from "../const";

export const SocialTiles = () => {
  const { t } = useLanguage();

  return (
    <ul className="grid grid-cols-3 gap-4">
      {pickSocialLinks(BENTO_SOCIAL_IDS).map(({ id, labelKey, href, Icon, isExternal }) => (
        <li key={id}>
          <a
            href={href}
            {...getExternalLinkProps(isExternal)}
            aria-label={t(labelKey)}
            className={cn(
              BENTO_SURFACE_CLASS_NAME,
              "group flex h-[84px] items-center justify-center text-white/80 hover:-translate-y-0.5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60"
            )}
          >
            <Icon className="h-6 w-6 transition-transform group-hover:scale-110" />
          </a>
        </li>
      ))}
    </ul>
  );
};
