import {
  computed,
  defineComponent,
  h,
  onBeforeUnmount,
  onMounted,
  provide,
  useAttrs,
  type PropType,
  type StyleValue,
} from "vue";
import { isHiddenCollection } from "../selection/host";
import { BehaviorElement, toHeroDataAttrs } from "@hero-ui-vue/behavior";
import { textFieldVariants } from "@heroui/styles";
import {
  createFieldContext,
  runValidate,
  toErrorList,
  useControllableValue,
  useInheritedDisabled,
  useFocusWithin,
  useOptionalForm,
  fieldContextKey,
  type ValidateResult,
  type ValidationBehavior,
} from "../field";
import { omitClass, resolveUserClass } from "../utils/class-name";
import { textFieldContextKey, type TextFieldVariant } from "./context";

export type { TextFieldVariant };

export type TextFieldSlotState = {
  isDisabled: boolean;
  isInvalid: boolean;
  isReadOnly: boolean;
  isRequired: boolean;
  isFocused: boolean;
  isFocusWithin: boolean;
  isFocusVisible: boolean;
};

export const TextField = defineComponent({
  name: "HeroTextField",
  inheritAttrs: false,
  props: {
    variant: {
      type: String as PropType<TextFieldVariant>,
      default: undefined,
    },
    fullWidth: {
      type: Boolean,
      default: false,
    },
    modelValue: {
      type: String,
      default: undefined,
    },
    value: {
      type: String,
      default: undefined,
    },
    defaultValue: {
      type: String,
      default: "",
    },
    isDisabled: {
      type: Boolean as PropType<boolean | undefined>,
      default: undefined,
    },
    isReadOnly: {
      type: Boolean,
      default: false,
    },
    isRequired: {
      type: Boolean,
      default: false,
    },
    isInvalid: {
      type: Boolean as PropType<boolean | undefined>,
      default: undefined,
    },
    validate: {
      type: Function as PropType<(value: string) => ValidateResult>,
      default: undefined,
    },
    validationBehavior: {
      type: String as PropType<ValidationBehavior>,
      default: undefined,
    },
    validationErrors: {
      type: Array as PropType<string[]>,
      default: undefined,
    },
    name: {
      type: String,
      default: undefined,
    },
    autoFocus: {
      type: Boolean,
      default: false,
    },
    id: {
      type: String,
      default: undefined,
    },
    /** Forwarded to Input. Input's own `type` wins when set. */
    type: {
      type: String,
      default: undefined,
    },
    minLength: {
      type: [Number, String],
      default: undefined,
    },
    maxLength: {
      type: [Number, String],
      default: undefined,
    },
    pattern: {
      type: String,
      default: undefined,
    },
    /**
     * Official `className`, including a render-prop function.
     * A function passed as `class` is normalized away by Vue.
     */
    className: {
      type: [String, Array, Object, Function] as PropType<
        string | unknown[] | Record<string, boolean> | ((state: TextFieldSlotState) => string)
      >,
      default: undefined,
    },
    /** Official function `style`. Object styles use Vue's `style` attribute. */
    renderStyle: {
      type: Function as PropType<(state: TextFieldSlotState) => StyleValue>,
      default: undefined,
    },
    as: {
      type: [String, Object] as PropType<string | object>,
      default: "div",
    },
  },
  emits: {
    "update:modelValue": (_value: string) => true,
    "update:value": (_value: string) => true,
    change: (_value: string) => true,
  },
  setup(props, { emit, slots }) {
    // RAC TextField is createHideableComponent. Skip it during a closed collection pass.
    if (isHiddenCollection()) return () => null;
    const attrs = useAttrs();
    const form = useOptionalForm();
    const isDisabled = useInheritedDisabled(computed(() => props.isDisabled));
    const validationBehavior = computed(
      () => props.validationBehavior ?? form?.validationBehavior.value ?? "native",
    );

    const { current, set } = useControllableValue<string>({
      modelValue: () => props.modelValue,
      value: () => props.value,
      defaultValue: () => props.defaultValue,
      fallback: "",
      onChange: (value) => {
        emit("update:modelValue", value);
        emit("update:value", value);
        emit("change", value);
      },
    });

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

    function applyValidate() {
      const errors = runValidate(props.validate, current.value);
      field.setCustomErrors(errors);
      return errors;
    }

    function setValue(value: string) {
      field.clearServerError();
      set(value);
      if (validationBehavior.value === "aria") applyValidate();
      else field.setCustomErrors([]);
    }

    provide(fieldContextKey, field);
    provide(textFieldContextKey, {
      variant: computed(() => props.variant),
      value: current,
      setValue,
      autoFocus: computed(() => props.autoFocus),
      name,
      type: computed(() => props.type),
      minLength: computed(() => props.minLength),
      maxLength: computed(() => props.maxLength),
      pattern: computed(() => props.pattern),
    });

    const { isFocusWithin, isFocusVisible, focusWithinProps, dispose } = useFocusWithin();
    onBeforeUnmount(dispose);

    const slotState = computed<TextFieldSlotState>(() => ({
      isDisabled: isDisabled.value,
      isInvalid: validation.value.isInvalid,
      isReadOnly: props.isReadOnly,
      isRequired: props.isRequired,
      isFocused: isFocusWithin.value,
      isFocusWithin: isFocusWithin.value,
      isFocusVisible: isFocusVisible.value,
    }));

    const className = computed(() =>
      textFieldVariants({
        fullWidth: props.fullWidth,
        class: [resolveUserClass(attrs.class), resolveUserClass(props.className, slotState.value)]
          .filter(Boolean)
          .join(" "),
      }),
    );
    const style = computed(() => {
      const extra = props.renderStyle?.(slotState.value);
      return extra == null ? attrs.style : [attrs.style, extra];
    });

    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "textfield",
        disabled: isDisabled.value,
        invalid: validation.value.isInvalid,
        focusWithin: isFocusWithin.value,
        focusVisible: isFocusVisible.value,
      }),
    );

    if (name.value) {
      const unregister = form?.registerField(name.value, {
        focus: () => field.focusInput(),
        validate: () => {
          const errors = applyValidate();
          return errors.length ? errors : field.validationErrors.value;
        },
        getValue: () => current.value,
      });
      onBeforeUnmount(() => unregister?.());
    }

    onMounted(() => {
      if (validationBehavior.value === "aria") applyValidate();
    });

    return () => {
      const state = slotState.value;
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...focusWithinProps,
          as: props.as,
          class: className.value,
          style: style.value as StyleValue | undefined,
          ...dataAttrs.value,
          ...(props.isRequired ? { "data-required": "true" } : {}),
        },
        () => slots.default?.(state) ?? slots.default?.(),
      );
    };
  },
});
