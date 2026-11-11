import { computed, defineComponent, h, inject, onBeforeUnmount, ref, useAttrs, type PropType } from "vue";
import {
  BehaviorElement,
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
} from "@hero-ui-vue/behavior";
import { useControllableValue, useInheritedDisabled, useOptionalField } from "../field";
import { textFieldContextKey } from "../textfield/context";
import { normalizeClass, omitClass } from "../utils/class-name";
import { inputGroupContextKey } from "./context";

export const InputGroupInput = defineComponent({
  name: "HeroInputGroupInput",
  inheritAttrs: false,
  props: {
    type: {
      type: String,
      default: "text",
    },
    modelValue: { type: String, default: undefined },
    value: { type: String, default: undefined },
    defaultValue: { type: String, default: undefined },
    placeholder: { type: String, default: undefined },
    disabled: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    readOnly: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    name: { type: String, default: undefined },
    id: { type: String, default: undefined },
  },
  emits: {
    "update:modelValue": (_value: string) => true,
    "update:value": (_value: string) => true,
  },
  setup(props, { emit }) {
    const attrs = useAttrs();
    const group = inject(inputGroupContextKey, null);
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
    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });
    const elRef = ref<HTMLInputElement | null>(null);

    function setElement(el: unknown) {
      const node = el && typeof el === "object" && "$el" in el ? (el as { $el: unknown }).$el : el;
      elRef.value = node instanceof HTMLInputElement ? node : null;
      if (elRef.value) field?.registerInputElement(elRef.value);
    }
    onBeforeUnmount(() => field?.registerInputElement(null));

    const className = computed(() =>
      (group?.slots.value ?? { input: (o: { class?: string }) => o.class })["input"]({
        class: normalizeClass(attrs.class),
      }),
    );

    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "input-group-input",
        hovered: isHovered.value,
        focused: isFocused.value,
        focusVisible: isFocusVisible.value,
        disabled: isDisabled.value,
        invalid: field?.isInvalid.value ?? false,
      }),
    );

    function onInput(event: Event) {
      const next = (event.target as HTMLInputElement).value;
      if (textField) textField.setValue(next);
      else set(next);
    }

    return () =>
      h(BehaviorElement, {
        ...omitClass(attrs as Record<string, unknown>),
        ...hoverProps,
        ...focusProps,
        ref: setElement,
        as: "input",
        id: props.id ?? field?.inputId,
        name: props.name ?? textField?.name.value ?? field?.name.value,
        type: props.type,
        class: className.value,
        value: value.value,
        placeholder: props.placeholder,
        disabled: isDisabled.value || undefined,
        readonly: (props.readOnly ?? field?.isReadOnly.value) || undefined,
        required: field?.isRequired.value || undefined,
        autofocus: textField?.autoFocus.value || undefined,
        "aria-invalid": field?.isInvalid.value ? "true" : undefined,
        "aria-describedby": field?.describedBy.value,
        "aria-labelledby": field?.labelledBy.value,
        ...dataAttrs.value,
        onInput,
      });
  },
});
