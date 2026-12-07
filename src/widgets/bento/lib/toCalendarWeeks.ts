import { CONTRIBUTION_WEEKS, DAYS_PER_WEEK } from "../const";
import type { ContributionDay } from "../types";

const emptyDay = (key: string): ContributionDay => ({ date: key, count: 0, level: 0 });

export const EMPTY_CONTRIBUTION_DAYS: ContributionDay[] = Array.from(
  { length: CONTRIBUTION_WEEKS * DAYS_PER_WEEK },
  (_, index) => emptyDay(`empty-${index}`)
);

/**
 * Keep the last N calendar weeks (Sunday → Saturday columns, like GitHub),
 * padding the first column so each row is one weekday.
 */
export const toCalendarWeeks = (days: ContributionDay[], today: string) => {
  const past = days.filter((day) => day.date <= today);
  if (past.length === 0) return EMPTY_CONTRIBUTION_DAYS;

  const lastWeekday = new Date(`${past[past.length - 1].date}T00:00:00Z`).getUTCDay();
  const visibleCount = (CONTRIBUTION_WEEKS - 1) * DAYS_PER_WEEK + lastWeekday + 1;
  const visible = past.slice(-visibleCount);
  const padding = Array.from({ length: visibleCount - visible.length }, (_, index) =>
    emptyDay(`pad-${index}`)
  );

  return [...padding, ...visible];
};
