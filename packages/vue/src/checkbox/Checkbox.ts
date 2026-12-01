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
  watch,
  type PropType,
} from "vue";
import {
  BehaviorElement,
  focusSafely,
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
  usePress,
} from "@hero-ui-vue/behavior";
import { checkboxVariants, type CheckboxVariants } from "@heroui/styles";
import {
  createFieldContext,
  fieldContextKey,
  joinIds,
  runValidate,
  toErrorList,
  useControllableValue,
  useInheritedDisabled,
  useOptionalForm,
  type ValidateResult,
  type ValidationBehavior,
} from "../field";
import { omitClass, resolveUserClass } from "../utils/class-name";
import { checkboxGroupContextKey } from "../checkbox-group/context";
import {
  checkboxContextKey,
  type CheckboxFieldRenderProps,
  type CheckboxVariant,
} from "./context";
import {
  tableContentContextKey,
  tableRowContextKey,
} from "../table/context";

export type { CheckboxFieldRenderProps, CheckboxVariant };
export type CheckboxSizeVariant = NonNullable<CheckboxVariants["variant"]>;

/**
 * React Aria `VisuallyHidden` wrapper used by CheckboxButton in
 * react-aria-components 1.22.1 (Hero UI 3.2.8). The input stays available to
 * the accessibility tree and to `<label for>`.
 */
const visuallyHiddenStyle = {
  border: "0",
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: "1px",
  margin: "-1px",
  overflow: "hidden",
  padding: "0",
  position: "absolute",
  width: "1px",
  whiteSpace: "nowrap",
};

const ROOT_INPUT_ATTRS = new Set(["aria-label", "aria-labelledby", "aria-describedby", "form"]);

function omitRootAttrs(attrs: Record<string, unknown>): Record<string, unknown> {
  const rest: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(attrs)) {
    if (key === "class" || ROOT_INPUT_ATTRS.has(key)) continue;
    rest[key] = value;
  }
  return rest;
}

