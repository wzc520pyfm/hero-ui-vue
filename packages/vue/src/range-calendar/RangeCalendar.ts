import { rangeCalendarVariants } from "@heroui/styles";
import {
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
import type { DateRangeValue } from "../calendar-core/utils";
import { isBetween } from "../calendar-core/utils";
import { datePickerBindingKey } from "../date-picker/binding";

export type RangeCalendarValue = DateRangeValue | null;

const rangeSlots = rangeCalendarVariants();

const RangeCalendarRoot = defineComponent({
  name: "HeroRangeCalendar",
  inheritAttrs: false,
  props: {
    modelValue: { type: Object as PropType<RangeCalendarValue | undefined>, default: undefined },
    value: { type: Object as PropType<RangeCalendarValue | undefined>, default: undefined },
    defaultValue: { type: Object as PropType<RangeCalendarValue | undefined>, default: undefined },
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
    isDateUnavailable: {
      type: Function as PropType<(date: DateValue, anchorDate?: DateValue | null) => boolean>,
      default: undefined,
    },
    allowsNonContiguousRanges: { type: Boolean, default: false },
    isDisabled: { type: Boolean, default: false },
    isReadOnly: { type: Boolean, default: false },
    isInvalid: { type: Boolean, default: false },
  },
  emits: {
    "update:modelValue": (_value: RangeCalendarValue) => true,
    change: (_value: RangeCalendarValue) => true,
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
    const anchorDate = ref<DateValue | null>(null);
    let completingSelection = false;

    const valueState = useControllableValue<RangeCalendarValue>({
      modelValue: () =>
        props.modelValue !== undefined ? props.modelValue : picker ? picker.rangeValue.value : undefined,
      value: () => props.value,
      defaultValue: () => props.defaultValue,
      fallback: null,
      onChange: (value) => {
        emit("update:modelValue", value);
        emit("change", value);
        if (picker) {
          picker.setRangeValue(value);
          if (completingSelection) {
            picker.closeOnComplete();
          }
        }
      },
    });

    const initialFromValue = valueState.current.value
      ? asCalendarDate(valueState.current.value.start)
      : null;
    const initialFocus =
      (props.focusedValue ? asCalendarDate(props.focusedValue) : null) ||
      (props.defaultFocusedValue ? asCalendarDate(props.defaultFocusedValue) : null) ||
      initialFromValue ||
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

    function setFocusedDate(date: ReturnType<typeof asCalendarDate>) {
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

    function startOfOrClamp(date: ReturnType<typeof asCalendarDate>) {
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

    function rangeHasUnavailable(start: DateValue, end: DateValue) {
      let current = asCalendarDate(start);
      const last = asCalendarDate(end);
      while (current.compare(last) <= 0) {
        if (props.isDateUnavailable?.(current, anchorDate.value)) return true;
        current = current.add({ days: 1 });
      }
      return false;
    }

    function selectDate(date: ReturnType<typeof asCalendarDate>) {
      if (isReadOnly.value || isDisabled.value) return;
      if (props.isDateUnavailable?.(date, anchorDate.value)) return;
      if (date.compare(bounds.value.min) < 0 || date.compare(bounds.value.max) > 0) return;

      const current = valueState.current.value;
      const complete = current && asCalendarDate(current.start).compare(asCalendarDate(current.end)) !== 0;
      if (!anchorDate.value || (complete && current)) {
        anchorDate.value = date;
        valueState.set({ start: date, end: date });
        return;
      }
      let start = asCalendarDate(anchorDate.value);
      let end = date;
      if (end.compare(start) < 0) {
        const swap = start;
        start = end;
        end = swap;
      }
      if (!props.allowsNonContiguousRanges && rangeHasUnavailable(start, end)) return;
      completingSelection = true;
      try {
        valueState.set({ start, end });
      } finally {
        completingSelection = false;
      }
      anchorDate.value = null;
    }

    function onKeydown(event: KeyboardEvent) {
      if (yearPickerState.current.value) return;
      const date = focusedDate.value;
      let next: ReturnType<typeof asCalendarDate> | null = null;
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

    const startDate = computed(() =>
      valueState.current.value ? asCalendarDate(valueState.current.value.start) : null,
    );
    const endDate = computed(() =>
      valueState.current.value ? asCalendarDate(valueState.current.value.end) : null,
    );

    const ctx: CalendarViewContext = {
      kind: "range-calendar",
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
      isDateUnavailable: (date) => !!(props.isDateUnavailable?.(date, anchorDate.value) || picker?.isDateUnavailable?.(date)),
      isDateDisabled: (date) =>
        date.compare(bounds.value.min) < 0 || date.compare(bounds.value.max) > 0,
      isSelected: (date) => {
        if (!startDate.value || !endDate.value) return false;
        return isBetween(date, startDate.value, endDate.value);
      },
      isSelectionStart: (date) => !!startDate.value && date.compare(startDate.value) === 0,
      isSelectionEnd: (date) => !!endDate.value && date.compare(endDate.value) === 0,
      isInRange: (date) => {
        if (!startDate.value || !endDate.value) return false;
        return isBetween(date, startDate.value, endDate.value);
      },
      selectDate,
      pageStep: computed(() =>
        props.pageBehavior === "single" ? unitStep(duration.value) : duration.value,
      ),
      moveBy,
      isYearPickerOpen: computed(() => yearPickerState.current.value),
      setYearPickerOpen: (open) => yearPickerState.set(open),
      slots: computed(() => rangeSlots),
      slotPrefix: "range-calendar",
    };
    provide(calendarViewContextKey, ctx);

    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: normalizeClass([
            rangeSlots.base({ class: normalizeClass(attrs.class) }),
            props.visibleDuration?.weeks != null ? "range-calendar--week-view" : undefined,
            props.visibleDuration?.days != null ? "range-calendar--day-view" : undefined,
          ]),
          "data-slot": "range-calendar",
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

export const RangeCalendar = Object.assign(RangeCalendarRoot, {
  Root: RangeCalendarRoot,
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
  RangeCalendarRoot,
  CalendarHeader as RangeCalendarHeader,
  CalendarHeading as RangeCalendarHeading,
  CalendarNavButton as RangeCalendarNavButton,
  CalendarGrid as RangeCalendarGrid,
  CalendarGridHeader as RangeCalendarGridHeader,
  CalendarGridBody as RangeCalendarGridBody,
  CalendarHeaderCell as RangeCalendarHeaderCell,
  CalendarCell as RangeCalendarCell,
  CalendarCellIndicator as RangeCalendarCellIndicator,
  CalendarYearPickerTrigger as RangeCalendarYearPickerTrigger,
  CalendarYearPickerTriggerHeading as RangeCalendarYearPickerTriggerHeading,
  CalendarYearPickerTriggerIndicator as RangeCalendarYearPickerTriggerIndicator,
  CalendarYearPickerGrid as RangeCalendarYearPickerGrid,
  CalendarYearPickerGridBody as RangeCalendarYearPickerGridBody,
  CalendarYearPickerCell as RangeCalendarYearPickerCell,
};
