import {
  CalendarDate,
  getLocalTimeZone,
  today,
  type DateValue,
  type DayOfWeek,
} from "@internationalized/date";
import {
  addDuration,
  asCalendarDate,
  clampDate,
  DEFAULT_MAX,
  DEFAULT_MIN,
  defaultLocale,
  startOfUnit,
  unitStep,
  type PageBehavior,
  type SelectionAlignment,
  type VisibleDuration,
} from "./utils";

export function resolveMinMax(min?: DateValue | null, max?: DateValue | null) {
  return {
    min: min ? asCalendarDate(min) : DEFAULT_MIN,
    max: max ? asCalendarDate(max) : DEFAULT_MAX,
  };
}

export function resolveDuration(duration?: VisibleDuration | null): VisibleDuration {
  if (!duration) return { months: 1 };
  if (duration.days || duration.weeks || duration.months) return duration;
  return { months: 1 };
}

export function alignVisibleStart(
  date: CalendarDate,
  duration: VisibleDuration,
  alignment: SelectionAlignment,
  locale: string,
  firstDayOfWeek?: DayOfWeek,
) {
  const months = duration.months ?? 0;
  const weeks = duration.weeks ?? 0;
  const days = duration.days ?? 0;
  let start = date;
  if (months > 1) {
    const shift = alignment === "end" ? months - 1 : alignment === "center" ? Math.floor((months - 1) / 2) : 0;
    start = date.subtract({ months: shift });
  } else if (weeks > 1) {
    const shift = alignment === "end" ? weeks - 1 : alignment === "center" ? Math.floor((weeks - 1) / 2) : 0;
    start = date.subtract({ weeks: shift });
  } else if (days > 1) {
    const shift = alignment === "end" ? days - 1 : alignment === "center" ? Math.floor((days - 1) / 2) : 0;
    start = date.subtract({ days: shift });
  }
  return startOfUnit(start, duration, locale, firstDayOfWeek);
}

export function isDateInVisible(
  date: CalendarDate,
  visibleStart: CalendarDate,
  duration: VisibleDuration,
) {
  const start = duration.months
    ? visibleStart.set({ day: 1 })
    : visibleStart;
  const end = addDuration(visibleStart, duration).subtract({ days: 1 });
  const endBound = duration.months
    ? addDuration(visibleStart, duration).subtract({ days: 1 })
    : end;
  // For month views include the full last month
  const last = duration.months
    ? asCalendarDate(visibleStart.add({ months: (duration.months || 1) - 1, days: 32 }).set({ day: 1 }).subtract({ days: 1 }))
    : endBound;
  const first = duration.months ? visibleStart.set({ day: 1 }) : start;
  return date.compare(first) >= 0 && date.compare(last) <= 0;
}

export function todayDate() {
  return today(getLocalTimeZone());
}

export { unitStep, addDuration, asCalendarDate, clampDate, startOfUnit, defaultLocale, DEFAULT_MIN, DEFAULT_MAX };
export type { PageBehavior, SelectionAlignment, VisibleDuration };
