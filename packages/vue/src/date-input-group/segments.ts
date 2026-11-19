import {
  CalendarDate,
  CalendarDateTime,
  Time,
  ZonedDateTime,
  getLocalTimeZone,
  today,
  toCalendarDate,
  type DateValue,
} from "@internationalized/date";
import { defaultLocale } from "../calendar-core/utils";
import { dateSegmentPlaceholder } from "./placeholders";
import {
  type DateFieldKind,
  type DateOrTimeValue,
  type DateSegment,
  type DateSegmentType,
  type Granularity,
  type HourCycle,
  type TimeValue,
} from "./types";

const EDITABLE = new Set<DateSegmentType>([
  "year",
  "month",
  "day",
  "hour",
  "minute",
  "second",
  "dayPeriod",
]);

function hasTime(granularity: Granularity, kind: DateFieldKind) {
  return kind === "time" || granularity === "hour" || granularity === "minute" || granularity === "second";
}

function hasDate(kind: DateFieldKind) {
  return kind === "date";
}

export function resolveHourCycle(locale: string, hourCycle?: HourCycle): HourCycle {
  if (hourCycle) return hourCycle;
  try {
    const resolved = new Intl.DateTimeFormat(locale, { hour: "numeric" }).resolvedOptions().hourCycle;
    if (resolved === "h11" || resolved === "h12") return 12;
  } catch {
    /* ignore */
  }
  return 24;
}

export function formatOptionsFor(
  kind: DateFieldKind,
  granularity: Granularity,
  hourCycle: HourCycle,
  shouldForceLeadingZeros: boolean,
  hideTimeZone: boolean,
  value: DateOrTimeValue | null,
): Intl.DateTimeFormatOptions {
  const numeric = shouldForceLeadingZeros ? "2-digit" : "numeric";
  const options: Intl.DateTimeFormatOptions = {};
  if (hasDate(kind)) {
    options.year = "numeric";
    options.month = shouldForceLeadingZeros ? "2-digit" : "numeric";
    options.day = numeric;
  }
  if (hasTime(granularity, kind)) {
    options.hour = shouldForceLeadingZeros ? "2-digit" : "numeric";
    options.hour12 = hourCycle === 12;
    if (granularity !== "hour") options.minute = "2-digit";
    if (granularity === "second") options.second = "2-digit";
  }
  if (!hideTimeZone && value instanceof ZonedDateTime) {
    options.timeZone = value.timeZone;
    options.timeZoneName = "short";
  }
  return options;
}

function toJsDate(value: DateOrTimeValue | null, placeholder: DateOrTimeValue | null): Date {
  const source = value ?? placeholder ?? today(getLocalTimeZone());
  if (source instanceof Time) {
    const now = today(getLocalTimeZone());
    return new Date(now.year, now.month - 1, now.day, source.hour, source.minute, source.second);
  }
  if ("hour" in source) {
    const zoned = source as CalendarDateTime | ZonedDateTime;
    if ("timeZone" in zoned) {
      return zoned.toDate();
    }
    return new Date(zoned.year, zoned.month - 1, zoned.day, zoned.hour, zoned.minute, zoned.second);
  }
  const date = toCalendarDate(source as DateValue);
  return new Date(date.year, date.month - 1, date.day);
}

function mapPartType(type: Intl.DateTimeFormatPartTypes): DateSegmentType | null {
  if (type === "year" || type === "month" || type === "day" || type === "hour" || type === "minute" || type === "second" || type === "literal" || type === "era" || type === "timeZoneName") {
    return type;
  }
  if (type === "dayPeriod") return "dayPeriod";
  return null;
}

export function getFieldValue(value: DateOrTimeValue, type: DateSegmentType, hourCycle: HourCycle): number | undefined {
  if (type === "literal" || type === "era" || type === "timeZoneName") return undefined;
  if (type === "year") return "year" in value ? value.year : undefined;
  if (type === "month") return "month" in value ? value.month : undefined;
  if (type === "day") return "day" in value ? value.day : undefined;
  if (type === "hour") {
    if (!("hour" in value)) return undefined;
    if (hourCycle === 12) {
      const hour = value.hour % 12;
      return hour === 0 ? 12 : hour;
    }
    return value.hour;
  }
  if (type === "minute") return "minute" in value ? value.minute : undefined;
  if (type === "second") return "second" in value ? value.second : undefined;
  if (type === "dayPeriod") return "hour" in value ? (value.hour >= 12 ? 1 : 0) : undefined;
  return undefined;
}

