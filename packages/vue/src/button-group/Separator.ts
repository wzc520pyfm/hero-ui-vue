import { computed, defineComponent, h, useAttrs } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { buttonGroupVariants } from "@heroui/styles";
import { normalizeClass, omitClass } from "../utils/class-name";

export const ButtonGroupSeparator = defineComponent({
  name: "HeroButtonGroupSeparator",
  inheritAttrs: false,
  setup(_, { slots }) {
    const attrs = useAttrs();
    const className = computed(() => {
      const slotsFn = buttonGroupVariants();
      return slotsFn.separator({ class: normalizeClass(attrs.class) });
    });

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: "span",
          "aria-hidden": "true",
          class: className.value,
          "data-slot": "button-group-separator",
        },
        () => slots.default?.(),
      );
  },
});
