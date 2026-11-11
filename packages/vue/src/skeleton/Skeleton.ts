import { computed, defineComponent, h, useAttrs, type PropType } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { skeletonVariants, type SkeletonVariants } from "@heroui/styles";
import { normalizeClass, omitClass } from "../utils/class-name";

export type SkeletonAnimation = NonNullable<SkeletonVariants["animationType"]>;

export const Skeleton = defineComponent({
  name: "HeroSkeleton",
  inheritAttrs: false,
  props: {
    animationType: {
      type: String as PropType<SkeletonAnimation>,
      default: "shimmer",
    },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const className = computed(() => {
      const variantSlots = skeletonVariants({ animationType: props.animationType });
      return variantSlots.base({ class: normalizeClass(attrs.class) });
    });

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: "div",
          class: className.value,
          "data-slot": "skeleton",
          "aria-hidden": "true",
        },
        () => slots.default?.(),
      );
  },
});
