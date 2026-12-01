import {
  computed,
  defineComponent,
  h,
  inject,
  onBeforeUnmount,
  onMounted,
  ref,
  useAttrs,
  type PropType,
  type StyleValue,
} from "vue";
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
import { omitClass, resolveUserClass } from "../utils/class-name";
import { useControllableValue } from "../field";
import {
  collectionInputContextKey,
  isHiddenCollection,
  virtualFocusContextKey,
} from "../selection/host";

export type InputVariant = NonNullable<InputVariants["variant"]>;

/** React Aria `Input` render props, exposed to function `class` / `style` and a non-void `as` slot. */
export type InputRenderProps = {
  isHovered: boolean;
  isFocused: boolean;
  isFocusVisible: boolean;
  isDisabled: boolean;
  isInvalid: boolean;
  isReadOnly: boolean;
  isRequired: boolean;
};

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
    /** Field invalid state. Overrides TextField / collection context when set. */
    isInvalid: {
      type: Boolean as PropType<boolean | undefined>,
      default: undefined,
    },
    /** Field required state. Overrides `required` and field context when set. */
    isRequired: {
      type: Boolean as PropType<boolean | undefined>,
      default: undefined,
    },
    /**
     * Official `className`, including a render-prop function.
     * Vue normalizes a function passed as `class`, so functions use `className`.
     */
    className: {
      type: [String, Array, Object, Function] as PropType<
        string | unknown[] | Record<string, boolean> | ((state: InputRenderProps) => string)
      >,
      default: undefined,
    },
    /**
     * Official function `style`. Object `style` still uses Vue's `style` attribute.
     * Vue normalizes a function `style` before the component sees it.
     */
    renderStyle: {
      type: Function as PropType<(state: InputRenderProps) => StyleValue>,
      default: undefined,
    },
    /**
     * Element override. The default `input` is void, so a default slot is only
     * rendered when `as` accepts children.
     */
    as: {
      type: [String, Object] as PropType<string | object>,
      default: "input",
    },
  },
  emits: {
    "update:modelValue": (_value: string) => true,
    "update:value": (_value: string) => true,
  },
  setup(props, { emit, expose, slots }) {
    // RAC Input is createHideableComponent. Skip it during a closed collection pass.
    if (isHiddenCollection()) return () => null;
    const attrs = useAttrs();
    const field = useOptionalField();
    const textField = inject(textFieldContextKey, null);
    const comboBoxHost = inject(comboBoxHostContextKey, null);
    const collectionInput = inject(collectionInputContextKey, null);
    const virtualFocus = inject(virtualFocusContextKey, null);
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
    const isRequired = computed(() => {
      if (props.isRequired !== undefined) return props.isRequired;
      return props.required ?? collectionInput?.isRequired?.value ?? field?.isRequired.value ?? false;
    });
    // Official `validationBehavior="aria"` keeps `aria-required` and does not set the
    // native `required` attribute, so the browser does not block submit.
    const nativeRequired = computed(
      () => isRequired.value && field?.validationBehavior.value !== "aria",
    );
    const isInvalid = computed(() => {
      if (props.isInvalid !== undefined) return props.isInvalid;
      return collectionInput?.isInvalid?.value ?? field?.isInvalid.value ?? false;
    });
    const type = computed(() => props.type ?? textField?.type.value ?? "text");
    const minLength = computed(() => props.minLength ?? textField?.minLength.value);
    const maxLength = computed(() => props.maxLength ?? textField?.maxLength.value);
    const pattern = computed(() => props.pattern ?? textField?.pattern.value);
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

    const renderProps = computed<InputRenderProps>(() => ({
      isHovered: isHovered.value,
      isFocused: isFocused.value,
      isFocusVisible: isFocusVisible.value,
      isDisabled: isDisabled.value,
      isInvalid: isInvalid.value,
      isReadOnly: isReadOnly.value,
      isRequired: isRequired.value,
    }));

    const className = computed(() =>
      inputVariants({
        variant: variant.value,
        fullWidth: props.fullWidth,
        class: [resolveUserClass(attrs.class), resolveUserClass(props.className, renderProps.value)]
          .filter(Boolean)
          .join(" "),
      }),
    );
    const style = computed(() => {
      const extra = props.renderStyle?.(renderProps.value);
      return extra == null ? attrs.style : [attrs.style, extra];
    });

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
      if (virtualFocus) {
        // ComboBox `useComboBox` keyboard chain. DOM focus stays on this input.
        virtualFocus.onKeyDown(event);
      } else if (collectionInput?.listId && !isDisabled.value && !isReadOnly.value) {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          collectionInput.open?.("manual");
        }
      }
      const native = attrs.onKeydown as ((event: KeyboardEvent) => void) | undefined;
      native?.(event);
    }

    /**
     * `useComboBox` `onTouchEnd`. A second touchend within 500ms is the iOS
     * VoiceOver double fire: ignore it and keep DOM focus on the input. A
     * touch at the exact center is the iPad virtual click that toggles the menu.
     */
    let lastTouchEnd = 0;
    function onTouchEnd(event: TouchEvent) {
      if (!collectionInput?.listId || isDisabled.value || isReadOnly.value) return;
      if (event.timeStamp - lastTouchEnd < 500) {
        event.preventDefault();
        elRef.value?.focus();
        return;
      }
      const target = event.target instanceof Element ? event.target : elRef.value;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const touch = event.changedTouches?.[0];
      if (!touch) return;
      const centerX = Math.ceil(rect.left + 0.5 * rect.width);
      const centerY = Math.ceil(rect.top + 0.5 * rect.height);
      if (touch.clientX === centerX && touch.clientY === centerY) {
        event.preventDefault();
        elRef.value?.focus();
        collectionInput.toggle?.("manual");
        lastTouchEnd = event.timeStamp;
      }
    }

    expose({
      focus: () => elRef.value?.focus(),
    });

    return () => {
      const state = renderProps.value;
      const acceptsChildren = props.as !== "input";
      return h(
        BehaviorElement,
        {
        ...omitClass(attrs as Record<string, unknown>),
        ...hoverProps,
        ...focusProps,
        ref: setElement,
        as: props.as,
        id: id.value,
        name: name.value,
        type: type.value,
        class: className.value,
        style: style.value as StyleValue | undefined,
        value: value.value,
        placeholder: props.placeholder,
        // `useComboBox` forces these on the text input. The ComboBox `autoComplete`
        // prop stays on the hidden form input.
        autocomplete: collectionInput?.listId ? "off" : props.autoComplete,
        autocorrect: collectionInput?.listId ? "off" : undefined,
        spellcheck: collectionInput?.listId ? "false" : undefined,
        maxlength: maxLength.value,
        minlength: minLength.value,
        pattern: pattern.value,
        min: props.min,
        max: props.max,
        step: props.step,
        disabled: isDisabled.value || undefined,
        readonly: isReadOnly.value || undefined,
        required: nativeRequired.value || undefined,
        autofocus: autoFocus.value || undefined,
        "aria-invalid": isInvalid.value ? "true" : undefined,
        "aria-required": isRequired.value ? "true" : undefined,
        "aria-describedby":
          [
            comboBoxHost?.isValuePresent.value ? comboBoxHost.valueId : undefined,
            field?.describedBy.value,
          ]
            .filter(Boolean)
            .join(" ") || undefined,
        "aria-labelledby": field?.labelledBy.value,
        role: collectionInput?.listId ? "combobox" : undefined,
        "aria-expanded": collectionInput?.isOpen ? String(collectionInput.isOpen.value) : undefined,
        // `aria-controls` is set only while the menu is open. `aria-activedescendant`
        // names the virtually focused option (`getItemId`) and is omitted when
        // the menu is closed or nothing is focused.
        "aria-controls":
          collectionInput?.listId && collectionInput.isOpen?.value
            ? collectionInput.listId
            : undefined,
        "aria-autocomplete": collectionInput?.listId ? "list" : undefined,
        "aria-activedescendant":
          collectionInput?.isOpen?.value && virtualFocus?.focusedNodeId.value
            ? virtualFocus.focusedNodeId.value
            : undefined,
        ...dataAttrs.value,
        onInput,
        onKeydown,
        onTouchend: onTouchEnd,
        onFocus: (event: FocusEvent) => {
          collectionInput?.onFocus?.();
          const native = attrs.onFocus as ((event: FocusEvent) => void) | undefined;
          native?.(event);
        },
        onInvalid: (event: Event) => {
          collectionInput?.onInvalid?.(event);
          const native = attrs.onInvalid as ((event: Event) => void) | undefined;
          native?.(event);
        },
      },
        acceptsChildren ? () => slots.default?.(state) : undefined,
      );
    };
  },
});
