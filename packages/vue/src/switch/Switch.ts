import { computed, defineComponent, h, inject, provide, useAttrs, type PropType } from "vue";
import {
  BehaviorElement,
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
  usePress,
  type PressEvent,
} from "@hero-ui-vue/behavior";
import { switchVariants } from "@heroui/styles";
import {
  createFieldContext,
  fieldContextKey,
  useControllableValue,
  useInheritedDisabled,
} from "../field";
import { normalizeClass, omitClass } from "../utils/class-name";
import { switchContextKey, type SwitchFieldRenderProps, type SwitchSize } from "./context";

export type { SwitchFieldRenderProps, SwitchSize };

export const SwitchRoot = defineComponent({
  name: "HeroSwitch",
  inheritAttrs: false,
  props: {
    size: { type: String as PropType<SwitchSize>, default: "md" },
    isSelected: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    defaultSelected: { type: Boolean, default: false },
    isDisabled: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    isInvalid: { type: Boolean, default: false },
    isReadOnly: { type: Boolean, default: false },
    isRequired: { type: Boolean, default: false },
    name: { type: String, default: undefined },
    value: { type: String, default: "on" },
    id: { type: String, default: undefined },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  emits: {
    "update:isSelected": (_value: boolean) => true,
    change: (_value: boolean) => true,
    press: (_event: PressEvent) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const isDisabled = useInheritedDisabled(computed(() => props.isDisabled));
    const { current, set } = useControllableValue<boolean>({
      modelValue: () => props.isSelected,
      value: () => props.isSelected,
      defaultValue: () => props.defaultSelected,
      fallback: false,
      onChange: (value) => {
        emit("update:isSelected", value);
        emit("change", value);
      },
    });
    const { field, validation } = createFieldContext({
      id: props.id,
      name: computed(() => props.name),
      isDisabled,
      isRequired: computed(() => props.isRequired),
      isReadOnly: computed(() => props.isReadOnly),
      isInvalidProp: computed(() => props.isInvalid),
      validationBehavior: computed(() => "native"),
      serverErrors: computed(() => []),
      labelAs: computed(() => "span" as const),
    });
    function toggle() {
      if (isDisabled.value || props.isReadOnly) return;
      set(!current.value);
    }
    const slotsFn = computed(() => switchVariants({ size: props.size }));
    const state = computed<SwitchFieldRenderProps>(() => ({
      isSelected: current.value,
      isDisabled: isDisabled.value,
      isReadOnly: props.isReadOnly,
      isInvalid: validation.value.isInvalid,
      isRequired: props.isRequired,
      isPressed: false,
      isHovered: false,
      isFocused: false,
      isFocusVisible: false,
    }));
    provide(fieldContextKey, field);
    provide(switchContextKey, { slots: slotsFn, state, toggle });
    const className = computed(() =>
      slotsFn.value.base({ class: normalizeClass(attrs.class) }),
    );
    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "switch",
        selected: current.value,
        disabled: isDisabled.value,
        invalid: validation.value.isInvalid,
      }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          ...dataAttrs.value,
        },
        () => [
          h("input", {
            type: "checkbox",
            role: "switch",
            id: field.inputId,
            name: field.name.value,
            value: props.value,
            checked: current.value,
            disabled: isDisabled.value || undefined,
            required: props.isRequired || undefined,
            "aria-hidden": "true",
            tabindex: -1,
            style: { position: "absolute", opacity: 0, pointerEvents: "none", margin: 0 },
          }),
          slots.default?.(state.value) ?? slots.default?.(),
        ],
      );
  },
});

export const SwitchContent = defineComponent({
  name: "HeroSwitchContent",
  inheritAttrs: false,
  props: { as: { type: [String, Object] as PropType<string | object>, default: "span" } },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(switchContextKey, null);
    const isDisabled = computed(() => ctx?.state.value.isDisabled ?? false);
    const { isPressed, pressProps } = usePress({
      isDisabled,
      onPress: (event) => {
        ctx?.toggle();
      },
    });
    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });
    const className = computed(() =>
      (ctx?.slots.value ?? switchVariants()).content({ class: normalizeClass(attrs.class) }),
    );
    const state = computed(() => ({
      ...(ctx?.state.value ?? {
        isSelected: false,
        isDisabled: false,
        isReadOnly: false,
        isInvalid: false,
        isRequired: false,
        isPressed: false,
        isHovered: false,
        isFocused: false,
        isFocusVisible: false,
      }),
      isPressed: isPressed.value,
      isHovered: isHovered.value,
      isFocused: isFocused.value,
      isFocusVisible: isFocusVisible.value,
    }));
    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "switch-content",
        pressed: isPressed.value,
        hovered: isHovered.value,
        focused: isFocused.value,
        focusVisible: isFocusVisible.value,
        selected: state.value.isSelected,
        disabled: state.value.isDisabled,
        invalid: state.value.isInvalid,
      }),
    );
    return () =>
      h(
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
          class: className.value,
          role: "switch",
          tabindex: state.value.isDisabled ? -1 : 0,
          "aria-checked": state.value.isSelected ? "true" : "false",
          "aria-disabled": state.value.isDisabled ? "true" : undefined,
          ...dataAttrs.value,
        },
        () => slots.default?.(state.value) ?? slots.default?.(),
      );
  },
});

function createSwitchPart(
  name: string,
  slotKey: "control" | "thumb" | "icon",
  dataSlot: string,
) {
  return defineComponent({
    name,
    inheritAttrs: false,
    props: { as: { type: [String, Object] as PropType<string | object>, default: "span" } },
    setup(props, { slots }) {
      const attrs = useAttrs();
      const ctx = inject(switchContextKey, null);
      const className = computed(() =>
        (ctx?.slots.value ?? switchVariants())[slotKey]({ class: normalizeClass(attrs.class) }),
      );
      return () =>
        h(
          BehaviorElement,
          {
            ...omitClass(attrs as Record<string, unknown>),
            as: props.as,
            class: className.value,
            "data-slot": dataSlot,
          },
          () => slots.default?.(),
        );
    },
  });
}

export const SwitchControl = createSwitchPart("HeroSwitchControl", "control", "switch-control");
export const SwitchThumb = createSwitchPart("HeroSwitchThumb", "thumb", "switch-thumb");
export const SwitchIcon = createSwitchPart("HeroSwitchIcon", "icon", "switch-icon");
