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
import { BehaviorElement, toHeroDataAttrs } from "@hero-ui-vue/behavior";
import { inputOTPVariants, type InputOTPVariants } from "@heroui/styles";
import {
  createFieldContext,
  fieldContextKey,
  toErrorList,
  useControllableValue,
  useInheritedDisabled,
  useOptionalForm,
} from "../field";
import { normalizeClass, omitClass } from "../utils/class-name";
import { inputOTPContextKey, type InputOTPContext } from "./context";

export type InputOTPVariant = NonNullable<InputOTPVariants["variant"]>;

export const InputOTPRoot = defineComponent({
  name: "HeroInputOTP",
  inheritAttrs: false,
  props: {
    maxLength: { type: Number, required: true },
    modelValue: { type: String, default: undefined },
    value: { type: String, default: undefined },
    defaultValue: { type: String, default: "" },
    variant: { type: String as PropType<InputOTPVariant>, default: undefined },
    isDisabled: { type: Boolean, default: false },
    isInvalid: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    validationErrors: { type: Array as PropType<string[]>, default: undefined },
    pattern: { type: String, default: undefined },
    textAlign: { type: String as PropType<"left" | "center" | "right">, default: "left" },
    inputMode: {
      type: String as PropType<
        "numeric" | "text" | "decimal" | "tel" | "search" | "email" | "url"
      >,
      default: "numeric",
    },
    placeholder: { type: String, default: undefined },
    pasteTransformer: { type: Function as PropType<(text: string) => string>, default: undefined },
    name: { type: String, default: undefined },
    autoFocus: { type: Boolean, default: false },
    inputClassName: { type: String, default: undefined },
  },
  emits: {
    "update:modelValue": (_value: string) => true,
    "update:value": (_value: string) => true,
    change: (_value: string) => true,
    complete: (_value: string) => true,
  },
  setup(props, { emit, slots, expose }) {
    const attrs = useAttrs();
    const form = useOptionalForm();
    const isDisabled = useInheritedDisabled(computed(() => props.isDisabled));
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
      id: undefined,
      name,
      isDisabled,
      isRequired: computed(() => false),
      isReadOnly: computed(() => false),
      isInvalidProp: computed(() => props.isInvalid),
      validationBehavior: computed(() => form?.validationBehavior.value ?? "native"),
      serverErrors,
      onClearServerError: () => {
        if (name.value) form?.clearServerError(name.value);
      },
    });
    const inputEl = ref<HTMLInputElement | null>(null);
    const focused = ref(false);
    const activeIndex = ref(0);
    const allowed = computed(() => (props.pattern ? new RegExp(props.pattern) : null));

    function sanitize(text: string): string {
      const transformed = props.pasteTransformer ? props.pasteTransformer(text) : text;
      const chars: string[] = [];
      for (const char of transformed) {
        if (allowed.value && !allowed.value.test(char) && !allowed.value.test(chars.join("") + char)) {
          // If the pattern is for the whole string, test incrementally; if per-char, test char.
          if (!allowed.value.test(char)) continue;
        }
        chars.push(char);
        if (chars.length >= props.maxLength) break;
      }
      return chars.join("").slice(0, props.maxLength);
    }

    function setValue(next: string, fromUser = true) {
      const value = next.slice(0, props.maxLength);
      if (fromUser) field.clearServerError();
      set(value);
      if (value.length === props.maxLength) emit("complete", value);
      activeIndex.value = Math.min(value.length, props.maxLength - 1);
    }

    function focus(index?: number) {
      if (index != null) activeIndex.value = Math.max(0, Math.min(index, props.maxLength - 1));
      inputEl.value?.focus();
    }

    const slotsFn = computed(() => inputOTPVariants({ variant: props.variant }));
    provide(fieldContextKey, field);
    const ctx: InputOTPContext = {
      slots: slotsFn,
      isDisabled,
      isInvalid: computed(() => validation.value.isInvalid),
      value: current,
      maxLength: computed(() => props.maxLength),
      activeIndex,
      focused,
      slotState: (index) => {
        const char = current.value[index] ?? "";
        const isActive = focused.value && activeIndex.value === index;
        return { char, isActive, hasFakeCaret: isActive && !char };
      },
      focus,
    };
    provide(inputOTPContextKey, ctx);

    if (name.value) {
      const unregister = form?.registerField(name.value, {
        focus: () => focus(0),
        validate: () => field.validationErrors.value,
        getValue: () => current.value,
      });
      onBeforeUnmount(() => unregister?.());
    }

    onMounted(() => {
      if (props.autoFocus) focus(0);
    });

    watch(
      () => current.value,
      (value) => {
        if (!focused.value) activeIndex.value = Math.min(value.length, props.maxLength - 1);
      },
    );

    const className = computed(() =>
      slotsFn.value.base({ class: normalizeClass(attrs.class) }),
    );
    const inputClass = computed(() =>
      slotsFn.value.input({ class: props.inputClassName }),
    );
    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "input-otp",
        disabled: isDisabled.value,
        invalid: validation.value.isInvalid,
      }),
    );

    function onInput(event: Event) {
      const next = sanitize((event.target as HTMLInputElement).value);
      setValue(next);
    }
    function onKeydown(event: KeyboardEvent) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        activeIndex.value = Math.max(0, activeIndex.value - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        activeIndex.value = Math.min(props.maxLength - 1, activeIndex.value + 1);
      } else if (event.key === "Backspace" && !current.value) {
        activeIndex.value = Math.max(0, activeIndex.value - 1);
      }
    }
    function onPaste(event: ClipboardEvent) {
      const text = event.clipboardData?.getData("text") ?? "";
      if (!text) return;
      event.preventDefault();
      setValue(sanitize(text));
    }

    expose({ focus });

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: "div",
          class: className.value,
          ...dataAttrs.value,
          style: {
            ...((attrs.style as object | undefined) ?? {}),
            position: "relative",
          },
        },
        () => [
          h("input", {
            ref: (el: unknown) => {
              inputEl.value = el instanceof HTMLInputElement ? el : null;
              if (inputEl.value) field.registerInputElement(inputEl.value);
            },
            class: inputClass.value,
            value: current.value,
            name: name.value,
            disabled: isDisabled.value || undefined,
            inputmode: props.inputMode,
            autocomplete: "one-time-code",
            maxlength: props.maxLength,
            placeholder: props.placeholder,
            "aria-invalid": validation.value.isInvalid ? "true" : undefined,
            "aria-describedby": field.describedBy.value,
            "data-slot": "input-otp-input",
            style: {
              position: "absolute",
              inset: 0,
              opacity: 0,
              textAlign: props.textAlign,
            },
            onFocus: () => {
              focused.value = true;
            },
            onBlur: () => {
              focused.value = false;
            },
            onInput,
            onKeydown,
            onPaste,
          }),
          slots.default?.(),
        ],
      );
  },
});

