import {
  computed,
  defineComponent,
  h,
  inject,
  onBeforeUnmount,
  onMounted,
  provide,
  useAttrs,
  type PropType,
} from "vue";
import { BehaviorElement, focusSafely, toHeroDataAttrs } from "@hero-ui-vue/behavior";
import { searchFieldVariants, type SearchFieldVariants } from "@heroui/styles";
import { CloseButton } from "../close-button";
import {
  createFieldContext,
  fieldContextKey,
  runValidate,
  toErrorList,
  useControllableValue,
  useFocusWithin,
  useInheritedDisabled,
  useOptionalForm,
  type ValidateResult,
  type ValidationBehavior,
} from "../field";
import { SearchIcon } from "../icons";
import { normalizeClass, omitClass } from "../utils/class-name";
import { collectionInputContextKey, isHiddenCollection, virtualFocusContextKey } from "../selection/host";
import { searchFieldContextKey, type SearchFieldContext } from "./context";

export type SearchFieldVariant = NonNullable<SearchFieldVariants["variant"]>;

export type SearchFieldSlotState = {
  isDisabled: boolean;
  isInvalid: boolean;
  isReadOnly: boolean;
  isRequired: boolean;
  isFocused: boolean;
  isFocusWithin: boolean;
  isFocusVisible: boolean;
  value: string;
  isEmpty: boolean;
};

export const SearchFieldRoot = defineComponent({
  name: "HeroSearchField",
  inheritAttrs: false,
  props: {
    variant: { type: String as PropType<SearchFieldVariant>, default: undefined },
    fullWidth: { type: Boolean, default: false },
    modelValue: { type: String, default: undefined },
    value: { type: String, default: undefined },
    defaultValue: { type: String, default: "" },
    isDisabled: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    isReadOnly: { type: Boolean, default: false },
    isRequired: { type: Boolean, default: false },
    isInvalid: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    validate: { type: Function as PropType<(value: string) => ValidateResult>, default: undefined },
    validationBehavior: { type: String as PropType<ValidationBehavior>, default: undefined },
    validationErrors: { type: Array as PropType<string[]>, default: undefined },
    name: { type: String, default: undefined },
    autoFocus: { type: Boolean, default: false },
    id: { type: String, default: undefined },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  emits: {
    "update:modelValue": (_value: string) => true,
    "update:value": (_value: string) => true,
    change: (_value: string) => true,
    submit: (_value: string) => true,
    clear: () => true,
  },
  setup(props, { emit, slots }) {
    // RAC SearchField is createHideableComponent: the closed collection pass must
    // not mount this field, its form name, or autoFocus.
    if (isHiddenCollection()) return () => null;
    const attrs = useAttrs();
    const collectionInput = inject(collectionInputContextKey, null);
    const form = useOptionalForm();
    const isDisabled = useInheritedDisabled(computed(() => props.isDisabled));
    const validationBehavior = computed(
      () => props.validationBehavior ?? form?.validationBehavior.value ?? "native",
    );
    const local = useControllableValue<string>({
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
    const current = computed(() =>
      collectionInput ? collectionInput.inputValue.value : local.current.value,
    );
    function set(value: string) {
      if (collectionInput) collectionInput.setInputValue(value);
      else local.set(value);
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
    function clear() {
      setValue("");
      emit("clear");
      field.focusInput();
    }
    function submit() {
      emit("submit", current.value);
    }
    const isEmpty = computed(() => current.value.length === 0);
    const slotsFn = computed(() =>
      searchFieldVariants({ fullWidth: props.fullWidth, variant: props.variant }),
    );
    provide(fieldContextKey, field);
    provide(searchFieldContextKey, {
      slots: slotsFn,
      value: current,
      setValue,
      clear,
      submit,
      autoFocus: computed(() => props.autoFocus),
      name,
      isEmpty,
    } satisfies SearchFieldContext);

    const { isFocusWithin, isFocusVisible, focusWithinProps, dispose } = useFocusWithin();
    onBeforeUnmount(dispose);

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

    const className = computed(() =>
      slotsFn.value.base({ class: normalizeClass(attrs.class) }),
    );
    const dataAttrs = computed(() => ({
      ...toHeroDataAttrs({
        slot: "search-field",
        disabled: isDisabled.value,
        invalid: validation.value.isInvalid,
        focusWithin: isFocusWithin.value,
        focusVisible: isFocusVisible.value,
      }),
      ...(isEmpty.value ? { "data-empty": "true" as const } : {}),
      ...(props.isRequired ? { "data-required": "true" as const } : {}),
    }));
    const slotState = computed<SearchFieldSlotState>(() => ({
      isDisabled: isDisabled.value,
      isInvalid: validation.value.isInvalid,
      isReadOnly: props.isReadOnly,
      isRequired: props.isRequired,
      isFocused: isFocusWithin.value,
      isFocusWithin: isFocusWithin.value,
      isFocusVisible: isFocusVisible.value,
      value: current.value,
      isEmpty: isEmpty.value,
    }));

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...focusWithinProps,
          as: props.as,
          class: className.value,
          ...dataAttrs.value,
        },
        () => slots.default?.(slotState.value) ?? slots.default?.(),
      );
  },
});

export const SearchFieldGroup = defineComponent({
  name: "HeroSearchFieldGroup",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(searchFieldContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? searchFieldVariants()).group({ class: normalizeClass(attrs.class) }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "search-field-group",
          role: (attrs.role as string | undefined) ?? "group",
        },
        () => slots.default?.(),
      );
  },
});

