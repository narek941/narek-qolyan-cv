export type FooterLinkItem =
  | { label: string; href: string; onClick?: never; disabled?: never }
  | { label: string; onClick: () => void; href?: never; disabled?: boolean };

export interface FooterColumn {
  title: string;
  items: FooterLinkItem[];
}

export interface FooterColumnListProps {
  column: FooterColumn;
}
