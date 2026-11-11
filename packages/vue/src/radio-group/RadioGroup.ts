import { computed, defineComponent, h, provide, useAttrs, type PropType } from "vue";
import { BehaviorElement, toHeroDataAttrs } from "@hero-ui-vue/behavior";
import { radioGroupVariants } from "@heroui/styles";
import { useControllableValue, useInheritedDisabled } from "../field";
import { normalizeClass, omitClass } from "../utils/class-name";
import { radioGroupContextKey } from "./context";

export type RadioGroupVariant = "primary" | "secondary";
export type RadioGroupOrientation = "horizontal" | "vertical";

export type RadioGroupSlotState = {
  value: string | undefined;
  isDisabled: boolean;
  isReadOnly: boolean;
  isInvalid: boolean;
  isRequired: boolean;
};

export const RadioGroup = defineComponent({
  name: "HeroRadioGroup",
  inheritAttrs: false,
  props: {
    variant: { type: String as PropType<RadioGroupVariant>, default: undefined },
    orientation: { type: String as PropType<RadioGroupOrientation>, default: "vertical" },
    modelValue: { type: String, default: undefined },
    value: { type: String, default: undefined },
    defaultValue: { type: String, default: undefined },
    isDisabled: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    isReadOnly: { type: Boolean, default: false },
    isRequired: { type: Boolean, default: false },
    isInvalid: { type: Boolean, default: false },
    name: { type: String, default: undefined },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  emits: {
    "update:modelValue": (_value: string) => true,
    "update:value": (_value: string) => true,
    change: (_value: string) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const isDisabled = useInheritedDisabled(computed(() => props.isDisabled));
    const { current, set } = useControllableValue<string | undefined>({
      modelValue: () => props.modelValue,
      value: () => props.value,
      defaultValue: () => props.defaultValue,
      fallback: undefined,
      onChange: (value) => {
        if (value == null) return;
        emit("update:modelValue", value);
        emit("update:value", value);
        emit("change", value);
      },
    });
    const items: { el: HTMLElement; value: string }[] = [];
    function register(el: HTMLElement, value: string) {
      items.push({ el, value });
      return () => {
        const index = items.findIndex((item) => item.el === el);
        if (index >= 0) items.splice(index, 1);
      };
    }
    function focusByOffset(currentValue: string | undefined, offset: number) {
      if (!items.length) return;
      const enabled = items.filter((item) => !item.el.hasAttribute("data-disabled"));
      if (!enabled.length) return;
      const index = Math.max(
        0,
        enabled.findIndex((item) => item.value === currentValue),
      );
      const next = enabled[(index + offset + enabled.length) % enabled.length];
      if (!next) return;
      set(next.value);
      next.el.querySelector<HTMLElement>("[role='radio']")?.focus();
    }
    provide(radioGroupContextKey, {
      value: current,
      setValue: (value) => {
        if (isDisabled.value || props.isReadOnly) return;
        set(value);
      },
      isDisabled,
      isReadOnly: computed(() => props.isReadOnly),
      isInvalid: computed(() => props.isInvalid),
      isRequired: computed(() => props.isRequired),
      name: computed(() => props.name),
      register,
    });
    const className = computed(() =>
      radioGroupVariants({ variant: props.variant, class: normalizeClass(attrs.class) }),
    );
    const dataAttrs = computed(() => ({
      ...toHeroDataAttrs({
        slot: "radio-group",
        disabled: isDisabled.value,
        invalid: props.isInvalid,
      }),
      "data-orientation": props.orientation,
    }));
    const slotState = computed<RadioGroupSlotState>(() => ({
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
          role: "radiogroup",
          "aria-disabled": isDisabled.value ? "true" : undefined,
          "aria-invalid": props.isInvalid ? "true" : undefined,
          "aria-required": props.isRequired ? "true" : undefined,
          "aria-orientation": props.orientation,
          ...dataAttrs.value,
          onKeydown: (event: KeyboardEvent) => {
            const keys =
              props.orientation === "horizontal"
                ? { next: "ArrowRight", prev: "ArrowLeft" }
                : { next: "ArrowDown", prev: "ArrowUp" };
            if (event.key === keys.next || event.key === "ArrowDown" || event.key === "ArrowRight") {
              event.preventDefault();
              focusByOffset(current.value, 1);
            } else if (event.key === keys.prev || event.key === "ArrowUp" || event.key === "ArrowLeft") {
              event.preventDefault();
              focusByOffset(current.value, -1);
            }
          },
        },
        () => slots.default?.(slotState.value) ?? slots.default?.(),
      );
  },
});
