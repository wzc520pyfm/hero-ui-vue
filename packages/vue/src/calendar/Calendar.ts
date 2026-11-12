import { calendarVariants } from "@heroui/styles";
import {
  CalendarDate,
  startOfWeek,
  type DateValue,
  type DayOfWeek,
} from "@internationalized/date";
import { computed, defineComponent, h, inject, provide, ref, type PropType } from "vue";
import { useControllableValue } from "../field/use-controllable";
import { resolveLocale } from "../i18n";
import { normalizeClass, omitClass } from "../utils/class-name";
import {
  calendarViewContextKey,
  type CalendarViewContext,
} from "../calendar-core/context";
import {
  CalendarCell,
  CalendarCellIndicator,
  CalendarGrid,
  CalendarGridBody,
  CalendarGridHeader,
  CalendarHeader,
  CalendarHeaderCell,
  CalendarHeading,
  CalendarNavButton,
  CalendarYearPickerCell,
  CalendarYearPickerGrid,
  CalendarYearPickerGridBody,
  CalendarYearPickerTrigger,
  CalendarYearPickerTriggerHeading,
  CalendarYearPickerTriggerIndicator,
} from "../calendar-core/parts";
import {
  addDuration,
  alignVisibleStart,
  asCalendarDate,
  clampDate,
  isDateInVisible,
  resolveDuration,
  resolveMinMax,
  todayDate,
  unitStep,
  type PageBehavior,
  type SelectionAlignment,
  type VisibleDuration,
} from "../calendar-core/use-calendar-view";
import type { CalendarSelectionMode } from "../calendar-core/utils";
import { datePickerBindingKey } from "../date-picker/binding";

export type CalendarValue = DateValue | DateValue[] | null;

const calendarSlots = calendarVariants();

function asSingleDate(value: CalendarValue): CalendarDate | null {
  if (!value) return null;
  if (Array.isArray(value)) return value.length ? asCalendarDate(value[0]!) : null;
  return asCalendarDate(value);
}

function containsDate(value: CalendarValue, date: CalendarDate) {
  if (!value) return false;
  if (Array.isArray(value)) return value.some((item) => asCalendarDate(item).compare(date) === 0);
  return asCalendarDate(value).compare(date) === 0;
}

