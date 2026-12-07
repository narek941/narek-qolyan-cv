export interface BentoTileProps {
  className?: string;
}

export type LanguageRow = {
  nameKey: string;
  fill: number;
} & ({ levelKey: string; level?: never } | { level: string; levelKey?: never });

export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export interface ContributionDay {
  date: string;
  count: number;
  level: ContributionLevel;
}

export interface ContributionsResponse {
  total: { lastYear?: number };
  contributions: ContributionDay[];
}
