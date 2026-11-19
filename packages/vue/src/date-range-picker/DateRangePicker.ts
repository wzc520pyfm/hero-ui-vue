import { dateRangePickerVariants } from "@heroui/styles";
import type { DateValue } from "@internationalized/date";
import { computed, defineComponent, h, inject, provide, useAttrs, type PropType } from "vue";
import type { DateRangeValue } from "../calendar-core/utils";
import {
  DatePickerPopover,
  DatePickerTrigger,
  DatePickerTriggerIndicator,
  datePickerSlotsKey,
} from "../date-picker/DatePicker";
import { datePickerBindingKey, type DatePickerBinding } from "../date-picker/binding";
import { dateFieldStateKey } from "../date-input-group/context";
import { isoString } from "../date-input-group/segments";
import type { DateGranularity, DateInputRole, HourCycle } from "../date-input-group/types";
import { useDateFieldState } from "../date-input-group/use-date-field-state";
import {
  createFieldContext,
  fieldContextKey,
  useControllableValue,
  useInheritedDisabled,
  useOptionalForm,
  type ValidationBehavior,
} from "../field";
import { createOverlayController, provideOverlayRoot } from "../overlay";
import { resolveLocale } from "../i18n";
import { normalizeClass, omitClass } from "../utils/class-name";

export type DateRangePickerValue = DateRangeValue | null;

const rangeSlots = dateRangePickerVariants();

function emitOpen(
  emit: (e: "update:isOpen" | "open-change" | "openChange", value: boolean) => void,
  value: boolean,
) {
  emit("update:isOpen", value);
  emit("open-change", value);
  emit("openChange", value);
}

