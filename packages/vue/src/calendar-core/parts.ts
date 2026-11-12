import {
  computed,
  defineComponent,
  h,
  inject,
  provide,
  useAttrs,
  type PropType,
  Fragment,
} from "vue";
import {
  BehaviorElement,
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
  usePress,
} from "@hero-ui-vue/behavior";
import { calendarYearPickerVariants } from "@heroui/styles";
import {
  CalendarDate,
  type DateValue,
} from "@internationalized/date";
import { ChevronLeftIcon, ChevronRightIcon } from "../icons";
import { normalizeClass, omitClass } from "../utils/class-name";
import {
  calendarViewContextKey,
  yearPickerTriggerContextKey,
  type YearPickerTriggerContext,
} from "./context";
import {
  addDuration,
  asCalendarDate,
  buildGrid,
  formatDay,
  formatMonthYear,
  isTodayDate,
  unitStep,
  weekdayLabels,
  type VisibleDuration,
} from "./utils";

const yearSlots = calendarYearPickerVariants();
const gridOffsetKey = Symbol("hero-ui-vue.calendar-grid-offset");

function useView() {
  const ctx = inject(calendarViewContextKey, null);
  if (!ctx) throw new Error("Calendar parts must be used within Calendar or RangeCalendar");
  return ctx;
}

function useGridStart() {
  const view = useView();
  const offset = inject(gridOffsetKey, computed(() => undefined as VisibleDuration | undefined));
  return computed(() => {
    const start = view.visibleStart.value;
    const value = offset.value;
    if (!value) return start;
    return start.add({
      months: value.months ?? 0,
      weeks: value.weeks ?? 0,
      days: value.days ?? 0,
    });
  });
}

function useNavDisabled(direction: { value: "previous" | "next" }) {
  const view = useView();
  return computed(() => {
    if (view.isDisabled.value) return true;
    const step = view.pageStep.value;
    if (direction.value === "previous") {
      const prevStart = addDuration(view.visibleStart.value, step, -1);
      const prevEnd = addDuration(prevStart, view.visibleDuration.value).subtract({ days: 1 });
      return prevEnd.compare(view.minValue.value) < 0;
    }
    const nextStart = addDuration(view.visibleStart.value, step, 1);
    return nextStart.compare(view.maxValue.value) > 0;
  });
}

export const CalendarHeader = defineComponent({
  name: "HeroCalendarHeader",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const view = useView();
    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: view.slots.value.header({ class: normalizeClass(attrs.class) }),
          "data-slot": `${view.slotPrefix}-header`,
        },
        slots.default?.(),
      );
  },
});

export const CalendarHeading = defineComponent({
  name: "HeroCalendarHeading",
  inheritAttrs: false,
  props: {
    offset: { type: Object as PropType<VisibleDuration>, default: undefined },
    format: { type: Object as PropType<Intl.DateTimeFormatOptions>, default: undefined },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const view = useView();
    return () => {
      const date = props.offset
        ? view.visibleStart.value.add({
            months: props.offset.months ?? 0,
            weeks: props.offset.weeks ?? 0,
            days: props.offset.days ?? 0,
          })
        : view.visibleStart.value;
      const text = formatMonthYear(date, view.locale.value, props.format);
      return h(
        "h2",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: view.slots.value.heading({ class: normalizeClass(attrs.class) }),
          "data-slot": `${view.slotPrefix}-heading`,
        },
        slots.default?.() ?? text,
      );
    };
  },
});

export const CalendarNavButton = defineComponent({
  name: "HeroCalendarNavButton",
  inheritAttrs: false,
  props: {
    slot: { type: String as PropType<"previous" | "next" | undefined>, default: undefined },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const view = useView();
    const direction = computed(
      () => (props.slot ?? (attrs.slot as "previous" | "next" | undefined) ?? "next") as "previous" | "next",
    );
    const isDisabled = useNavDisabled(direction);
    const { isPressed, pressProps } = usePress({
      isDisabled,
      onPress: () => view.moveBy(view.pageStep.value, direction.value === "previous" ? -1 : 1),
    });
    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...pressProps,
          ...hoverProps,
          ...focusProps,
          as: "button",
          type: "button",
          disabled: isDisabled.value || undefined,
          "aria-label": direction.value === "previous" ? "Previous" : "Next",
          class: view.slots.value.navButton({ class: normalizeClass(attrs.class) }),
          "data-slot": `${view.slotPrefix}-nav-button`,
          slot: direction.value,
          ...toHeroDataAttrs({
            pressed: isPressed.value,
            hovered: isHovered.value,
            focused: isFocused.value,
            focusVisible: isFocusVisible.value,
            disabled: isDisabled.value,
          }),
        },
        () =>
          slots.default?.() ??
          (direction.value === "previous"
            ? ChevronLeftIcon({
                class: view.slots.value.navButtonIcon(),
                "data-slot": `${view.slotPrefix}-nav-button-icon`,
              } as never)
            : ChevronRightIcon({
                class: view.slots.value.navButtonIcon(),
                "data-slot": `${view.slotPrefix}-nav-button-icon`,
              } as never)),
      );
  },
});

