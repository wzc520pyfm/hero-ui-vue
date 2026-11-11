import { computed, defineComponent, h, inject, useAttrs } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { chipVariants } from "@heroui/styles";
import { normalizeClass, omitClass } from "../utils/class-name";
import { chipContextKey } from "./context";

export const ChipLabel = defineComponent({
  name: "HeroChipLabel",
  inheritAttrs: false,
  setup(_, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(chipContextKey, null);
    const className = computed(() => {
      const slotsFn = ctx?.slots.value ?? chipVariants();
      return slotsFn.label({ class: normalizeClass(attrs.class) });
    });

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: "span",
          class: className.value,
          "data-slot": "chip-label",
        },
        () => slots.default?.(),
      );
  },
});