export const CheckboxRoot = defineComponent({
  name: "HeroCheckbox",
  inheritAttrs: false,
  props: {
    variant: { type: String as PropType<CheckboxVariant>, default: undefined },
    isSelected: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    defaultSelected: { type: Boolean, default: false },
    isIndeterminate: { type: Boolean, default: false },
    isDisabled: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    isInvalid: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    isReadOnly: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    isRequired: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    validate: {
      type: Function as PropType<(value: boolean) => ValidateResult>,
      default: undefined,
    },
    validationBehavior: {
      type: String as PropType<ValidationBehavior | undefined>,
      default: undefined,
    },
    name: { type: String, default: undefined },
    value: { type: String, default: "on" },
    id: { type: String, default: undefined },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
    /** Official React Aria `slot="selection"` mapping for Table header/row checkboxes. */
    slot: { type: String as PropType<string | undefined>, default: undefined },
  },
  emits: {
    "update:isSelected": (_value: boolean) => true,
    change: (_value: boolean) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const form = useOptionalForm();
    const group = inject(checkboxGroupContextKey, null);
    const tableContent = inject(tableContentContextKey, null);
    const tableRow = inject(tableRowContextKey, null);
    const selectionSlot = computed(
      () => (props.slot ?? (attrs.slot as string | undefined)) === "selection" && Boolean(tableContent),
    );
    const isDisabled = useInheritedDisabled(
      computed(() => props.isDisabled ?? group?.isDisabled.value),
    );
    const isReadOnly = computed(() => props.isReadOnly ?? group?.isReadOnly.value ?? false);
    const isRequired = computed(() => props.isRequired ?? group?.isRequired.value ?? false);
    const inGroup = computed(() => Boolean(group && props.value != null));
    const validationBehavior = computed<ValidationBehavior>(
      () => props.validationBehavior ?? form?.validationBehavior.value ?? "native",
    );
    const { current, set } = useControllableValue<boolean>({
      modelValue: () => props.isSelected,
      value: () => props.isSelected,
      defaultValue: () => props.defaultSelected,
      fallback: false,
      onChange: (value) => {
        emit("update:isSelected", value);
        emit("change", value);
      },
    });
    const isSelected = computed(() => {
      if (selectionSlot.value && tableContent) {
        if (tableRow) return tableRow.isSelected.value;
        return tableContent.areAllSelected.value;
      }
      if (inGroup.value && group) return group.value.value.includes(props.value);
      return current.value;
    });
    const isIndeterminate = computed(() => {
      if (selectionSlot.value && tableContent && !tableRow) {
        return tableContent.isIndeterminateSelection.value;
      }
      return props.isIndeterminate;
    });
    const name = computed(() => props.name ?? group?.name.value);
    const serverErrors = computed(() => {
      if (group || !name.value || !form) return [];
      if (form.isServerErrorCleared(name.value)) return [];
      return toErrorList(form.validationErrors.value[name.value]);
    });
    const { field, validation } = createFieldContext({
      id: props.id,
      name,
      isDisabled,
      isRequired,
      isReadOnly,
      isInvalidProp: computed(() => props.isInvalid ?? group?.isInvalid.value),
      validationBehavior,
      serverErrors,
      labelAs: computed(() => "span" as const),
      onClearServerError: () => {
        if (props.name) form?.clearServerError(props.name);
      },
    });
    const inputEl = ref<HTMLInputElement | null>(null);
    const hasCommitted = ref(false);
    let pressHandled = false;

    function setInputElement(el: HTMLInputElement | null) {
      inputEl.value = el;
      field.registerInputElement(el);
      if (el) el.indeterminate = isIndeterminate.value;
    }

    function focusInput() {
      if (inputEl.value) focusSafely(inputEl.value);
    }

    function applyValidation(commit = false) {
      if (group || selectionSlot.value) return;
      const errors = runValidate(props.validate, isSelected.value);
      const input = inputEl.value;
      if (validationBehavior.value === "aria") {
        input?.setCustomValidity("");
        field.setCustomErrors(errors);
        field.setNativeValidity(null);
        return;
      }
      input?.setCustomValidity(errors[0] ?? "");
      if (!(commit || hasCommitted.value)) return;
      hasCommitted.value = true;
      if (!errors.length && input?.validationMessage) field.setCustomErrors([input.validationMessage]);
      else field.setCustomErrors(errors);
      if (input) field.setNativeValidity(input.validity);
    }

    function toggle() {
      if (isDisabled.value || isReadOnly.value) return;
      if (selectionSlot.value && tableContent) {
        if (tableRow) tableRow.toggle();
        else tableContent.toggleAll();
        return;
      }
      if (inGroup.value && group) {
        // Read membership before toggle. A controlled group keeps the previous
        // array until the parent writes it back; an uncontrolled group updates
        // immediately. Either way the child event is the post-toggle boolean.
        const next = !isSelected.value;
        group.toggle(props.value);
        emit("update:isSelected", next);
        emit("change", next);
        return;
      }
      field.clearServerError();
      set(!isSelected.value);
      applyValidation(true);
    }

    function onInputChange(event: Event) {
      event.stopPropagation();
      const input = event.target as HTMLInputElement;
      if (pressHandled || isDisabled.value || isReadOnly.value) {
        input.checked = isSelected.value;
        input.indeterminate = isIndeterminate.value;
        return;
      }
      toggle();
      input.indeterminate = isIndeterminate.value;
    }

    function onInvalid(event: Event) {
      if (validationBehavior.value !== "native") return;
      applyValidation(true);
      const input = event.target as HTMLInputElement;
      input.indeterminate = isIndeterminate.value;
    }

    const variant = computed(() => props.variant ?? group?.variant.value);
    const slotsFn = computed(() => checkboxVariants({ variant: variant.value }));
    const state = computed<CheckboxFieldRenderProps>(() => ({
      isSelected: isSelected.value,
      isIndeterminate: isIndeterminate.value,
      isDisabled: isDisabled.value,
      isReadOnly: isReadOnly.value,
      isInvalid: validation.value.isInvalid,
      isRequired: isRequired.value,
      isPressed: false,
      isHovered: false,
      isFocused: false,
      isFocusVisible: false,
    }));
    const describedBy = computed(() =>
      joinIds(field.describedBy.value, attrs["aria-describedby"] as string | undefined),
    );
    const inputProps = computed<Record<string, unknown>>(() => ({
      type: "checkbox",
      id: field.id,
      name: name.value,
      value: props.value,
      form: attrs.form as string | undefined,
      checked: isSelected.value,
      indeterminate: isIndeterminate.value,
      disabled: isDisabled.value || undefined,
      required: isRequired.value && validationBehavior.value === "native" ? true : undefined,
      "aria-required":
        isRequired.value && validationBehavior.value === "aria" ? "true" : undefined,
      "aria-invalid": validation.value.isInvalid ? "true" : undefined,
      "aria-readonly": isReadOnly.value ? "true" : undefined,
      "aria-label": attrs["aria-label"] as string | undefined,
      "aria-labelledby": attrs["aria-labelledby"] as string | undefined,
      "aria-describedby": describedBy.value,
      onChange: onInputChange,
      onInvalid,
    }));

    provide(fieldContextKey, field);
    provide(checkboxContextKey, {
      slots: slotsFn,
      state,
      toggle,
      inputProps,
      validationBehavior,
      setInputElement,
      focusInput,
      markPressHandled: () => {
        pressHandled = true;
        queueMicrotask(() => {
          pressHandled = false;
        });
      },
    });

    watch([isIndeterminate, isSelected], () => {
      if (inputEl.value) inputEl.value.indeterminate = isIndeterminate.value;
    }, { flush: "post" });

    watch(
      () => [isSelected.value, props.validate, validationBehavior.value] as const,
      () => applyValidation(false),
    );

    if (!group && props.name) {
      const unregister = form?.registerField(props.name, {
        focus: () => focusInput(),
        validate: () => {
          applyValidation(true);
          return field.validationErrors.value;
        },
        getValue: () => isSelected.value,
      });
      onBeforeUnmount(() => unregister?.());
    }

    onMounted(() => {
      if (inputEl.value) inputEl.value.indeterminate = isIndeterminate.value;
      if (validationBehavior.value === "aria") applyValidation(true);
      else applyValidation(false);
    });

    const className = computed(() =>
      slotsFn.value.base({ class: resolveUserClass(attrs.class, state.value) }),
    );
    const dataAttrs = computed(() => ({
      ...toHeroDataAttrs({
        slot: "checkbox",
        selected: isSelected.value,
        disabled: isDisabled.value,
        invalid: validation.value.isInvalid,
      }),
      ...(isIndeterminate.value ? { "data-indeterminate": "true" as const } : {}),
      ...(isReadOnly.value ? { "data-readonly": "true" as const } : {}),
      ...(isRequired.value ? { "data-required": "true" as const } : {}),
    }));

    return () =>
      h(
        BehaviorElement,
        {
          ...omitRootAttrs(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          ...dataAttrs.value,
        },
        () => slots.default?.(state.value) ?? slots.default?.(),
      );
  },
});

export const CheckboxContent = defineComponent({
  name: "HeroCheckboxContent",
  inheritAttrs: false,
  props: { as: { type: [String, Object] as PropType<string | object>, default: "label" } },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(checkboxContextKey, null);
    const isDisabled = computed(() => ctx?.state.value.isDisabled ?? false);
    const interactionDisabled = computed(
      () => isDisabled.value || (ctx?.state.value.isReadOnly ?? false),
    );
    const { isPressed, pressProps } = usePress({
      isDisabled: interactionDisabled,
      onPress: () => {
        ctx?.markPressHandled();
        ctx?.focusInput();
        ctx?.toggle();
      },
    });
    const { isHovered, hoverProps } = useHover({ isDisabled: interactionDisabled });
    const { isFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });
    let inputEl: HTMLInputElement | null = null;
    function setInput(el: unknown) {
      inputEl = el instanceof HTMLInputElement ? el : null;
      ctx?.setInputElement(inputEl);
    }
    const state = computed(() => ({
      ...(ctx?.state.value ?? {
        isSelected: false,
        isIndeterminate: false,
        isDisabled: false,
        isReadOnly: false,
        isInvalid: false,
        isRequired: false,
        isPressed: false,
        isHovered: false,
        isFocused: false,
        isFocusVisible: false,
      }),
      isPressed: isPressed.value,
      isHovered: isHovered.value,
      isFocused: isFocused.value,
      isFocusVisible: isFocusVisible.value,
    }));
    const className = computed(() =>
      (ctx?.slots.value ?? checkboxVariants()).content({
        class: resolveUserClass(attrs.class, state.value),
      }),
    );
    const dataAttrs = computed(() => ({
      ...toHeroDataAttrs({
        slot: "checkbox-content",
        pressed: isPressed.value,
        hovered: isHovered.value,
        focused: isFocused.value,
        focusVisible: isFocusVisible.value,
        selected: state.value.isSelected,
        disabled: state.value.isDisabled,
        invalid: state.value.isInvalid,
      }),
      ...(state.value.isIndeterminate ? { "data-indeterminate": "true" as const } : {}),
      ...(state.value.isReadOnly ? { "data-readonly": "true" as const } : {}),
      ...(state.value.isRequired ? { "data-required": "true" as const } : {}),
    }));
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          onPointerdown: pressProps.onPointerdown,
          onPointerup: pressProps.onPointerup,
          onPointercancel: pressProps.onPointercancel,
          onLostpointercapture: pressProps.onLostpointercapture,
          onBlur: pressProps.onBlur,
          ...hoverProps,
          // RAC prevents the label from taking focus on mouse down, then focuses the input.
          onMousedown: (event: MouseEvent) => {
            event.preventDefault();
          },
          onClick: (event: MouseEvent) => {
            pressProps.onClick(event);
            // A click on the label would activate the input a second time.
            // Clicks whose target is the input (keyboard or an external label) must proceed.
            if (event.target !== inputEl) event.preventDefault();
          },
          as: props.as,
          class: className.value,
          ...dataAttrs.value,
        },
        () => [
          ctx
            ? h("span", { style: visuallyHiddenStyle }, [
                h("input", {
                  ...ctx.inputProps.value,
                  ref: setInput,
                  onFocus: focusProps.onFocus,
                  onBlur: (event: FocusEvent) => {
                    focusProps.onBlur(event);
                  },
                }),
              ])
            : null,
          slots.default?.(state.value) ?? slots.default?.(),
        ],
      );
  },
});

