import { computed, defineComponent, h, inject, provide, useAttrs, type PropType } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { progressCircleVariants, type ProgressCircleVariants } from "@heroui/styles";
import {
  createFieldContext,
  fieldContextKey,
  useInheritedDisabled,
  type ValidationBehavior,
} from "../field";
import { normalizeClass, omitClass } from "../utils/class-name";
import {
  defaultProgressFormat,
  formatProgressValue,
  progressPercentage,
} from "../progress-value";
import {
  PROGRESS_CIRCLE_CENTER,
  PROGRESS_CIRCLE_CIRCUMFERENCE,
  PROGRESS_CIRCLE_RADIUS,
  PROGRESS_CIRCLE_STROKE_WIDTH,
  progressCircleContextKey,
  type ProgressCircleColor,
  type ProgressCircleRenderProps,
  type ProgressCircleSize,
} from "./context";

export type { ProgressCircleColor, ProgressCircleSize, ProgressCircleRenderProps };

export const ProgressCircleRoot = defineComponent({
  name: "HeroProgressCircle",
  inheritAttrs: false,
  props: {
    value: { type: Number, default: 0 },
    minValue: { type: Number, default: 0 },
    maxValue: { type: Number, default: 100 },
    isIndeterminate: { type: Boolean, default: false },
    size: { type: String as PropType<ProgressCircleSize>, default: "md" },
    color: { type: String as PropType<ProgressCircleColor>, default: "accent" },
    formatOptions: {
      type: Object as PropType<Intl.NumberFormatOptions>,
      default: () => ({ ...defaultProgressFormat }),
    },
    valueLabel: { type: [String, Number] as PropType<string | number | undefined>, default: undefined },
    isDisabled: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    id: { type: String, default: undefined },
  },
  setup(props, { slots, attrs }) {
    const fallbackAttrs = useAttrs();
    const isDisabled = useInheritedDisabled(computed(() => props.isDisabled));
    const { field } = createFieldContext({
      id: props.id ?? (fallbackAttrs.id as string | undefined),
      name: computed(() => undefined),
      isDisabled,
      isRequired: computed(() => false),
      isReadOnly: computed(() => false),
      isInvalidProp: computed(() => undefined),
      validationBehavior: computed(() => "native" as ValidationBehavior),
      serverErrors: computed(() => []),
    });
    provide(fieldContextKey, field);

    const percentage = computed(() =>
      progressPercentage(props.value, props.minValue, props.maxValue),
    );
    const valueText = computed(() => {
      if (props.isIndeterminate) return undefined;
      if (props.valueLabel != null) return String(props.valueLabel);
      return formatProgressValue(props.value, props.minValue, props.maxValue, props.formatOptions);
    });
    const state = computed<ProgressCircleRenderProps>(() => ({
      percentage: percentage.value,
      valueText: valueText.value ?? "",
      value: props.value,
      minValue: props.minValue,
      maxValue: props.maxValue,
      isDisabled: isDisabled.value,
      isIndeterminate: props.isIndeterminate,
    }));
    const slotsFn = computed(() =>
      progressCircleVariants({
        color: props.color,
        size: props.size,
      }),
    );
    provide(progressCircleContextKey, { slots: slotsFn, state });

    const className = computed(() =>
      slotsFn.value.base({ class: normalizeClass(fallbackAttrs.class) }),
    );

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(fallbackAttrs as Record<string, unknown>),
          id: (fallbackAttrs.id as string | undefined) ?? field.inputId,
          as: "div",
          class: className.value,
          role: "progressbar",
          "data-slot": "progress-circle",
          "data-disabled": isDisabled.value ? "true" : undefined,
          "aria-disabled": isDisabled.value ? "true" : undefined,
          "aria-valuemin": props.minValue,
          "aria-valuemax": props.maxValue,
          "aria-valuenow": props.isIndeterminate ? undefined : props.value,
          "aria-valuetext": props.isIndeterminate ? undefined : valueText.value,
          "aria-labelledby": field.labelledBy.value ?? fallbackAttrs["aria-labelledby"],
        },
        () => slots.default?.(state.value) ?? slots.default?.(),
      );
  },
});

