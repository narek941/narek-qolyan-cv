"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

import { cvData } from "@/entities/cv/cv.const";
import { useLanguage } from "@/features/language-switcher/LanguageContext";
import { useSmoothScroll } from "@/shared/lib/smooth-scroll";
import { KeycapButton, KeycapLink } from "@/shared/ui/keycap";
import { MediumIcon } from "@/shared/ui/tech-icons/MediumIcon";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

export const Hero = () => {
  const { t } = useLanguage();
  const { scrollToId } = useSmoothScroll();
  const { personalInfo } = cvData;

  const socials = [
    { label: "GitHub", href: personalInfo.github, icon: <Github className="h-5 w-5" /> },
    { label: "LinkedIn", href: personalInfo.linkedin, icon: <Linkedin className="h-5 w-5" /> },
    { label: "Medium", href: personalInfo.medium, icon: <MediumIcon className="h-5 w-5" /> },
    { label: t("home.email"), href: `mailto:${personalInfo.email}`, icon: <Mail className="h-5 w-5" /> },
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-center pb-28 pt-24"
    >
      <motion.span
        {...fadeUp(0)}
        className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-slate-200"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        {t("home.available")}
      </motion.span>

      <motion.h1
        {...fadeUp(0.08)}
        className="mt-6 font-display text-[2.5rem] font-medium leading-[1.05] tracking-[-0.025em] text-white sm:text-5xl md:text-6xl"
      >
        {t("home.greeting")}
        <br />
        <span className="text-white/90">{t("home.role")}</span>
      </motion.h1>

      <motion.p
        {...fadeUp(0.16)}
        className="mt-6 max-w-xl text-[15px] leading-relaxed tracking-wide text-slate-400 sm:text-base"
      >
        {t("home.intro")}
      </motion.p>

      <motion.div {...fadeUp(0.24)} className="mt-12 flex flex-wrap items-center gap-3">
        {socials.map((social) => (
          <KeycapLink
            key={social.label}
            href={social.href}
            target={social.href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={social.label}
            title={social.label}
          >
            {social.icon}
          </KeycapLink>
        ))}
        <KeycapButton
          onClick={() => scrollToId("about")}
          className="px-5 font-mono text-[11px] font-medium uppercase italic tracking-[0.18em]"
        >
          {t("home.explore")}
        </KeycapButton>
      </motion.div>
    </section>
  );
};
