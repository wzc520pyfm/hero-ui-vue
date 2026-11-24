import {
  computed,
  defineComponent,
  h,
  inject,
  provide,
  ref,
  useAttrs,
  type CSSProperties,
  type InjectionKey,
  type PropType,
} from "vue";
import {
  BehaviorElement,
  toHeroDataAttrs,
  useFocusVisible,
} from "@hero-ui-vue/behavior";
import { colorSliderVariants } from "@heroui/styles";
import {
  type Color,
  type ColorChannel,
  type ColorSpace,
  type ColorValue,
} from "../color";
import { useBoundColorValue } from "../color/use-color-value";
import {
  getColorSliderDisplayColor,
  getColorSliderTrackBackground,
  snapValueToStep,
} from "../color/gradients";
import { localeDirection, resolveLocale } from "../i18n";
import { normalizeClass, omitClass } from "../utils/class-name";
import { colorSliderContextKey, useColorSlider } from "./context";

const DEFAULT_COLOR = "hsl(0, 100%, 50%)";

const CHANNEL_TO_REQUIRED_COLORSPACE: Partial<Record<ColorChannel, ColorSpace>> = {
  red: "rgb",
  green: "rgb",
  blue: "rgb",
  lightness: "hsl",
  brightness: "hsb",
};

const HSL_HSB_ONLY = new Set<ColorChannel>(["hue", "saturation"]);

function warnInDev(message: string) {
  if (typeof process !== "undefined" && process.env?.["NODE_ENV"] !== "production") {
    console.warn(message);
  }
}

export function getValidColorSpace(
  channel: ColorChannel,
  colorSpace: ColorSpace | undefined,
): ColorSpace | undefined {
  const requiredSpace = CHANNEL_TO_REQUIRED_COLORSPACE[channel];
  if (requiredSpace && colorSpace && colorSpace !== requiredSpace) {
    warnInDev(
      `[HeroUI ColorSlider] Invalid combination: channel="${channel}" requires colorSpace="${requiredSpace}", ` +
        `but received colorSpace="${colorSpace}". Auto-correcting to "${requiredSpace}".`,
    );
    return requiredSpace;
  }
  if (HSL_HSB_ONLY.has(channel) && colorSpace === "rgb") {
    warnInDev(
      `[HeroUI ColorSlider] Invalid combination: channel="${channel}" is not available in RGB color space. ` +
        `Use colorSpace="hsl" or colorSpace="hsb" instead. Auto-correcting to "hsl".`,
    );
    return "hsl";
  }
  return colorSpace;
}

function resolveSliderSpace(channel: ColorChannel, colorSpace: ColorSpace | undefined, color: Color): ColorSpace {
  const valid = getValidColorSpace(channel, colorSpace);
  if (valid) return valid;
  if (CHANNEL_TO_REQUIRED_COLORSPACE[channel]) return CHANNEL_TO_REQUIRED_COLORSPACE[channel]!;
  if (HSL_HSB_ONLY.has(channel)) {
    return color.getColorSpace() === "rgb" ? "hsl" : color.getColorSpace();
  }
  return color.getColorSpace();
}

type TrackHandlers = {
  setTrackEl: (el: HTMLElement | null) => void;
  onPointerDown: (event: PointerEvent) => void;
  onPointerMove: (event: PointerEvent) => void;
  onPointerUp: () => void;
};

const trackHandlersKey: InjectionKey<TrackHandlers> = Symbol("hero-color-slider-track-handlers");

