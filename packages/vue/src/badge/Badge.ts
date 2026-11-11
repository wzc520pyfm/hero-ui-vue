import { computed, defineComponent, h, provide, useAttrs, type PropType, type VNode } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { badgeVariants, type BadgeVariants } from "@heroui/styles";
import { normalizeClass, omitClass } from "../utils/class-name";
import { wrapPlainText } from "../utils/vnode";
import { BadgeLabel } from "./BadgeLabel";
import { badgeContextKey } from "./context";

export type BadgeColor = NonNullable<BadgeVariants["color"]>;
export type BadgeVariant = NonNullable<BadgeVariants["variant"]>;
export type BadgeSize = NonNullable<BadgeVariants["size"]>;
export type BadgePlacement = NonNullable<BadgeVariants["placement"]>;

export const BadgeRoot = defineComponent({
  name: "HeroBadge",
  inheritAttrs: false,
  props: {
    color: {
      type: String as PropType<BadgeColor>,
      default: "default",
    },
    variant: {
      type: String as PropType<BadgeVariant>,
      default: "primary",
    },
    size: {
      type: String as PropType<BadgeSize>,
      default: "md",
    },
    placement: {
      type: String as PropType<BadgePlacement>,
      default: "top-right",
    },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const variantSlots = computed(() =>
      badgeVariants({
        color: props.color,
        variant: props.variant,
        size: props.size,
        placement: props.placement,
      }),
    );
    provide(badgeContextKey, { slots: variantSlots });

    const className = computed(() =>
      variantSlots.value.base({ class: normalizeClass(attrs.class) }),
    );

    return () => {
      const children = wrapPlainText(slots.default?.() as VNode[] | undefined, BadgeLabel);
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: "span",
          class: className.value,
          "data-slot": "badge",
        },
        () => children,
      );
    };
  },
});

export const BadgeAnchor = defineComponent({
  name: "HeroBadgeAnchor",
  inheritAttrs: false,
  setup(_, { slots }) {
    const attrs = useAttrs();
    const className = computed(() =>
      badgeVariants().anchor({ class: normalizeClass(attrs.class) }),
    );

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: "span",
          class: className.value,
          "data-slot": "badge-anchor",
        },
        () => slots.default?.(),
      );
  },
});
