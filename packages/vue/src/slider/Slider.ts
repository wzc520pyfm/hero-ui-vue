import {
  computed,
  defineComponent,
  h,
  inject,
  onBeforeUnmount,
  provide,
  ref,
  useAttrs,
  type PropType,
} from "vue";
import {
  BehaviorElement,
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
} from "@hero-ui-vue/behavior";
import { sliderVariants } from "@heroui/styles";
import { useInheritedDisabled } from "../field";
import { localeDirection, resolveLocale } from "../i18n";
import { normalizeClass, omitClass } from "../utils/class-name";
import {
  sliderContextKey,
  type SliderOrientation,
  type SliderRenderProps,
  type SliderState,
  type SliderValue,
} from "./context";
import {
  decimalPlaces,
  formatSliderValue,
  fromValues,
  percentOf,
  snapToStep,
  toValues,
  valueFromPointer,
} from "./utils";

export type { SliderOrientation, SliderRenderProps, SliderValue };

export const SliderRoot = defineComponent({
  name: "HeroSlider",
  inheritAttrs: false,
  props: {
    modelValue: { type: [Number, Array] as PropType<SliderValue | undefined>, default: undefined },
    value: { type: [Number, Array] as PropType<SliderValue | undefined>, default: undefined },
    defaultValue: { type: [Number, Array] as PropType<SliderValue>, default: 0 },
    minValue: { type: Number, default: 0 },
    maxValue: { type: Number, default: 100 },
    step: { type: Number, default: 1 },
    formatOptions: { type: Object as PropType<Intl.NumberFormatOptions>, default: undefined },
    locale: { type: String, default: undefined },
    orientation: { type: String as PropType<SliderOrientation>, default: "horizontal" },
    isDisabled: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    name: { type: String, default: undefined },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  emits: {
    "update:modelValue": (_value: SliderValue) => true,
    "update:value": (_value: SliderValue) => true,
    change: (_value: SliderValue) => true,
    changeEnd: (_value: SliderValue) => true,
  },
  setup(props, { emit, slots, attrs }) {
    const fallbackAttrs = useAttrs();
    const isDisabled = useInheritedDisabled(computed(() => props.isDisabled));
    const initial = toValues(props.defaultValue, [props.minValue]);
    const asArray = computed(
      () =>
        Array.isArray(props.modelValue) ||
        Array.isArray(props.value) ||
        Array.isArray(props.defaultValue),
    );
    const unmanaged = ref<number[]>(initial);
    const isControlled = computed(
      () =>
        props.modelValue !== undefined ||
        props.value !== undefined ||
        typeof attrs["onUpdate:modelValue"] === "function" ||
        typeof fallbackAttrs["onUpdate:modelValue"] === "function",
    );
    const values = computed(() => {
      if (props.modelValue !== undefined) return toValues(props.modelValue, unmanaged.value);
      if (props.value !== undefined) return toValues(props.value, unmanaged.value);
      if (isControlled.value) return toValues(props.modelValue, unmanaged.value);
      return unmanaged.value;
    });
    const isDragging = ref(false);
    const draggingIndex = ref<number | null>(null);
    const trackEl = ref<HTMLElement | null>(null);
    const locale = computed(() => resolveLocale(props.locale));
    const direction = computed(() => localeDirection(locale.value));

    function emitValues(next: number[], end = false) {
      if (!isControlled.value) unmanaged.value = next;
      const payload = fromValues(next, asArray.value);
      emit("update:modelValue", payload);
      emit("update:value", payload);
      emit("change", payload);
      if (end) emit("changeEnd", payload);
    }

    function thumbBounds(index: number, current: number[]) {
      const min = index === 0 ? props.minValue : current[index - 1]!;
      const max = index === current.length - 1 ? props.maxValue : current[index + 1]!;
      return { min, max };
    }

    function setThumbValue(index: number, raw: number, end = false) {
      if (isDisabled.value) return;
      const current = [...values.value];
      const { min, max } = thumbBounds(index, current);
      current[index] = snapToStep(raw, min, max, props.step);
      emitValues(current, end);
    }

    const state = computed<SliderState>(() => ({
      values: values.value,
      minValue: props.minValue,
      maxValue: props.maxValue,
      step: props.step,
      orientation: props.orientation,
      isDisabled: isDisabled.value,
      direction: direction.value,
      getThumbPercent: (index) => percentOf(values.value[index] ?? props.minValue, props.minValue, props.maxValue),
      getValuePercent: (value) => percentOf(value, props.minValue, props.maxValue),
      getThumbMinValue: (index) => thumbBounds(index, values.value).min,
      getThumbMaxValue: (index) => thumbBounds(index, values.value).max,
      getThumbValueLabel: (index) =>
        formatSliderValue(values.value[index] ?? props.minValue, locale.value, props.formatOptions),
      getFormattedValue: (value) => formatSliderValue(value, locale.value, props.formatOptions),
    }));
    const render = computed<SliderRenderProps>(() => ({
      state: state.value,
      values: values.value,
      getThumbValueLabel: state.value.getThumbValueLabel,
      orientation: props.orientation,
      isDisabled: isDisabled.value,
    }));

    function startDrag(index: number, event: PointerEvent) {
      if (isDisabled.value || event.button !== 0) return;
      draggingIndex.value = index;
      isDragging.value = true;
      const target = event.currentTarget as HTMLElement | null;
      try {
        target?.setPointerCapture(event.pointerId);
      } catch {
        // jsdom
      }
      if (trackEl.value) {
        setThumbValue(index, valueFromPointer(
          event,
          trackEl.value,
          props.minValue,
          props.maxValue,
          props.step,
          props.orientation,
          direction.value,
        ));
      }
    }

    function onPointerMove(event: PointerEvent) {
      if (!isDragging.value || draggingIndex.value == null || !trackEl.value) return;
      setThumbValue(
        draggingIndex.value,
        valueFromPointer(
          event,
          trackEl.value,
          props.minValue,
          props.maxValue,
          props.step,
          props.orientation,
          direction.value,
        ),
      );
    }
    function endDrag() {
      if (!isDragging.value) return;
      isDragging.value = false;
      draggingIndex.value = null;
      emitValues([...values.value], true);
    }

    if (typeof window !== "undefined") {
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", endDrag);
      onBeforeUnmount(() => {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", endDrag);
      });
    }

    const slotsFn = computed(() => sliderVariants());
    provide(sliderContextKey, {
      slots: slotsFn,
      state,
      render,
      isDisabled,
      isDragging,
      draggingIndex,
      setThumbValue,
      startDrag,
      trackEl,
    });

    const className = computed(() =>
      slotsFn.value.base({ class: normalizeClass(fallbackAttrs.class) }),
    );
    const dataAttrs = computed(() => ({
      ...toHeroDataAttrs({
        slot: "slider",
        disabled: isDisabled.value,
      }),
      "data-orientation": props.orientation,
      "data-direction": direction.value,
      dir: direction.value,
      ...(isDragging.value ? { "data-dragging": "true" as const } : {}),
    }));

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(fallbackAttrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          ...dataAttrs.value,
        },
        () => slots.default?.(render.value) ?? slots.default?.(),
      );
  },
});