export const CalendarGrid = defineComponent({
  name: "HeroCalendarGrid",
  inheritAttrs: false,
  props: {
    offset: { type: Object as PropType<VisibleDuration>, default: undefined },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const view = useView();
    provide(
      gridOffsetKey,
      computed(() => props.offset),
    );
    return () =>
      h(
        "table",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: view.slots.value.grid({ class: normalizeClass(attrs.class) }),
          "data-slot": `${view.slotPrefix}-grid`,
          role: "grid",
        },
        slots.default?.(),
      );
  },
});

export const CalendarGridHeader = defineComponent({
  name: "HeroCalendarGridHeader",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const view = useView();
    const gridStart = useGridStart();
    return () => {
      const days = weekdayLabels(
        gridStart.value,
        view.visibleDuration.value,
        view.locale.value,
        view.firstDayOfWeek.value,
      );
      const cells = days.map((day) => slots.default?.({ day }) ?? h(CalendarHeaderCell, null, () => day));
      return h(
        "thead",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: view.slots.value.gridHeader({ class: normalizeClass(attrs.class) }),
          "data-slot": `${view.slotPrefix}-grid-header`,
        },
        h("tr", { class: view.slots.value.gridRow() }, cells),
      );
    };
  },
});

export const CalendarHeaderCell = defineComponent({
  name: "HeroCalendarHeaderCell",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const view = useView();
    return () =>
      h(
        "th",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: view.slots.value.headerCell({ class: normalizeClass(attrs.class) }),
          "data-slot": `${view.slotPrefix}-header-cell`,
          scope: "col",
        },
        slots.default?.(),
      );
  },
});

export const CalendarGridBody = defineComponent({
  name: "HeroCalendarGridBody",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const view = useView();
    const gridStart = useGridStart();
    return () => {
      const weeks = buildGrid(
        gridStart.value,
        view.visibleDuration.value.months
          ? { months: 1 }
          : view.visibleDuration.value,
        view.locale.value,
        view.firstDayOfWeek.value,
        view.weeksInMonth.value,
      );
      return h(
        "tbody",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: view.slots.value.gridBody({ class: normalizeClass(attrs.class) }),
          "data-slot": `${view.slotPrefix}-grid-body`,
        },
        weeks.map((week) =>
          h(
            "tr",
            { class: view.slots.value.gridRow() },
            week.map((date) => slots.default?.({ date }) ?? h(CalendarCell, { date })),
          ),
        ),
      );
    };
  },
});

