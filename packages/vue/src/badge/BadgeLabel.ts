import { computed, defineComponent, h, inject, useAttrs } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { badgeVariants } from "@heroui/styles";
import { normalizeClass, omitClass } from "../utils/class-name";
import { badgeContextKey } from "./context";

export const BadgeLabel = defineComponent({
  name: "HeroBadgeLabel",
  inheritAttrs: false,
  setup(_, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(badgeContextKey, null);
    const className = computed(() => {
      const slotsFn = ctx?.slots.value ?? badgeVariants();
      return slotsFn.label({ class: normalizeClass(attrs.class) });
    });

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: "span",
          class: className.value,
          "data-slot": "badge-label",
        },
        () => slots.default?.(),
      );
  },
});
