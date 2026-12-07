import { getExternalLinkProps } from "@/entities/cv/socials.const";

import { FOOTER_LINK_CLASS_NAME } from "../const";
import type { FooterColumnListProps } from "../types";

export const FooterColumnList = ({ column }: FooterColumnListProps) => (
  <div>
    <h2 className="text-sm font-medium text-white">{column.title}</h2>
    <ul className="mt-4 space-y-2.5">
      {column.items.map((item) => (
        <li key={item.label}>
          {item.href ? (
            <a href={item.href} {...getExternalLinkProps()} className={FOOTER_LINK_CLASS_NAME}>
              {item.label}
            </a>
          ) : (
            <button
              type="button"
              onClick={item.onClick}
              disabled={item.disabled}
              className={FOOTER_LINK_CLASS_NAME}
            >
              {item.label}
            </button>
          )}
        </li>
      ))}
    </ul>
  </div>
);