export const SliderOutput = defineComponent({
  name: "HeroSliderOutput",
  inheritAttrs: false,
  props: { as: { type: [String, Object] as PropType<string | object>, default: "output" } },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(sliderContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? sliderVariants()).output({ class: normalizeClass(attrs.class) }),
    );
    return () => {
      const state = ctx?.render.value;
      const content =
        slots.default?.(state) ??
        slots.default?.() ??
        state?.values.map((_, i) => state.getThumbValueLabel(i)).join(" – ");
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "slider-output",
        },
        () => content,
      );
    };
  },
});

export const SliderTrack = defineComponent({
  name: "HeroSliderTrack",
  inheritAttrs: false,
  props: { as: { type: [String, Object] as PropType<string | object>, default: "div" } },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(sliderContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? sliderVariants()).track({ class: normalizeClass(attrs.class) }),
    );
    function setElement(el: unknown) {
      const node = el && typeof el === "object" && "$el" in el ? (el as { $el: unknown }).$el : el;
      if (ctx) ctx.trackEl.value = node instanceof HTMLElement ? node : null;
    }
    return () => {
      const state = ctx?.state.value;
      const values = state?.values ?? [];
      const getThumbPercent = state?.getThumbPercent;
      const [startOffset, endOffset] = [
        values.length > 1 ? getThumbPercent?.(0) ?? 0 : 0,
        getThumbPercent?.(values.length ? values.length - 1 : 0) ?? 0,
      ].sort();
      const fillWidth = (endOffset - startOffset) * 100;
      const singleThumb = values.length === 1;
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ref: setElement,
          as: props.as,
          class: className.value,
          "data-slot": "slider-track",
          ...(state?.isDisabled ? { "data-disabled": "true" } : {}),
          ...(singleThumb
            ? {
                ...(fillWidth > 0 ? { "data-fill-start": "true" } : {}),
                ...(fillWidth == 100 ? { "data-fill-end": "true" } : {}),
              }
            : {
                ...(startOffset == 0 ? { "data-fill-start": "true" } : {}),
                ...(startOffset * 100 + fillWidth == 100 ? { "data-fill-end": "true" } : {}),
              }),
          onPointerdown: (event: PointerEvent) => {
            if (!ctx || !state || event.button !== 0) return;
            const track = ctx.trackEl.value;
            if (!track) return;
            const next = valueFromPointer(
              event,
              track,
              state.minValue,
              state.maxValue,
              state.step,
              state.orientation,
              state.direction,
            );
            let index = 0;
            let best = Infinity;
            state.values.forEach((value, i) => {
              const distance = Math.abs(value - next);
              if (distance < best) {
                best = distance;
                index = i;
              }
            });
            ctx.startDrag(index, event);
          },
        },
        () => slots.default?.(ctx?.render.value) ?? slots.default?.(),
      );
    };
  },
});

