import { computed, defineComponent, h, provide, ref, useAttrs, watch, type PropType } from "vue";
import { BehaviorElement, toHeroDataAttrs } from "@hero-ui-vue/behavior";
import {
  colorFieldVariants,
  colorInputGroupVariants,
  type ColorInputGroupVariants,
} from "@heroui/styles";
import {
  colorValueContextKey,
  normalizeColor,
  parseColor,
  toColor,
  tryParseColor,
  type Color,
  type ColorChannel,
  type ColorSpace,
  type ColorValue,
  type ColorValueContext,
} from "../color";
import { useOptionalColorValue } from "../color/context";
import {
  createFieldContext,
  fieldContextKey,
  runValidate,
  useControllableValue,
  useInheritedDisabled,
  useOptionalForm,
  type ValidationBehavior,
  type ValidateResult,
} from "../field";
import { normalizeClass, omitClass } from "../utils/class-name";
import {
  colorFieldContextKey,
  colorInputGroupContextKey,
  useColorField,
  useColorInputGroup,
} from "./context";

export type ColorInputGroupVariant = NonNullable<ColorInputGroupVariants["variant"]>;

function formatFieldValue(color: Color | null, channel: ColorChannel | undefined, colorSpace?: ColorSpace): string {
  if (!color) return "";
  const resolved = channel && colorSpace ? color.toFormat(colorSpace) : channel ? color : color;
  if (!channel) return resolved.toString("hex");
  const value = resolved.getChannelValue(channel);
  if (channel === "alpha") return String(Number(value.toFixed(2)));
  return String(Math.round(value));
}

function parseHexInput(raw: string): Color | null {
  const text = raw.trim();
  if (!text) return null;
  const withHash = text.startsWith("#") ? text : `#${text}`;
  return tryParseColor(withHash) ?? tryParseColor(text);
}

function parseChannelInput(raw: string, color: Color | null, channel: ColorChannel, colorSpace?: ColorSpace): Color | null {
  if (raw.trim() === "") return null;
  const numeric = Number(raw.trim());
  if (!Number.isFinite(numeric)) return null;
  const base = (color ?? parseColor("#000000"));
  const resolved = colorSpace ? base.toFormat(colorSpace) : base;
  const range = resolved.getChannelRange(channel);
  const clamped = Math.min(range.maxValue, Math.max(range.minValue, numeric));
  return resolved.withChannelValue(channel, clamped);
}

