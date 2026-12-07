"use client";

import { cvData } from "@/entities/cv/cv.const";
import { SOCIAL_LINKS, getExternalLinkProps, pickSocialLinks } from "@/entities/cv/socials.const";
import { useLanguage } from "@/features/language-switcher/LanguageContext";
import { useCvPdfExport } from "@/features/pdf-export";
import { useSmoothScroll } from "@/shared/lib/smooth-scroll";

import { FOOTER_SOCIAL_IDS, SOURCE_CODE_URL } from "./const";
import type { FooterColumn } from "./types";
import { FooterColumnList } from "./ui/FooterColumnList";

export const Footer = () => {
  const { t } = useLanguage();
  const { scrollToId } = useSmoothScroll();
  const { exportCv, isExporting } = useCvPdfExport();

  const columns: FooterColumn[] = [
    {
      title: t("home.footerMe"),
      items: [
        { label: t("home.navExperience"), onClick: () => scrollToId("experience") },
        { label: t("home.navProjects"), onClick: () => scrollToId("projects") },
        {
          label: isExporting ? t("home.preparingCv") : t("home.downloadCv"),
          onClick: () => void exportCv(),
          disabled: isExporting,
        },
      ],
    },
    {
      title: t("home.footerSite"),
      items: [{ label: t("home.sourceCode"), href: SOURCE_CODE_URL }],
    },
    {
      title: t("home.footerElsewhere"),
      items: [
        { label: t("cv.linkedin"), href: SOCIAL_LINKS.linkedin.href },
        { label: t("cv.medium"), href: SOCIAL_LINKS.medium.href },
      ],
    },
  ];

  return (
    <footer className="relative border-t border-white/[0.08] pb-32 pt-16">
      <div className="mx-auto grid max-w-[1104px] gap-12 px-6 md:grid-cols-2">
        <div className="flex flex-col justify-between gap-8">
          <div>
            <p className="font-display text-lg font-medium text-white">
              <span lang="hy">Նարեկ Քոլյան</span>
              <span aria-hidden className="mx-1 text-slate-500">•</span>
              Narek
            </p>
            <p className="mt-2 max-w-sm text-sm text-slate-400">{t("home.footerTagline")}</p>
          </div>
          <div>
            <ul className="flex gap-2">
              {pickSocialLinks(FOOTER_SOCIAL_IDS).map(({ id, labelKey, href, Icon, isExternal }) => (
                <li key={id}>
                  <a
                    href={href}
                    {...getExternalLinkProps(isExternal)}
                    aria-label={t(labelKey)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-slate-400">
              © {new Date().getFullYear()} {cvData.personalInfo.name}. {t("footer.rights")}.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-10">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <FooterColumnList key={column.title} column={column} />
            ))}
          </div>
          <p className="text-xs text-slate-400">{t("home.builtWith")}</p>
        </div>
      </div>
    </footer>
  );
};
