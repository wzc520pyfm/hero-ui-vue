import { computed, defineComponent, h, provide, ref, useAttrs, type PropType } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import {
  formContextKey,
  type FormContext,
  type RegisteredField,
  type ValidationBehavior,
  type ValidationErrors,
} from "../field";
import { normalizeClass, omitClass } from "../utils/class-name";

export type { ValidationBehavior, ValidationErrors };

export const Form = defineComponent({
  name: "HeroForm",
  inheritAttrs: false,
  props: {
    action: {
      type: String,
      default: undefined,
    },
    encType: {
      type: String as PropType<
        "application/x-www-form-urlencoded" | "multipart/form-data" | "text/plain"
      >,
      default: undefined,
    },
    method: {
      type: String as PropType<"get" | "post">,
      default: undefined,
    },
    target: {
      type: String as PropType<"_self" | "_blank" | "_parent" | "_top">,
      default: undefined,
    },
    validationBehavior: {
      type: String as PropType<ValidationBehavior>,
      default: "native",
    },
    validationErrors: {
      type: Object as PropType<ValidationErrors>,
      default: undefined,
    },
    as: {
      type: [String, Object] as PropType<string | object>,
      default: "form",
    },
  },
  emits: {
    submit: (_event: Event) => true,
    invalid: (_event: Event) => true,
    reset: (_event: Event) => true,
  },
  setup(props, { emit, slots, expose }) {
    const attrs = useAttrs();
    const fields = new Map<string, RegisteredField>();
    const clearedServerErrors = ref(new Set<string>());

    const validationErrors = computed(() => props.validationErrors ?? {});
    const validationBehavior = computed(() => props.validationBehavior);

    const ctx: FormContext = {
      validationBehavior,
      validationErrors,
      isServerErrorCleared: (name) => clearedServerErrors.value.has(name),
      clearServerError: (name) => {
        if (clearedServerErrors.value.has(name)) return;
        const next = new Set(clearedServerErrors.value);
        next.add(name);
        clearedServerErrors.value = next;
      },
      registerField: (name, field) => {
        fields.set(name, field);
        return () => {
          if (fields.get(name) === field) fields.delete(name);
        };
      },
    };
    provide(formContextKey, ctx);

    function focusFirstInvalid() {
      for (const field of fields.values()) {
        const errors = field.validate();
        if (errors.length) {
          field.focus();
          return;
        }
      }
    }

    function onSubmit(event: Event) {
      const customInvalid: string[] = [];
      for (const [name, field] of fields) {
        const errors = field.validate();
        if (errors.length) customInvalid.push(name);
      }
      if (props.validationBehavior === "native" && customInvalid.length) {
        event.preventDefault();
        const invalidEvent = new Event("invalid", { bubbles: true, cancelable: true });
        emit("invalid", invalidEvent);
        if (!invalidEvent.defaultPrevented) focusFirstInvalid();
        return;
      }
      emit("submit", event);
    }

    function onInvalid(event: Event) {
      emit("invalid", event);
      if (!event.defaultPrevented) {
        // Native invalid already focuses the first failing control.
      }
    }

    function onReset(event: Event) {
      clearedServerErrors.value = new Set();
      emit("reset", event);
    }

    expose({
      focusFirstInvalid,
    });

    const className = computed(() => normalizeClass(attrs.class));

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          action: props.action,
          enctype: props.encType,
          method: props.method,
          target: props.target,
          novalidate: props.validationBehavior === "aria" ? true : undefined,
          onSubmit,
          onInvalid,
          onReset,
        },
        () => slots.default?.(),
      );
  },
});
