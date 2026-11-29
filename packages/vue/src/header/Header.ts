import {
  computed,
  defineComponent,
  getCurrentInstance,
  h,
  inject,
  useAttrs,
  type PropType,
  type VNode,
} from "vue";
import type { Key } from "../selection/keys";
import { headerVariants } from "@heroui/styles";
import { listBoxContextKey } from "../list-box/context";
import { assertImmutableCollectionId } from "../list-box/item-id";
import { tableVirtualizerContextKey } from "../table/context";
import { resolveListLayoutOptions } from "../table/list-window";
import { normalizeClass, omitClass } from "../utils/class-name";

export const Header = defineComponent({
  name: "HeroHeader",
  inheritAttrs: false,
  props: {
    id: { type: [String, Number] as PropType<Key>, default: undefined },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const list = inject(listBoxContextKey, null);
    const instance = getCurrentInstance();
    const vnodeKey = instance?.vnode.key;
    const key = isItemKey(props.id)
      ? props.id
      : isItemKey(vnodeKey)
        ? vnodeKey
        : (list?.allocateCollectionId() ?? "react-aria-1");
    const collectionKey = computed<Key | null>(() => {
      const fromVnode = (instance?.vnode as VNode | null)?.key;
      if (fromVnode != null) return fromVnode;
      return list?.allocateCollectionId(attrs.id as Key) ?? attrs.id;
    });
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
      assertImmutableCollectionId(key, props.id);
      const passed = omitClass(attrs as Record<string, unknown>);
      delete passed["data-layout-y"];
      delete passed["data-layout-height"];
      delete passed.id;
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

function isItemKey(value: unknown): value is Key {
  return typeof value === "string" || typeof value === "number";
}