export const ColorSliderRoot = defineComponent({
  name: "HeroColorSlider",
  inheritAttrs: false,
  props: {
    channel: { type: String as PropType<ColorChannel>, required: true },
    colorSpace: { type: String as PropType<ColorSpace>, default: undefined },
    modelValue: { type: [String, Object] as PropType<ColorValue>, default: undefined },
    value: { type: [String, Object] as PropType<ColorValue>, default: undefined },
    defaultValue: { type: [String, Object] as PropType<ColorValue>, default: undefined },
    orientation: { type: String as PropType<"horizontal" | "vertical">, default: "horizontal" },
    isDisabled: { type: Boolean, default: false },
    name: { type: String, default: undefined },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  emits: {
    "update:modelValue": (_value: Color) => true,
    "update:value": (_value: Color) => true,
    change: (_value: Color) => true,
    "change-end": (_value: Color) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const isDragging = ref(false);
    const trackRef = ref<HTMLElement | null>(null);
    const { color, setColor } = useBoundColorValue({
      modelValue: () => props.modelValue,
      value: () => props.value,
      defaultValue: () => props.defaultValue,
      fallback: DEFAULT_COLOR,
      onChange: (value) => {
        emit("update:modelValue", value);
        emit("update:value", value);
        emit("change", value);
      },
    });
    const resolved = computed(() => {
      const space = resolveSliderSpace(props.channel, props.colorSpace, color.value);
      return color.value.getColorSpace() === space ? color.value : color.value.toFormat(space);
    });
    const channel = computed(() => props.channel);
    const range = computed(() => resolved.value.getChannelRange(channel.value));
    const percent = computed(() => {
      const { minValue, maxValue } = range.value;
      const value = resolved.value.getChannelValue(channel.value);
      return maxValue === minValue ? 0 : (value - minValue) / (maxValue - minValue);
    });
    const displayColor = computed(() => getColorSliderDisplayColor(resolved.value, channel.value));
    const formattedValue = computed(() => resolved.value.formatChannelValue(channel.value));
    const direction = computed(() => localeDirection(resolveLocale()));
    const trackBackground = computed(() =>
      getColorSliderTrackBackground(resolved.value, channel.value, props.orientation, direction.value),
    );
    const edgeColors = computed(() => {
      const { minValue, maxValue } = range.value;
      return {
        start: displayColor.value.withChannelValue(channel.value, minValue).toString("css"),
        end: displayColor.value.withChannelValue(channel.value, maxValue).toString("css"),
      };
    });

    function applyFromPoint(clientX: number, clientY: number) {
      if (props.isDisabled) return;
      const el = trackRef.value;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      let ratio: number;
      if (props.orientation === "vertical") {
        ratio = rect.height === 0 ? 0 : 1 - (clientY - rect.top) / rect.height;
      } else {
        ratio = rect.width === 0 ? 0 : (clientX - rect.left) / rect.width;
        if (direction.value === "rtl") ratio = 1 - ratio;
      }
      ratio = Math.min(1, Math.max(0, ratio));
      const { minValue, maxValue, step } = range.value;
      const nextValue = snapValueToStep(minValue + ratio * (maxValue - minValue), minValue, maxValue, step);
      setColor(resolved.value.withChannelValue(channel.value, nextValue));
    }

    function endDrag() {
      if (!isDragging.value) return;
      isDragging.value = false;
      emit("change-end", resolved.value);
    }

    function onTrackPointerDown(event: PointerEvent) {
      if (props.isDisabled || event.button !== 0) return;
      isDragging.value = true;
      const el = event.currentTarget as HTMLElement;
      try {
        el.setPointerCapture(event.pointerId);
      } catch {
        // happy-dom
      }
      applyFromPoint(event.clientX, event.clientY);
      el.querySelector<HTMLElement>('[data-slot="color-slider-thumb"]')?.focus();
    }

    function onTrackPointerMove(event: PointerEvent) {
      if (!isDragging.value || props.isDisabled) return;
      applyFromPoint(event.clientX, event.clientY);
    }

    function onKeyDown(event: KeyboardEvent) {
      if (props.isDisabled) return;
      const current = resolved.value;
      const { minValue, maxValue, step, pageSize } = range.value;
      const value = current.getChannelValue(channel.value);
      const delta = event.shiftKey ? pageSize : step;
      let nextValue: number | null = null;
      const rtl = props.orientation !== "vertical" && direction.value === "rtl";
      switch (event.key) {
        case "ArrowLeft":
          nextValue = value + (rtl ? delta : -delta);
          break;
        case "ArrowDown":
          nextValue = value - delta;
          break;
        case "ArrowRight":
          nextValue = value + (rtl ? -delta : delta);
          break;
        case "ArrowUp":
          nextValue = value + delta;
          break;
        case "Home":
          nextValue = minValue;
          break;
        case "End":
          nextValue = maxValue;
          break;
        case "PageUp":
          nextValue = value + pageSize;
          break;
        case "PageDown":
          nextValue = value - pageSize;
          break;
        default:
          return;
      }
      event.preventDefault();
      const snapped = snapValueToStep(nextValue, minValue, maxValue, step);
      const next = current.withChannelValue(channel.value, snapped);
      setColor(next);
      emit("change-end", next);
    }

    provide(colorSliderContextKey, {
      slots: computed(() => colorSliderVariants()),
      color: resolved,
      channel,
      orientation: computed(() => props.orientation),
      direction,
      isDisabled: computed(() => props.isDisabled),
      isDragging,
      percent,
      displayColor,
      formattedValue,
      trackBackground,
      edgeColors,
    });

    // Expose track pointer handlers via context by attaching on Track.
    const className = computed(() =>
      colorSliderVariants().base({ class: normalizeClass(attrs.class) }),
    );
    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "color-slider",
        disabled: props.isDisabled,
      }),
    );

    provide(trackHandlersKey, {
      setTrackEl: (el: HTMLElement | null) => {
        trackRef.value = el;
      },
      onPointerDown: onTrackPointerDown,
      onPointerMove: onTrackPointerMove,
      onPointerUp: endDrag,
    });

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          ...dataAttrs.value,
          "data-orientation": props.orientation,
          "data-direction": direction.value,
          dir: direction.value,
          "aria-disabled": props.isDisabled || undefined,
          "aria-orientation": props.orientation,
          onKeydown: onKeyDown,
        },
        () => [
          slots.default?.(),
          props.name
            ? h("input", {
                type: "hidden",
                name: props.name,
                value: String(resolved.value.getChannelValue(channel.value)),
                disabled: props.isDisabled || undefined,
              })
            : null,
        ],
      );
  },
});