export const ColorFieldRoot = defineComponent({
  name: "HeroColorField",
  inheritAttrs: false,
  props: {
    modelValue: { type: [String, Object] as PropType<ColorValue | null>, default: undefined },
    value: { type: [String, Object] as PropType<ColorValue | null>, default: undefined },
    defaultValue: { type: [String, Object] as PropType<ColorValue | null>, default: undefined },
    channel: { type: String as PropType<ColorChannel>, default: undefined },
    colorSpace: { type: String as PropType<ColorSpace>, default: undefined },
    fullWidth: { type: Boolean, default: false },
    isRequired: { type: Boolean, default: false },
    isInvalid: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    isDisabled: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    isReadOnly: { type: Boolean, default: false },
    isWheelDisabled: { type: Boolean, default: false },
    name: { type: String, default: undefined },
    autoFocus: { type: Boolean, default: false },
    validate: { type: Function as PropType<(value: Color) => ValidateResult>, default: undefined },
    validationBehavior: { type: String as PropType<ValidationBehavior>, default: undefined },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  emits: {
    "update:modelValue": (_value: Color | null) => true,
    "update:value": (_value: Color | null) => true,
    change: (_value: Color | null) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const inherited = useOptionalColorValue();
    const form = useOptionalForm();
    const isDisabled = useInheritedDisabled(computed(() => props.isDisabled));
    const isLocallyManaged = computed(
      () => props.modelValue !== undefined || props.value !== undefined || props.defaultValue !== undefined,
    );
    const { current, set } = useControllableValue<ColorValue | null | undefined>({
      modelValue: () => props.modelValue,
      value: () => props.value,
      defaultValue: () => props.defaultValue,
      fallback: null,
      onChange: (value) => {
        const color = value == null || value === "" ? null : normalizeColor(value as ColorValue);
        emit("update:modelValue", color);
        emit("update:value", color);
        emit("change", color);
      },
    });
    const color = computed<Color | null>(() => {
      if (!isLocallyManaged.value && inherited) return inherited.value.value;
      if (current.value == null || current.value === "") return null;
      return toColor(current.value);
    });
    function setColor(next: Color | null) {
      if (!isLocallyManaged.value && inherited && next) {
        inherited.setValue(next);
        emit("update:modelValue", next);
        emit("update:value", next);
        emit("change", next);
        return;
      }
      set(next);
    }

    const { field, customErrors } = createFieldContext({
      name: computed(() => props.name),
      isDisabled,
      isRequired: computed(() => props.isRequired),
      isReadOnly: computed(() => props.isReadOnly),
      isInvalidProp: computed(() => props.isInvalid),
      validationBehavior: computed(
        () => props.validationBehavior ?? form?.validationBehavior.value ?? "native",
      ),
      serverErrors: computed(() => {
        const name = props.name;
        if (!name || !form) return [];
        const value = form.validationErrors.value[name];
        if (!value) return [];
        return Array.isArray(value) ? value : [value];
      }),
    });
    provide(fieldContextKey, field);

    const inputValue = ref(formatFieldValue(color.value, props.channel, props.colorSpace));
    const dirty = ref(false);
    watch(
      () => [color.value, props.channel, props.colorSpace] as const,
      () => {
        if (!dirty.value) {
          inputValue.value = formatFieldValue(color.value, props.channel, props.colorSpace);
        }
      },
    );

    function commitInput() {
      dirty.value = false;
      const raw = inputValue.value;
      let next: Color | null;
      if (props.channel) {
        next = parseChannelInput(raw, color.value, props.channel, props.colorSpace);
      } else {
        next = parseHexInput(raw);
      }
      if (raw.trim() === "") {
        if (props.isRequired) {
          customErrors.value = ["Value is required."];
          inputValue.value = formatFieldValue(color.value, props.channel, props.colorSpace);
          return;
        }
        setColor(null);
        customErrors.value = [];
        inputValue.value = "";
        return;
      }
      if (!next) {
        customErrors.value = ["Invalid color value."];
        inputValue.value = formatFieldValue(color.value, props.channel, props.colorSpace);
        return;
      }
      const errors = runValidate(props.validate, next);
      customErrors.value = errors;
      if (errors.length && field.validationBehavior.value === "aria") {
        // still commit? official typically still updates value; keep value and mark invalid
      }
      setColor(next);
      inputValue.value = formatFieldValue(next, props.channel, props.colorSpace);
    }

    function onWheel(event: WheelEvent) {
      if (props.isWheelDisabled || isDisabled.value || props.isReadOnly || !props.channel) return;
      if (!color.value) return;
      event.preventDefault();
      const resolved = props.colorSpace ? color.value.toFormat(props.colorSpace) : color.value;
      const range = resolved.getChannelRange(props.channel);
      const delta = event.deltaY < 0 ? range.step : -range.step;
      const next = resolved.withChannelValue(
        props.channel,
        Math.min(range.maxValue, Math.max(range.minValue, resolved.getChannelValue(props.channel) + delta)),
      );
      setColor(next);
    }

    const fieldCtx = {
      color,
      setColor,
      channel: computed(() => props.channel),
      colorSpace: computed(() => props.colorSpace),
      isDisabled,
      isReadOnly: computed(() => props.isReadOnly),
      isInvalid: field.isInvalid,
      isRequired: computed(() => props.isRequired),
      isWheelDisabled: computed(() => props.isWheelDisabled),
      inputId: field.inputId,
      name: computed(() => props.name),
      describedBy: field.describedBy,
      labelledBy: field.labelledBy,
      autoFocus: props.autoFocus,
      inputValue,
      markDirty: () => {
        dirty.value = true;
      },
      commitInput,
      onWheel,
    };
    provide(colorFieldContextKey, fieldCtx);

    const colorContext: ColorValueContext = {
      value: computed(() => color.value ?? parseColor("#fff0")),
      setValue: (value) => setColor(value),
    };
    provide(colorValueContextKey, colorContext);

    const className = computed(() =>
      colorFieldVariants({
        fullWidth: props.fullWidth,
        class: normalizeClass(attrs.class),
      }),
    );
    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "color-field",
        disabled: isDisabled.value,
        invalid: field.isInvalid.value,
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
          "data-required": props.isRequired ? "true" : undefined,
        },
        () => slots.default?.(),
      );
  },
});

