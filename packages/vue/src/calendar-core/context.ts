import type { ComputedRef, InjectionKey, Ref } from "vue";
import type { CalendarDate, DateValue, DayOfWeek } from "@internationalized/date";
import type { VisibleDuration } from "./utils";

export type CalendarViewContext = {
  kind: "calendar" | "range-calendar";
  locale: ComputedRef<string>;
  firstDayOfWeek: ComputedRef<DayOfWeek | undefined>;
  visibleStart: Ref<CalendarDate>;
  focusedDate: ComputedRef<CalendarDate>;
  setFocusedDate: (date: CalendarDate) => void;
  visibleDuration: ComputedRef<VisibleDuration>;
  weeksInMonth: ComputedRef<number | undefined>;
  minValue: ComputedRef<CalendarDate>;
  maxValue: ComputedRef<CalendarDate>;
  explicitMinValue: ComputedRef<DateValue | undefined>;
  explicitMaxValue: ComputedRef<DateValue | undefined>;
  isDisabled: ComputedRef<boolean>;
  isReadOnly: ComputedRef<boolean>;
  isInvalid: ComputedRef<boolean>;
  isDateUnavailable: (date: DateValue) => boolean;
  isDateDisabled: (date: CalendarDate) => boolean;
  isSelected: (date: CalendarDate) => boolean;
  isSelectionStart: (date: CalendarDate) => boolean;
  isSelectionEnd: (date: CalendarDate) => boolean;
  isInRange: (date: CalendarDate) => boolean;
  selectDate: (date: CalendarDate) => void;
  pageStep: ComputedRef<VisibleDuration>;
  moveBy: (duration: VisibleDuration, amount?: number) => void;
  isYearPickerOpen: ComputedRef<boolean>;
  setYearPickerOpen: (open: boolean) => void;
  slots: ComputedRef<{
    base: (opts?: { class?: string }) => string;
    cell: (opts?: { class?: string }) => string;
    cellIndicator: (opts?: { class?: string }) => string;
    grid: (opts?: { class?: string }) => string;
    gridBody: (opts?: { class?: string }) => string;
    gridHeader: (opts?: { class?: string }) => string;
    gridRow: (opts?: { class?: string }) => string;
    header: (opts?: { class?: string }) => string;
    headerCell: (opts?: { class?: string }) => string;
    heading: (opts?: { class?: string }) => string;
    navButton: (opts?: { class?: string }) => string;
    navButtonIcon: (opts?: { class?: string }) => string;
  }>;
  slotPrefix: string;
};

export const calendarViewContextKey: InjectionKey<CalendarViewContext> = Symbol(
  "hero-ui-vue.calendar-view",
);

export type YearPickerTriggerContext = {
  isOpen: ComputedRef<boolean>;
  monthYear: ComputedRef<string>;
  toggle: () => void;
};

export const yearPickerTriggerContextKey: InjectionKey<YearPickerTriggerContext> = Symbol(
  "hero-ui-vue.year-picker-trigger",
);
