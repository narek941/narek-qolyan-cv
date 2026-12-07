"use client";

import { Github, Linkedin, Mail } from "lucide-react";

import { cvData } from "@/entities/cv/cv.const";
import { exportCvPdf } from "@/features/pdf-export/PDFExport";
import { useLanguage } from "@/features/language-switcher/LanguageContext";
import { useSmoothScroll } from "@/shared/lib/smooth-scroll";
import { MediumIcon } from "@/shared/ui/tech-icons/MediumIcon";

const SOURCE_URL = "https://github.com/narek941/narek-qolyan-cv";

const linkClass = "text-sm text-slate-400 transition-colors hover:text-white";

export const Footer = () => {
  const { t } = useLanguage();
  const { scrollToId } = useSmoothScroll();
  const { personalInfo } = cvData;

  const socials = [
    { label: "GitHub", href: personalInfo.github, Icon: Github },
    { label: "LinkedIn", href: personalInfo.linkedin, Icon: Linkedin },
    { label: "Medium", href: personalInfo.medium, Icon: MediumIcon },
    { label: t("home.email"), href: `mailto:${personalInfo.email}`, Icon: Mail },
  ];

  const columns = [
    {
      title: t("home.footerMe"),
      items: [
        { label: t("home.navExperience"), onClick: () => scrollToId("experience") },
        { label: t("home.navProjects"), onClick: () => scrollToId("projects") },
        { label: t("home.downloadCv"), onClick: () => void exportCvPdf() },
      ],
    },
    {
      title: t("home.footerSite"),
      items: [{ label: t("home.sourceCode"), href: SOURCE_URL }],
    },
    {
      title: t("home.footerElsewhere"),
      items: [
        { label: "LinkedIn", href: personalInfo.linkedin },
        { label: "Medium", href: personalInfo.medium },
      ],
    },
  ];

  return (
    <footer className="relative border-t border-white/[0.08] pb-32 pt-16">
      <div className="mx-auto grid max-w-[1104px] gap-12 px-6 md:grid-cols-2">
        <div className="flex flex-col justify-between gap-8">
          <div>
            <p className="font-display text-lg font-medium text-white">
              Նարեկ Քոլյան <span className="mx-1 text-slate-500">•</span> Narek
            </p>
            <p className="mt-2 max-w-sm text-sm text-slate-400">{t("home.footerTagline")}</p>
          </div>
          <div>
            <ul className="flex gap-2">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-slate-500">
              © {new Date().getFullYear()} {personalInfo.name}. {t("footer.rights")}.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-10">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <p className="text-sm font-medium text-white">{column.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {column.items.map((item) => (
                    <li key={item.label}>
                      {"href" in item ? (
                        <a href={item.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                          {item.label}
                        </a>
                      ) : (
                        <button type="button" onClick={item.onClick} className={linkClass}>
                          {item.label}
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-500">{t("home.builtWith")}</p>
        </div>
      </div>
    </footer>
  );
};