export const SliderFill = defineComponent({
  name: "HeroSliderFill",
  inheritAttrs: false,
  props: { as: { type: [String, Object] as PropType<string | object>, default: "div" } },
  setup(props) {
    const attrs = useAttrs();
    const ctx = inject(sliderContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? sliderVariants()).fill({ class: normalizeClass(attrs.class) }),
    );
    return () => {
      const state = ctx?.state.value;
      const values = state?.values ?? [];
      const getThumbPercent = state?.getThumbPercent;
      const [startOffset, endOffset] = [
        values.length > 1 ? getThumbPercent?.(0) ?? 0 : 0,
        getThumbPercent?.(values.length ? values.length - 1 : 0) ?? 0,
      ].sort();
      const isVertical = state?.orientation === "vertical";
      const start = `${startOffset * 100}%`;
      const size = `${(endOffset - startOffset) * 100}%`;
      const style = {
        ...((attrs.style as object | undefined) ?? {}),
        ...(isVertical
          ? { bottom: start, height: size }
          : state?.direction === "rtl"
            ? { right: start, width: size }
            : { left: start, width: size }),
      };
      return h(BehaviorElement, {
        ...omitClass(attrs as Record<string, unknown>),
        as: props.as,
        class: className.value,
        "data-slot": "slider-fill",
        ...(state?.isDisabled ? { "data-disabled": "true" } : {}),
        style,
      });
    };
  },
});