export function limitsFor(
  type: DateSegmentType,
  value: DateOrTimeValue | null,
  hourCycle: HourCycle,
): { minValue?: number; maxValue?: number } {
  if (type === "year") return { minValue: 1, maxValue: 9999 };
  if (type === "month") return { minValue: 1, maxValue: 12 };
  if (type === "day") {
    if (value && "year" in value && "month" in value) {
      const date = toCalendarDate(value as DateValue);
      return { minValue: 1, maxValue: date.calendar.getDaysInMonth(date) };
    }
    return { minValue: 1, maxValue: 31 };
  }
  if (type === "hour") return hourCycle === 12 ? { minValue: 1, maxValue: 12 } : { minValue: 0, maxValue: 23 };
  if (type === "minute" || type === "second") return { minValue: 0, maxValue: 59 };
  if (type === "dayPeriod") return { minValue: 0, maxValue: 1 };
  return {};
}

export function buildSegments(options: {
  kind: DateFieldKind;
  value: DateOrTimeValue | null;
  placeholderValue?: DateOrTimeValue | null;
  locale?: string;
  granularity: Granularity;
  hourCycle?: HourCycle;
  shouldForceLeadingZeros?: boolean;
  hideTimeZone?: boolean;
  draft?: Partial<Record<DateSegmentType, number | null>>;
}): DateSegment[] {
  const locale = options.locale || defaultLocale();
  const hourCycle = resolveHourCycle(locale, options.hourCycle);
  const format = formatOptionsFor(
    options.kind,
    options.granularity,
    hourCycle,
    options.shouldForceLeadingZeros ?? false,
    options.hideTimeZone ?? false,
    options.value ?? options.placeholderValue ?? null,
  );
  const jsDate = toJsDate(options.value, options.placeholderValue ?? null);
  let parts: Intl.DateTimeFormatPart[] = [];
  try {
    parts = new Intl.DateTimeFormat(locale, format).formatToParts(jsDate);
  } catch {
    parts = new Intl.DateTimeFormat("en-US", format).formatToParts(jsDate);
  }
  return parts
    .map((part) => {
      const type = mapPartType(part.type);
      if (!type) return null;
      const editable = EDITABLE.has(type);
      const limits = limitsFor(type, options.value, hourCycle);
      const draft = options.draft?.[type];
      const isPlaceholder =
        (options.value == null && (draft === undefined || draft === null)) || draft === null;
      let value = options.value ? getFieldValue(options.value, type, hourCycle) : undefined;
      if (draft !== undefined && draft !== null) value = draft;
      const placeholder = editable
        ? dateSegmentPlaceholder(type, part.value, locale)
        : undefined;
      let text = part.value;
      if (type === "dayPeriod") {
        text = part.value;
      } else if (editable && isPlaceholder) {
        text = placeholder ?? part.value;
      } else if (editable && value != null) {
        const pad = type === "year" ? 4 : type === "hour" && options.shouldForceLeadingZeros ? 2 : type === "minute" || type === "second" || (options.shouldForceLeadingZeros && (type === "month" || type === "day" || type === "hour")) ? 2 : 0;
        text = pad ? String(value).padStart(pad, "0") : String(value);
      }
      return {
        type,
        text,
        value,
        ...limits,
        isPlaceholder: editable ? isPlaceholder : false,
        isEditable: editable,
        placeholder,
      } satisfies DateSegment;
    })
    .filter((item): item is DateSegment => Boolean(item) && (item.type !== "literal" || item.text.length > 0));
}

export function emptyDraft(): Partial<Record<DateSegmentType, number | null>> {
  return {};
}

export function applySegment(
  current: DateOrTimeValue | null,
  placeholderValue: DateOrTimeValue | null,
  kind: DateFieldKind,
  type: DateSegmentType,
  nextValue: number | null,
  hourCycle: HourCycle,
  draft: Partial<Record<DateSegmentType, number | null>>,
): { value: DateOrTimeValue | null; draft: Partial<Record<DateSegmentType, number | null>> } {
  const nextDraft = { ...draft, [type]: nextValue };
  if (nextValue === null) {
    return { value: null, draft: nextDraft };
  }
  const base = current ?? placeholderValue ?? defaultBase(kind);
  const updated = setField(base, type, nextValue, hourCycle, nextDraft);
  const required = requiredTypes(kind, updated);
  const complete = required.every((field) => {
    const val = nextDraft[field];
    if (val === null) return false;
    if (val !== undefined) return true;
    return current != null || (placeholderValue != null && fieldFilledFrom(base, field));
  });
  // After an edit, all editable required fields must have an explicit or inherited value.
  const hasPlaceholder = required.some((field) => nextDraft[field] === null);
  if (hasPlaceholder) return { value: null, draft: nextDraft };
  if (!current && required.some((field) => nextDraft[field] === undefined && !fieldFilledFrom(base, field))) {
    return { value: complete ? updated : null, draft: nextDraft };
  }
  return { value: updated, draft: nextDraft };
}

