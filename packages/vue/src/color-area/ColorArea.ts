import {
  computed,
  defineComponent,
  h,
  provide,
  ref,
  useAttrs,
  type CSSProperties,
  type PropType,
} from "vue";
import {
  BehaviorElement,
  toHeroDataAttrs,
  useFocusVisible,
} from "@hero-ui-vue/behavior";
import { colorAreaVariants } from "@heroui/styles";
import {
  type Color,
  type ColorChannel,
  type ColorSpace,
  type ColorValue,
} from "../color";
import { useBoundColorValue } from "../color/use-color-value";
import {
  getColorAreaBackground,
  inferColorSpace,
  snapValueToStep,
} from "../color/gradients";
import { localeDirection, resolveLocale } from "../i18n";
import { normalizeClass, omitClass } from "../utils/class-name";
import { colorAreaContextKey, useColorArea } from "./context";

const DEFAULT_COLOR = "hsb(0, 100%, 100%)";

function setChannel(color: Color, channel: ColorChannel, value: number): Color {
  const range = color.getChannelRange(channel);
  const next = snapValueToStep(value, range.minValue, range.maxValue, range.step);
  return color.withChannelValue(channel, next);
}

export const ColorAreaRoot = defineComponent({
  name: "HeroColorArea",
  inheritAttrs: false,
  props: {
    modelValue: { type: [String, Object] as PropType<ColorValue>, default: undefined },
    value: { type: [String, Object] as PropType<ColorValue>, default: undefined },
    defaultValue: { type: [String, Object] as PropType<ColorValue>, default: undefined },
    xChannel: { type: String as PropType<ColorChannel>, default: "saturation" },
    yChannel: { type: String as PropType<ColorChannel>, default: "brightness" },
    colorSpace: { type: String as PropType<ColorSpace>, default: undefined },
    isDisabled: { type: Boolean, default: false },
    showDots: { type: Boolean, default: false },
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
      const space = inferColorSpace(props.colorSpace, props.xChannel, props.yChannel, color.value);
      return color.value.getColorSpace() === space ? color.value : color.value.toFormat(space);
    });
    const xChannel = computed(() => resolved.value.getColorSpaceAxes({
      xChannel: props.xChannel,
      yChannel: props.yChannel,
    }).xChannel);
    const yChannel = computed(() => resolved.value.getColorSpaceAxes({
      xChannel: props.xChannel,
      yChannel: props.yChannel,
    }).yChannel);
    const thumbPosition = computed(() => {
      const current = resolved.value;
      const xRange = current.getChannelRange(xChannel.value);
      const yRange = current.getChannelRange(yChannel.value);
      const xValue = current.getChannelValue(xChannel.value);
      const yValue = current.getChannelValue(yChannel.value);
      return {
        x: (xValue - xRange.minValue) / (xRange.maxValue - xRange.minValue),
        y: 1 - (yValue - yRange.minValue) / (yRange.maxValue - yRange.minValue),
      };
    });
    const direction = computed(() => localeDirection(resolveLocale()));
    const background = computed(() =>
      getColorAreaBackground(resolved.value, xChannel.value, yChannel.value, direction.value),
    );

    function applyFromPoint(clientX: number, clientY: number, el: HTMLElement) {
      if (props.isDisabled) return;
      const rect = el.getBoundingClientRect();
      let x = rect.width === 0 ? 0 : (clientX - rect.left) / rect.width;
      if (direction.value === "rtl") x = 1 - x;
      const y = rect.height === 0 ? 0 : (clientY - rect.top) / rect.height;
      const current = resolved.value;
      const xRange = current.getChannelRange(xChannel.value);
      const yRange = current.getChannelRange(yChannel.value);
      let next = current;
      const xValue = snapValueToStep(
        xRange.minValue + Math.min(1, Math.max(0, x)) * (xRange.maxValue - xRange.minValue),
        xRange.minValue,
        xRange.maxValue,
        xRange.step,
      );
      const yValue = snapValueToStep(
        yRange.minValue + (1 - Math.min(1, Math.max(0, y))) * (yRange.maxValue - yRange.minValue),
        yRange.minValue,
        yRange.maxValue,
        yRange.step,
      );
      next = current.withChannelValue(xChannel.value, xValue).withChannelValue(yChannel.value, yValue);
      setColor(next);
    }

    function endDrag(currentColor: Color) {
      if (!isDragging.value) return;
      isDragging.value = false;
      emit("change-end", currentColor);
    }

    function onPointerDown(event: PointerEvent) {
      if (props.isDisabled || event.button !== 0) return;
      const el = event.currentTarget as HTMLElement;
      isDragging.value = true;
      try {
        el.setPointerCapture(event.pointerId);
      } catch {
        // happy-dom may not implement capture
      }
      applyFromPoint(event.clientX, event.clientY, el);
      el.querySelector<HTMLElement>('[data-slot="color-area-thumb"]')?.focus();
    }

    function onPointerMove(event: PointerEvent) {
      if (!isDragging.value || props.isDisabled) return;
      applyFromPoint(event.clientX, event.clientY, event.currentTarget as HTMLElement);
    }

    function onPointerUp() {
      endDrag(resolved.value);
    }

    function onKeyDown(event: KeyboardEvent) {
      if (props.isDisabled) return;
      const current = resolved.value;
      const xRange = current.getChannelRange(xChannel.value);
      const yRange = current.getChannelRange(yChannel.value);
      const xStep = event.shiftKey ? xRange.pageSize : xRange.step;
      const yStep = event.shiftKey ? yRange.pageSize : yRange.step;
      const rtl = direction.value === "rtl";
      let next: Color | null = null;
      switch (event.key) {
        case "ArrowLeft":
          next = setChannel(current, xChannel.value, current.getChannelValue(xChannel.value) + (rtl ? xStep : -xStep));
          break;
        case "ArrowRight":
          next = setChannel(current, xChannel.value, current.getChannelValue(xChannel.value) + (rtl ? -xStep : xStep));
          break;
        case "ArrowDown":
          next = setChannel(current, yChannel.value, current.getChannelValue(yChannel.value) - yStep);
          break;
        case "ArrowUp":
          next = setChannel(current, yChannel.value, current.getChannelValue(yChannel.value) + yStep);
          break;
        case "Home":
          next = current.withChannelValue(xChannel.value, xRange.minValue);
          break;
        case "End":
          next = current.withChannelValue(xChannel.value, xRange.maxValue);
          break;
        case "PageUp":
          next = setChannel(current, yChannel.value, current.getChannelValue(yChannel.value) + yRange.pageSize);
          break;
        case "PageDown":
          next = setChannel(current, yChannel.value, current.getChannelValue(yChannel.value) - yRange.pageSize);
          break;
        default:
          return;
      }
      event.preventDefault();
      setColor(next);
      emit("change-end", next);
    }

    provide(colorAreaContextKey, {
      slots: computed(() => colorAreaVariants({ showDots: props.showDots })),
      color: resolved,
      xChannel,
      yChannel,
      direction,
      isDisabled: computed(() => props.isDisabled),
      isDragging,
      thumbPosition,
      background,
    });

    const className = computed(() =>
      colorAreaVariants({ showDots: props.showDots }).base({
        class: normalizeClass(attrs.class),
      }),
    );
    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "color-area",
        disabled: props.isDisabled,
      }),
    );

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          style: {
            ...(attrs.style as CSSProperties | undefined),
            ["--color-area-background" as string]: background.value.background,
            backgroundBlendMode: background.value.backgroundBlendMode,
            forcedColorAdjust: "none",
            touchAction: "none",
            position: "relative",
          },
          ...dataAttrs.value,
          "data-direction": direction.value,
          dir: direction.value,
          "aria-disabled": props.isDisabled || undefined,
          onPointerdown: onPointerDown,
          onPointermove: onPointerMove,
          onPointerup: onPointerUp,
          onPointercancel: onPointerUp,
          onKeydown: onKeyDown,
        },
        () => slots.default?.(),
      );
  },
});

