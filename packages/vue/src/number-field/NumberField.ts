import {
  computed,
  defineComponent,
  h,
  inject,
  onBeforeUnmount,
  onMounted,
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
  usePress,
} from "@hero-ui-vue/behavior";
import { numberFieldVariants, type NumberFieldVariants } from "@heroui/styles";
import {
  createFieldContext,
  fieldContextKey,
  runValidate,
  toErrorList,
  useFocusWithin,
  useInheritedDisabled,
  useOptionalForm,
  type ValidateResult,
  type ValidationBehavior,
} from "../field";
import { MinusIcon, PlusIcon } from "../icons";
import { normalizeClass, omitClass } from "../utils/class-name";
import { numberFieldContextKey, type NumberFieldContext } from "./context";
import {
  clampNumber,
  formatNumber,
  parseNumber,
  resolveLocale,
  stepValue,
} from "./parse";

export type NumberFieldVariant = NonNullable<NumberFieldVariants["variant"]>;

export type NumberFieldSlotState = {
  isDisabled: boolean;
  isInvalid: boolean;
  isReadOnly: boolean;
  isRequired: boolean;
  isFocused: boolean;
  isFocusWithin: boolean;
  isFocusVisible: boolean;
  value: number | undefined;
  minValue: number | undefined;
  maxValue: number | undefined;
  step: number;
};

/**
 * NumberField formats with `Intl.NumberFormat`. Pass `locale` to pin a locale;
 * when omitted, the runtime locale from `Intl.NumberFormat().resolvedOptions().locale`
 * (typically `navigator.language`) is used. This Vue port does not include
 * I18nProvider / isRTL from vue-aria.
 */