export const CheckboxControl = defineComponent({
  name: "HeroCheckboxControl",
  inheritAttrs: false,
  props: { as: { type: [String, Object] as PropType<string | object>, default: "span" } },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(checkboxContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? checkboxVariants()).control({
        class: resolveUserClass(attrs.class, ctx?.state.value),
      }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "checkbox-control",
        },
        () => slots.default?.(),
      );
  },
});

export const CheckboxIndicator = defineComponent({
  name: "HeroCheckboxIndicator",
  inheritAttrs: false,
  props: { as: { type: [String, Object] as PropType<string | object>, default: "span" } },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(checkboxContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? checkboxVariants()).indicator({
        class: resolveUserClass(attrs.class, ctx?.state.value),
      }),
    );
    return () => {
      const state = ctx?.state.value;
      // A render prop that returns null is the custom indicator (empty), not a
      // missing slot. Official Checkbox.Indicator only mounts the default icons
      // when no children were provided.
      const hasCustom = Boolean(slots.default);
      const custom = hasCustom ? slots.default!(state) : undefined;
      const content = hasCustom
        ? custom
        : [
            h("svg", {
              "aria-hidden": "true",
              "data-slot": "checkbox-default-indicator--checkmark",
              fill: "none",
              role: "presentation",
              stroke: "currentColor",
              "stroke-dasharray": 22,
              "stroke-dashoffset": state?.isSelected ? 44 : 66,
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              "stroke-width": 2,
              viewBox: "0 0 17 18",
            }, [h("polyline", { points: "1 9 7 14 15 4" })]),
            h("svg", {
              "aria-hidden": "true",
              "data-slot": "checkbox-default-indicator--indeterminate",
              fill: "none",
              role: "presentation",
              stroke: "currentColor",
              "stroke-linecap": "round",
              "stroke-width": 3,
              viewBox: "0 0 24 24",
            }, [h("line", { x1: "21", x2: "3", y1: "12", y2: "12" })]),
          ];
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "checkbox-indicator",
          "aria-hidden": "true",
        },
        () => content,
      );
    };
  },
});
