import {
  cloneVNode,
  computed,
  defineComponent,
  h,
  inject,
  provide,
  Text,
  useAttrs,
  type PropType,
} from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { breadcrumbsVariants } from "@heroui/styles";
import { ChevronRightIcon } from "../icons";
import { Link } from "../link";
import { normalizeClass, omitClass } from "../utils/class-name";
import { flattenVNodes } from "../utils/vnode";
import { BREADCRUMB_LAST, breadcrumbsContextKey, type BreadcrumbsContext } from "./context";

export const BreadcrumbsRoot = defineComponent({
  name: "HeroBreadcrumbs",
  inheritAttrs: false,
  props: {
    separator: { type: [String, Number, Object] as PropType<string | number | object | undefined>, default: undefined },
    isDisabled: { type: Boolean, default: false },
    as: { type: [String, Object] as PropType<string | object>, default: "ol" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const variantSlots = computed(() => breadcrumbsVariants());
    const ctx: BreadcrumbsContext = {
      slots: variantSlots,
      separator: computed(() => props.separator),
      separatorSlot: () => slots.separator?.(),
      isDisabled: computed(() => props.isDisabled),
    };
    provide(breadcrumbsContextKey, ctx);
    const className = computed(() =>
      variantSlots.value.base({ class: normalizeClass(attrs.class) }),
    );
    return () => {
      const items = flattenVNodes(slots.default?.()).map((node, index, all) => {
        if (typeof node.type === "string" || node.type === Text) return node;
        return cloneVNode(node, { [BREADCRUMB_LAST]: index === all.length - 1 });
      });
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "breadcrumbs",
        },
        () => items,
      );
    };
  },
});

export const BreadcrumbsItem = defineComponent({
  name: "HeroBreadcrumbsItem",
  inheritAttrs: false,
  props: {
    href: { type: String, default: undefined },
    as: { type: [String, Object] as PropType<string | object>, default: "li" },
    [BREADCRUMB_LAST]: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(breadcrumbsContextKey, null);
    const isCurrent = computed(() => Boolean(props[BREADCRUMB_LAST]));
    const className = computed(() =>
      (ctx?.slots.value ?? breadcrumbsVariants()).item({
        class: normalizeClass(attrs.class),
      }),
    );

    function renderSeparator() {
      const slotsFn = ctx?.slots.value ?? breadcrumbsVariants();
      const slotNodes = ctx?.separatorSlot();
      const className = slotsFn.separator();
      if (slotNodes && slotNodes.length) {
        if (slotNodes.length === 1 && typeof slotNodes[0].type !== "string") {
          return cloneVNode(slotNodes[0], {
            class: className,
            "data-slot": "breadcrumbs-separator",
          });
        }
        return h("span", { class: className, "data-slot": "breadcrumbs-separator" }, slotNodes);
      }
      const separator = ctx?.separator.value;
      if (separator == null) {
        return ChevronRightIcon({
          class: className,
          "data-slot": "breadcrumbs-separator",
        } as never);
      }
      if (typeof separator === "object" && separator !== null && "type" in (separator as object)) {
        return cloneVNode(separator as import("vue").VNode, {
          class: className,
          "data-slot": "breadcrumbs-separator",
        });
      }
      return h(
        "span",
        { class: className, "data-slot": "breadcrumbs-separator" },
        [separator as never],
      );
    }

    return () => {
      const slotsFn = ctx?.slots.value ?? breadcrumbsVariants();
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "breadcrumbs-item",
        },
        () => [
          h(
            Link,
            {
              class: slotsFn.link(),
              href: isCurrent.value ? undefined : props.href,
              isDisabled: ctx?.isDisabled.value ?? false,
              "data-current": isCurrent.value ? "true" : undefined,
              "aria-current": isCurrent.value ? "page" : undefined,
            },
            () => slots.default?.({ isCurrent: isCurrent.value }),
          ),
          isCurrent.value ? null : renderSeparator(),
        ],
      );
    };
  },
});