function fieldFilledFrom(value: DateOrTimeValue, type: DateSegmentType) {
  return getFieldValue(value, type, 24) != null;
}

function requiredTypes(kind: DateFieldKind, value: DateOrTimeValue): DateSegmentType[] {
  if (kind === "time") {
    const types: DateSegmentType[] = ["hour", "minute"];
    if ("second" in value && !(value instanceof Time && value.second === 0)) {
      /* optional */
    }
    return types;
  }
  const types: DateSegmentType[] = ["year", "month", "day"];
  if ("hour" in value) types.push("hour", "minute");
  return types;
}

function defaultBase(kind: DateFieldKind): DateOrTimeValue {
  if (kind === "time") return new Time(0, 0);
  return today(getLocalTimeZone());
}

function setField(
  value: DateOrTimeValue,
  type: DateSegmentType,
  nextValue: number,
  hourCycle: HourCycle,
  draft: Partial<Record<DateSegmentType, number | null>>,
): DateOrTimeValue {
  if (type === "dayPeriod") {
    if (!("hour" in value)) return value;
    const isPM = nextValue === 1;
    const hour = value.hour % 12;
    return value.set({ hour: isPM ? hour + 12 : hour });
  }
  if (type === "hour") {
    if (!("hour" in value)) {
      const time = new Time(to24Hour(nextValue, hourCycle, draft, value), 0);
      return kindFrom(value, time);
    }
    return value.set({ hour: to24Hour(nextValue, hourCycle, draft, value) });
  }
  if (type === "minute" || type === "second" || type === "year" || type === "month" || type === "day") {
    if (type in (value as object) || "year" in value || "hour" in value) {
      try {
        return (value as { set: (f: Record<string, number>) => DateOrTimeValue }).set({ [type]: nextValue });
      } catch {
        if (type === "day" && "month" in value && "year" in value) {
          const date = toCalendarDate(value as DateValue);
          const max = date.calendar.getDaysInMonth(date);
          return (value as { set: (f: Record<string, number>) => DateOrTimeValue }).set({ day: Math.min(nextValue, max) });
        }
      }
    }
  }
  return value;
}

function to24Hour(
  displayed: number,
  hourCycle: HourCycle,
  draft: Partial<Record<DateSegmentType, number | null>>,
  value: DateOrTimeValue,
): number {
  if (hourCycle !== 12) return displayed;
  const period =
    draft.dayPeriod ??
    ("hour" in value ? (value.hour >= 12 ? 1 : 0) : 0);
  if (displayed === 12) return period === 1 ? 12 : 0;
  return period === 1 ? displayed + 12 : displayed;
}

function kindFrom(_value: DateOrTimeValue, time: Time): DateOrTimeValue {
  return time;
}

export function incrementField(
  current: DateOrTimeValue | null,
  placeholderValue: DateOrTimeValue | null,
  kind: DateFieldKind,
  type: DateSegmentType,
  amount: number,
  hourCycle: HourCycle,
  draft: Partial<Record<DateSegmentType, number | null>>,
) {
  const base = current ?? placeholderValue ?? defaultBase(kind);
  if (type === "dayPeriod") {
    const currentPeriod = getFieldValue(base, "dayPeriod", hourCycle) ?? 0;
    return applySegment(current, placeholderValue, kind, type, currentPeriod ? 0 : 1, hourCycle, draft);
  }
  if (type === "literal" || type === "era" || type === "timeZoneName") {
    return { value: current, draft };
  }
  if ("cycle" in base && typeof base.cycle === "function" && type !== "hour") {
    try {
      const updated = (base as DateValue).cycle(type as never, amount);
      return { value: updated, draft: { ...draft, [type]: getFieldValue(updated as DateOrTimeValue, type, hourCycle) } };
    } catch {
      /* fall through */
    }
  }
  const limits = limitsFor(type, base, hourCycle);
  const currentVal = getFieldValue(base, type, hourCycle) ?? limits.minValue ?? 0;
  const min = limits.minValue ?? 0;
  const max = limits.maxValue ?? currentVal;
  let next = currentVal + amount;
  const span = max - min + 1;
  next = min + ((((next - min) % span) + span) % span);
  return applySegment(current ?? base, placeholderValue, kind, type, next, hourCycle, draft);
}

export function isoString(value: DateOrTimeValue | null): string {
  if (!value) return "";
  return value.toString();
}

export { CalendarDate, CalendarDateTime, Time, ZonedDateTime };
