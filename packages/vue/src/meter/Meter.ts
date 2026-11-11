import { computed, defineComponent, h, inject, provide, useAttrs, type PropType } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { meterVariants, type MeterVariants } from "@heroui/styles";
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
import { meterContextKey, type MeterColor, type MeterRenderProps, type MeterSize } from "./context";

export type { MeterColor, MeterSize, MeterRenderProps };

export const MeterRoot = defineComponent({
  name: "HeroMeter",
  inheritAttrs: false,
  props: {
    value: { type: Number, default: 0 },
    minValue: { type: Number, default: 0 },
    maxValue: { type: Number, default: 100 },
    size: { type: String as PropType<MeterSize>, default: "md" },
    color: { type: String as PropType<MeterColor>, default: "accent" },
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
    const valueText = computed(() =>
      props.valueLabel != null
        ? String(props.valueLabel)
        : formatProgressValue(
            props.value,
            props.minValue,
            props.maxValue,
            props.formatOptions,
          ),
    );
    const state = computed<MeterRenderProps>(() => ({
      percentage: percentage.value,
      valueText: valueText.value,
      value: props.value,
      minValue: props.minValue,
      maxValue: props.maxValue,
      isDisabled: isDisabled.value,
    }));
    const slotsFn = computed(() =>
      meterVariants({
        color: props.color,
        size: props.size,
      }),
    );
    provide(meterContextKey, { slots: slotsFn, state });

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
          role: "meter",
          "data-slot": "meter",
          "data-disabled": isDisabled.value ? "true" : undefined,
          "aria-disabled": isDisabled.value ? "true" : undefined,
          "aria-valuemin": props.minValue,
          "aria-valuemax": props.maxValue,
          "aria-valuenow": props.value,
          "aria-valuetext": valueText.value,
          "aria-labelledby": field.labelledBy.value ?? fallbackAttrs["aria-labelledby"],
        },
        () => slots.default?.(state.value) ?? slots.default?.(),
      );
  },
});

export const MeterOutput = defineComponent({
  name: "HeroMeterOutput",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "span" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(meterContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? meterVariants()).output({ class: normalizeClass(attrs.class) }),
    );
    return () => {
      const state = ctx?.state.value;
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "meter-output",
        },
        () => slots.default?.(state) ?? slots.default?.() ?? state?.valueText,
      );
    };
  },
});

export const MeterTrack = defineComponent({
  name: "HeroMeterTrack",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(meterContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? meterVariants()).track({ class: normalizeClass(attrs.class) }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "meter-track",
        },
        () => slots.default?.(ctx?.state.value) ?? slots.default?.(),
      );
  },
});

export const MeterFill = defineComponent({
  name: "HeroMeterFill",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props) {
    const attrs = useAttrs();
    const ctx = inject(meterContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? meterVariants()).fill({ class: normalizeClass(attrs.class) }),
    );
    return () => {
      const style = {
        ...((attrs.style as object | undefined) ?? {}),
        width: `${ctx?.state.value.percentage ?? 0}%`,
      };
      return h(BehaviorElement, {
        ...omitClass(attrs as Record<string, unknown>),
        as: props.as,
        class: className.value,
        "data-slot": "meter-fill",
        style,
      });
    };
  },
});

export const Meter = Object.assign(MeterRoot, {
  Root: MeterRoot,
  Output: MeterOutput,
  Track: MeterTrack,
  Fill: MeterFill,
});

export type { MeterVariants };
