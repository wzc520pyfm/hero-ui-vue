import { computed, defineComponent, h, useAttrs, type PropType } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { switchGroupVariants, type SwitchGroupVariants } from "@heroui/styles";
import { normalizeClass, omitClass } from "../utils/class-name";

export type SwitchGroupOrientation = NonNullable<SwitchGroupVariants["orientation"]>;

/** Layout-only grouping, as documented on the official Switch page. */
export const SwitchGroup = defineComponent({
  name: "HeroSwitchGroup",
  inheritAttrs: false,
  props: {
    orientation: {
      type: String as PropType<SwitchGroupOrientation>,
      default: "vertical",
    },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const slotsFn = computed(() => switchGroupVariants({ orientation: props.orientation }));
    const className = computed(() =>
      slotsFn.value.base({ class: normalizeClass(attrs.class) }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "switch-group",
        },
        () =>
          h(
            BehaviorElement,
            { as: "div", class: slotsFn.value.items(), "data-slot": "switch-group-items" },
            () => slots.default?.(),
          ),
      );
  },
});