export const NumberFieldRoot = defineComponent({
  name: "HeroNumberField",
  inheritAttrs: false,
  props: {
    variant: { type: String as PropType<NumberFieldVariant>, default: undefined },
    fullWidth: { type: Boolean, default: false },
    modelValue: { type: Number as PropType<number | undefined>, default: undefined },
    value: { type: Number as PropType<number | undefined>, default: undefined },
    defaultValue: { type: Number as PropType<number | undefined>, default: undefined },
    formatOptions: { type: Object as PropType<Intl.NumberFormatOptions>, default: undefined },
    locale: { type: String, default: undefined },
    isDisabled: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    isReadOnly: { type: Boolean, default: false },
    isRequired: { type: Boolean, default: false },
    isInvalid: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    validate: {
      type: Function as PropType<(value: number | undefined) => ValidateResult>,
      default: undefined,
    },
    validationBehavior: { type: String as PropType<ValidationBehavior>, default: undefined },
    validationErrors: { type: Array as PropType<string[]>, default: undefined },
    minValue: { type: Number, default: undefined },
    maxValue: { type: Number, default: undefined },
    step: { type: Number, default: 1 },
    name: { type: String, default: undefined },
    autoFocus: { type: Boolean, default: false },
    id: { type: String, default: undefined },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  emits: {
    "update:modelValue": (_value: number | undefined) => true,
    "update:value": (_value: number | undefined) => true,
    change: (_value: number | undefined) => true,
  },
  setup(props, { emit, slots, attrs }) {
    const fallbackAttrs = useAttrs();
    const form = useOptionalForm();
    const isDisabled = useInheritedDisabled(computed(() => props.isDisabled));
    const validationBehavior = computed(
      () => props.validationBehavior ?? form?.validationBehavior.value ?? "native",
    );
    const locale = computed(() => resolveLocale(props.locale));
    const unmanaged = ref<number | undefined>(props.defaultValue);
    const isControlled = computed(
      () =>
        props.modelValue !== undefined ||
        props.value !== undefined ||
        typeof attrs["onUpdate:modelValue"] === "function" ||
        typeof fallbackAttrs["onUpdate:modelValue"] === "function",
    );
    const current = computed(() => {
      if (props.modelValue !== undefined) return props.modelValue;
      if (props.value !== undefined) return props.value;
      if (isControlled.value) return props.modelValue;
      return unmanaged.value;
    });
    const editing = ref(false);
    const draft = ref("");

    function emitValue(next: number | undefined) {
      if (!isControlled.value) unmanaged.value = next;
      emit("update:modelValue", next);
      emit("update:value", next);
      emit("change", next);
    }

    const name = computed(() => props.name);
    const serverErrors = computed(() => {
      const local = props.validationErrors ?? [];
      if (!name.value || !form) return local;
      if (form.isServerErrorCleared(name.value)) return local;
      return [...toErrorList(form.validationErrors.value[name.value]), ...local];
    });
    const { field, validation } = createFieldContext({
      id: props.id,
      name,
      isDisabled,
      isRequired: computed(() => props.isRequired),
      isReadOnly: computed(() => props.isReadOnly),
      isInvalidProp: computed(() => props.isInvalid),
      validationBehavior,
      serverErrors,
      onClearServerError: () => {
        if (name.value) form?.clearServerError(name.value);
      },
    });
    function applyValidate(value: number | undefined) {
      const errors = runValidate(props.validate, value);
      field.setCustomErrors(errors);
      return errors;
    }
    function setValue(next: number | undefined) {
      const clamped =
        next == null ? undefined : clampNumber(next, props.minValue, props.maxValue);
      field.clearServerError();
      emitValue(clamped);
      if (validationBehavior.value === "aria") applyValidate(clamped);
      else field.setCustomErrors([]);
    }
    function commit() {
      if (!editing.value) return;
      const parsed = parseNumber(draft.value, locale.value);
      setValue(parsed);
      editing.value = false;
    }
    function increment() {
      if (isDisabled.value || props.isReadOnly) return;
      setValue(stepValue(current.value, props.step, 1, props.minValue, props.maxValue));
    }
    function decrement() {
      if (isDisabled.value || props.isReadOnly) return;
      setValue(stepValue(current.value, props.step, -1, props.minValue, props.maxValue));
    }
    const inputText = computed(() => {
      if (editing.value) return draft.value;
      return formatNumber(current.value, locale.value, props.formatOptions);
    });
    function setInputText(value: string) {
      editing.value = true;
      draft.value = value;
    }

    const slotsFn = computed(() =>
      numberFieldVariants({ fullWidth: props.fullWidth, variant: props.variant }),
    );
    provide(fieldContextKey, field);
    provide(numberFieldContextKey, {
      slots: slotsFn,
      value: current,
      setValue,
      increment,
      decrement,
      inputText,
      setInputText,
      commit,
      autoFocus: computed(() => props.autoFocus),
      name,
      isDisabled,
      isReadOnly: computed(() => props.isReadOnly),
      minValue: computed(() => props.minValue),
      maxValue: computed(() => props.maxValue),
      step: computed(() => props.step),
      locale,
    } satisfies NumberFieldContext);

    const { isFocusWithin, isFocusVisible, focusWithinProps, dispose } = useFocusWithin();
    onBeforeUnmount(dispose);
    if (name.value) {
      const unregister = form?.registerField(name.value, {
        focus: () => field.focusInput(),
        validate: () => {
          const errors = applyValidate(current.value);
          return errors.length ? errors : field.validationErrors.value;
        },
        getValue: () => current.value,
      });
      onBeforeUnmount(() => unregister?.());
    }
    onMounted(() => {
      if (validationBehavior.value === "aria") applyValidate(current.value);
    });

    const className = computed(() =>
      slotsFn.value.base({ class: normalizeClass(fallbackAttrs.class) }),
    );
    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "number-field",
        disabled: isDisabled.value,
        invalid: validation.value.isInvalid,
        focusWithin: isFocusWithin.value,
        focusVisible: isFocusVisible.value,
      }),
    );
    const slotState = computed<NumberFieldSlotState>(() => ({
      isDisabled: isDisabled.value,
      isInvalid: validation.value.isInvalid,
      isReadOnly: props.isReadOnly,
      isRequired: props.isRequired,
      isFocused: isFocusWithin.value,
      isFocusWithin: isFocusWithin.value,
      isFocusVisible: isFocusVisible.value,
      value: current.value,
      minValue: props.minValue,
      maxValue: props.maxValue,
      step: props.step,
    }));

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(fallbackAttrs as Record<string, unknown>),
          ...focusWithinProps,
          as: props.as,
          class: className.value,
          ...dataAttrs.value,
          ...(props.isRequired ? { "data-required": "true" } : {}),
        },
        () => slots.default?.(slotState.value) ?? slots.default?.(),
      );
  },
});

export const NumberFieldGroup = defineComponent({
  name: "HeroNumberFieldGroup",
  inheritAttrs: false,
  props: { as: { type: [String, Object] as PropType<string | object>, default: "div" } },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(numberFieldContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? numberFieldVariants()).group({ class: normalizeClass(attrs.class) }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "number-field-group",
          role: (attrs.role as string | undefined) ?? "group",
        },
        () => slots.default?.(),
      );
  },
});

