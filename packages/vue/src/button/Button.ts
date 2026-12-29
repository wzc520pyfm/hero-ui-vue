import { computed, defineComponent, h, inject, useAttrs, type PropType } from "vue";
import {
  disclosureContextKey,
  disclosureHeadingContextKey,
} from "../disclosure/context";
import { useOverlayClose, useOverlayContent, useOverlayExplicitTrigger, useOverlayForceTrigger, useOverlayPressClose, useOverlayRoot } from "../overlay/context";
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
import { tableContentContextKey, tableRowContextKey } from "../table/context";
import { disabledContextKey } from "../field";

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
    /**
     * Official React Aria `slot="trigger"` mapping. When this Button sits in
     * `Disclosure.Heading` (or Accordion.Heading) with slot="trigger", it
     * becomes the disclosure trigger. Vue templates may also put the Button
     * in a `#trigger` slot on the heading.
     */
    slot: {
      type: String as PropType<string | undefined>,
      default: undefined,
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
    const disclosure = inject(disclosureContextKey, null);
    const disclosureHeading = inject(disclosureHeadingContextKey, null);
    const overlayRoot = useOverlayRoot();
    const overlayInContent = useOverlayContent();
    const overlayClose = useOverlayClose();
    const overlayPressClose = useOverlayPressClose();
    const overlayForceTrigger = useOverlayForceTrigger();
    const insideExplicitTrigger = useOverlayExplicitTrigger();
    const tableRow = inject(tableRowContextKey, null);
    const tableContent = inject(tableContentContextKey, null);
    const fieldsetDisabled = inject(disabledContextKey, null);
    const slotName = computed(
      () => props.slot ?? (attrs.slot as string | undefined),
    );
    const isOverlayClose = computed(
      () => Boolean(overlayClose) && slotName.value === "close",
    );
    const isOverlayTrigger = computed(() => {
      if (!overlayRoot || isOverlayClose.value || insideExplicitTrigger) return false;
      if (overlayInContent && !overlayForceTrigger) return false;
      // Official DialogTrigger: a Button sibling of the backdrop opens the overlay.
      // Sheet.Trigger may wrap a Button even inside a parent sheet body.
      return slotName.value === "trigger" || slotName.value === undefined;
    });
    const isDisclosureTrigger = computed(() => {
      if (!disclosure || !disclosureHeading) return false;
      const slotName = props.slot ?? (attrs.slot as string | undefined);
      // Official examples use Button slot="trigger" inside the heading.
      // If `slot` was consumed as a Vue named slot, treat any Button in the
      // heading as the trigger (the official composition has no other Button).
      return slotName === "trigger" || slotName === undefined;
    });

    const inherited = computed(() => {
      const fromGroup = props[BUTTON_GROUP_CHILD] ? group?.value : undefined;
      return {
        variant: props.variant ?? fromGroup?.variant ?? "primary",
        size: props.size ?? fromGroup?.size ?? "md",
        fullWidth: props.fullWidth ?? fromGroup?.fullWidth ?? false,
        // Direct props, then ButtonGroup, then Fieldset's disabled context.
        // Explicit false wins, matching React Aria mergeProps.
        isDisabled:
          props.isDisabled ??
          fromGroup?.isDisabled ??
          fieldsetDisabled?.isDisabled.value ??
          false,
      };
    });

    const isDisabled = computed(
      () =>
        inherited.value.isDisabled ||
        (isDisclosureTrigger.value && Boolean(disclosure?.isDisabled.value)),
    );
    const isPending = computed(() => props.isPending);

    const { isPressed, pressProps } = usePress({
      isDisabled,
      isPending,
      onPress: (event) => {
        if (slotName.value === "chevron" && tableRow) tableRow.toggleExpanded();
        if (isDisclosureTrigger.value) disclosure?.toggle();
        if (isOverlayClose.value || overlayPressClose) overlayClose?.();
        else if (isOverlayTrigger.value) overlayRoot?.open();
        emit("press", event);
      },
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
      // Intrinsic non-button tags must not receive `type` or `disabled`.
      // Component hosts may render a native <button>, whose HTML default type
      // is submit, so forward the default `button` type plus submit/reset.
      const forwardsButtonProps = typeof props.as !== "string" || props.as === "button";
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...pressProps,
          ...hoverProps,
          ...focusProps,
          onPointerdown: (event: PointerEvent) => {
            pressProps.onPointerdown(event);
            if (slotName.value === "drag" && tableRow && tableContent?.drag.enabled.value) {
              tableContent.drag.onHandlePointerDown(tableRow.id.value, event);
            }
          },
          onKeydown: (event: KeyboardEvent) => {
            if (
              slotName.value === "drag" &&
              tableRow &&
              tableContent?.drag.onHandleKeyDown(tableRow.id.value, event)
            ) {
              event.preventDefault();
              event.stopPropagation();
              return;
            }
            pressProps.onKeydown(event);
          },
          onBlur: (event: FocusEvent) => {
            pressProps.onBlur(event);
            focusProps.onBlur(event);
          },
          as: props.as,
          type: forwardsButtonProps ? props.type : undefined,
          class: className.value,
          ...dataAttrs.value,
          disabled: forwardsButtonProps ? disabled || undefined : undefined,
          "aria-disabled": disabled ? "true" : undefined,
          "aria-busy": props.isPending ? "true" : undefined,
          ...(slotName.value === "chevron" && tableRow
            ? { "aria-expanded": tableRow.isExpanded.value ? "true" : "false" }
            : isDisclosureTrigger.value
              ? {
                  "aria-expanded": disclosure?.isExpanded.value ? "true" : "false",
                  "aria-controls": disclosure?.panelId.value,
                  id: disclosure?.triggerId.value,
                }
              : isOverlayTrigger.value && overlayRoot && overlayRoot.kind !== "tooltip"
                ? { "aria-expanded": overlayRoot.isOpen.value ? "true" : "false" }
                : {}),
          ref: (el: unknown) => {
            const node = el as { $el?: HTMLElement } | HTMLElement | null;
            const dom =
              node && typeof node === "object" && "$el" in node
                ? node.$el
                : (node as HTMLElement | null);
            if (dom instanceof HTMLElement && slotName.value === "drag") {
              dom.setAttribute("slot", "drag");
            }
            if (!isOverlayTrigger.value || !overlayRoot) return;
            if (dom instanceof HTMLElement) overlayRoot.triggerEl.value = dom;
          },
        },
        () => slots.default?.(state) ?? slots.default?.(),
      );
    };
  },
});
