import {
  Comment,
  Fragment,
  Text,
  computed,
  defineComponent,
  h,
  provide,
  useAttrs,
  type PropType,
  type VNode,
} from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { chipVariants, type ChipVariants } from "@heroui/styles";
import { normalizeClass, omitClass } from "../utils/class-name";
import { ChipLabel } from "./ChipLabel";
import { chipContextKey } from "./context";

export type ChipColor = NonNullable<ChipVariants["color"]>;
export type ChipVariant = NonNullable<ChipVariants["variant"]>;
export type ChipSize = NonNullable<ChipVariants["size"]>;

function wrapPlainText(nodes: VNode[] | undefined): VNode[] {
  if (!nodes) return [];
  const out: VNode[] = [];
  for (const node of nodes) {
    if (node.type === Comment) continue;
    if (node.type === Text) {
      const text = String(node.children ?? "");
      if (text.trim()) out.push(h(ChipLabel, null, () => text));
      continue;
    }
    if (node.type === Fragment) {
      const children = node.children;
      if (Array.isArray(children)) out.push(...wrapPlainText(children as VNode[]));
      continue;
    }
    out.push(node);
  }
  return out;
}

export const Chip = defineComponent({
  name: "HeroChip",
  inheritAttrs: false,
  props: {
    color: {
      type: String as PropType<ChipColor>,
      default: "default",
    },
    variant: {
      type: String as PropType<ChipVariant>,
      default: "secondary",
    },
    size: {
      type: String as PropType<ChipSize>,
      default: "md",
    },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const variantSlots = computed(() =>
      chipVariants({
        color: props.color,
        variant: props.variant,
        size: props.size,
      }),
    );
    provide(chipContextKey, { slots: variantSlots });

    const className = computed(() =>
      variantSlots.value.base({ class: normalizeClass(attrs.class) }),
    );

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: "span",
          class: className.value,
          "data-slot": "chip",
        },
        () => wrapPlainText(slots.default?.() as VNode[] | undefined),
      );
  },
});