export const SliderThumb = defineComponent({
  name: "HeroSliderThumb",
  inheritAttrs: false,
  props: {
    index: { type: Number, default: 0 },
    isDisabled: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    name: { type: String, default: undefined },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(sliderContextKey, null);
    const disabled = computed(() => props.isDisabled ?? ctx?.isDisabled.value ?? false);
    const { isHovered, hoverProps } = useHover({ isDisabled: disabled });
    const { isFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled: disabled });
    const className = computed(() =>
      (ctx?.slots.value ?? sliderVariants()).thumb({ class: normalizeClass(attrs.class) }),
    );
    return () => {
      const state = ctx?.state.value;
      const percent = state?.getThumbPercent(props.index) ?? 0;
      const isVertical = state?.orientation === "vertical";
      // This port keeps the unflipped percent on bottom/right/left (it does not
      // flip percent to top/left like React Aria). Because the anchor is on the
      // bottom/right for vertical/RTL, the main-axis half of the transform must
      // be positive so the thumb is centered over the value position; only the
      // horizontal LTR case (left anchor) keeps React Aria's negative-negative
      // translate(-50%, -50%).
      const transform = isVertical
        ? "translate(-50%, 50%)"
        : state?.direction === "rtl"
          ? "translate(50%, -50%)"
          : "translate(-50%, -50%)";
      const style = {
        ...((attrs.style as object | undefined) ?? {}),
        ...(isVertical
          ? { bottom: `${percent * 100}%` }
          : state?.direction === "rtl"
            ? { right: `${percent * 100}%` }
            : { left: `${percent * 100}%` }),
        transform,
      };
      const value = state?.values[props.index];
      const dragging = ctx?.draggingIndex.value === props.index;
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...hoverProps,
          ...focusProps,
          as: props.as,
          class: className.value,
          role: "slider",
          tabindex: disabled.value ? -1 : 0,
          name: props.name,
          "aria-valuemin": state?.getThumbMinValue(props.index),
          "aria-valuemax": state?.getThumbMaxValue(props.index),
          "aria-valuenow": value,
          "aria-valuetext": state?.getThumbValueLabel(props.index),
          "aria-orientation": state?.orientation,
          "aria-disabled": disabled.value ? "true" : undefined,
          "data-slot": "slider-thumb",
          ...toHeroDataAttrs({
            hovered: isHovered.value,
            focused: isFocused.value,
            focusVisible: isFocusVisible.value,
            disabled: disabled.value,
          }),
          ...(dragging ? { "data-dragging": "true" } : {}),
          style,
          onPointerdown: (event: PointerEvent) => {
            event.stopPropagation();
            ctx?.startDrag(props.index, event);
          },
          onKeydown: (event: KeyboardEvent) => {
            if (!state || disabled.value) return;
            const rtl = state.direction === "rtl";
            const vertical = state.orientation === "vertical";
            const step = state.step;
            const large = step * 10;
            let next: number | undefined;
            const current = value ?? state.minValue;
            if (event.key === "ArrowRight") next = current + (vertical || !rtl ? step : -step);
            else if (event.key === "ArrowLeft") next = current + (vertical || !rtl ? -step : step);
            else if (event.key === "ArrowUp") next = current + step;
            else if (event.key === "ArrowDown") next = current - step;
            else if (event.key === "PageUp") next = current + large;
            else if (event.key === "PageDown") next = current - large;
            else if (event.key === "Home") next = state.getThumbMinValue(props.index);
            else if (event.key === "End") next = state.getThumbMaxValue(props.index);
            if (next == null) return;
            event.preventDefault();
            ctx?.setThumbValue(props.index, next, true);
          },
        },
        () => slots.default?.(ctx?.render.value) ?? slots.default?.(),
      );
    };
  },
});

