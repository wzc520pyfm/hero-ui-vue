import { computed, defineComponent, h, useAttrs, type PropType } from "vue";
import {
  BehaviorElement,
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
  usePress,
  type PressEvent,
} from "@hero-ui-vue/behavior";
import { buttonVariants, type ButtonVariants } from "@heroui/styles";
import { normalizeClass, omitClass } from "../utils/class-name";

export type ButtonVariant = NonNullable<ButtonVariants["variant"]>;
export type ButtonSize = NonNullable<ButtonVariants["size"]>;

export type ButtonSlotState = {
  isPressed: boolean;
  isHovered: boolean;
  isFocused: boolean;
  isFocusVisible: boolean;
  isDisabled: boolean;
  isPending: boolean;
};

export const Button = defineComponent({
  name: "HeroButton",
  inheritAttrs: false,
  props: {
    variant: {
      type: String as PropType<ButtonVariant>,
      default: "primary",
    },
    size: {
      type: String as PropType<ButtonSize>,
      default: "md",
    },
    fullWidth: {
      type: Boolean,
      default: false,
    },
    isDisabled: {
      type: Boolean,
      default: false,
    },
    isPending: {
      type: Boolean,
      default: false,
    },
    isIconOnly: {
      type: Boolean,
      default: false,
    },
    as: {
      type: [String, Object] as PropType<string | object>,
      default: "button",
    },
    type: {
      type: String as PropType<"button" | "submit" | "reset">,
      default: "button",
    },
  },
  emits: {
    press: (_event: PressEvent) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const isDisabled = computed(() => props.isDisabled);
    const isPending = computed(() => props.isPending);

    const { isPressed, pressProps } = usePress({
      isDisabled,
      isPending,
      onPress: (event) => emit("press", event),
    });
    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocused, isFocusVisible, focusProps } = useFocusVisible({
      isDisabled,
    });

    const className = computed(() =>
      buttonVariants({
        variant: props.variant,
        size: props.size,
        fullWidth: props.fullWidth,
        isIconOnly: props.isIconOnly,
        class: normalizeClass(attrs.class),
      }),
    );

    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "button",
        pressed: isPressed.value,
        hovered: isHovered.value,
        focused: isFocused.value,
        focusVisible: isFocusVisible.value,
        disabled: props.isDisabled,
        pending: props.isPending,
      }),
    );

    const slotState = computed<ButtonSlotState>(() => ({
      isPressed: isPressed.value,
      isHovered: isHovered.value,
      isFocused: isFocused.value,
      isFocusVisible: isFocusVisible.value,
      isDisabled: props.isDisabled,
      isPending: props.isPending,
    }));

    return () => {
      const state = slotState.value;
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...pressProps,
          ...hoverProps,
          ...focusProps,
          onBlur: (event: FocusEvent) => {
            pressProps.onBlur(event);
            focusProps.onBlur(event);
          },
          as: props.as,
          type: props.type,
          class: className.value,
          ...dataAttrs.value,
          disabled: props.as === "button" ? props.isDisabled || undefined : undefined,
          "aria-disabled": props.isDisabled ? "true" : undefined,
          "aria-busy": props.isPending ? "true" : undefined,
        },
        () => slots.default?.(state) ?? slots.default?.(),
      );
    };
  },
});