export const ColorInputGroupRoot = defineComponent({
  name: "HeroColorInputGroup",
  inheritAttrs: false,
  props: {
    variant: { type: String as PropType<ColorInputGroupVariant>, default: "primary" },
    fullWidth: { type: Boolean, default: false },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const field = useColorField();
    const slotsFn = computed(() =>
      colorInputGroupVariants({ variant: props.variant, fullWidth: props.fullWidth }),
    );
    provide(colorInputGroupContextKey, { slots: slotsFn });
    const className = computed(() =>
      slotsFn.value.base({ class: normalizeClass(attrs.class) }),
    );
    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "color-input-group",
        disabled: field?.isDisabled.value,
        invalid: field?.isInvalid.value,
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
        () => slots.default?.(),
      );
  },
});

export const ColorInputGroupPrefix = defineComponent({
  name: "HeroColorInputGroupPrefix",
  inheritAttrs: false,
  props: { as: { type: [String, Object] as PropType<string | object>, default: "div" } },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const group = useColorInputGroup();
    const className = computed(() =>
      (group?.slots.value ?? colorInputGroupVariants()).prefix({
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
          "data-slot": "color-input-group-prefix",
        },
        () => slots.default?.(),
      );
  },
});

export const ColorInputGroupSuffix = defineComponent({
  name: "HeroColorInputGroupSuffix",
  inheritAttrs: false,
  props: { as: { type: [String, Object] as PropType<string | object>, default: "div" } },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const group = useColorInputGroup();
    const className = computed(() =>
      (group?.slots.value ?? colorInputGroupVariants()).suffix({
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
          "data-slot": "color-input-group-suffix",
        },
        () => slots.default?.(),
      );
  },
});

export const ColorInputGroupInput = defineComponent({
  name: "HeroColorInputGroupInput",
  inheritAttrs: false,
  setup(_, { slots }) {
    const attrs = useAttrs();
    const field = useColorField();
    const group = useColorInputGroup();
    const className = computed(() =>
      (group?.slots.value ?? colorInputGroupVariants()).input({
        class: normalizeClass(attrs.class),
      }),
    );
    return () =>
      h("input", {
        ...omitClass(attrs as Record<string, unknown>),
        id: field?.inputId,
        name: field?.name.value,
        class: className.value,
        "data-slot": "color-input-group-input",
        value: field?.inputValue.value ?? "",
        disabled: field?.isDisabled.value || undefined,
        readOnly: field?.isReadOnly.value || undefined,
        required: field?.isRequired.value || undefined,
        autofocus: field?.autoFocus || undefined,
        "aria-invalid": field?.isInvalid.value || undefined,
        "aria-required": field?.isRequired.value || undefined,
        "aria-describedby": field?.describedBy.value,
        "aria-labelledby": field?.labelledBy.value,
        autocomplete: "off",
        spellcheck: false,
        onInput: (event: Event) => {
          if (!field) return;
          field.markDirty();
          field.inputValue.value = (event.target as HTMLInputElement).value;
        },
        onChange: () => field?.commitInput(),
        onBlur: () => field?.commitInput(),
        onKeydown: (event: KeyboardEvent) => {
          if (event.key === "Enter") {
            event.preventDefault();
            field?.commitInput();
          }
        },
        onWheel: (event: WheelEvent) => field?.onWheel(event),
      }, slots.default?.());
  },
});

export const ColorField = Object.assign(ColorFieldRoot, {
  Root: ColorFieldRoot,
  Group: ColorInputGroupRoot,
  Input: ColorInputGroupInput,
  Prefix: ColorInputGroupPrefix,
  Suffix: ColorInputGroupSuffix,
});
