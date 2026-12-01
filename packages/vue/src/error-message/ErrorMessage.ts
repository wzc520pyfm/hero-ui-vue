import { computed, defineComponent, h, useAttrs, useId, watch, type PropType } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { errorMessageVariants } from "@heroui/styles";
import { useOptionalField } from "../field";
import { normalizeClass, omitClass } from "../utils/class-name";

/**
 * Low-level error text. Same host as React Aria `Text` with `slot="errorMessage"`.
 * The element stays mounted; callers decide when the message copy is shown.
 * Prefer FieldError when the message should appear only while a form field is invalid.
 */
export const ErrorMessage = defineComponent({
  name: "HeroErrorMessage",
  inheritAttrs: false,
  props: {
    /** Official React Aria `Text` `elementType`. */
    elementType: {
      type: String,
      default: undefined,
    },
    /** Vue alias of `elementType`. Also accepts a component, like official `render`. */
    as: {
      type: [String, Object] as PropType<string | object>,
      default: undefined,
    },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const field = useOptionalField();
    const autoId = useId();
    const id = computed(() => {
      const explicit = attrs.id;
      if (explicit != null && explicit !== "") return String(explicit);
      return field ? autoId : undefined;
    });

    // RAC `useField` puts the errorMessage slot id in aria-describedby whenever
    // the element is mounted, including while the field is valid. `registerError`
    // only joins while invalid, which is FieldError's contract.
    if (field) {
      watch(
        id,
        (next, _previous, onCleanup) => {
          if (!next) return;
          onCleanup(field.registerDescription(next));
        },
        { immediate: true },
      );
    }

    const tag = computed(() => props.elementType || props.as || "span");
    const className = computed(() =>
      errorMessageVariants({ class: normalizeClass(attrs.class) }),
    );

    return () => {
      const passed = omitClass(attrs as Record<string, unknown>);
      const slot = Object.prototype.hasOwnProperty.call(passed, "slot")
        ? passed.slot
        : "errorMessage";
      delete passed.slot;
      const dataSlot = Object.prototype.hasOwnProperty.call(passed, "data-slot")
        ? passed["data-slot"]
        : "error-message";
      delete passed["data-slot"];
      delete passed.id;

      return h(
        BehaviorElement,
        {
          ...passed,
          ...(id.value != null ? { id: id.value } : {}),
          ...(slot != null ? { slot } : {}),
          as: tag.value,
          class: className.value,
          "data-slot": dataSlot,
        },
        () => slots.default?.(),
      );
    };
  },
});
