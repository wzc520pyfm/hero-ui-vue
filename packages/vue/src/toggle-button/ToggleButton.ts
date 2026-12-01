import { computed, defineComponent, h, inject, ref, useAttrs, type PropType } from "vue";
import {
  BehaviorElement,
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
  usePress,
  type PressEvent,
} from "@hero-ui-vue/behavior";
import { toggleButtonVariants, type ToggleButtonVariants } from "@heroui/styles";
import { normalizeClass, omitClass } from "../utils/class-name";
import { disabledContextKey } from "../field";
import {
  TOGGLE_BUTTON_GROUP_CHILD,
  toggleButtonGroupContextKey,
} from "./context";

export type ToggleButtonVariant = NonNullable<ToggleButtonVariants["variant"]>;
export type ToggleButtonSize = NonNullable<ToggleButtonVariants["size"]>;

export type ToggleButtonSlotState = {
  isSelected: boolean;
  isPressed: boolean;
  isHovered: boolean;
  isFocused: boolean;
  isFocusVisible: boolean;
  isDisabled: boolean;
};

export const ToggleButton = defineComponent({
  name: "HeroToggleButton",
  inheritAttrs: false,
  props: {
    variant: {
      type: String as PropType<ToggleButtonVariant>,
      default: undefined,
    },
    size: {
      type: String as PropType<ToggleButtonSize>,
      default: undefined,
    },
    isIconOnly: {
      type: Boolean,
      default: false,
    },
    fullWidth: {
      type: Boolean,
      default: false,
    },
    isSelected: {
      type: Boolean as PropType<boolean | undefined>,
      default: undefined,
    },
    defaultSelected: {
      type: Boolean,
      default: false,
    },
    isDisabled: {
      type: Boolean as PropType<boolean | undefined>,
      default: undefined,
    },
    id: {
      type: [String, Number] as PropType<string | number>,
      default: undefined,
    },
    type: {
      type: String as PropType<"button" | "submit" | "reset">,
      default: "button",
    },
    [TOGGLE_BUTTON_GROUP_CHILD]: {
      type: Boolean,
      default: false,
    },
  },
  emits: {
    press: (_event: PressEvent) => true,
    change: (_isSelected: boolean) => true,
    "update:isSelected": (_isSelected: boolean) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const group = inject(toggleButtonGroupContextKey, null);
    const fieldsetDisabled = inject(disabledContextKey, null);
    const unmanaged = ref(props.defaultSelected);

    const inGroup = computed(() => Boolean(props[TOGGLE_BUTTON_GROUP_CHILD] && group));
    const key = computed(() => (props.id != null ? String(props.id) : undefined));

    const inherited = computed(() => {
      const fromGroup = inGroup.value ? group?.value : undefined;
      // react-aria 3.53.1 (Hero UI 3.2.8) disables a group item with
      // `props.isDisabled || state.isDisabled`, so an explicit false does not
      // override the group. Fieldset's ToggleButtonContext is merged first:
      // an omitted isDisabled inherits it, and an explicit false does not.
      const fromFieldset = props.isDisabled ?? fieldsetDisabled?.isDisabled.value ?? false;
      const isDisabled = inGroup.value
        ? Boolean(fromFieldset) || Boolean(fromGroup?.isDisabled)
        : fromFieldset;
      return {
        variant: props.variant ?? "default",
        size: props.size ?? fromGroup?.size ?? "md",
        isDisabled,
      };
    });

    const isSelected = computed(() => {
      if (inGroup.value && key.value != null) {
        return group!.value.isSelected(key.value);
      }
      if (props.isSelected !== undefined) return props.isSelected;
      return unmanaged.value;
    });

    const isDisabled = computed(() => inherited.value.isDisabled);

    function setSelected(next: boolean) {
      if (inGroup.value && key.value != null) {
        const current = group!.value.isSelected(key.value);
        if (current === next) return;
        group!.value.toggle(key.value);
        const updated = group!.value.isSelected(key.value);
        if (updated === current) return;
        emit("update:isSelected", updated);
        emit("change", updated);
        return;
      }
      if (props.isSelected === undefined) unmanaged.value = next;
      emit("update:isSelected", next);
      emit("change", next);
    }

    const { isPressed, pressProps } = usePress({
      isDisabled,
      onPress: (event) => {
        setSelected(!isSelected.value);
        emit("press", event);
      },
    });
    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });

    const className = computed(() =>
      toggleButtonVariants({
        variant: inherited.value.variant,
        size: inherited.value.size,
        isIconOnly: props.isIconOnly,
        fullWidth: props.fullWidth,
        class: normalizeClass(attrs.class),
      }),
    );

    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "toggle-button",
        pressed: isPressed.value,
        hovered: isHovered.value,
        focused: isFocused.value,
        focusVisible: isFocusVisible.value,
        disabled: inherited.value.isDisabled,
        selected: isSelected.value,
      }),
    );

    const slotState = computed<ToggleButtonSlotState>(() => ({
      isSelected: isSelected.value,
      isPressed: isPressed.value,
      isHovered: isHovered.value,
      isFocused: isFocused.value,
      isFocusVisible: isFocusVisible.value,
      isDisabled: inherited.value.isDisabled,
    }));

    const singleSelection = computed(
      () => inGroup.value && group?.value.selectionMode === "single",
    );

    return () => {
      const state = slotState.value;
      const disabled = inherited.value.isDisabled;
      const radio = singleSelection.value;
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
          as: "button",
          type: props.type,
          id: props.id,
          role: radio ? "radio" : undefined,
          class: className.value,
          ...dataAttrs.value,
          disabled: disabled || undefined,
          "aria-disabled": disabled ? "true" : undefined,
          "aria-pressed": radio ? undefined : isSelected.value ? "true" : "false",
          "aria-checked": radio ? (isSelected.value ? "true" : "false") : undefined,
        },
        () => slots.default?.(state) ?? slots.default?.(),
      );
    };
  },
});
