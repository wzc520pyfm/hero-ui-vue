import {
  computed,
  defineComponent,
  h,
  onBeforeUnmount,
  provide,
  ref,
  useAttrs,
  type CSSProperties,
  type PropType,
  type StyleValue,
} from "vue";
import {
  BehaviorElement,
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
  usePress,
} from "@hero-ui-vue/behavior";
import { colorSwatchPickerVariants, type ColorSwatchPickerVariants } from "@heroui/styles";
import {
  colorsEqual,
  getColorLuminance,
  normalizeColor,
  toColor,
  useOptionalColorValue,
  type Color,
  type ColorValue,
} from "../color";
import { useControllableValue } from "../field";
import { normalizeClass, omitClass } from "../utils/class-name";
import {
  colorSwatchPickerContextKey,
  colorSwatchPickerItemContextKey,
  useColorSwatchPicker,
  useColorSwatchPickerItem,
} from "./context";

export type ColorSwatchPickerLayout = NonNullable<ColorSwatchPickerVariants["layout"]>;
export type ColorSwatchPickerSize = NonNullable<ColorSwatchPickerVariants["size"]>;
export type ColorSwatchPickerVariant = NonNullable<ColorSwatchPickerVariants["variant"]>;

type RegisteredItem = {
  el: HTMLElement;
  color: { value: Color };
  disabled: { value: boolean };
};

export const ColorSwatchPickerRoot = defineComponent({
  name: "HeroColorSwatchPicker",
  inheritAttrs: false,
  props: {
    modelValue: { type: [String, Object] as PropType<ColorValue>, default: undefined },
    value: { type: [String, Object] as PropType<ColorValue>, default: undefined },
    defaultValue: { type: [String, Object] as PropType<ColorValue>, default: undefined },
    layout: { type: String as PropType<ColorSwatchPickerLayout>, default: "grid" },
    size: { type: String as PropType<ColorSwatchPickerSize>, default: "md" },
    variant: { type: String as PropType<ColorSwatchPickerVariant>, default: "circle" },
    isDisabled: { type: Boolean, default: false },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  emits: {
    "update:modelValue": (_value: Color) => true,
    "update:value": (_value: Color) => true,
    change: (_value: Color) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const inherited = useOptionalColorValue();
    const isLocallyManaged = computed(
      () => props.modelValue !== undefined || props.value !== undefined || props.defaultValue !== undefined,
    );
    const { current, set } = useControllableValue<ColorValue | undefined>({
      modelValue: () => props.modelValue,
      value: () => props.value,
      defaultValue: () => props.defaultValue,
      fallback: undefined,
      onChange: (value) => {
        if (value == null) return;
        const color = normalizeColor(value);
        emit("update:modelValue", color);
        emit("update:value", color);
        emit("change", color);
      },
    });
    const selected = computed(() => {
      if (!isLocallyManaged.value && inherited) return inherited.value.value;
      return current.value != null ? toColor(current.value) : null;
    });
    const items: RegisteredItem[] = [];
    function register(item: RegisteredItem) {
      items.push(item);
      return () => {
        const index = items.indexOf(item);
        if (index >= 0) items.splice(index, 1);
      };
    }
    function focusByOffset(offset: number) {
      const enabled = items.filter((item) => !item.disabled.value);
      if (!enabled.length) return;
      const selectedColor = selected.value;
      const currentIndex = selectedColor
        ? enabled.findIndex((item) => colorsEqual(item.color.value, selectedColor))
        : -1;
      const start = currentIndex >= 0 ? currentIndex : 0;
      const next = enabled[(start + offset + enabled.length) % enabled.length];
      if (!next) return;
      set(next.color.value);
      next.el.focus();
    }
    provide(colorSwatchPickerContextKey, {
      slots: computed(() =>
        colorSwatchPickerVariants({
          layout: props.layout,
          size: props.size,
          variant: props.variant,
        }),
      ),
      value: selected,
      setValue: (color) => {
        if (props.isDisabled) return;
        if (!isLocallyManaged.value && inherited) {
          inherited.setValue(color);
          emit("update:modelValue", color);
          emit("update:value", color);
          emit("change", color);
          return;
        }
        set(color);
      },
      isDisabled: computed(() => props.isDisabled),
      register,
    });
    const className = computed(() =>
      colorSwatchPickerVariants({
        layout: props.layout,
        size: props.size,
        variant: props.variant,
      }).base({ class: normalizeClass(attrs.class) }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "color-swatch-picker",
          role: "listbox",
          "aria-disabled": props.isDisabled || undefined,
          "aria-orientation": props.layout === "stack" ? "vertical" : "horizontal",
          "aria-label": (attrs["aria-label"] as string | undefined) ?? "Color swatches",
          onKeydown: (event: KeyboardEvent) => {
            if (props.isDisabled) return;
            if (event.key === "ArrowRight" || event.key === "ArrowDown") {
              event.preventDefault();
              focusByOffset(1);
            } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
              event.preventDefault();
              focusByOffset(-1);
            }
          },
        },
        () => slots.default?.(),
      );
  },
});

