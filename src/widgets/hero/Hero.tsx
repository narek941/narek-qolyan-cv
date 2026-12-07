"use client";

import { motion } from "framer-motion";

import { getExternalLinkProps, pickSocialLinks } from "@/entities/cv/socials.const";
import { useLanguage } from "@/features/language-switcher/LanguageContext";
import { fadeUpOnMount } from "@/shared/lib/motion";
import { useSmoothScroll } from "@/shared/lib/smooth-scroll";
import { KEYCAP_LABEL_CLASS_NAME, KeycapButton, KeycapLink } from "@/shared/ui/keycap";

import { HERO_SOCIAL_IDS } from "./const";

export const Hero = () => {
  const { t } = useLanguage();
  const { scrollToId } = useSmoothScroll();

  return (
    <section id="home" className="relative flex min-h-[100svh] flex-col justify-center pb-28 pt-24">
      <motion.p
        {...fadeUpOnMount(0)}
        className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-slate-200"
      >
        <span aria-hidden className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        {t("home.available")}
      </motion.p>

      <motion.h1
        {...fadeUpOnMount(0.08)}
        className="mt-6 font-display text-[2.5rem] font-medium leading-[1.05] tracking-[-0.025em] text-white sm:text-5xl md:text-6xl"
      >
        {t("home.greeting")}
        <br />
        <span className="text-white/90">{t("home.role")}</span>
      </motion.h1>

      <motion.p
        {...fadeUpOnMount(0.16)}
        className="mt-6 max-w-xl text-[15px] leading-relaxed tracking-wide text-slate-400 sm:text-base"
      >
        {t("home.intro")}
      </motion.p>

      <motion.div {...fadeUpOnMount(0.24)} className="mt-12 flex flex-wrap items-center gap-3">
        {pickSocialLinks(HERO_SOCIAL_IDS).map(({ id, labelKey, href, Icon, isExternal }) => (
          <KeycapLink
            key={id}
            href={href}
            {...getExternalLinkProps(isExternal)}
            aria-label={t(labelKey)}
            title={t(labelKey)}
          >
            <Icon className="h-5 w-5" />
          </KeycapLink>
        ))}
        <KeycapButton onClick={() => scrollToId("about")} className={KEYCAP_LABEL_CLASS_NAME}>
          {t("home.explore")}
        </KeycapButton>
      </motion.div>
    </section>
  );
};