export const ProgressCircleTrack = defineComponent({
  name: "HeroProgressCircleTrack",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "svg" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(progressCircleContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? progressCircleVariants()).track({ class: normalizeClass(attrs.class) }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "progress-circle-track",
          fill: attrs.fill ?? "none",
          viewBox: attrs.viewBox ?? `0 0 ${PROGRESS_CIRCLE_CENTER * 2} ${PROGRESS_CIRCLE_CENTER * 2}`,
        },
        () => slots.default?.(ctx?.state.value) ?? slots.default?.(),
      );
  },
});

export const ProgressCircleTrackCircle = defineComponent({
  name: "HeroProgressCircleTrackCircle",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "circle" },
  },
  setup(props) {
    const attrs = useAttrs();
    const ctx = inject(progressCircleContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? progressCircleVariants()).trackCircle({
        class: normalizeClass(attrs.class),
      }),
    );
    return () =>
      h(BehaviorElement, {
        ...omitClass(attrs as Record<string, unknown>),
        as: props.as,
        class: className.value,
        "data-slot": "progress-circle-track-circle",
        cx: attrs.cx ?? PROGRESS_CIRCLE_CENTER,
        cy: attrs.cy ?? PROGRESS_CIRCLE_CENTER,
        r: attrs.r ?? PROGRESS_CIRCLE_RADIUS,
        strokeWidth: attrs.strokeWidth ?? attrs["stroke-width"] ?? PROGRESS_CIRCLE_STROKE_WIDTH,
      });
  },
});

export const ProgressCircleFillCircle = defineComponent({
  name: "HeroProgressCircleFillCircle",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "circle" },
  },
  setup(props) {
    const attrs = useAttrs();
    const ctx = inject(progressCircleContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? progressCircleVariants()).fillCircle({
        class: normalizeClass(attrs.class),
      }),
    );
    return () => {
      const state = ctx?.state.value;
      const percentage = state?.percentage ?? 0;
      const isIndeterminate = state?.isIndeterminate ?? false;
      const strokeDashoffset = isIndeterminate
        ? PROGRESS_CIRCLE_CIRCUMFERENCE * 0.75
        : PROGRESS_CIRCLE_CIRCUMFERENCE - (percentage / 100) * PROGRESS_CIRCLE_CIRCUMFERENCE;
      return h(BehaviorElement, {
        ...omitClass(attrs as Record<string, unknown>),
        as: props.as,
        class: className.value,
        "data-slot": "progress-circle-fill-circle",
        cx: attrs.cx ?? PROGRESS_CIRCLE_CENTER,
        cy: attrs.cy ?? PROGRESS_CIRCLE_CENTER,
        r: attrs.r ?? PROGRESS_CIRCLE_RADIUS,
        "stroke-width": attrs["stroke-width"] ?? attrs.strokeWidth ?? PROGRESS_CIRCLE_STROKE_WIDTH,
        "stroke-dasharray": attrs["stroke-dasharray"] ?? attrs.strokeDasharray ?? PROGRESS_CIRCLE_CIRCUMFERENCE,
        "stroke-dashoffset": strokeDashoffset,
        "stroke-linecap": attrs["stroke-linecap"] ?? attrs.strokeLinecap ?? "round",
        transform: attrs.transform ?? `rotate(-90 ${PROGRESS_CIRCLE_CENTER} ${PROGRESS_CIRCLE_CENTER})`,
      });
    };
  },
});

export const ProgressCircle = Object.assign(ProgressCircleRoot, {
  Root: ProgressCircleRoot,
  Track: ProgressCircleTrack,
  TrackCircle: ProgressCircleTrackCircle,
  FillCircle: ProgressCircleFillCircle,
});

export type { ProgressCircleVariants };
