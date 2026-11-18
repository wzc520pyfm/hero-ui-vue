import { defineComponent, h, useAttrs, type PropType } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { emptyStateVariants } from "@heroui/styles";
import { normalizeClass, omitClass } from "../utils/class-name";

/**
 * Official `EmptyState` (`emptyStateVariants`, `.empty-state`).
 * React's `renderEmptyState` maps to the `ListBox` `#empty` slot, which should
 * render this component.
 */
export const EmptyState = defineComponent({
  name: "HeroEmptyState",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: emptyStateVariants({ class: normalizeClass(attrs.class) }),
          "data-slot": "empty-state",
        },
        () => slots.default?.() ?? "No results found",
      );
  },
});
