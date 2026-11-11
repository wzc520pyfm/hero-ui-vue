import { defineComponent, h } from "vue";
import { Primitive } from "reka-ui";

/**
 * Internal host element. Today this is Reka UI's Primitive; a vue-aria
 * adapter would render an equivalent host without changing public components.
 * Reka's asChild / data-state are not part of the public Hero UI Vue contract.
 */
export const BehaviorElement = defineComponent({
  name: "BehaviorElement",
  inheritAttrs: false,
  props: {
    as: {
      type: [String, Object],
      default: "div",
    },
    type: {
      type: String,
      default: undefined,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const as = props.as ?? "div";
      const type = as === "button" ? (props.type ?? "button") : props.type;
      return h(
        Primitive,
        {
          ...attrs,
          as,
          ...(type ? { type } : {}),
        },
        slots,
      );
    };
  },
});
