import { computed, defineComponent, h, onBeforeUnmount, useAttrs, useId, type PropType } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { errorMessageVariants } from "@heroui/styles";
import { useOptionalField } from "../field";
import { normalizeClass, omitClass } from "../utils/class-name";

/**
 * Low-level error text that always renders. Prefer FieldError when the
 * message should appear only while the associated field is invalid.
 */
export const ErrorMessage = defineComponent({
  name: "HeroErrorMessage",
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

    const className = computed(() =>
      errorMessageVariants({ class: normalizeClass(attrs.class) }),
    );

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          id: id.value,
          as: props.as,
          class: className.value,
          "data-slot": "error-message",
          role: (attrs.role as string | undefined) ?? "alert",
        },
        () => slots.default?.(),
      );
  },
});
