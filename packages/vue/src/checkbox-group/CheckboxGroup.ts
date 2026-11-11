import { computed, defineComponent, h, provide, useAttrs, type PropType } from "vue";
import { BehaviorElement, toHeroDataAttrs } from "@hero-ui-vue/behavior";
import { checkboxGroupVariants, type CheckboxGroupVariants } from "@heroui/styles";
import { useControllableValue, useInheritedDisabled } from "../field";
import { normalizeClass, omitClass } from "../utils/class-name";
import type { CheckboxVariant } from "../checkbox/context";
import { checkboxGroupContextKey } from "./context";

export type { CheckboxGroupVariants };

export type CheckboxGroupSlotState = {
  value: string[];
  isDisabled: boolean;
  isReadOnly: boolean;
  isInvalid: boolean;
  isRequired: boolean;
};

export const CheckboxGroup = defineComponent({
  name: "HeroCheckboxGroup",
  inheritAttrs: false,
  props: {
    variant: { type: String as PropType<CheckboxVariant>, default: undefined },
    modelValue: { type: Array as unknown as PropType<string[] | undefined>, default: undefined },
    value: { type: Array as unknown as PropType<string[] | undefined>, default: undefined },
    defaultValue: { type: Array as unknown as PropType<string[]>, default: () => [] },
    isDisabled: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    isReadOnly: { type: Boolean, default: false },
    isRequired: { type: Boolean, default: false },
    isInvalid: { type: Boolean, default: false },
    name: { type: String, default: undefined },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  emits: {
    "update:modelValue": (_value: string[]) => true,
    "update:value": (_value: string[]) => true,
    change: (_value: string[]) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const isDisabled = useInheritedDisabled(computed(() => props.isDisabled));
    const { current, set } = useControllableValue<string[]>({
      modelValue: () => props.modelValue,
      value: () => props.value,
      defaultValue: () => props.defaultValue,
      fallback: [],
      onChange: (value) => {
        emit("update:modelValue", value);
        emit("update:value", value);
        emit("change", value);
      },
    });
    function toggle(key: string) {
      if (isDisabled.value || props.isReadOnly) return;
      const has = current.value.includes(key);
      set(has ? current.value.filter((item) => item !== key) : [...current.value, key]);
    }
    provide(checkboxGroupContextKey, {
      variant: computed(() => props.variant),
      value: current,
      toggle,
      isDisabled,
      isReadOnly: computed(() => props.isReadOnly),
      isInvalid: computed(() => props.isInvalid),
      isRequired: computed(() => props.isRequired),
      name: computed(() => props.name),
    });
    const className = computed(() =>
      checkboxGroupVariants({
        variant: props.variant,
        class: normalizeClass(attrs.class),
      }),
    );
    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "checkbox-group",
        disabled: isDisabled.value,
        invalid: props.isInvalid,
      }),
    );
    const slotState = computed<CheckboxGroupSlotState>(() => ({
      value: current.value,
      isDisabled: isDisabled.value,
      isReadOnly: props.isReadOnly,
      isInvalid: props.isInvalid,
      isRequired: props.isRequired,
    }));
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          role: "group",
          "aria-disabled": isDisabled.value ? "true" : undefined,
          "aria-invalid": props.isInvalid ? "true" : undefined,
          "aria-required": props.isRequired ? "true" : undefined,
          ...dataAttrs.value,
        },
        () => slots.default?.(slotState.value) ?? slots.default?.(),
      );
  },
});
