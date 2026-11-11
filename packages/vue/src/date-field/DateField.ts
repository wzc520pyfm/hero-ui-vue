import { dateFieldVariants } from "@heroui/styles";
import type { DateValue } from "@internationalized/date";
import { computed, defineComponent, h, provide, type PropType } from "vue";
import {
  createFieldContext,
  fieldContextKey,
  useControllableValue,
  useInheritedDisabled,
  useOptionalForm,
  type ValidationBehavior,
} from "../field";
import { normalizeClass, omitClass } from "../utils/class-name";
import { dateFieldStateKey } from "../date-input-group/context";
import {
  DateInputGroupInput,
  DateInputGroupInputContainer,
  DateInputGroupPrefix,
  DateInputGroupRoot,
  DateInputGroupSegment,
  DateInputGroupSuffix,
} from "../date-input-group/DateInputGroup";
import { isoString } from "../date-input-group/segments";
import type { DateGranularity, DateInputRole, HourCycle } from "../date-input-group/types";
import { useDateFieldState } from "../date-input-group/use-date-field-state";

export type { DateValue };

const DateFieldRoot = defineComponent({
  name: "HeroDateField",
  inheritAttrs: false,
  props: {
    modelValue: { type: Object as PropType<DateValue | null | undefined>, default: undefined },
    value: { type: Object as PropType<DateValue | null | undefined>, default: undefined },
    defaultValue: { type: Object as PropType<DateValue | null>, default: undefined },
    placeholderValue: { type: Object as PropType<DateValue | null>, default: undefined },
    locale: { type: String, default: undefined },
    granularity: { type: String as PropType<DateGranularity>, default: "day" },
    hourCycle: { type: Number as PropType<HourCycle>, default: undefined },
    hideTimeZone: { type: Boolean, default: true },
    shouldForceLeadingZeros: { type: Boolean, default: false },
    minValue: { type: Object as PropType<DateValue>, default: undefined },
    maxValue: { type: Object as PropType<DateValue>, default: undefined },
    isDateUnavailable: { type: Function as PropType<(date: DateValue) => boolean>, default: undefined },
    isDisabled: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    isReadOnly: { type: Boolean, default: false },
    isRequired: { type: Boolean, default: false },
    isInvalid: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    name: { type: String, default: undefined },
    autoFocus: { type: Boolean, default: false },
    autoComplete: { type: String, default: undefined },
    fullWidth: { type: Boolean, default: false },
    validationBehavior: { type: String as PropType<ValidationBehavior>, default: undefined },
    validate: { type: Function as PropType<(value: DateValue | null) => string | string[] | true | null | undefined>, default: undefined },
  },
  emits: {
    "update:modelValue": (_value: DateValue | null) => true,
    change: (_value: DateValue | null) => true,
  },
  setup(props, { attrs, emit, slots }) {
    const valueState = useControllableValue<DateValue | null>({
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
      name: computed(() => props.name),
      isDisabled,
      isRequired: computed(() => props.isRequired),
      isReadOnly: computed(() => props.isReadOnly),
      isInvalidProp: computed(() => props.isInvalid),
      validationBehavior: computed(
        () => props.validationBehavior ?? form?.validationBehavior.value ?? "native",
      ),
      serverErrors: computed(() => {
        const name = props.name;
        if (!name || !form) return [];
        const value = form.validationErrors.value[name];
        if (!value) return [];
        return Array.isArray(value) ? value : [value];
      }),
    });
    provide(fieldContextKey, field);
    const state = useDateFieldState({
      kind: "date",
      locale: () => props.locale,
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
      getValue: (_role: DateInputRole) => valueState.current.value,
      setValue: (_role, value) => valueState.set(value as DateValue | null),
    });
    provide(dateFieldStateKey, state);

    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: dateFieldVariants({
            fullWidth: props.fullWidth,
            class: normalizeClass(attrs.class),
          }),
          "data-slot": "date-field",
          "data-required": props.isRequired ? "true" : undefined,
          "data-disabled": isDisabled.value ? "true" : undefined,
          "data-invalid": field.isInvalid.value ? "true" : undefined,
        },
        [
          slots.default?.() ??
            h(DateInputGroupRoot, () =>
              h(DateInputGroupInput, null, {
                default: (segment: unknown) => h(DateInputGroupSegment, { segment: segment as never }),
              }),
            ),
          props.name
            ? h("input", {
                type: "hidden",
                name: props.name,
                value: isoString(valueState.current.value),
                required: props.isRequired || undefined,
                disabled: isDisabled.value || undefined,
                autocomplete: props.autoComplete,
              })
            : null,
        ],
      );
  },
});

export const DateField = Object.assign(DateFieldRoot, {
  Root: DateFieldRoot,
  Group: DateInputGroupRoot,
  Input: DateInputGroupInput,
  InputContainer: DateInputGroupInputContainer,
  Segment: DateInputGroupSegment,
  Prefix: DateInputGroupPrefix,
  Suffix: DateInputGroupSuffix,
});

export {
  DateFieldRoot,
  DateInputGroupRoot as DateFieldGroup,
  DateInputGroupInput as DateFieldInput,
  DateInputGroupInputContainer as DateFieldInputContainer,
  DateInputGroupSegment as DateFieldSegment,
  DateInputGroupPrefix as DateFieldPrefix,
  DateInputGroupSuffix as DateFieldSuffix,
};