export const SearchFieldInput = defineComponent({
  name: "HeroSearchFieldInput",
  inheritAttrs: false,
  props: {
    placeholder: { type: String, default: undefined },
    type: { type: String, default: "search" },
  },
  setup(props) {
    if (isHiddenCollection()) return () => null;
    const attrs = useAttrs();
    const ctx = inject(searchFieldContextKey, null);
    const field = inject(fieldContextKey, null);
    const virtualFocus = inject(virtualFocusContextKey, null);
    const isDisabled = computed(() => field?.isDisabled.value ?? false);
    const className = computed(() =>
      (ctx?.slots.value ?? searchFieldVariants()).input({ class: normalizeClass(attrs.class) }),
    );
    let inputEl: HTMLInputElement | null = null;
    function setElement(el: unknown) {
      const node = el && typeof el === "object" && "$el" in el ? (el as { $el: unknown }).$el : el;
      inputEl = node instanceof HTMLInputElement ? node : null;
      if (inputEl) field?.registerInputElement(inputEl);
    }
    // Official `useFocusable` moves focus on mount when `autoFocus` is set.
    // Setting the autofocus attribute does not do that by itself.
    onMounted(() => {
      if (ctx?.autoFocus.value && inputEl) focusSafely(inputEl);
    });
    onBeforeUnmount(() => field?.registerInputElement(null));
    return () =>
      h(BehaviorElement, {
        ...omitClass(attrs as Record<string, unknown>),
        ref: setElement,
        as: "input",
        type: props.type,
        id: field?.inputId,
        name: ctx?.name.value ?? field?.name.value,
        class: className.value,
        value: ctx?.value.value ?? "",
        placeholder: props.placeholder,
        disabled: isDisabled.value || undefined,
        readonly: field?.isReadOnly.value || undefined,
        required: field?.isRequired.value || undefined,
        autofocus: ctx?.autoFocus.value || undefined,
        autocomplete: virtualFocus ? "off" : undefined,
        autocorrect: virtualFocus ? "off" : undefined,
        spellcheck: virtualFocus ? "false" : undefined,
        enterkeyhint: virtualFocus ? "go" : undefined,
        "aria-invalid": field?.isInvalid.value ? "true" : undefined,
        "aria-describedby": field?.describedBy.value,
        "aria-labelledby": field?.labelledBy.value,
        "aria-autocomplete": virtualFocus ? "list" : undefined,
        "aria-controls": virtualFocus ? virtualFocus.collectionId : undefined,
        "aria-activedescendant": virtualFocus?.focusedNodeId.value || undefined,
        "data-slot": "search-field-input",
        onBeforeinput: (event: InputEvent) => {
          virtualFocus?.onBeforeInput(event);
        },
        onInput: (event: Event) => {
          ctx?.setValue((event.target as HTMLInputElement).value);
          const inputType = event instanceof InputEvent ? event.inputType : "";
          virtualFocus?.onTextInput(inputType);
        },
        onPointerdown: (event: PointerEvent) => {
          virtualFocus?.onPointerDown(event);
        },
        onKeydown: (event: KeyboardEvent) => {
          // FieldInputContext handler runs first so an active option's Enter
          // selects. SearchField still submits Enter when nothing is active
          // (`useSearchField` only consumes Enter when `onSubmit` is set;
          // this emit is that submit, and it yields when virtual focus handled it).
          virtualFocus?.onKeyDown(event);
          if (event.key === "Enter" && !event.defaultPrevented) {
            event.preventDefault();
            ctx?.submit();
          }
          if (event.key === "Escape") {
            // Official react-aria 3.53.1 useSearchField contract:
            // - useKeyboard is disabled when isDisabled || isReadOnly, so no Escape
            //   shortcut runs, but the user/native onKeyDown still runs.
            // - If state value is empty AND (no input ref OR input DOM value is empty),
            //   the Escape should not be consumed (return false: no preventDefault,
            //   continue propagation so parent overlay/dialog can close).
            // - Otherwise clear the value, preventDefault, and call onClear once
            //   (void return => shouldPreventDefault: true).
            const isDisabledOrReadOnly =
              isDisabled.value || (field?.isReadOnly.value ?? false);
            if (!isDisabledOrReadOnly) {
              const stateEmpty = (ctx?.value.value ?? "") === "";
              const domEmpty = !inputEl || inputEl.value === "";
              if (!(stateEmpty && domEmpty)) {
                ctx?.clear();
                event.preventDefault();
              }
            }
          }
          const native = attrs.onKeydown as ((event: KeyboardEvent) => void) | undefined;
          native?.(event);
        },
      });
  },
});