export const ColorSliderOutput = defineComponent({
  name: "HeroColorSliderOutput",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "output" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const slider = useColorSlider();
    const className = computed(() =>
      (slider?.slots.value ?? colorSliderVariants()).output({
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
          "data-slot": "color-slider-output",
        },
        () => slots.default?.() ?? slider?.formattedValue.value ?? "",
      );
  },
});

export const ColorSliderTrack = defineComponent({
  name: "HeroColorSliderTrack",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const slider = useColorSlider();
    const handlers = inject(trackHandlersKey, null);
    const className = computed(() =>
      (slider?.slots.value ?? colorSliderVariants()).track({
        class: normalizeClass(attrs.class),
      }),
    );
    function setElement(el: unknown) {
      const node = el && typeof el === "object" && "$el" in el ? (el as { $el: unknown }).$el : el;
      handlers?.setTrackEl(node instanceof HTMLElement ? node : null);
    }
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ref: setElement,
          as: props.as,
          class: className.value,
          "data-slot": "color-slider-track",
          style: {
            ...(attrs.style as CSSProperties | undefined),
            ["--color-slider-gradient" as string]: slider?.trackBackground.value,
            background: slider
              ? "var(--color-slider-gradient), repeating-conic-gradient(#efefef 0% 25%, #f7f7f7 0% 50%) 50% / 16px 16px"
              : undefined,
            ["--track-start-color" as string]: slider?.edgeColors.value.start,
            ["--track-end-color" as string]: slider?.edgeColors.value.end,
            forcedColorAdjust: "none",
            touchAction: "none",
            position: "relative",
          },
          onPointerdown: handlers?.onPointerDown,
          onPointermove: handlers?.onPointerMove,
          onPointerup: handlers?.onPointerUp,
          onPointercancel: handlers?.onPointerUp,
        },
        () => slots.default?.(),
      );
  },
});

export const ColorSliderThumb = defineComponent({
  name: "HeroColorSliderThumb",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const slider = useColorSlider();
    const isDisabled = computed(() => slider?.isDisabled.value ?? false);
    const { isFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });
    const className = computed(() =>
      (slider?.slots.value ?? colorSliderVariants()).thumb({
        class: normalizeClass(attrs.class),
      }),
    );
    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "color-slider-thumb",
        disabled: isDisabled.value,
        focused: isFocused.value,
        focusVisible: isFocusVisible.value,
      }),
    );
    return () => {
      const orientation = slider?.orientation.value ?? "horizontal";
      const percent = slider?.percent.value ?? 0;
      const rtl = orientation !== "vertical" && slider?.direction.value === "rtl";
      const position: CSSProperties =
        orientation === "vertical"
          ? { bottom: `${percent * 100}%`, left: "50%", transform: "translate(-50%, 50%)" }
          : rtl
            ? { right: `${percent * 100}%`, top: "50%", transform: "translate(50%, -50%)" }
            : { left: `${percent * 100}%`, top: "50%", transform: "translate(-50%, -50%)" };
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...focusProps,
          as: props.as,
          class: className.value,
          style: {
            ...(attrs.style as CSSProperties | undefined),
            ...position,
            backgroundColor: isDisabled.value
              ? undefined
              : slider?.displayColor.value.toString("css"),
            forcedColorAdjust: "none",
            touchAction: "none",
          },
          tabindex: isDisabled.value ? -1 : 0,
          role: "slider",
          "aria-disabled": isDisabled.value || undefined,
          "aria-orientation": orientation,
          "aria-valuenow": slider?.color.value.getChannelValue(slider.channel.value),
          "aria-valuemin": slider ? slider.color.value.getChannelRange(slider.channel.value).minValue : undefined,
          "aria-valuemax": slider ? slider.color.value.getChannelRange(slider.channel.value).maxValue : undefined,
          "aria-valuetext": slider?.formattedValue.value,
          "data-dragging": slider?.isDragging.value ? "true" : undefined,
          ...dataAttrs.value,
        },
        () => slots.default?.(),
      );
    };
  },
});

export const ColorSlider = Object.assign(ColorSliderRoot, {
  Root: ColorSliderRoot,
  Output: ColorSliderOutput,
  Track: ColorSliderTrack,
  Thumb: ColorSliderThumb,
});
