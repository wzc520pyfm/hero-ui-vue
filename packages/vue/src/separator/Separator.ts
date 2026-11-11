import { computed, defineComponent, h, useAttrs, type PropType } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { separatorVariants, type SeparatorVariants } from "@heroui/styles";
import { normalizeClass, omitClass } from "../utils/class-name";

export type SeparatorOrientation = NonNullable<SeparatorVariants["orientation"]>;
export type SeparatorVariant = NonNullable<SeparatorVariants["variant"]>;

export const Separator = defineComponent({
  name: "HeroSeparator",
  inheritAttrs: false,
  props: {
    orientation: {
      type: String as PropType<SeparatorOrientation>,
      default: "horizontal",
    },
    variant: {
      type: String as PropType<SeparatorVariant>,
      default: "default",
    },
    isDecorative: {
      type: Boolean,
      default: false,
    },
    as: {
      type: [String, Object] as PropType<string | object>,
      default: "div",
    },
  },
  setup(props) {
    const attrs = useAttrs();
    const className = computed(() =>
      separatorVariants({
        orientation: props.orientation,
        variant: props.variant,
        class: normalizeClass(attrs.class),
      }),
    );

    return () => {
      const decorative = props.isDecorative;
      return h(BehaviorElement, {
        ...omitClass(attrs as Record<string, unknown>),
        as: props.as,
        class: className.value,
        "data-slot": "separator",
        "data-orientation": props.orientation,
        role: decorative ? "presentation" : "separator",
        "aria-orientation": decorative ? undefined : props.orientation,
        "aria-hidden": decorative ? "true" : undefined,
      });
    };
  },
});
