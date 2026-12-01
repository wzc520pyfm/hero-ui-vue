import {
  computed,
  defineComponent,
  h,
  onBeforeUnmount,
  provide,
  ref,
  useAttrs,
  watch,
  type PropType,
} from "vue";
import { BehaviorElement, toHeroDataAttrs } from "@hero-ui-vue/behavior";
import { checkboxGroupVariants, type CheckboxGroupVariants } from "@heroui/styles";
import {
  createFieldContext,
  fieldContextKey,
  joinIds,
  runValidate,
  toErrorList,
  useControllableValue,
  useFocusWithin,
  useInheritedDisabled,
  useOptionalForm,
  type ValidateResult,
  type ValidationBehavior,
} from "../field";
import { normalizeClass, omitClass } from "../utils/class-name";
import type { CheckboxVariant } from "../checkbox/context";
import { checkboxGroupContextKey, type CheckboxGroupItemValidation } from "./context";

export type { CheckboxGroupVariants };

export type CheckboxGroupSlotState = {
  value: string[];
  isDisabled: boolean;
  isReadOnly: boolean;
  isInvalid: boolean;
  isRequired: boolean;
};

export const CheckboxGroup = defineComponent({
  name: "HeroCheckboxGroup",
  inheritAttrs: false,
  props: {
    variant: { type: String as PropType<CheckboxVariant>, default: undefined },
    modelValue: { type: Array as unknown as PropType<string[] | undefined>, default: undefined },
    value: { type: Array as unknown as PropType<string[] | undefined>, default: undefined },
    defaultValue: { type: Array as unknown as PropType<string[]>, default: () => [] },
    isDisabled: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    isReadOnly: { type: Boolean, default: false },
    isRequired: { type: Boolean, default: false },
    /**
     * Controlled invalid flag. Omitted means validation decides, matching
     * React Aria (`isInvalid !== undefined` is controlled).
     */
    isInvalid: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    validate: {
      type: Function as PropType<(value: string[]) => ValidateResult>,
      default: undefined,
    },
    validationBehavior: {
      type: String as PropType<ValidationBehavior | undefined>,
      default: undefined,
    },
    name: { type: String, default: undefined },
    /** HTML `form` attribute forwarded to each checkbox input. */
    form: { type: String, default: undefined },
    id: { type: String, default: undefined },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  emits: {
    "update:modelValue": (_value: string[]) => true,
    "update:value": (_value: string[]) => true,
    change: (_value: string[]) => true,
    /** Focus entered the group (RAC `onFocus` / focus-within). */
    focus: (_event: FocusEvent) => true,
    /** Focus left the group (RAC `onBlur` / focus-within). */
    blur: (_event: FocusEvent) => true,
    /** RAC `onFocusChange`. */
    focusChange: (_isFocused: boolean) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const formCtx = useOptionalForm();
    const isDisabled = useInheritedDisabled(computed(() => props.isDisabled));
    const validationBehavior = computed<ValidationBehavior>(
      () => props.validationBehavior ?? formCtx?.validationBehavior.value ?? "native",
    );
    const { current, set, isControlled } = useControllableValue<string[]>({
      modelValue: () => props.modelValue,
      value: () => props.value,
      defaultValue: () => props.defaultValue,
      fallback: [],
      onChange: (value) => {
        emit("update:modelValue", value);
        emit("update:value", value);
        emit("change", value);
      },
    });
    const hasCommitted = ref(false);
    const itemValidations = ref(new Map<string, CheckboxGroupItemValidation>());
    // RAC `state.isRequired` is true only while the group is required and empty.
    const childIsRequired = computed(() => props.isRequired && current.value.length === 0);
    const clientErrors = computed(() => runValidate(props.validate, current.value));
    const serverErrors = computed(() => {
      if (!props.name || !formCtx) return [];
      if (formCtx.isServerErrorCleared(props.name)) return [];
      return toErrorList(formCtx.validationErrors.value[props.name]);
    });
    const nativeErrorMessage = computed(() => {
      if (validationBehavior.value !== "native") return "";
      return clientErrors.value.filter(Boolean).join(" ");
    });

    function setItemValidation(value: string, result: CheckboxGroupItemValidation | null) {
      const next = new Map(itemValidations.value);
      if (!result) next.delete(value);
      else next.set(value, result);
      itemValidations.value = next;
    }

    const itemsInvalid = computed(() => {
      for (const item of itemValidations.value.values()) {
        if (item.isInvalid) return true;
      }
      return false;
    });

    const shownErrors = computed(() => {
      if (props.isInvalid === false) return [] as string[];
      const errors: string[] = [...serverErrors.value];
      const committed = validationBehavior.value === "aria" || hasCommitted.value;
      if (committed) {
        errors.push(...clientErrors.value);
        for (const item of itemValidations.value.values()) {
          if (item.isInvalid) errors.push(...item.errors);
        }
        // Native `required` has no custom message until an item reports validity.
        if (
          validationBehavior.value === "native" &&
          childIsRequired.value &&
          !errors.some(Boolean)
        ) {
          errors.push("Constraints not satisfied");
        }
      }
      return [...new Set(errors.filter(Boolean))];
    });

    const isDisplayInvalid = computed(() => {
      if (props.isInvalid === true) return true;
      if (props.isInvalid === false) return false;
      if (serverErrors.value.length > 0) return true;
      const committed = validationBehavior.value === "aria" || hasCommitted.value;
      if (!committed) return false;
      return (
        clientErrors.value.length > 0 ||
        itemsInvalid.value ||
        (validationBehavior.value === "native" && childIsRequired.value)
      );
    });

    function commitValidation() {
      hasCommitted.value = true;
    }

    function clearServerError() {
      if (props.name) formCtx?.clearServerError(props.name);
    }

    function toggle(key: string) {
      if (isDisabled.value || props.isReadOnly) return;
      const has = current.value.includes(key);
      set(has ? current.value.filter((item) => item !== key) : [...current.value, key]);
      // User edits commit native validation and clear server errors (RAC `commitValidation` on change).
      clearServerError();
      commitValidation();
    }

    const { field } = createFieldContext({
      id: props.id,
      name: computed(() => props.name),
      isDisabled,
      // Label / aria-required follow the prop. Children use `childIsRequired`.
      isRequired: computed(() => props.isRequired),
      isReadOnly: computed(() => props.isReadOnly),
      isInvalidProp: computed(() => {
        if (props.isInvalid === false) return false;
        if (isDisplayInvalid.value) return true;
        return props.isInvalid;
      }),
      validationBehavior,
      serverErrors: computed(() => [] as string[]),
      labelAs: computed(() => "span" as const),
      onClearServerError: clearServerError,
    });

    watch(
      shownErrors,
      (errors) => {
        field.setCustomErrors(errors);
      },
      { immediate: true },
    );

    const focusers: Array<() => void> = [];
    function registerFocus(focus: () => void) {
      focusers.push(focus);
      return () => {
        const index = focusers.indexOf(focus);
        if (index >= 0) focusers.splice(index, 1);
      };
    }
    function focusFirstCheckbox() {
      focusers[0]?.();
    }

    if (props.name) {
      const unregister = formCtx?.registerField(props.name, {
        focus: () => focusFirstCheckbox(),
        validate: () => {
          commitValidation();
          return shownErrors.value;
        },
        getValue: () => current.value.slice(),
      });
      onBeforeUnmount(() => unregister?.());
    }

    const { isFocusWithin, focusWithinProps } = useFocusWithin();
    function onFocusIn(event: FocusEvent) {
      const wasInside = isFocusWithin.value;
      focusWithinProps.onFocusin(event);
      if (!wasInside) {
        emit("focus", event);
        emit("focusChange", true);
      }
    }
    function onFocusOut(event: FocusEvent) {
      focusWithinProps.onFocusout(event);
      if (!isFocusWithin.value) {
        emit("blur", event);
        emit("focusChange", false);
      }
    }
    function onReset(event: Event) {
      if (!(event.target instanceof HTMLFormElement)) return;
      hasCommitted.value = false;
      if (!isControlled.value) set([...(props.defaultValue ?? [])]);
    }

    provide(fieldContextKey, field);
    provide(checkboxGroupContextKey, {
      variant: computed(() => props.variant),
      value: current,
      toggle,
      isDisabled,
      isReadOnly: computed(() => props.isReadOnly),
      isInvalid: isDisplayInvalid,
      isRequired: childIsRequired,
      name: computed(() => props.name),
      form: computed(() => props.form),
      validationBehavior,
      describedBy: field.describedBy,
      nativeErrorMessage,
      setItemValidation,
      commitValidation,
      registerFocus,
    });

    const className = computed(() =>
      checkboxGroupVariants({
        variant: props.variant,
        class: normalizeClass(attrs.class),
      }),
    );
    const dataAttrs = computed(() => ({
      ...toHeroDataAttrs({
        slot: "checkbox-group",
        disabled: isDisabled.value,
        invalid: isDisplayInvalid.value,
      }),
      ...(props.isReadOnly ? { "data-readonly": "true" as const } : {}),
      ...(props.isRequired ? { "data-required": "true" as const } : {}),
    }));
    const slotState = computed<CheckboxGroupSlotState>(() => ({
      value: current.value,
      isDisabled: isDisabled.value,
      isReadOnly: props.isReadOnly,
      isInvalid: isDisplayInvalid.value,
      isRequired: props.isRequired,
    }));

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          role: "group",
          "aria-disabled": isDisabled.value ? "true" : undefined,
          "aria-invalid": isDisplayInvalid.value ? "true" : undefined,
          "aria-required": props.isRequired ? "true" : undefined,
          "aria-labelledby": joinIds(
            field.labelledBy.value,
            attrs["aria-labelledby"] as string | undefined,
          ),
          "aria-describedby": joinIds(
            field.describedBy.value,
            attrs["aria-describedby"] as string | undefined,
          ),
          ...dataAttrs.value,
          onFocusin: onFocusIn,
          onFocusout: onFocusOut,
          onReset,
        },
        () => slots.default?.(slotState.value) ?? slots.default?.(),
      );
  },
});
