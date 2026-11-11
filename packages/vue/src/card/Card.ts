import { computed, defineComponent, h, provide, useAttrs, type PropType } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { cardVariants, type CardVariants } from "@heroui/styles";
import { normalizeClass, omitClass } from "../utils/class-name";
import { cardContextKey } from "./context";

export type CardVariant = NonNullable<CardVariants["variant"]>;

export const CardRoot = defineComponent({
  name: "HeroCard",
  inheritAttrs: false,
  props: {
    variant: {
      type: String as PropType<CardVariant>,
      default: "default",
    },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const variantSlots = computed(() => cardVariants({ variant: props.variant }));
    provide(cardContextKey, { slots: variantSlots });

    const className = computed(() =>
      variantSlots.value.base({ class: normalizeClass(attrs.class) }),
    );

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: "div",
          class: className.value,
          "data-slot": "card",
        },
        () => slots.default?.(),
      );
  },
});
