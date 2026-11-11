import { computed, defineComponent, h, inject, provide, useAttrs, type PropType } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { progressBarVariants, type ProgressBarVariants } from "@heroui/styles";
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
  progressBarContextKey,
  type ProgressBarColor,
  type ProgressBarRenderProps,
  type ProgressBarSize,
} from "./context";

export type { ProgressBarColor, ProgressBarSize, ProgressBarRenderProps };

export const ProgressBarRoot = defineComponent({
  name: "HeroProgressBar",
  inheritAttrs: false,
  props: {
    value: { type: Number, default: 0 },
    minValue: { type: Number, default: 0 },
    maxValue: { type: Number, default: 100 },
    isIndeterminate: { type: Boolean, default: false },
    size: { type: String as PropType<ProgressBarSize>, default: "md" },
    color: { type: String as PropType<ProgressBarColor>, default: "accent" },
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
    const state = computed<ProgressBarRenderProps>(() => ({
      percentage: percentage.value,
      valueText: valueText.value ?? "",
      value: props.value,
      minValue: props.minValue,
      maxValue: props.maxValue,
      isDisabled: isDisabled.value,
      isIndeterminate: props.isIndeterminate,
    }));
    const slotsFn = computed(() =>
      progressBarVariants({
        color: props.color,
        size: props.size,
      }),
    );
    provide(progressBarContextKey, { slots: slotsFn, state });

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
          "data-slot": "progress-bar",
          "data-disabled": isDisabled.value ? "true" : undefined,
          "aria-disabled": isDisabled.value ? "true" : undefined,
          "aria-valuemin": props.minValue,
          "aria-valuemax": props.maxValue,
          // Official CSS treats missing aria-valuenow as the indeterminate state.
          "aria-valuenow": props.isIndeterminate ? undefined : props.value,
          "aria-valuetext": props.isIndeterminate ? undefined : valueText.value,
          "aria-labelledby": field.labelledBy.value ?? fallbackAttrs["aria-labelledby"],
        },
        () => slots.default?.(state.value) ?? slots.default?.(),
      );
  },
});

export const ProgressBarOutput = defineComponent({
  name: "HeroProgressBarOutput",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "span" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(progressBarContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? progressBarVariants()).output({ class: normalizeClass(attrs.class) }),
    );
    return () => {
      const state = ctx?.state.value;
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "progress-bar-output",
        },
        () => slots.default?.(state) ?? slots.default?.() ?? state?.valueText,
      );
    };
  },
});

export const ProgressBarTrack = defineComponent({
  name: "HeroProgressBarTrack",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(progressBarContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? progressBarVariants()).track({ class: normalizeClass(attrs.class) }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "progress-bar-track",
        },
        () => slots.default?.(ctx?.state.value) ?? slots.default?.(),
      );
  },
});

export const ProgressBarFill = defineComponent({
  name: "HeroProgressBarFill",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props) {
    const attrs = useAttrs();
    const ctx = inject(progressBarContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? progressBarVariants()).fill({ class: normalizeClass(attrs.class) }),
    );
    return () => {
      const state = ctx?.state.value;
      const style = {
        ...((attrs.style as object | undefined) ?? {}),
        width: state?.isIndeterminate ? undefined : `${state?.percentage ?? 0}%`,
      };
      return h(BehaviorElement, {
        ...omitClass(attrs as Record<string, unknown>),
        as: props.as,
        class: className.value,
        "data-slot": "progress-bar-fill",
        style,
      });
    };
  },
});

export const ProgressBar = Object.assign(ProgressBarRoot, {
  Root: ProgressBarRoot,
  Output: ProgressBarOutput,
  Track: ProgressBarTrack,
  Fill: ProgressBarFill,
});

export type { ProgressBarVariants };
