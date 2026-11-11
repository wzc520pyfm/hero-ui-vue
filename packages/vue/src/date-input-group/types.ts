import type { CalendarDateTime, Time, ZonedDateTime, DateValue } from "@internationalized/date";

export type TimeValue = Time | CalendarDateTime | ZonedDateTime;
export type DateOrTimeValue = DateValue | TimeValue;

export type DateGranularity = "day" | "hour" | "minute" | "second";
export type TimeGranularity = "hour" | "minute" | "second";
export type Granularity = DateGranularity | TimeGranularity;
export type HourCycle = 12 | 24;
export type DateInputSlot = "start" | "end";
export type DateInputRole = "single" | "start" | "end";
export type DateInputGroupVariant = "primary" | "secondary";
export type DateFieldKind = "date" | "time";

export type DateSegmentType =
  | "year"
  | "month"
  | "day"
  | "hour"
  | "minute"
  | "second"
  | "dayPeriod"
  | "literal"
  | "era"
  | "timeZoneName";

export type DateSegment = {
  type: DateSegmentType;
  text: string;
  value?: number;
  minValue?: number;
  maxValue?: number;
  isPlaceholder?: boolean;
  isEditable?: boolean;
  placeholder?: string;
};

export const PLACEHOLDERS: Record<string, string> = {
  year: "yyyy",
  month: "mm",
  day: "dd",
  hour: "hh",
  minute: "mm",
  second: "ss",
  dayPeriod: "AM",
};