const DateRangePickerRoot = defineComponent({
  name: "HeroDateRangePicker",
  inheritAttrs: false,
  props: {
    modelValue: { type: Object as PropType<DateRangePickerValue | undefined>, default: undefined },
    value: { type: Object as PropType<DateRangePickerValue | undefined>, default: undefined },
    defaultValue: { type: Object as PropType<DateRangePickerValue>, default: undefined },
    placeholderValue: { type: Object as PropType<DateValue | null>, default: undefined },
    isOpen: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    defaultOpen: { type: Boolean, default: false },
    locale: { type: String, default: undefined },
    granularity: { type: String as PropType<DateGranularity>, default: "day" },
    hourCycle: { type: Number as PropType<HourCycle>, default: undefined },
    hideTimeZone: { type: Boolean, default: false },
    shouldForceLeadingZeros: { type: Boolean, default: false },
    minValue: { type: Object as PropType<DateValue>, default: undefined },
    maxValue: { type: Object as PropType<DateValue>, default: undefined },
    isDateUnavailable: { type: Function as PropType<(date: DateValue) => boolean>, default: undefined },
    isDisabled: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    isReadOnly: { type: Boolean, default: false },
    isRequired: { type: Boolean, default: false },
    isInvalid: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    startName: { type: String, default: undefined },
    endName: { type: String, default: undefined },
    name: { type: String, default: undefined },
    fullWidth: { type: Boolean, default: false },
    validationBehavior: { type: String as PropType<ValidationBehavior>, default: undefined },
    /** Vue stand-in for official `render={(props) => <div {...props} />}`. */
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  emits: {
    "update:modelValue": (_value: DateRangePickerValue) => true,
    change: (_value: DateRangePickerValue) => true,
    "update:isOpen": (_value: boolean) => true,
    "open-change": (_value: boolean) => true,
    openChange: (_value: boolean) => true,
  },
  setup(props, { attrs, emit, slots }) {
    const valueState = useControllableValue<DateRangePickerValue>({
      modelValue: () => props.modelValue,
      value: () => props.value,
      defaultValue: () => props.defaultValue,
      fallback: null,
      onChange: (value) => {
        emit("update:modelValue", value);
        emit("change", value);
      },
    });
    const form = useOptionalForm();
    const isDisabled = useInheritedDisabled(computed(() => props.isDisabled));
    const { field } = createFieldContext({
      name: computed(() => props.startName ?? props.name),
      isDisabled,
      isRequired: computed(() => props.isRequired),
      isReadOnly: computed(() => props.isReadOnly),
      isInvalidProp: computed(() => props.isInvalid),
      validationBehavior: computed(
        () => props.validationBehavior ?? form?.validationBehavior.value ?? "native",
      ),
      serverErrors: computed(() => {
        const name = props.startName ?? props.name;
        if (!name || !form) return [];
        const value = form.validationErrors.value[name];
        if (!value) return [];
        return Array.isArray(value) ? value : [value];
      }),
    });
    provide(fieldContextKey, field);

    const controller = createOverlayController({
      isOpen: () => props.isOpen,
      defaultOpen: () => props.defaultOpen,
      onChange: (value) => emitOpen(emit, value),
    });
    provideOverlayRoot(controller);

    const fieldState = useDateFieldState({
      kind: "date",
      locale: () => resolveLocale(props.locale),
      granularity: () => props.granularity,
      hourCycle: () => props.hourCycle,
      shouldForceLeadingZeros: () => props.shouldForceLeadingZeros,
      hideTimeZone: () => props.hideTimeZone,
      isDisabled: () => isDisabled.value,
      isReadOnly: () => props.isReadOnly,
      isInvalid: () => field.isInvalid.value,
      isRequired: () => props.isRequired,
      inputId: field.inputId,
      placeholderValue: () => props.placeholderValue ?? null,
      getValue: (role: DateInputRole) => {
        const current = valueState.current.value;
        if (!current) return null;
        if (role === "end") return current.end ?? null;
        return current.start ?? null;
      },
      setValue: (role, value) => {
        const current = valueState.current.value;
        const date = value as DateValue | null;
        if (!date) {
          if (role === "end") {
            valueState.set(current?.start ? { start: current.start, end: current.start } : null);
          } else {
            valueState.set(current?.end ? { start: current.end, end: current.end } : null);
          }
          return;
        }
        if (role === "end") {
          const start = current?.start ?? date;
          valueState.set({ start, end: date });
          return;
        }
        const end = current?.end ?? date;
        valueState.set({ start: date, end });
      },
    });
    provide(dateFieldStateKey, fieldState);

    const binding: DatePickerBinding = {
      dateValue: computed(() => valueState.current.value?.start ?? null),
      setDateValue: () => undefined,
      rangeValue: computed(() => valueState.current.value),
      setRangeValue: (value) => valueState.set(value),
      minValue: computed(() => props.minValue),
      maxValue: computed(() => props.maxValue),
      isDateUnavailable: props.isDateUnavailable,
      isDisabled,
      isReadOnly: computed(() => props.isReadOnly),
      locale: computed(() => resolveLocale(props.locale)),
      closeOnComplete: () => controller.close(),
    };
    provide(datePickerBindingKey, binding);
    provide(datePickerSlotsKey, { ...rangeSlots, prefix: "date-range-picker" });

    return () =>
      h(
        props.as as string,
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: rangeSlots.base({ class: normalizeClass(attrs.class) }),
          "data-slot": "date-range-picker",
          "data-disabled": isDisabled.value ? "true" : undefined,
          "data-invalid": field.isInvalid.value ? "true" : undefined,
          "data-open": controller.isOpen.value ? "true" : undefined,
        },
        [
          slots.default?.({
            isOpen: controller.isOpen.value,
            isDisabled: isDisabled.value,
            state: { value: valueState.current.value },
          }),
          props.startName
            ? h("input", {
                type: "hidden",
                name: props.startName,
                value: isoString(valueState.current.value?.start ?? null),
                required: props.isRequired || undefined,
                disabled: isDisabled.value || undefined,
              })
            : null,
          props.endName
            ? h("input", {
                type: "hidden",
                name: props.endName,
                value: isoString(valueState.current.value?.end ?? null),
                required: props.isRequired || undefined,
                disabled: isDisabled.value || undefined,
              })
            : null,
        ],
      );
  },
});

export const DateRangePickerRangeSeparator = defineComponent({
  name: "HeroDateRangePickerRangeSeparator",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const slotsApi = inject(datePickerSlotsKey);
    return () =>
      h(
        "span",
        {
          ...omitClass(attrs as Record<string, unknown>),
          "aria-hidden": "true",
          class: (slotsApi as { rangeSeparator?: (opts?: { class?: string }) => string } | null)?.rangeSeparator?.({
            class: normalizeClass(attrs.class),
          }) ?? rangeSlots.rangeSeparator({ class: normalizeClass(attrs.class) }),
          "data-slot": "date-range-picker-range-separator",
        },
        slots.default?.() ?? " - ",
      );
  },
});

export const DateRangePicker = Object.assign(DateRangePickerRoot, {
  Root: DateRangePickerRoot,
  Trigger: DatePickerTrigger,
  TriggerIndicator: DatePickerTriggerIndicator,
  Popover: DatePickerPopover,
  RangeSeparator: DateRangePickerRangeSeparator,
});

export {
  DateRangePickerRoot,
  DatePickerTrigger as DateRangePickerTrigger,
  DatePickerTriggerIndicator as DateRangePickerTriggerIndicator,
  DatePickerPopover as DateRangePickerPopover,
};