export const CalendarCell = defineComponent({
  name: "HeroCalendarCell",
  inheritAttrs: false,
  props: {
    date: { type: Object as PropType<DateValue>, required: true },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const view = useView();
    const gridStart = useGridStart();
    const date = computed(() => asCalendarDate(props.date));
    const isOutsideMonth = computed(() => {
      if (view.visibleDuration.value.weeks || view.visibleDuration.value.days) return false;
      return date.value.month !== gridStart.value.month || date.value.year !== gridStart.value.year;
    });
    const isDisabled = computed(() => view.isDateDisabled(date.value) || view.isDisabled.value);
    const isUnavailable = computed(() => view.isDateUnavailable(date.value));
    const isSelected = computed(() => view.isSelected(date.value));
    const isSelectionStart = computed(() => view.isSelectionStart(date.value));
    const isSelectionEnd = computed(() => view.isSelectionEnd(date.value));
    const isFocused = computed(() => date.value.compare(view.focusedDate.value) === 0);
    const isToday = computed(() => isTodayDate(date.value));
    const formattedDate = computed(() => formatDay(date.value, view.locale.value));
    const cannotSelect = computed(
      () => isDisabled.value || isUnavailable.value || view.isReadOnly.value,
    );
    const { isPressed, pressProps } = usePress({
      isDisabled: cannotSelect,
      onPress: () => {
        view.setFocusedDate(date.value);
        view.selectDate(date.value);
      },
    });
    const { isHovered, hoverProps } = useHover({ isDisabled: cannotSelect });
    const { isFocused: isDomFocused, isFocusVisible, focusProps } = useFocusVisible({
      isDisabled: cannotSelect,
    });
    return () => {
      const renderProps = {
        formattedDate: formattedDate.value,
        isSelected: isSelected.value,
        isUnavailable: isUnavailable.value,
        isDisabled: isDisabled.value,
        isOutsideMonth: isOutsideMonth.value,
        isSelectionStart: isSelectionStart.value,
        isSelectionEnd: isSelectionEnd.value,
        date: date.value,
      };
      const content = slots.default?.(renderProps) ?? formattedDate.value;
      const dataState = {
        "data-slot": `${view.slotPrefix}-cell`,
        "data-selected": isSelected.value ? "true" : undefined,
        "data-disabled": isDisabled.value ? "true" : undefined,
        "data-unavailable": isUnavailable.value ? "true" : undefined,
        "data-outside-month": isOutsideMonth.value ? "true" : undefined,
        "data-today": isToday.value ? "true" : undefined,
        "data-focused": isFocused.value || isDomFocused.value ? "true" : undefined,
        "data-selection-start": isSelectionStart.value ? "true" : undefined,
        "data-selection-end": isSelectionEnd.value ? "true" : undefined,
        "aria-selected": isSelected.value || undefined,
        "aria-disabled": isDisabled.value || isUnavailable.value || undefined,
      };
      const inner =
        view.kind === "range-calendar"
          ? h(
              "span",
              {
                class: `${view.slotPrefix}__cell-button`,
                "data-slot": `${view.slotPrefix}-cell-button`,
                "data-selected":
                  isSelectionStart.value || isSelectionEnd.value ? "true" : undefined,
                "data-disabled": isDisabled.value ? "true" : undefined,
                "data-hovered": isHovered.value ? "true" : undefined,
                "data-pressed": isPressed.value ? "true" : undefined,
              },
              content as never,
            )
          : content;
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...pressProps,
          ...hoverProps,
          ...focusProps,
          as: "td",
          class: view.slots.value.cell({ class: normalizeClass(attrs.class) }),
          role: "button",
          tabindex: isDisabled.value ? -1 : isFocused.value ? 0 : -1,
          ...dataState,
        },
        () => inner,
      );
    };
  },
});

export const CalendarCellIndicator = defineComponent({
  name: "HeroCalendarCellIndicator",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const view = useView();
    return () =>
      h(
        "span",
        {
          ...omitClass(attrs as Record<string, unknown>),
          "aria-hidden": "true",
          class: view.slots.value.cellIndicator({ class: normalizeClass(attrs.class) }),
          "data-slot": `${view.slotPrefix}-cell-indicator`,
        },
        slots.default?.(),
      );
  },
});

export const CalendarYearPickerTrigger = defineComponent({
  name: "HeroCalendarYearPickerTrigger",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const view = useView();
    const monthYear = computed(() => formatMonthYear(view.visibleStart.value, view.locale.value));
    const toggle = () => view.setYearPickerOpen(!view.isYearPickerOpen.value);
    const triggerCtx: YearPickerTriggerContext = {
      isOpen: computed(() => view.isYearPickerOpen.value),
      monthYear,
      toggle,
    };
    provide(yearPickerTriggerContextKey, triggerCtx);
    const isDisabled = computed(() => view.isDisabled.value);
    const { isPressed, pressProps } = usePress({ isDisabled, onPress: toggle });
    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...pressProps,
          ...hoverProps,
          ...focusProps,
          as: "button",
          type: "button",
          "aria-expanded": view.isYearPickerOpen.value,
          "aria-label": `${monthYear.value}, year selector`,
          class: yearSlots.trigger({ class: normalizeClass(attrs.class) }),
          "data-slot": "calendar-year-picker-trigger",
          "data-open": view.isYearPickerOpen.value ? "true" : undefined,
          ...toHeroDataAttrs({
            pressed: isPressed.value,
            hovered: isHovered.value,
            focused: isFocused.value,
            focusVisible: isFocusVisible.value,
          }),
          onKeydown: (event: KeyboardEvent) => {
            if (event.key === "Escape" && view.isYearPickerOpen.value) {
              event.preventDefault();
              view.setYearPickerOpen(false);
            }
          },
        },
        () => slots.default?.({ isOpen: view.isYearPickerOpen.value, monthYear: monthYear.value }),
      );
  },
});

export const CalendarYearPickerTriggerHeading = defineComponent({
  name: "HeroCalendarYearPickerTriggerHeading",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const trigger = inject(yearPickerTriggerContextKey, null);
    const view = useView();
    return () =>
      h(
        "span",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: yearSlots.triggerHeading({ class: normalizeClass(attrs.class) }),
          "data-slot": "calendar-year-picker-trigger-heading",
        },
        slots.default?.() ?? trigger?.monthYear.value ?? formatMonthYear(view.visibleStart.value, view.locale.value),
      );
  },
});

