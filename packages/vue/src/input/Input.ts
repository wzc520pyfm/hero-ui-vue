import { computed, defineComponent, h, inject, onBeforeUnmount, onMounted, ref, useAttrs, type PropType } from "vue";
import {
  BehaviorElement,
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
} from "@hero-ui-vue/behavior";
import { inputVariants, type InputVariants } from "@heroui/styles";
import { useInheritedDisabled, useOptionalField } from "../field";
import { textFieldContextKey } from "../textfield/context";
import { comboBoxHostContextKey } from "../combo-box/context";
import { normalizeClass, omitClass } from "../utils/class-name";
import { useControllableValue } from "../field";
import { collectionInputContextKey } from "../selection/host";

export type InputVariant = NonNullable<InputVariants["variant"]>;

export const Input = defineComponent({
  name: "HeroInput",
  inheritAttrs: false,
  props: {
    variant: {
      type: String as PropType<InputVariant>,
      default: undefined,
    },
    fullWidth: {
      type: Boolean as PropType<boolean | undefined>,
      default: undefined,
    },
    type: {
      type: String,
      default: "text",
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
      default: undefined,
    },
    placeholder: {
      type: String,
      default: undefined,
    },
    disabled: {
      type: Boolean as PropType<boolean | undefined>,
      default: undefined,
    },
    readOnly: {
      type: Boolean as PropType<boolean | undefined>,
      default: undefined,
    },
    required: {
      type: Boolean as PropType<boolean | undefined>,
      default: undefined,
    },
    name: {
      type: String,
      default: undefined,
    },
    id: {
      type: String,
      default: undefined,
    },
    autoComplete: {
      type: String,
      default: undefined,
    },
    maxLength: {
      type: [Number, String],
      default: undefined,
    },
    minLength: {
      type: [Number, String],
      default: undefined,
    },
    pattern: {
      type: String,
      default: undefined,
    },
    min: {
      type: [Number, String],
      default: undefined,
    },
    max: {
      type: [Number, String],
      default: undefined,
    },
    step: {
      type: [Number, String],
      default: undefined,
    },
  },
  emits: {
    "update:modelValue": (_value: string) => true,
    "update:value": (_value: string) => true,
  },
  setup(props, { emit, expose }) {
    const attrs = useAttrs();
    const field = useOptionalField();
    const textField = inject(textFieldContextKey, null);
    const comboBoxHost = inject(comboBoxHostContextKey, null);
    const collectionInput = inject(collectionInputContextKey, null);
    const isDisabled = useInheritedDisabled(
      computed(() => props.disabled ?? field?.isDisabled.value),
    );

    const { current, set } = useControllableValue<string>({
      modelValue: () => props.modelValue,
      value: () => props.value,
      defaultValue: () => props.defaultValue,
      fallback: "",
      onChange: (value) => {
        emit("update:modelValue", value);
        emit("update:value", value);
      },
    });

    const value = computed(() =>
      textField
        ? textField.value.value
        : collectionInput
          ? collectionInput.inputValue.value
          : current.value,
    );
    const isReadOnly = computed(
      () => props.readOnly ?? collectionInput?.isReadOnly.value ?? field?.isReadOnly.value ?? false,
    );
    const isRequired = computed(
      () => props.required ?? collectionInput?.isRequired?.value ?? field?.isRequired.value ?? false,
    );
    const isInvalid = computed(
      () => collectionInput?.isInvalid?.value ?? field?.isInvalid.value ?? false,
    );
    // Official fallback order: explicit Input variant, then TextField context, then the
    // ComboBox context variant set on the ComboBox root.
    const variant = computed(
      () => props.variant ?? textField?.variant.value ?? comboBoxHost?.variant.value,
    );
    const name = computed(() => props.name ?? textField?.name.value ?? field?.name.value);
    const id = computed(() => props.id ?? field?.inputId);
    const autoFocus = computed(() => textField?.autoFocus.value ?? false);

    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });

    const className = computed(() =>
      inputVariants({
        variant: variant.value,
        fullWidth: props.fullWidth,
        class: normalizeClass(attrs.class),
      }),
    );

    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "input",
        hovered: isHovered.value,
        focused: isFocused.value,
        focusVisible: isFocusVisible.value,
        disabled: isDisabled.value,
        invalid: isInvalid.value,
      }),
    );

    const elRef = ref<HTMLInputElement | null>(null);

    onMounted(() => {
      field?.registerInputElement(elRef.value);
    });
    onBeforeUnmount(() => {
      field?.registerInputElement(null);
    });

    function setElement(el: unknown) {
      const node = el && typeof el === "object" && "$el" in el ? (el as { $el: unknown }).$el : el;
      elRef.value = node instanceof HTMLInputElement ? node : null;
      if (elRef.value) field?.registerInputElement(elRef.value);
    }

    function onInput(event: Event) {
      const next = (event.target as HTMLInputElement).value;
      if (textField) textField.setValue(next);
      else if (collectionInput) {
        collectionInput.setInputValue(next);
        collectionInput.onInput?.();
      } else set(next);
      const native = attrs.onInput as ((event: Event) => void) | undefined;
      native?.(event);
    }

    function onKeydown(event: KeyboardEvent) {
      if (collectionInput?.listId && !isDisabled.value && !isReadOnly.value) {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          collectionInput.open?.("manual");
        }
      }
      const native = attrs.onKeydown as ((event: KeyboardEvent) => void) | undefined;
      native?.(event);
    }

    expose({
      focus: () => elRef.value?.focus(),
    });

    return () =>
      h(BehaviorElement, {
        ...omitClass(attrs as Record<string, unknown>),
        ...hoverProps,
        ...focusProps,
        ref: setElement,
        as: "input",
        id: id.value,
        name: name.value,
        type: props.type,
        class: className.value,
        value: value.value,
        placeholder: props.placeholder,
        autocomplete: props.autoComplete,
        maxlength: props.maxLength,
        minlength: props.minLength,
        pattern: props.pattern,
        min: props.min,
        max: props.max,
        step: props.step,
        disabled: isDisabled.value || undefined,
        readonly: isReadOnly.value || undefined,
        required: isRequired.value || undefined,
        autofocus: autoFocus.value || undefined,
        "aria-invalid": isInvalid.value ? "true" : undefined,
        "aria-required": isRequired.value ? "true" : undefined,
        "aria-describedby": field?.describedBy.value,
        "aria-labelledby": field?.labelledBy.value,
        role: collectionInput?.listId ? "combobox" : undefined,
        "aria-expanded": collectionInput?.isOpen ? String(collectionInput.isOpen.value) : undefined,
        "aria-controls": collectionInput?.listId,
        "aria-autocomplete": collectionInput?.listId ? "list" : undefined,
        ...dataAttrs.value,
        onInput,
        onKeydown,
        onFocus: (event: FocusEvent) => {
          collectionInput?.onFocus?.();
          const native = attrs.onFocus as ((event: FocusEvent) => void) | undefined;
          native?.(event);
        },
      });
  },
});
