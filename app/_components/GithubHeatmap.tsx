import {
  CONTRIBUTIONS,
  DATA_AS_OF,
  GITHUB_USERNAME,
  SNAPSHOT_START,
  VISIBLE_FROM,
} from "../data/githubData";
import Reveal from "./Reveal";

// Server component: all the date math below runs once, at build time.

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-melon focus-visible:rounded-md";

// Index = level: 0 / 1–2 / 3–5 / 6–9 / 10+
const LEVEL_STYLES = [
  "bg-off-white/9",
  "bg-melon/32",
  "bg-melon/56",
  "bg-melon/80",
  "bg-melon",
] as const;

const DAY_IN_MS = 24 * 60 * 60 * 1000;
const MONTH_LABEL_SPAN = 4;

// UTC everywhere, so the build machine's timezone can't shift the days.
// en-US for months because en-GB writes "Sept".
const DAY_FORMAT = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});
const MONTH_FORMAT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  timeZone: "UTC",
});

function getLevel(count: number) {
  if (count === 0) return 0;
  if (count < 3) return 1;
  if (count < 6) return 2;
  if (count < 10) return 3;
  return 4;
}

function formatCount(count: number) {
  return `${count} contribution${count === 1 ? "" : "s"}`;
}

const startTime = Date.parse(SNAPSHOT_START);
const days = CONTRIBUTIONS.slice(VISIBLE_FROM).map((count, index) => ({
  count,
  date: new Date(startTime + (VISIBLE_FROM + index) * DAY_IN_MS),
}));
const weeks = Math.ceil(days.length / 7);
const total = days.reduce((sum, day) => sum + day.count, 0);
const totalLabel = `${total} contributions · last 4 months`;

// One label per month, on the first week that starts in it. The first column
// gets a label only if it's the month's first week (like GitHub).
// The span is clamped so the last label doesn't create extra grid columns.
function getMonthLabels() {
  const labels: { column: number; span: number; text: string }[] = [];
  let lastMonth = days[0].date.getUTCMonth();
  if (days[0].date.getUTCDate() <= 7) {
    labels.push({ column: 1, span: MONTH_LABEL_SPAN, text: MONTH_FORMAT.format(days[0].date) });
  }
  for (let week = 1; week < weeks; week++) {
    const date = days[week * 7].date;
    if (date.getUTCMonth() === lastMonth) continue;
    lastMonth = date.getUTCMonth();
    labels.push({
      column: week + 1,
      span: Math.min(MONTH_LABEL_SPAN, weeks - week),
      text: MONTH_FORMAT.format(date),
    });
  }
  return labels;
}

const monthLabels = getMonthLabels();

// Column count is only known from the data, so it's an inline style.
const weekColumns = { gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` };

// Pop-in column by column (prototype --c / --r): each week waits 32ms, each day 14ms more.
function getCellDelay(index: number) {
  const column = Math.floor(index / 7);
  const row = index % 7;
  return { transitionDelay: `${400 + column * 32 + row * 14}ms` };
}

export default function GithubHeatmap() {
  return (
    // group: the cells pop in once Reveal marks it data-in-view
    <Reveal index={3} className="group w-[min(100%,540px)]">
      <aside
        aria-label="GitHub activity"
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
              title={`${formatCount(day.count)} · ${DAY_FORMAT.format(day.date)}`}
              style={getCellDelay(index)}
              className={`aspect-square scale-30 rounded-[3px] opacity-0 transition-[opacity,scale] duration-600 ease-[cubic-bezier(0.2,0.9,0.3,1.25)] group-data-[in-view=true]:scale-100 group-data-[in-view=true]:opacity-100 motion-reduce:transition-none ${LEVEL_STYLES[getLevel(day.count)]}`}
            />
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-2.5 text-xs text-muted">
          <span className="flex items-center gap-1">
            Less
            {LEVEL_STYLES.map((style) => (
              <span key={style} className={`size-[11px] rounded-[3px] ${style}`} />
            ))}
            More
          </span>
          <span>Data as of {DATA_AS_OF}</span>
        </div>
      </aside>
    </Reveal>
  );
}