export const SliderSteps = defineComponent({
  name: "HeroSliderSteps",
  inheritAttrs: false,
  props: { as: { type: [String, Object] as PropType<string | object>, default: "div" } },
  setup(props) {
    const attrs = useAttrs();
    const ctx = inject(sliderContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? sliderVariants()).steps({ class: normalizeClass(attrs.class) }),
    );
    return () => {
      const state = ctx?.state.value;
      if (!state) return null;
      const minValue = state.minValue;
      const maxValue = state.maxValue;
      const stepCount = (maxValue - minValue) / state.step;
      const count = Math.floor(stepCount + Number.EPSILON * Math.max(1, stepCount) * 4) + 1;
      if (
        !Number.isFinite(minValue) ||
        !Number.isFinite(maxValue) ||
        maxValue < minValue ||
        !Number.isFinite(state.step) ||
        state.step <= 0 ||
        !Number.isFinite(count) ||
        count <= 0 ||
        count > 1000
      ) {
        return null;
      }
      const precision = Math.max(decimalPlaces(minValue), decimalPlaces(state.step));
      const startValue = state.values.length > 1 ? state.values[0]! : minValue;
      const endValue = state.values[state.values.length - 1]!;
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "slider-steps",
          "data-direction": state.direction,
          "data-orientation": state.orientation,
          "aria-hidden": "true",
          ...(state.isDisabled ? { "data-disabled": "true" } : {}),
        },
        () =>
          Array.from({ length: count }, (_, index) => {
            const rawValue = minValue + index * state.step;
            const value = Math.min(
              maxValue,
              precision <= 100 ? Number(rawValue.toFixed(precision)) : rawValue,
            );
            const percent = state.getValuePercent(value);
            const filled = value >= startValue && value <= endValue;
            const style =
              state.orientation === "vertical"
                ? { bottom: `${percent * 100}%` }
                : state.direction === "rtl"
                  ? { right: `${percent * 100}%` }
                  : { left: `${percent * 100}%` };
            return h("span", {
              key: index,
              class: (ctx?.slots.value ?? sliderVariants()).step(),
              "data-slot": "slider-step",
              "data-value": String(value),
              ...(filled ? { "data-filled": "true" } : {}),
              ...(state.isDisabled ? { "data-disabled": "true" } : {}),
              style,
            });
          }),
      );
    };
  },
});

export const SliderMarks = defineComponent({
  name: "HeroSliderMarks",
  inheritAttrs: false,
  props: { as: { type: [String, Object] as PropType<string | object>, default: "div" } },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(sliderContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? sliderVariants()).marks({ class: normalizeClass(attrs.class) }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "slider-marks",
          "data-direction": ctx?.state.value.direction,
          "data-orientation": ctx?.state.value.orientation,
          dir: ctx?.state.value.direction,
          ...(ctx?.state.value.isDisabled ? { "data-disabled": "true" } : {}),
        },
        () => slots.default?.(),
      );
  },
});

export const SliderMark = defineComponent({
  name: "HeroSliderMark",
  inheritAttrs: false,
  props: {
    value: { type: Number, required: true },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(sliderContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? sliderVariants()).mark({ class: normalizeClass(attrs.class) }),
    );
    return () => {
      const state = ctx?.state.value;
      if (
        !state ||
        !Number.isFinite(props.value) ||
        props.value < state.minValue ||
        props.value > state.maxValue
      ) {
        return null;
      }
      const startValue = state.values.length > 1 ? state.values[0]! : state.minValue;
      const endValue = state.values[state.values.length - 1]!;
      const percent = state.getValuePercent(props.value);
      const filled = props.value >= startValue && props.value <= endValue;
      const position =
        state.orientation === "vertical"
          ? { bottom: `${percent * 100}%` }
          : state.direction === "rtl"
            ? { right: `${percent * 100}%` }
            : { left: `${percent * 100}%` };
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "slider-mark",
          "data-value": String(props.value),
          ...(filled ? { "data-filled": "true" } : {}),
          ...(state.isDisabled ? { "data-disabled": "true" } : {}),
          style: { ...((attrs.style as object | undefined) ?? {}), ...position },
        },
        () => slots.default?.() ?? state.getFormattedValue(props.value),
      );
    };
  },
});
