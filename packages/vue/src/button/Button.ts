import { computed, defineComponent, h, inject, useAttrs, type PropType } from "vue";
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
import { BUTTON_GROUP_CHILD, buttonGroupContextKey } from "./context";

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
      default: undefined,
    },
    size: {
      type: String as PropType<ButtonSize>,
      default: undefined,
    },
    fullWidth: {
      type: Boolean as PropType<boolean | undefined>,
      default: undefined,
    },
    isDisabled: {
      type: Boolean as PropType<boolean | undefined>,
      default: undefined,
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
    // Internal: set by ButtonGroup on direct children only. Not a public API.
    [BUTTON_GROUP_CHILD]: {
      type: Boolean,
      default: false,
    },
  },
  emits: {
    press: (_event: PressEvent) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const group = inject(buttonGroupContextKey, null);

    const inherited = computed(() => {
      const fromGroup = props[BUTTON_GROUP_CHILD] ? group?.value : undefined;
      return {
        variant: props.variant ?? fromGroup?.variant ?? "primary",
        size: props.size ?? fromGroup?.size ?? "md",
        fullWidth: props.fullWidth ?? fromGroup?.fullWidth ?? false,
        isDisabled: props.isDisabled ?? fromGroup?.isDisabled ?? false,
      };
    });

    const isDisabled = computed(() => inherited.value.isDisabled);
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
        variant: inherited.value.variant,
        size: inherited.value.size,
        fullWidth: inherited.value.fullWidth,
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
        disabled: inherited.value.isDisabled,
        pending: props.isPending,
      }),
    );

    const slotState = computed<ButtonSlotState>(() => ({
      isPressed: isPressed.value,
      isHovered: isHovered.value,
      isFocused: isFocused.value,
      isFocusVisible: isFocusVisible.value,
      isDisabled: inherited.value.isDisabled,
      isPending: props.isPending,
    }));

    return () => {
      const state = slotState.value;
      const disabled = inherited.value.isDisabled;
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
          disabled: props.as === "button" ? disabled || undefined : undefined,
          "aria-disabled": disabled ? "true" : undefined,
          "aria-busy": props.isPending ? "true" : undefined,
        },
        () => slots.default?.(state) ?? slots.default?.(),
      );
    };
  },
});