export const CalendarYearPickerTriggerIndicator = defineComponent({
  name: "HeroCalendarYearPickerTriggerIndicator",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    return () =>
      h(
        "span",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: yearSlots.triggerIndicator({ class: normalizeClass(attrs.class) }),
          "data-slot": "calendar-year-picker-trigger-indicator",
        },
        slots.default?.() ??
          ChevronRightIcon({
            class: yearSlots.triggerIndicator(),
          } as never),
      );
  },
});

export const CalendarYearPickerGrid = defineComponent({
  name: "HeroCalendarYearPickerGrid",
  inheritAttrs: false,
  props: {
    visibleYears: { type: Number, default: undefined },
    format: { type: Object as PropType<Intl.DateTimeFormatOptions>, default: undefined },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const view = useView();
    provide(
      yearPickerOptionsKey,
      computed(() => ({ visibleYears: props.visibleYears, format: props.format })),
    );
    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: yearSlots.yearGrid({ class: normalizeClass(attrs.class) }),
          "data-slot": "calendar-year-picker-grid",
        },
        slots.default?.(),
      );
  },
});

const yearPickerOptionsKey = Symbol("hero-ui-vue.year-picker-options");

export const CalendarYearPickerGridBody = defineComponent({
  name: "HeroCalendarYearPickerGridBody",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const view = useView();
    const options = inject(yearPickerOptionsKey, computed(() => ({ visibleYears: undefined as number | undefined, format: undefined as Intl.DateTimeFormatOptions | undefined })));
    return () => {
      const minY = view.minValue.value.year;
      const maxY = view.maxValue.value.year;
      const focusedYear = view.focusedDate.value.year;
      let requested = options.value.visibleYears;
      if (requested == null) {
        const explicitMin = view.explicitMinValue.value;
        const explicitMax = view.explicitMaxValue.value;
        // Official YearPickerGrid: prop, else full span when both min and max are set, else 20.
        requested =
          explicitMin && explicitMax
            ? Math.max(explicitMax.year - explicitMin.year + 1, 1)
            : 20;
      }
      const count = Math.min(Math.max(requested, 1), Math.max(maxY - minY + 1, 1));
      let start = focusedYear - Math.floor(count / 2);
      if (start < minY) start = minY;
      if (start + count - 1 > maxY) start = Math.max(minY, maxY - count + 1);
      const years: number[] = [];
      for (let i = 0; i < count && start + i <= maxY; i += 1) years.push(start + i);
      return h(
        Fragment,
        { ...omitClass(attrs as Record<string, unknown>) },
        years.map((year) => slots.default?.({ year }) ?? h(CalendarYearPickerCell, { year })),
      );
    };
  },
});

export const CalendarYearPickerCell = defineComponent({
  name: "HeroCalendarYearPickerCell",
  inheritAttrs: false,
  props: {
    year: { type: Number, required: true },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const view = useView();
    const options = inject(yearPickerOptionsKey, computed(() => ({ visibleYears: undefined as number | undefined, format: undefined as Intl.DateTimeFormatOptions | undefined })));
    const isDisabled = computed(() => {
      if (view.isDisabled.value) return true;
      return props.year < view.minValue.value.year || props.year > view.maxValue.value.year;
    });
    const isSelected = computed(() => view.focusedDate.value.year === props.year);
    const label = computed(() =>
      new Intl.DateTimeFormat(view.locale.value, options.value.format ?? { year: "numeric" }).format(
        new Date(props.year, 0, 1),
      ),
    );
    const { isPressed, pressProps } = usePress({
      isDisabled,
      onPress: () => {
        const current = view.focusedDate.value;
        let next: CalendarDate;
        try {
          next = current.set({ year: props.year });
        } catch {
          next = new CalendarDate(props.year, current.month, 1);
        }
        if (next.compare(view.minValue.value) < 0) next = view.minValue.value;
        if (next.compare(view.maxValue.value) > 0) next = view.maxValue.value;
        view.setFocusedDate(next);
        view.setYearPickerOpen(false);
      },
    });
    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...pressProps,
          ...hoverProps,
          ...focusProps,
          as: "button",
          type: "button",
          class: yearSlots.yearCell({ class: normalizeClass(attrs.class) }),
          "data-slot": "calendar-year-picker-year-cell",
          "data-selected": isSelected.value ? "true" : undefined,
          "data-disabled": isDisabled.value ? "true" : undefined,
          ...toHeroDataAttrs({
            pressed: isPressed.value,
            hovered: isHovered.value,
            focused: isFocused.value,
            focusVisible: isFocusVisible.value,
            selected: isSelected.value,
            disabled: isDisabled.value,
          }),
        },
        () => slots.default?.({ year: props.year, formattedYear: label.value }) ?? label.value,
      );
  },
});
