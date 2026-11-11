import { computed, defineComponent, h, inject, onBeforeUnmount, provide, ref, useAttrs, type PropType } from "vue";
import {
  BehaviorElement,
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
  usePress,
} from "@hero-ui-vue/behavior";
import { radioVariants } from "@heroui/styles";
import { createFieldContext, fieldContextKey, useInheritedDisabled } from "../field";
import { radioGroupContextKey } from "../radio-group/context";
import { normalizeClass, omitClass } from "../utils/class-name";
import { radioContextKey, type RadioFieldRenderProps } from "./context";

export type { RadioFieldRenderProps };

export const RadioRoot = defineComponent({
  name: "HeroRadio",
  inheritAttrs: false,
  props: {
    value: { type: String, required: true },
    isDisabled: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    name: { type: String, default: undefined },
    id: { type: String, default: undefined },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const group = inject(radioGroupContextKey, null);
    const isDisabled = useInheritedDisabled(
      computed(() => props.isDisabled ?? group?.isDisabled.value),
    );
    const isSelected = computed(() => group?.value.value === props.value);
    const { field } = createFieldContext({
      id: props.id,
      name: computed(() => props.name ?? group?.name.value),
      isDisabled,
      isRequired: computed(() => group?.isRequired.value ?? false),
      isReadOnly: computed(() => group?.isReadOnly.value ?? false),
      isInvalidProp: computed(() => group?.isInvalid.value),
      validationBehavior: computed(() => "native"),
      serverErrors: computed(() => []),
      labelAs: computed(() => "span" as const),
    });
    function select() {
      if (isDisabled.value || group?.isReadOnly.value) return;
      group?.setValue(props.value);
    }
    const slotsFn = computed(() => radioVariants());
    const state = computed<RadioFieldRenderProps>(() => ({
      isSelected: isSelected.value,
      isDisabled: isDisabled.value,
      isReadOnly: group?.isReadOnly.value ?? false,
      isInvalid: group?.isInvalid.value ?? false,
      isRequired: group?.isRequired.value ?? false,
      isPressed: false,
      isHovered: false,
      isFocused: false,
      isFocusVisible: false,
    }));
    provide(fieldContextKey, field);
    provide(radioContextKey, { slots: slotsFn, state, select });

    const hostRef = ref<HTMLElement | null>(null);
    function setElement(el: unknown) {
      const node = el && typeof el === "object" && "$el" in el ? (el as { $el: unknown }).$el : el;
      hostRef.value = node instanceof HTMLElement ? node : null;
      if (hostRef.value) group?.register(hostRef.value, props.value);
    }
    onBeforeUnmount(() => {
      /* register() returns unregister; called in setter each time */
    });

    const className = computed(() =>
      slotsFn.value.base({ class: normalizeClass(attrs.class) }),
    );
    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "radio",
        selected: isSelected.value,
        disabled: isDisabled.value,
        invalid: group?.isInvalid.value ?? false,
      }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ref: setElement,
          as: props.as,
          class: className.value,
          ...dataAttrs.value,
        },
        () => [
          h("input", {
            type: "radio",
            id: field.inputId,
            name: field.name.value,
            value: props.value,
            checked: isSelected.value,
            disabled: isDisabled.value || undefined,
            "aria-hidden": "true",
            tabindex: -1,
            style: { position: "absolute", opacity: 0, pointerEvents: "none", margin: 0 },
          }),
          slots.default?.(state.value) ?? slots.default?.(),
        ],
      );
  },
});

export const RadioContent = defineComponent({
  name: "HeroRadioContent",
  inheritAttrs: false,
  props: { as: { type: [String, Object] as PropType<string | object>, default: "span" } },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(radioContextKey, null);
    const isDisabled = computed(() => ctx?.state.value.isDisabled ?? false);
    const { isPressed, pressProps } = usePress({ isDisabled, onPress: () => ctx?.select() });
    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });
    const className = computed(() =>
      (ctx?.slots.value ?? radioVariants()).content({ class: normalizeClass(attrs.class) }),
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
        slot: "radio-content",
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
          role: "radio",
          tabindex: state.value.isDisabled ? -1 : state.value.isSelected ? 0 : -1,
          "aria-checked": state.value.isSelected ? "true" : "false",
          "aria-disabled": state.value.isDisabled ? "true" : undefined,
          ...dataAttrs.value,
        },
        () => slots.default?.(state.value) ?? slots.default?.(),
      );
  },
});

export const RadioControl = defineComponent({
  name: "HeroRadioControl",
  inheritAttrs: false,
  props: { as: { type: [String, Object] as PropType<string | object>, default: "span" } },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(radioContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? radioVariants()).control({ class: normalizeClass(attrs.class) }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "radio-control",
        },
        () => slots.default?.(),
      );
  },
});

export const RadioIndicator = defineComponent({
  name: "HeroRadioIndicator",
  inheritAttrs: false,
  props: { as: { type: [String, Object] as PropType<string | object>, default: "span" } },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(radioContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? radioVariants()).indicator({ class: normalizeClass(attrs.class) }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "radio-indicator",
          "aria-hidden": "true",
        },
        () => slots.default?.(ctx?.state.value) ?? slots.default?.(),
      );
  },
});
