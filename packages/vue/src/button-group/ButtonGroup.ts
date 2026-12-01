import { computed, defineComponent, h, provide, useAttrs, type PropType } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { buttonGroupVariants, type ButtonGroupVariants } from "@heroui/styles";
import {
  BUTTON_GROUP_CHILD,
  buttonGroupContextKey,
  type ButtonGroupContext,
} from "../button/context";
import type { ButtonSize, ButtonVariant } from "../button/Button";
import { normalizeClass, omitClass } from "../utils/class-name";
import { markDirectChildren } from "../utils/vnode";

export type ButtonGroupOrientation = NonNullable<ButtonGroupVariants["orientation"]>;
export type ButtonGroupVariant = ButtonVariant;
export type ButtonGroupSize = ButtonSize;

export const ButtonGroupRoot = defineComponent({
  name: "HeroButtonGroup",
  inheritAttrs: false,
  props: {
    variant: {
      type: String as PropType<ButtonGroupVariant>,
      default: undefined,
    },
    size: {
      type: String as PropType<ButtonGroupSize>,
      default: undefined,
    },
    orientation: {
      type: String as PropType<ButtonGroupOrientation>,
      default: "horizontal",
    },
    fullWidth: {
      type: Boolean,
      default: false,
    },
    isDisabled: {
      type: Boolean as PropType<boolean | undefined>,
      default: undefined,
    },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const variantSlots = computed(() =>
      buttonGroupVariants({
        fullWidth: props.fullWidth,
        orientation: props.orientation,
      }),
    );

    const context = computed<ButtonGroupContext>(() => ({
      size: props.size,
      variant: props.variant,
      isDisabled: props.isDisabled,
      fullWidth: props.fullWidth,
    }));
    provide(buttonGroupContextKey, context);

    const className = computed(() =>
      variantSlots.value.base({ class: normalizeClass(attrs.class) }),
    );

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: "div",
          role: "group",
          class: className.value,
          "data-slot": "button-group",
        },
        () => markDirectChildren(slots.default?.(), BUTTON_GROUP_CHILD),
      );
  },
});
