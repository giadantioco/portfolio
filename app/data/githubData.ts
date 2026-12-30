// Static snapshot of github.com/giadantioco contributions, one number per day.
// To update: copy the daily counts from the GitHub profile graph, starting on
// SNAPSHOT_START, then move VISIBLE_FROM so it lands on a Sunday ~17 weeks before
// the last day, and set DATA_AS_OF to that last day (ISO date, formatted per language).

export interface ContributionDay {
  date: string;
  count: number;
}

export interface ContributionsResponse {
  contributions: ContributionDay[];
}

export const GITHUB_USERNAME = "giadantioco";
export const CONTRIBUTIONS_API_URL = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`;

// First day of CONTRIBUTIONS (ISO date, read as UTC).
export const SNAPSHOT_START = "2026-06-07";

export const CONTRIBUTIONS =
  "0,0,0,0,0,0,0,0,0,0,0,0,3,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,12,0,0,0,3,9,3,0,0,0,0,3,3,3,3,6,0,0,3,12,5,5,17,0,4,9,10,5,4,6,3,1,11,2,3,2,9,0,0,0,1,6,10,6,0,0,6,1,10,3,8,1,1,2,3,0,4,8,0,2,8,14,10,2,8,0,0,0,0,1,0,0,0,0,5,0,5,3,10,0,0,0,0,0"
    .split(",")
    .map(Number);

const DAY_IN_MS = 24 * 60 * 60 * 1000;

export const FALLBACK_DAYS: ContributionDay[] = CONTRIBUTIONS.map(
  (count, index) => ({
    date: new Date(Date.parse(SNAPSHOT_START) + index * DAY_IN_MS)
      .toISOString()
      .slice(0, 10),
    count,
  }),
);

// Index of the first day shown: 16 Aug 2026, a Sunday, so columns are full weeks.
export const VISIBLE_FROM = 70;

export const DATA_AS_OF = "2026-12-09";
