import { computed, defineComponent, h, inject, useAttrs } from "vue";
import { headerVariants } from "@heroui/styles";
import { tableVirtualizerContextKey } from "../table/context";
import { resolveListLayoutOptions } from "../table/list-window";
import { normalizeClass, omitClass } from "../utils/class-name";

export const Header = defineComponent({
  name: "HeroHeader",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const virtualizer = inject(tableVirtualizerContextKey, null);
    const className = computed(() =>
      headerVariants({ class: normalizeClass(attrs.class) }),
    );
    const headingHeight = computed(() => {
      if (!virtualizer?.isListLayout.value) return undefined;
      return resolveListLayoutOptions(virtualizer.layoutOptions.value).headingHeight;
    });
    return () =>
      h(
        "header",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: className.value,
          "data-slot": "header",
          ...(headingHeight.value != null
            ? { style: [attrs.style, { height: `${headingHeight.value}px` }] }
            : {}),
        },
        slots.default?.(),
      );
  },
});
