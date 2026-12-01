import { computed, defineComponent, h, inject, useAttrs, type PropType } from "vue";
import { useOverlayClose } from "../overlay/context";
import { tagRemoveContextKey } from "../tag-group/context";
import {
  BehaviorElement,
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
  usePress,
  type PressEvent,
} from "@hero-ui-vue/behavior";
import { closeButtonVariants, type CloseButtonVariants } from "@heroui/styles";
import { CloseIcon } from "../icons";
import { normalizeClass, omitClass } from "../utils/class-name";

export type CloseButtonVariant = NonNullable<CloseButtonVariants["variant"]>;

export type CloseButtonSlotState = {
  isPressed: boolean;
  isHovered: boolean;
  isFocused: boolean;
  isDisabled: boolean;
};

export const CloseButton = defineComponent({
  name: "HeroCloseButton",
  inheritAttrs: false,
  props: {
    variant: {
      type: String as PropType<CloseButtonVariant>,
      default: "default",
    },
    isDisabled: {
      type: Boolean,
      default: false,
    },
    slot: {
      type: String as PropType<string | undefined>,
      default: undefined,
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
    const overlayClose = useOverlayClose();
    const tagRemove = inject(tagRemoveContextKey, null);
    const slotName = computed(() => props.slot ?? (attrs.slot as string | undefined));
    const isOverlayClose = computed(() => Boolean(overlayClose) && slotName.value === "close");
    const isTagRemove = computed(() => Boolean(tagRemove) && slotName.value === "remove");

    const { isPressed, pressProps } = usePress({
      isDisabled,
      onPress: (event) => {
        if (isOverlayClose.value) overlayClose?.();
        if (isTagRemove.value) tagRemove?.();
        emit("press", event);
      },
    });
    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });

    const className = computed(() =>
      closeButtonVariants({
        variant: props.variant,
        class: normalizeClass(attrs.class),
      }),
    );

    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: (typeof attrs["data-slot"] === "string" && attrs["data-slot"]) || "close-button",
        pressed: isPressed.value,
        hovered: isHovered.value,
        focused: isFocused.value,
        focusVisible: isFocusVisible.value,
        disabled: props.isDisabled,
      }),
    );

    const slotState = computed<CloseButtonSlotState>(() => ({
      isPressed: isPressed.value,
      isHovered: isHovered.value,
      isFocused: isFocused.value,
      isDisabled: props.isDisabled,
    }));

    return () => {
      const rest = omitClass(attrs as Record<string, unknown>);
      const ariaLabel =
        (rest["aria-label"] as string | undefined) ??
        (rest["aria-labelledby"] != null ? undefined : "Close");
      const state = slotState.value;
      return h(
        BehaviorElement,
        {
          ...rest,
          ...pressProps,
          ...hoverProps,
          ...focusProps,
          onBlur: (event: FocusEvent) => {
            pressProps.onBlur(event);
            focusProps.onBlur(event);
          },
          as: "button",
          type: props.type,
          class: className.value,
          ...dataAttrs.value,
          disabled: props.isDisabled || undefined,
          "aria-disabled": props.isDisabled ? "true" : undefined,
          "aria-label": ariaLabel,
        },
        () =>
          slots.default?.(state) ??
          slots.default?.() ??
          CloseIcon({ "data-slot": "close-button-icon" }),
      );
    };
  },
});