export const NumberFieldInput = defineComponent({
  name: "HeroNumberFieldInput",
  inheritAttrs: false,
  setup() {
    const attrs = useAttrs();
    const ctx = inject(numberFieldContextKey, null);
    const field = inject(fieldContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? numberFieldVariants()).input({ class: normalizeClass(attrs.class) }),
    );
    function setElement(el: unknown) {
      const node = el && typeof el === "object" && "$el" in el ? (el as { $el: unknown }).$el : el;
      if (node instanceof HTMLInputElement) field?.registerInputElement(node);
    }
    onBeforeUnmount(() => field?.registerInputElement(null));
    return () =>
      h(BehaviorElement, {
        ...omitClass(attrs as Record<string, unknown>),
        ref: setElement,
        as: "input",
        // Use text + inputmode to allow locale grouping/decimals while typing.
        type: "text",
        inputmode: "decimal",
        id: field?.inputId,
        name: ctx?.name.value ?? field?.name.value,
        class: className.value,
        value: ctx?.inputText.value ?? "",
        disabled: ctx?.isDisabled.value || undefined,
        readonly: ctx?.isReadOnly.value || undefined,
        required: field?.isRequired.value || undefined,
        autofocus: ctx?.autoFocus.value || undefined,
        autocomplete: "off",
        "aria-invalid": field?.isInvalid.value ? "true" : undefined,
        "aria-describedby": field?.describedBy.value,
        "aria-labelledby": field?.labelledBy.value,
        "aria-valuemin": ctx?.minValue.value,
        "aria-valuemax": ctx?.maxValue.value,
        "aria-valuenow": ctx?.value.value,
        "data-slot": "number-field-input",
        onInput: (event: Event) => ctx?.setInputText((event.target as HTMLInputElement).value),
        onBlur: () => ctx?.commit(),
        onKeydown: (event: KeyboardEvent) => {
          if (event.key === "ArrowUp") {
            event.preventDefault();
            ctx?.commit();
            ctx?.increment();
          } else if (event.key === "ArrowDown") {
            event.preventDefault();
            ctx?.commit();
            ctx?.decrement();
          } else if (event.key === "Enter") {
            ctx?.commit();
          }
        },
      });
  },
});

function createStepper(name: string, direction: "increment" | "decrement") {
  const dataSlot =
    direction === "increment"
      ? "number-field-increment-button"
      : "number-field-decrement-button";
  const slotClass = direction === "increment" ? "incrementButton" : "decrementButton";
  const defaultIcon =
    direction === "increment"
      ? () => PlusIcon({ "data-slot": "number-field-increment-button-icon" })
      : () => MinusIcon({ "data-slot": "number-field-decrement-button-icon" });

  return defineComponent({
    name,
    inheritAttrs: false,
    setup(_, { slots }) {
      const attrs = useAttrs();
      const ctx = inject(numberFieldContextKey, null);
      const isDisabled = computed(
        () => ctx?.isDisabled.value || ctx?.isReadOnly.value || false,
      );
      const { isPressed, pressProps } = usePress({
        isDisabled,
        onPress: () => {
          ctx?.commit();
          if (direction === "increment") ctx?.increment();
          else ctx?.decrement();
        },
      });
      const { isHovered, hoverProps } = useHover({ isDisabled });
      const { isFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });
      const className = computed(() =>
        (ctx?.slots.value ?? numberFieldVariants())[slotClass]({
          class: normalizeClass(attrs.class),
        }),
      );
      const dataAttrs = computed(() =>
        toHeroDataAttrs({
          slot: dataSlot,
          pressed: isPressed.value,
          hovered: isHovered.value,
          focused: isFocused.value,
          focusVisible: isFocusVisible.value,
          disabled: isDisabled.value,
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
            as: "button",
            type: "button",
            class: className.value,
            disabled: isDisabled.value || undefined,
            "aria-label":
              (attrs["aria-label"] as string | undefined) ??
              (direction === "increment" ? "Increment" : "Decrement"),
            ...dataAttrs.value,
            slot: direction,
          },
          () => slots.default?.() ?? defaultIcon(),
        );
    },
  });
}

export const NumberFieldIncrementButton = createStepper(
  "HeroNumberFieldIncrementButton",
  "increment",
);
export const NumberFieldDecrementButton = createStepper(
  "HeroNumberFieldDecrementButton",
  "decrement",
);