export const ColorAreaThumb = defineComponent({
  name: "HeroColorAreaThumb",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const area = useColorArea();
    const isDisabled = computed(() => area?.isDisabled.value ?? false);
    const { isFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });
    const className = computed(() =>
      (area?.slots.value ?? colorAreaVariants()).thumb({
        class: normalizeClass(attrs.class),
      }),
    );
    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "color-area-thumb",
        disabled: isDisabled.value,
        focused: isFocused.value,
        focusVisible: isFocusVisible.value,
      }),
    );
    return () => {
      const pos = area?.thumbPosition.value ?? { x: 0, y: 0 };
      const rtl = area?.direction.value === "rtl";
      const color = area?.color.value;
      const xChannel = area?.xChannel.value;
      const yChannel = area?.yChannel.value;
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...focusProps,
          as: props.as,
          class: className.value,
          style: {
            ...(attrs.style as CSSProperties | undefined),
            position: "absolute",
            top: `${pos.y * 100}%`,
            ...(rtl
              ? { right: `${pos.x * 100}%`, transform: "translate(50%, -50%)" }
              : { left: `${pos.x * 100}%`, transform: "translate(-50%, -50%)" }),
            touchAction: "none",
            forcedColorAdjust: "none",
            ["--color-area-thumb-color" as string]: color?.toString("css") ?? "transparent",
          },
          tabindex: isDisabled.value ? -1 : 0,
          role: "slider",
          "aria-disabled": isDisabled.value || undefined,
          "aria-valuetext":
            color && xChannel && yChannel
              ? `${xChannel} ${color.formatChannelValue(xChannel)}, ${yChannel} ${color.formatChannelValue(yChannel)}`
              : undefined,
          "data-dragging": area?.isDragging.value ? "true" : undefined,
          ...dataAttrs.value,
        },
        () => slots.default?.(),
      );
    };
  },
});

export const ColorArea = Object.assign(ColorAreaRoot, {
  Root: ColorAreaRoot,
  Thumb: ColorAreaThumb,
});
