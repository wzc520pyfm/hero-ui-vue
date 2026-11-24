import { Time, toCalendarDate, toCalendarDateTime, type DateValue } from "@internationalized/date";
import type { TimeValue } from "../date-input-group/types";

/** Time portion exposed as `state.timeValue`. Date-only values have none. */
export function readTimeValue(value: DateValue | null | undefined): TimeValue | null {
  if (value && "hour" in value) return value as unknown as TimeValue;
  return null;
}

/** React Aria `getPlaceholderTime`: reuse a timed placeholder, otherwise midnight. */
export function placeholderTime(placeholderValue: DateValue | null | undefined): TimeValue {
  return readTimeValue(placeholderValue) ?? new Time();
}

/**
 * React Aria `commitValue`: a zoned time keeps its zone and adopts the date;
 * any other time becomes a `CalendarDateTime`.
 */
export function commitDateTime(date: DateValue, time: TimeValue): DateValue {
  if ("timeZone" in time) {
    const calendarDate = toCalendarDate(date);
    return time.set({
      era: calendarDate.era,
      year: calendarDate.year,
      month: calendarDate.month,
      day: calendarDate.day,
    });
  }
  return toCalendarDateTime(date, time);
}