const CalendarRoot = defineComponent({
  name: "HeroCalendar",
  inheritAttrs: false,
  props: {
    modelValue: { type: [Object, Array] as PropType<CalendarValue | undefined>, default: undefined },
    value: { type: [Object, Array] as PropType<CalendarValue | undefined>, default: undefined },
    defaultValue: { type: [Object, Array] as PropType<CalendarValue | undefined>, default: undefined },
    selectionMode: { type: String as PropType<CalendarSelectionMode>, default: "single" },
    focusedValue: { type: Object as PropType<DateValue | undefined>, default: undefined },
    defaultFocusedValue: { type: Object as PropType<DateValue | undefined>, default: undefined },
    isYearPickerOpen: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    defaultYearPickerOpen: { type: Boolean, default: false },
    locale: { type: String, default: undefined },
    firstDayOfWeek: { type: String as PropType<DayOfWeek>, default: undefined },
    visibleDuration: { type: Object as PropType<VisibleDuration>, default: undefined },
    pageBehavior: { type: String as PropType<PageBehavior>, default: "visible" },
    selectionAlignment: { type: String as PropType<SelectionAlignment>, default: "center" },
    weeksInMonth: { type: Number, default: undefined },
    minValue: { type: Object as PropType<DateValue>, default: undefined },
    maxValue: { type: Object as PropType<DateValue>, default: undefined },
    isDateUnavailable: { type: Function as PropType<(date: DateValue) => boolean>, default: undefined },
    isDisabled: { type: Boolean, default: false },
    isReadOnly: { type: Boolean, default: false },
    isInvalid: { type: Boolean, default: false },
  },
  emits: {
    "update:modelValue": (_value: CalendarValue) => true,
    change: (_value: CalendarValue) => true,
    "update:focusedValue": (_value: DateValue) => true,
    "focus-change": (_value: DateValue) => true,
    "update:isYearPickerOpen": (_value: boolean) => true,
    "year-picker-open-change": (_value: boolean) => true,
  },
  setup(props, { attrs, emit, slots }) {
    const picker = inject(datePickerBindingKey, null);
    const locale = computed(() => resolveLocale(props.locale || picker?.locale.value));
    const duration = computed(() => resolveDuration(props.visibleDuration));
    const minValue = computed(() => props.minValue ?? picker?.minValue.value);
    const maxValue = computed(() => props.maxValue ?? picker?.maxValue.value);
    const bounds = computed(() => resolveMinMax(minValue.value, maxValue.value));
    const isDisabled = computed(() => props.isDisabled || (picker?.isDisabled.value ?? false));
    const isReadOnly = computed(() => props.isReadOnly || (picker?.isReadOnly.value ?? false));

    const valueState = useControllableValue<CalendarValue>({
      modelValue: () =>
        props.modelValue !== undefined ? props.modelValue : picker ? picker.dateValue.value : undefined,
      value: () => props.value,
      defaultValue: () => props.defaultValue,
      fallback: null,
      onChange: (value) => {
        emit("update:modelValue", value);
        emit("change", value);
        if (picker && props.selectionMode !== "multiple") {
          picker.setDateValue(asSingleDate(value));
          picker.closeOnComplete();
        }
      },
    });

    const initialFocus =
      (props.focusedValue ? asCalendarDate(props.focusedValue) : null) ||
      (props.defaultFocusedValue ? asCalendarDate(props.defaultFocusedValue) : null) ||
      asSingleDate(valueState.current.value) ||
      todayDate();

    const focusedState = useControllableValue<DateValue>({
      modelValue: () => props.focusedValue,
      value: () => undefined,
      defaultValue: () => props.defaultFocusedValue ?? initialFocus,
      fallback: initialFocus,
      onChange: (value) => {
        emit("update:focusedValue", value);
        emit("focus-change", value);
      },
    });

    const yearPickerState = useControllableValue<boolean>({
      modelValue: () => props.isYearPickerOpen,
      value: () => undefined,
      defaultValue: () => props.defaultYearPickerOpen,
      fallback: false,
      onChange: (value) => {
        emit("update:isYearPickerOpen", value);
        emit("year-picker-open-change", value);
      },
    });

    const focusedDate = computed(() => asCalendarDate(focusedState.current.value));
    const visibleStart = ref(
      alignVisibleStart(
        focusedDate.value,
        duration.value,
        props.selectionAlignment,
        locale.value,
        props.firstDayOfWeek,
      ),
    );

    function setFocusedDate(date: CalendarDate) {
      const next = clampDate(date, bounds.value.min, bounds.value.max);
      focusedState.set(next);
      if (!isDateInVisible(next, visibleStart.value, duration.value)) {
        visibleStart.value = alignVisibleStart(
          next,
          duration.value,
          props.selectionAlignment,
          locale.value,
          props.firstDayOfWeek,
        );
      }
    }

    function moveBy(step: VisibleDuration, amount = 1) {
      const nextStart = addDuration(visibleStart.value, step, amount);
      visibleStart.value = startOfOrClamp(nextStart);
      const moved = addDuration(focusedDate.value, step, amount);
      setFocusedDate(clampDate(moved, bounds.value.min, bounds.value.max));
    }

    function startOfOrClamp(date: CalendarDate) {
      const aligned = alignVisibleStart(
        date,
        duration.value,
        "start",
        locale.value,
        props.firstDayOfWeek,
      );
      const minStart = alignVisibleStart(
        bounds.value.min,
        duration.value,
        "start",
        locale.value,
        props.firstDayOfWeek,
      );
      const maxStart = alignVisibleStart(
        bounds.value.max,
        duration.value,
        "end",
        locale.value,
        props.firstDayOfWeek,
      );
      if (aligned.compare(minStart) < 0) return minStart;
      if (aligned.compare(maxStart) > 0) return maxStart;
      return aligned;
    }

    function selectDate(date: CalendarDate) {
      if (isReadOnly.value || isDisabled.value) return;
      if (props.isDateUnavailable?.(date)) return;
      if (date.compare(bounds.value.min) < 0 || date.compare(bounds.value.max) > 0) return;
      if (props.selectionMode === "multiple") {
        const current = Array.isArray(valueState.current.value)
          ? [...valueState.current.value]
          : valueState.current.value
            ? [valueState.current.value as DateValue]
            : [];
        const index = current.findIndex((item) => asCalendarDate(item).compare(date) === 0);
        if (index >= 0) current.splice(index, 1);
        else current.push(date);
        valueState.set(current);
        return;
      }
      valueState.set(date);
    }

    function onKeydown(event: KeyboardEvent) {
      if (yearPickerState.current.value) return;
      const date = focusedDate.value;
      let next: CalendarDate | null = null;
      if (event.key === "ArrowLeft") next = date.subtract({ days: 1 });
      else if (event.key === "ArrowRight") next = date.add({ days: 1 });
      else if (event.key === "ArrowUp") next = date.subtract({ weeks: 1 });
      else if (event.key === "ArrowDown") next = date.add({ weeks: 1 });
      else if (event.key === "Home") next = startOfWeek(date, locale.value, props.firstDayOfWeek);
      else if (event.key === "End")
        next = startOfWeek(date, locale.value, props.firstDayOfWeek).add({ days: 6 });
      else if (event.key === "PageUp")
        next = event.shiftKey ? date.subtract({ years: 1 }) : date.subtract({ months: 1 });
      else if (event.key === "PageDown")
        next = event.shiftKey ? date.add({ years: 1 }) : date.add({ months: 1 });
      else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectDate(date);
        return;
      } else return;
      event.preventDefault();
      setFocusedDate(next);
    }

    const ctx: CalendarViewContext = {
      kind: "calendar",
      locale,
      firstDayOfWeek: computed(() => props.firstDayOfWeek),
      visibleStart,
      focusedDate,
      setFocusedDate,
      visibleDuration: duration,
      weeksInMonth: computed(() => props.weeksInMonth),
      minValue: computed(() => bounds.value.min),
      maxValue: computed(() => bounds.value.max),
      explicitMinValue: computed(() => minValue.value),
      explicitMaxValue: computed(() => maxValue.value),
      isDisabled,
      isReadOnly,
      isInvalid: computed(() => props.isInvalid),
      isDateUnavailable: (date) => !!(props.isDateUnavailable?.(date) || picker?.isDateUnavailable?.(date)),
      isDateDisabled: (date) =>
        date.compare(bounds.value.min) < 0 || date.compare(bounds.value.max) > 0,
      isSelected: (date) => containsDate(valueState.current.value, date),
      isSelectionStart: () => false,
      isSelectionEnd: () => false,
      isInRange: () => false,
      selectDate,
      pageStep: computed(() =>
        props.pageBehavior === "single" ? unitStep(duration.value) : duration.value,
      ),
      moveBy,
      isYearPickerOpen: computed(() => yearPickerState.current.value),
      setYearPickerOpen: (open) => yearPickerState.set(open),
      slots: computed(() => calendarSlots),
      slotPrefix: "calendar",
    };
    provide(calendarViewContextKey, ctx);

    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: normalizeClass([
            calendarSlots.base({ class: normalizeClass(attrs.class) }),
            props.visibleDuration?.weeks != null ? "calendar--week-view" : undefined,
            props.visibleDuration?.days != null ? "calendar--day-view" : undefined,
          ]),
          "data-slot": "calendar",
          "data-disabled": isDisabled.value ? "true" : undefined,
          "data-invalid": props.isInvalid ? "true" : undefined,
          "data-readonly": isReadOnly.value ? "true" : undefined,
          "data-open": yearPickerState.current.value ? "true" : undefined,
          role: "application",
          onKeydown,
        },
        slots.default?.() ?? [
          h(CalendarHeader, () => [
            h(CalendarHeading),
            h(CalendarNavButton, { slot: "previous" }),
            h(CalendarNavButton, { slot: "next" }),
          ]),
          h(CalendarGrid, () => [h(CalendarGridHeader), h(CalendarGridBody)]),
        ],
      );
  },
});