export const ColorSwatchPickerItem = defineComponent({
  name: "HeroColorSwatchPickerItem",
  inheritAttrs: false,
  props: {
    color: { type: [String, Object] as PropType<ColorValue>, required: true },
    isDisabled: { type: Boolean, default: false },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const picker = useColorSwatchPicker();
    const color = computed(() => normalizeColor(props.color));
    const isDisabled = computed(() => (picker?.isDisabled.value ?? false) || props.isDisabled);
    const isSelected = computed(() => {
      const current = picker?.value.value;
      return current != null && colorsEqual(current, color.value);
    });
    provide(colorSwatchPickerItemContextKey, {
      color,
      isSelected,
      isDisabled,
    });
    const hostRef = ref<HTMLElement | null>(null);
    let unregister: (() => void) | undefined;
    function setElement(el: unknown) {
      unregister?.();
      unregister = undefined;
      const node = el && typeof el === "object" && "$el" in el ? (el as { $el: unknown }).$el : el;
      hostRef.value = node instanceof HTMLElement ? node : null;
      if (hostRef.value) {
        unregister = picker?.register({
          el: hostRef.value,
          color,
          disabled: isDisabled,
        });
      }
    }
    onBeforeUnmount(() => unregister?.());
    const { isPressed, pressProps } = usePress({
      isDisabled,
      onPress: () => picker?.setValue(color.value),
    });
    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });
    const className = computed(() =>
      (picker?.slots.value ?? colorSwatchPickerVariants()).item({
        class: normalizeClass(attrs.class),
      }),
    );
    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "color-swatch-picker-item",
        selected: isSelected.value,
        disabled: isDisabled.value,
        pressed: isPressed.value,
        hovered: isHovered.value,
        focused: isFocused.value,
        focusVisible: isFocusVisible.value,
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
          ref: setElement,
          as: props.as,
          class: className.value,
          style: {
            ...(attrs.style as CSSProperties | undefined),
            ["--color-swatch-current" as string]: color.value.toString("css"),
          },
          tabindex: isDisabled.value ? -1 : isSelected.value || picker?.value.value == null ? 0 : -1,
          role: "option",
          "aria-selected": isSelected.value,
          "aria-disabled": isDisabled.value || undefined,
          "aria-label": color.value.toString("hex"),
          ...dataAttrs.value,
        },
        () => slots.default?.(),
      );
  },
});

export const ColorSwatchPickerSwatch = defineComponent({
  name: "HeroColorSwatchPickerSwatch",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const picker = useColorSwatchPicker();
    const item = useColorSwatchPickerItem();
    const className = computed(() =>
      (picker?.slots.value ?? colorSwatchPickerVariants()).swatch({
        class: normalizeClass(attrs.class),
      }),
    );
    return () => {
      const rest = omitClass(attrs as Record<string, unknown>);
      delete rest.style;
      const colorCss = item?.color.value.toString("css");
      return h(
        BehaviorElement,
        {
          ...rest,
          as: props.as,
          class: className.value,
          "data-slot": "color-swatch-picker-swatch",
          style: [
            {
              backgroundColor: colorCss,
              forcedColorAdjust: "none",
              ["--color-swatch-current" as string]: colorCss,
            },
            attrs.style as StyleValue,
          ],
        },
        () => slots.default?.(),
      );
    };
  },
});

const DefaultCheckmark = () =>
  h(
    "svg",
    {
      "aria-hidden": "true",
      "data-slot": "color-swatch-picker-checkmark",
      fill: "none",
      role: "presentation",
      stroke: "currentColor",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "stroke-width": 1.5,
      viewBox: "0 0 12 12",
    },
    [h("polyline", { points: "2.5 6 5 8.5 9.5 3" })],
  );

export const ColorSwatchPickerIndicator = defineComponent({
  name: "HeroColorSwatchPickerIndicator",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "span" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const picker = useColorSwatchPicker();
    const item = useColorSwatchPickerItem();
    const isLightColor = computed(() =>
      item?.color.value ? getColorLuminance(item.color.value) > 0.5 : false,
    );
    const className = computed(() =>
      (picker?.slots.value ?? colorSwatchPickerVariants()).indicator({
        class: normalizeClass(attrs.class),
      }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "color-swatch-picker-indicator",
          "data-light-color": isLightColor.value ? "true" : undefined,
          "aria-hidden": "true",
        },
        () => slots.default?.() ?? DefaultCheckmark(),
      );
  },
});

export const ColorSwatchPicker = Object.assign(ColorSwatchPickerRoot, {
  Root: ColorSwatchPickerRoot,
  Item: ColorSwatchPickerItem,
  Swatch: ColorSwatchPickerSwatch,
  Indicator: ColorSwatchPickerIndicator,
});
