import { computed, defineComponent, h, onBeforeUnmount, useAttrs, useId, type PropType } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { fieldErrorVariants } from "@heroui/styles";
import { useOptionalField, type ValidationResult } from "../field";
import { normalizeClass, omitClass } from "../utils/class-name";

export type { ValidationResult };

export const FieldError = defineComponent({
  name: "HeroFieldError",
  inheritAttrs: false,
  props: {
    as: {
      type: [String, Object] as PropType<string | object>,
      default: "div",
    },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const field = useOptionalField();
    const autoId = useId();
    const id = computed(() => (attrs.id as string | undefined) ?? autoId);

    if (field) {
      const unregister = field.registerError(id.value);
      onBeforeUnmount(unregister);
    }

    const validation = computed<ValidationResult>(() => ({
      isInvalid: field?.isInvalid.value ?? false,
      validationErrors: field?.validationErrors.value ?? [],
      validationDetails: field?.validationDetails.value ?? null,
    }));

    const visible = computed(() => validation.value.isInvalid);

    const className = computed(() =>
      fieldErrorVariants({ class: normalizeClass(attrs.class) }),
    );

    return () => {
      if (!visible.value) return null;
      const state = validation.value;
      const content =
        slots.default?.(state) ??
        slots.default?.() ??
        (state.validationErrors.length ? state.validationErrors.join(" ") : undefined);
      if (content == null || content === false) return null;
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          id: id.value,
          as: props.as,
          class: className.value,
          "data-slot": "field-error",
          "data-visible": "true",
          role: (attrs.role as string | undefined) ?? "alert",
        },
        () => content,
      );
    };
  },
});