export const Calendar = Object.assign(CalendarRoot, {
  Root: CalendarRoot,
  Header: CalendarHeader,
  Heading: CalendarHeading,
  NavButton: CalendarNavButton,
  Grid: CalendarGrid,
  GridHeader: CalendarGridHeader,
  GridBody: CalendarGridBody,
  HeaderCell: CalendarHeaderCell,
  Cell: CalendarCell,
  CellIndicator: CalendarCellIndicator,
  YearPickerTrigger: CalendarYearPickerTrigger,
  YearPickerTriggerHeading: CalendarYearPickerTriggerHeading,
  YearPickerTriggerIndicator: CalendarYearPickerTriggerIndicator,
  YearPickerGrid: CalendarYearPickerGrid,
  YearPickerGridBody: CalendarYearPickerGridBody,
  YearPickerCell: CalendarYearPickerCell,
});

export {
  CalendarRoot,
  CalendarHeader,
  CalendarHeading,
  CalendarNavButton,
  CalendarGrid,
  CalendarGridHeader,
  CalendarGridBody,
  CalendarHeaderCell,
  CalendarCell,
  CalendarCellIndicator,
  CalendarYearPickerTrigger,
  CalendarYearPickerTriggerHeading,
  CalendarYearPickerTriggerIndicator,
  CalendarYearPickerGrid,
  CalendarYearPickerGridBody,
  CalendarYearPickerCell,
};
