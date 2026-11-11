import { computed, defineComponent, h, inject, useAttrs, type PropType } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { inputGroupVariants } from "@heroui/styles";
import { normalizeClass, omitClass } from "../utils/class-name";
import { inputGroupContextKey } from "./context";

function createAffix(name: string, slotKey: "prefix" | "suffix", dataSlot: string) {
  return defineComponent({
    name,
    inheritAttrs: false,
    props: {
      as: {
        type: [String, Object] as PropType<string | object>,
        default: "div",
      },
    },
    setup(props, { slots }) {
      const attrs = useAttrs();
      const group = inject(inputGroupContextKey, null);
      const className = computed(() => {
        const slotsFn = group?.slots.value ?? inputGroupVariants();
        return slotsFn[slotKey]({ class: normalizeClass(attrs.class) });
      });
      return () =>
        h(
          BehaviorElement,
          {
            ...omitClass(attrs as Record<string, unknown>),
            as: props.as,
            class: className.value,
            "data-slot": dataSlot,
          },
          () => slots.default?.(),
        );
    },
  });
}

export const InputGroupPrefix = createAffix(
  "HeroInputGroupPrefix",
  "prefix",
  "input-group-prefix",
);
export const InputGroupSuffix = createAffix(
  "HeroInputGroupSuffix",
  "suffix",
  "input-group-suffix",
);
