import {
  CalendarDate,
  endOfMonth,
  getDayOfWeek,
  getLocalTimeZone,
  getWeeksInMonth,
  isToday as isIntlToday,
  startOfMonth,
  startOfWeek,
  toCalendarDate,
  type DateValue,
  type DayOfWeek,
} from "@internationalized/date";

export type { DateValue, DayOfWeek };
export type DateRangeValue = { start: DateValue; end: DateValue };
export type VisibleDuration = { months?: number; weeks?: number; days?: number };
export type PageBehavior = "visible" | "single";
export type SelectionAlignment = "start" | "center" | "end";
export type CalendarSelectionMode = "single" | "multiple";

export const DEFAULT_MIN = new CalendarDate(1900, 1, 1);
export const DEFAULT_MAX = new CalendarDate(2099, 12, 31);

export function defaultLocale() {
  if (typeof navigator !== "undefined" && navigator.language) return navigator.language;
  return "en-US";
}

export function asCalendarDate(value: DateValue): CalendarDate {
  return toCalendarDate(value);
}

export function startOfUnit(
  date: CalendarDate,
  duration: VisibleDuration,
  locale: string,
  firstDayOfWeek?: DayOfWeek,
): CalendarDate {
  if (duration.days) return date;
  if (duration.weeks) return startOfWeek(date, locale, firstDayOfWeek);
  return startOfMonth(date);
}

export function addDuration(date: CalendarDate, duration: VisibleDuration, amount = 1): CalendarDate {
  if (duration.days) return date.add({ days: (duration.days || 1) * amount });
  if (duration.weeks) return date.add({ weeks: (duration.weeks || 1) * amount });
  return date.add({ months: (duration.months || 1) * amount });
}

export function unitStep(duration: VisibleDuration): VisibleDuration {
  if (duration.days) return { days: 1 };
  if (duration.weeks) return { weeks: 1 };
  return { months: 1 };
}

export function buildGrid(
  visibleStart: CalendarDate,
  duration: VisibleDuration,
  locale: string,
  firstDayOfWeek?: DayOfWeek,
  weeksInMonth?: number,
): CalendarDate[][] {
  if (duration.days) {
    const count = duration.days;
    const row: CalendarDate[] = [];
    let current = visibleStart;
    for (let i = 0; i < count; i += 1) {
      row.push(current);
      current = current.add({ days: 1 });
    }
    return [row];
  }
  if (duration.weeks) {
    const weeks: CalendarDate[][] = [];
    let weekStart = startOfWeek(visibleStart, locale, firstDayOfWeek);
    for (let w = 0; w < duration.weeks; w += 1) {
      const row: CalendarDate[] = [];
      let day = weekStart;
      for (let i = 0; i < 7; i += 1) {
        row.push(day);
        day = day.add({ days: 1 });
      }
      weeks.push(row);
      weekStart = weekStart.add({ weeks: 1 });
    }
    return weeks;
  }
  const month = startOfMonth(visibleStart);
  const first = startOfWeek(month, locale, firstDayOfWeek);
  const count = weeksInMonth ?? getWeeksInMonth(month, locale, firstDayOfWeek);
  const weeks: CalendarDate[][] = [];
  let day = first;
  for (let w = 0; w < count; w += 1) {
    const row: CalendarDate[] = [];
    for (let i = 0; i < 7; i += 1) {
      row.push(day);
      day = day.add({ days: 1 });
    }
    weeks.push(row);
  }
  return weeks;
}

export function weekdayLabels(
  visibleStart: CalendarDate,
  duration: VisibleDuration,
  locale: string,
  firstDayOfWeek?: DayOfWeek,
): string[] {
  const grid = buildGrid(visibleStart, duration.days ? duration : { weeks: 1 }, locale, firstDayOfWeek);
  const row = grid[0] ?? [];
  return row.map((date) =>
    new Intl.DateTimeFormat(locale, { weekday: "short" }).format(
      new Date(date.year, date.month - 1, date.day),
    ),
  );
}

export function formatMonthYear(
  date: CalendarDate,
  locale: string,
  format?: Intl.DateTimeFormatOptions,
) {
  return new Intl.DateTimeFormat(locale, format ?? { month: "long", year: "numeric" }).format(
    new Date(date.year, date.month - 1, date.day),
  );
}

export function formatDay(date: CalendarDate, locale: string) {
  return new Intl.DateTimeFormat(locale, { day: "numeric" }).format(
    new Date(date.year, date.month - 1, date.day),
  );
}

export function isTodayDate(date: CalendarDate) {
  return isIntlToday(date, getLocalTimeZone());
}

export function clampDate(date: CalendarDate, min: CalendarDate, max: CalendarDate) {
  if (date.compare(min) < 0) return min;
  if (date.compare(max) > 0) return max;
  return date;
}

export function isBetween(date: CalendarDate, start: CalendarDate, end: CalendarDate) {
  return date.compare(start) >= 0 && date.compare(end) <= 0;
}

export { endOfMonth, getDayOfWeek, startOfMonth, startOfWeek };
