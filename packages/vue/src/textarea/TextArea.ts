import { computed, defineComponent, h, inject, onBeforeUnmount, onMounted, ref, useAttrs, type PropType } from "vue";
import {
  BehaviorElement,
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
} from "@hero-ui-vue/behavior";
import { textAreaVariants, type TextAreaVariants } from "@heroui/styles";
import { useControllableValue, useInheritedDisabled, useOptionalField } from "../field";
import { textFieldContextKey } from "../textfield/context";
import { normalizeClass, omitClass } from "../utils/class-name";

export type TextAreaVariant = NonNullable<TextAreaVariants["variant"]>;

export const TextArea = defineComponent({
  name: "HeroTextArea",
  inheritAttrs: false,
  props: {
    variant: {
      type: String as PropType<TextAreaVariant>,
      default: undefined,
    },
    fullWidth: {
      type: Boolean as PropType<boolean | undefined>,
      default: undefined,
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
    rows: {
      type: [Number, String],
      default: 3,
    },
    cols: {
      type: [Number, String],
      default: undefined,
    },
    wrap: {
      type: String as PropType<"soft" | "hard">,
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

    const value = computed(() => (textField ? textField.value.value : current.value));
    const isReadOnly = computed(() => props.readOnly ?? field?.isReadOnly.value ?? false);
    const isRequired = computed(() => props.required ?? field?.isRequired.value ?? false);
    const isInvalid = computed(() => field?.isInvalid.value ?? false);
    const variant = computed(() => props.variant ?? textField?.variant.value);
    const name = computed(() => props.name ?? textField?.name.value ?? field?.name.value);
    const minLength = computed(() => props.minLength ?? textField?.minLength.value);
    const maxLength = computed(() => props.maxLength ?? textField?.maxLength.value);
    const id = computed(() => props.id ?? field?.inputId);

    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });

    const className = computed(() =>
      textAreaVariants({
        variant: variant.value,
        fullWidth: props.fullWidth,
        class: normalizeClass(attrs.class),
      }),
    );

    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "textarea",
        hovered: isHovered.value,
        focused: isFocused.value,
        focusVisible: isFocusVisible.value,
        disabled: isDisabled.value,
        invalid: isInvalid.value,
      }),
    );

    const elRef = ref<HTMLTextAreaElement | null>(null);

    function setElement(el: unknown) {
      const node = el && typeof el === "object" && "$el" in el ? (el as { $el: unknown }).$el : el;
      elRef.value = node instanceof HTMLTextAreaElement ? node : null;
      if (elRef.value) field?.registerInputElement(elRef.value);
    }

    onMounted(() => {
      field?.registerInputElement(elRef.value);
    });
    onBeforeUnmount(() => {
      field?.registerInputElement(null);
    });

    function onInput(event: Event) {
      const next = (event.target as HTMLTextAreaElement).value;
      if (textField) textField.setValue(next);
      else set(next);
      const native = attrs.onInput as ((event: Event) => void) | undefined;
      native?.(event);
    }

    expose({ focus: () => elRef.value?.focus() });

    return () =>
      h(BehaviorElement, {
        ...omitClass(attrs as Record<string, unknown>),
        ...hoverProps,
        ...focusProps,
        ref: setElement,
        as: "textarea",
        id: id.value,
        name: name.value,
        class: className.value,
        value: value.value,
        placeholder: props.placeholder,
        autocomplete: props.autoComplete,
        maxlength: maxLength.value,
        minlength: minLength.value,
        rows: props.rows,
        cols: props.cols,
        wrap: props.wrap,
        disabled: isDisabled.value || undefined,
        readonly: isReadOnly.value || undefined,
        required: isRequired.value || undefined,
        "aria-invalid": isInvalid.value ? "true" : undefined,
        "aria-required": isRequired.value ? "true" : undefined,
        "aria-describedby": field?.describedBy.value,
        "aria-labelledby": field?.labelledBy.value,
        ...dataAttrs.value,
        onInput,
      });
  },
});
