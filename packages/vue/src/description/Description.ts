import { computed, defineComponent, h, useAttrs, useId, watch, type PropType } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { descriptionVariants } from "@heroui/styles";
import { useOptionalField } from "../field";
import { normalizeClass, omitClass } from "../utils/class-name";

export const Description = defineComponent({
  name: "HeroDescription",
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
      descriptionVariants({ class: normalizeClass(attrs.class) }),
    );

    return () => {
      const passed = omitClass(attrs as Record<string, unknown>);
      const slot = Object.prototype.hasOwnProperty.call(passed, "slot")
        ? passed.slot
        : "description";
      delete passed.slot;
      const dataSlot = Object.prototype.hasOwnProperty.call(passed, "data-slot")
        ? passed["data-slot"]
        : "description";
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