export const InputOTPGroup = defineComponent({
  name: "HeroInputOTPGroup",
  inheritAttrs: false,
  props: { as: { type: [String, Object] as PropType<string | object>, default: "div" } },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(inputOTPContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? inputOTPVariants()).group({ class: normalizeClass(attrs.class) }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "input-otp-group",
          onMousedown: (event: MouseEvent) => {
            // Keep the hidden input focused when clicking slots.
            event.preventDefault();
            ctx?.focus();
          },
        },
        () => slots.default?.(),
      );
  },
});

export const InputOTPSlot = defineComponent({
  name: "HeroInputOTPSlot",
  inheritAttrs: false,
  props: {
    index: { type: Number, required: true },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props) {
    const attrs = useAttrs();
    const ctx = inject(inputOTPContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? inputOTPVariants()).slot({ class: normalizeClass(attrs.class) }),
    );
    return () => {
      const state = ctx?.slotState(props.index) ?? { char: "", isActive: false, hasFakeCaret: false };
      const slotValueClass = (ctx?.slots.value ?? inputOTPVariants()).slotValue();
      const caretClass = (ctx?.slots.value ?? inputOTPVariants()).caret();
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "input-otp-slot",
          ...(state.isActive ? { "data-active": "true" } : {}),
          ...(state.char ? { "data-filled": "true" } : {}),
          ...(ctx?.isDisabled.value ? { "data-disabled": "true" } : {}),
          ...(ctx?.isInvalid.value ? { "data-invalid": "true" } : {}),
          onMousedown: (event: MouseEvent) => {
            event.preventDefault();
            ctx?.focus(props.index);
          },
        },
        () => [
          state.char
            ? h("div", { class: slotValueClass, "data-slot": "input-otp-slot-value" }, state.char)
            : null,
          state.hasFakeCaret ? h("div", { class: caretClass, "data-slot": "input-otp-caret" }) : null,
        ],
      );
    };
  },
});

export const InputOTPSeparator = defineComponent({
  name: "HeroInputOTPSeparator",
  inheritAttrs: false,
  props: { as: { type: [String, Object] as PropType<string | object>, default: "div" } },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(inputOTPContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? inputOTPVariants()).separator({ class: normalizeClass(attrs.class) }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "input-otp-separator",
        },
        () => slots.default?.(),
      );
  },
});
