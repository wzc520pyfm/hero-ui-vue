import { timeFieldVariants } from "@heroui/styles";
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
import type { HourCycle, TimeGranularity, TimeValue } from "../date-input-group/types";
import { useDateFieldState } from "../date-input-group/use-date-field-state";

export type { TimeValue };

const TimeFieldRoot = defineComponent({
  name: "HeroTimeField",
  inheritAttrs: false,
  props: {
    modelValue: { type: Object as PropType<TimeValue | null | undefined>, default: undefined },
    value: { type: Object as PropType<TimeValue | null | undefined>, default: undefined },
    defaultValue: { type: Object as PropType<TimeValue | null>, default: undefined },
    placeholderValue: { type: Object as PropType<TimeValue | null>, default: undefined },
    locale: { type: String, default: undefined },
    granularity: { type: String as PropType<TimeGranularity>, default: "minute" },
    hourCycle: { type: Number as PropType<HourCycle>, default: undefined },
    hideTimeZone: { type: Boolean, default: true },
    shouldForceLeadingZeros: { type: Boolean, default: false },
    isDisabled: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    isReadOnly: { type: Boolean, default: false },
    isRequired: { type: Boolean, default: false },
    isInvalid: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    name: { type: String, default: undefined },
    autoFocus: { type: Boolean, default: false },
    autoComplete: { type: String, default: undefined },
    fullWidth: { type: Boolean, default: false },
    validationBehavior: { type: String as PropType<ValidationBehavior>, default: undefined },
  },
  emits: {
    "update:modelValue": (_value: TimeValue | null) => true,
    change: (_value: TimeValue | null) => true,
  },
  setup(props, { attrs, emit, slots }) {
    const valueState = useControllableValue<TimeValue | null>({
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
      kind: "time",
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
      getValue: () => valueState.current.value,
      setValue: (_role, value) => valueState.set(value as TimeValue | null),
    });
    provide(dateFieldStateKey, state);

    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: timeFieldVariants({
            fullWidth: props.fullWidth,
            class: normalizeClass(attrs.class),
          }),
          "data-slot": "time-field",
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

export const TimeField = Object.assign(TimeFieldRoot, {
  Root: TimeFieldRoot,
  Group: DateInputGroupRoot,
  Input: DateInputGroupInput,
  InputContainer: DateInputGroupInputContainer,
  Segment: DateInputGroupSegment,
  Prefix: DateInputGroupPrefix,
  Suffix: DateInputGroupSuffix,
});

export {
  TimeFieldRoot,
  DateInputGroupRoot as TimeFieldGroup,
  DateInputGroupInput as TimeFieldInput,
  DateInputGroupInputContainer as TimeFieldInputContainer,
  DateInputGroupSegment as TimeFieldSegment,
  DateInputGroupPrefix as TimeFieldPrefix,
  DateInputGroupSuffix as TimeFieldSuffix,
};
