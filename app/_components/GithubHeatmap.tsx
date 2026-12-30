"use client";

import { useState, useEffect } from "react";
import {
  GITHUB_USERNAME,
  ContributionDay,
  FALLBACK_DAYS,
  CONTRIBUTIONS_API_URL,
  type ContributionsResponse,
} from "../data/githubData";
import { DICTIONARY, type Lang } from "../data/i18n";
import Reveal from "./Reveal";
import { FOCUS_RING } from "./atoms";

// Server component: all the date math below runs once, at build time.
// Index = level: 0 / 1–2 / 3–5 / 6–9 / 10+
const LEVEL_STYLES = [
  "bg-off-white/9",
  "bg-melon/32",
  "bg-melon/56",
  "bg-melon/80",
  "bg-melon",
] as const;

const MONTH_LABEL_SPAN = 4;

// UTC everywhere, so the build machine's timezone can't shift the days.
// English months use en-US because en-GB writes "Sept".
const DATE_LOCALES: Record<Lang, { day: string; month: string }> = {
  en: { day: "en-GB", month: "en-US" },
  it: { day: "it-IT", month: "it-IT" },
};

function getDateFormats(lang: Lang) {
  const locales = DATE_LOCALES[lang];
  return {
    day: new Intl.DateTimeFormat(locales.day, {
      day: "numeric",
      month: "short",
      timeZone: "UTC",
    }),
    fullDate: new Intl.DateTimeFormat(locales.day, {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }),
    month: new Intl.DateTimeFormat(locales.month, {
      month: "short",
      timeZone: "UTC",
    }),
  };
}

function getLevel(count: number) {
  if (count === 0) return 0;
  if (count < 3) return 1;
  if (count < 6) return 2;
  if (count < 10) return 3;
  return 4;
}

const VISIBLE_WEEKS = 17;

function getVisibleDays(allDays: ContributionDay[]) {
  const totalWeeks = Math.ceil(allDays.length / 7);
  const firstDay = (totalWeeks - VISIBLE_WEEKS) * 7;
  return allDays.slice(firstDay).map((day) => ({
    count: day.count,
    date: new Date(day.date),
  }));
}

// One label per month, on the first week that starts in it. The first column
// gets a label only if it's the month's first week (like GitHub).
// The span is clamped so the last label doesn't create extra grid columns.
function getMonthLabels(
  monthFormat: Intl.DateTimeFormat,
  days: { count: number; date: Date }[],
  weeks: number,
) {
  const labels: { column: number; span: number; text: string }[] = [];
  let lastMonth = days[0].date.getUTCMonth();
  if (days[0].date.getUTCDate() <= 7) {
    labels.push({
      column: 1,
      span: MONTH_LABEL_SPAN,
      text: monthFormat.format(days[0].date),
    });
  }
  for (let week = 1; week < weeks; week++) {
    const date = days[week * 7].date;
    if (date.getUTCMonth() === lastMonth) continue;
    lastMonth = date.getUTCMonth();
    labels.push({
      column: week + 1,
      span: Math.min(MONTH_LABEL_SPAN, weeks - week),
      text: monthFormat.format(date),
    });
  }
  return labels;
}

// Pop-in column by column (prototype --c / --r): each week waits 32ms, each day 14ms more.
function getCellDelay(index: number) {
  const column = Math.floor(index / 7);
  const row = index % 7;
  return { transitionDelay: `${400 + column * 32 + row * 14}ms` };
}

interface GithubHeatmapProps {
  lang: Lang;
}

export default function GithubHeatmap({ lang }: GithubHeatmapProps) {
  const dictionary = DICTIONARY[lang];
  const [allDays, setAllDays] = useState(FALLBACK_DAYS);

  useEffect(() => {
    const controller = new AbortController();

    fetch(CONTRIBUTIONS_API_URL, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Contributions API error");
        return response.json();
      })
      .then((data: ContributionsResponse) => setAllDays(data.contributions))
      .catch(() => {
        // API down or request cancelled: keep the fallback days
      });

    return () => controller.abort();
  }, []);
  const days = getVisibleDays(allDays);
  const weeks = Math.ceil(days.length / 7);
  const total = days.reduce((sum, day) => sum + day.count, 0);
  const weekColumns = {
    gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))`,
  };

  const dateFormats = getDateFormats(lang);
  const monthLabels = getMonthLabels(dateFormats.month, days, weeks);
  const totalLabel = dictionary.count(total);

  return (
    // group: the cells pop in once Reveal marks it data-in-view
    <Reveal index={3} className="group w-[min(100%,540px)]">
      <aside
        aria-label={dictionary.githubActivity}
        className="rounded-[22px] border border-off-white/16 bg-off-white/6 px-4 pt-4.5 pb-4 font-mono shadow-[0_24px_60px_color-mix(in_srgb,var(--color-off-black)_40%,transparent)] backdrop-blur-[14px] backdrop-saturate-120 min-[481px]:px-6.5 min-[481px]:pt-6 min-[481px]:pb-5"
      >
        <div className="mb-5.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            className={`flex items-center gap-3 text-base leading-none font-medium hover:text-melon min-[481px]:text-[19px] ${FOCUS_RING}`}
          >
            <img
              src="/icons/icon_github.svg"
              alt=""
              aria-hidden="true"
              width={28}
              height={28}
              className="size-7"
            />
            {GITHUB_USERNAME}
          </a>
          <span className="text-[15px] text-soft">{totalLabel}</span>
        </div>

        <div
          aria-hidden="true"
          className="grid h-5 gap-x-0.75 text-xs text-muted min-[481px]:gap-x-1"
          style={weekColumns}
        >
          {monthLabels.map((label) => (
            <span
              key={label.column}
              className="whitespace-nowrap"
              style={{ gridColumn: `${label.column} / span ${label.span}` }}
            >
              {label.text}
            </span>
          ))}
        </div>

        {/* 7 rows = days of the week; grid-flow-col fills it one week (column) at a time */}
        <div
          role="img"
          aria-label={totalLabel}
          className="grid grid-flow-col grid-rows-7 gap-0.75 min-[481px]:gap-1"
          style={weekColumns}
        >
          {days.map((day, index) => (
            <span
              key={day.date.getTime()}
              title={dictionary.tip(
                day.count,
                dateFormats.day.format(day.date),
              )}
              style={getCellDelay(index)}
              className={`aspect-square scale-30 rounded-[3px] opacity-0 transition-[opacity,scale] duration-600 ease-[cubic-bezier(0.2,0.9,0.3,1.25)] group-data-[in-view=true]:scale-100 group-data-[in-view=true]:opacity-100 motion-reduce:transition-none ${LEVEL_STYLES[getLevel(day.count)]}`}
            />
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-2.5 text-xs text-muted">
          <span className="flex items-center gap-1">
            {dictionary.less}
            {LEVEL_STYLES.map((style) => (
              <span
                key={style}
                className={`size-[11px] rounded-[3px] ${style}`}
              />
            ))}
            {dictionary.more}
          </span>
          <span>
            {dictionary.asof(
              dateFormats.fullDate.format(days[days.length - 1].date),
            )}
          </span>
        </div>
      </aside>
    </Reveal>
  );
}
