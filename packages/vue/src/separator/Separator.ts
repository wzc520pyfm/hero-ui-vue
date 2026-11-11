import { computed, defineComponent, h, useAttrs, type PropType } from "vue";
import { useOptionalToolbar } from "../toolbar/context";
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
      type: String as PropType<SeparatorOrientation | undefined>,
      default: undefined,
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
    const toolbar = useOptionalToolbar();
    const orientation = computed<SeparatorOrientation>(() => {
      if (props.orientation) return props.orientation;
      if (toolbar) return toolbar.orientation.value === "horizontal" ? "vertical" : "horizontal";
      return "horizontal";
    });
    const className = computed(() =>
      separatorVariants({
        orientation: orientation.value,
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
        "data-orientation": orientation.value,
        role: decorative ? "presentation" : "separator",
        "aria-orientation": decorative ? undefined : orientation.value,
        "aria-hidden": decorative ? "true" : undefined,
      });
    };
  },
});
