import { computed, defineComponent, h, useAttrs } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { toggleButtonGroupVariants } from "@heroui/styles";
import { normalizeClass, omitClass } from "../utils/class-name";

export const ToggleButtonGroupSeparator = defineComponent({
  name: "HeroToggleButtonGroupSeparator",
  inheritAttrs: false,
  setup(_, { slots }) {
    const attrs = useAttrs();
    const className = computed(() =>
      toggleButtonGroupVariants().separator({ class: normalizeClass(attrs.class) }),
    );

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: "span",
          "aria-hidden": "true",
          class: className.value,
          "data-slot": "toggle-button-group-separator",
        },
        () => slots.default?.(),
      );
  },
});