export const SearchFieldSearchIcon = defineComponent({
  name: "HeroSearchFieldSearchIcon",
  inheritAttrs: false,
  setup(_, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(searchFieldContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? searchFieldVariants()).searchIcon({
        class: normalizeClass(attrs.class),
      }),
    );
    return () => {
      const child = slots.default?.()?.[0];
      if (child) {
        return h(child, {
          ...omitClass(attrs as Record<string, unknown>),
          class: className.value,
          "data-slot": "search-field-search-icon",
        });
      }
      return SearchIcon({
        ...omitClass(attrs as Record<string, unknown>),
        class: className.value,
        "data-slot": "search-field-search-icon",
      });
    };
  },
});

export const SearchFieldClearButton = defineComponent({
  name: "HeroSearchFieldClearButton",
  inheritAttrs: false,
  setup(_, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(searchFieldContextKey, null);
    const field = inject(fieldContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? searchFieldVariants()).clearButton({
        class: normalizeClass(attrs.class),
      }),
    );
    function setSlotAttr(el: unknown) {
      const node = el && typeof el === "object" && "$el" in el ? (el as { $el: unknown }).$el : el;
      if (node instanceof HTMLElement) node.setAttribute("slot", "clear");
    }
    return () =>
      h(
        CloseButton,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ref: setSlotAttr,
          class: className.value,
          "data-slot": "search-field-clear-button",
          isDisabled: field?.isDisabled.value || field?.isReadOnly.value,
          type: "button",
          "aria-label": (attrs["aria-label"] as string | undefined) ?? "Clear search",
          onPress: () => ctx?.clear(),
        },
        () => slots.default?.(),
      );
  },
});
