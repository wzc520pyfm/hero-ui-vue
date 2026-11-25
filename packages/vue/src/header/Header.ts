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
      // ListLayout's presentation wrapper owns the slot height. The header keeps
      // its CSS size inside that slot, matching HeroUI's Header.
      if (attrs["data-layout-y"] != null || !virtualizer?.isListLayout.value) return undefined;
      return resolveListLayoutOptions(virtualizer.layoutOptions.value).headingHeight;
    });
    return () => {
      const passed = omitClass(attrs as Record<string, unknown>);
      delete passed["data-layout-y"];
      delete passed["data-layout-height"];
      return h(
        "header",
        {
          ...passed,
          class: className.value,
          "data-slot": "header",
          ...(headingHeight.value != null
            ? { style: [attrs.style, { height: `${headingHeight.value}px` }] }
            : {}),
        },
        slots.default?.(),
      );
    };
  },
});
