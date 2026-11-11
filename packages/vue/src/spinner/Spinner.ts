import { computed, defineComponent, h, useAttrs, useId, type PropType } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { spinnerVariants, type SpinnerVariants } from "@heroui/styles";
import { normalizeClass, omitClass } from "../utils/class-name";

export type SpinnerColor = NonNullable<SpinnerVariants["color"]>;
export type SpinnerSize = NonNullable<SpinnerVariants["size"]>;

export const Spinner = defineComponent({
  name: "HeroSpinner",
  inheritAttrs: false,
  props: {
    color: {
      type: String as PropType<SpinnerColor>,
      default: "accent",
    },
    size: {
      type: String as PropType<SpinnerSize>,
      default: "md",
    },
  },
  setup(props) {
    const attrs = useAttrs();
    const uid = useId();
    const className = computed(() =>
      spinnerVariants({
        color: props.color,
        size: props.size,
        class: normalizeClass(attrs.class),
      }),
    );

    return () => {
      const grad1 = `spinner-grad-1-${uid}`;
      const grad2 = `spinner-grad-2-${uid}`;
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: "span",
          role: "status",
          "aria-label": "Loading",
          class: className.value,
          "data-slot": "spinner",
        },
        () =>
          h("svg", { "data-slot": "spinner-icon", viewBox: "0 0 24 24", "aria-hidden": "true" }, [
            h("defs", [
              h("linearGradient", { id: grad1, x1: "50%", x2: "50%", y1: "5.271%", y2: "91.793%" }, [
                h("stop", { offset: "0%", "stop-color": "currentColor" }),
                h("stop", { offset: "100%", "stop-color": "currentColor", "stop-opacity": "0.55" }),
              ]),
              h("linearGradient", { id: grad2, x1: "50%", x2: "50%", y1: "15.24%", y2: "87.15%" }, [
                h("stop", { offset: "0%", "stop-color": "currentColor", "stop-opacity": "0" }),
                h("stop", { offset: "100%", "stop-color": "currentColor", "stop-opacity": "0.55" }),
              ]),
            ]),
            h("g", { fill: "none" }, [
              h("path", {
                d: "m12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035q-.016-.005-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.017-.018m.265-.113l-.013.002l-.185.093l-.01.01l-.003.011l.018.43l.005.012l.008.007l.201.093q.019.005.029-.008l.004-.014l-.034-.614q-.005-.018-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01z",
              }),
              h("path", {
                d: "M8.749.021a1.5 1.5 0 0 1 .497 2.958A7.5 7.5 0 0 0 3 10.375a7.5 7.5 0 0 0 7.5 7.5v3c-5.799 0-10.5-4.7-10.5-10.5C0 5.23 3.726.865 8.749.021",
                fill: `url(#${grad1})`,
                transform: "translate(1.5 1.625)",
              }),
              h("path", {
                d: "M15.392 2.673a1.5 1.5 0 0 1 2.119-.115A10.48 10.48 0 0 1 21 10.375c0 5.8-4.701 10.5-10.5 10.5v-3a7.5 7.5 0 0 0 5.007-13.084a1.5 1.5 0 0 1-.115-2.118",
                fill: `url(#${grad2})`,
                transform: "translate(1.5 1.625)",
              }),
            ]),
          ]),
      );
    };
  },
});
