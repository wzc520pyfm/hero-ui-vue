import { computed, defineComponent, h, useAttrs } from "vue";
import { headerVariants } from "@heroui/styles";
import { normalizeClass, omitClass } from "../utils/class-name";

export const Header = defineComponent({
  name: "HeroHeader",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const className = computed(() =>
      headerVariants({ class: normalizeClass(attrs.class) }),
    );
    return () =>
      h(
        "header",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: className.value,
          "data-slot": "header",
        },
        slots.default?.(),
      );
  },
});
