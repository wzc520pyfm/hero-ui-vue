import { defineComponent, h } from "vue";

const iconProps = {
  class: { type: String, default: undefined },
};

/** Gravity UI `calendar` (MIT), inlined for the date-field docs. */
export const CalendarIcon = defineComponent({
  name: "DateFieldCalendarIcon",
  props: iconProps,
  setup(props) {
    return () =>
      h(
        "svg",
        {
          class: props.class,
          width: "1em",
          height: "1em",
          viewBox: "0 0 16 16",
          fill: "currentColor",
          "aria-hidden": "true",
        },
        [
          h("path", {
            "fill-rule": "evenodd",
            "clip-rule": "evenodd",
            d: "M5.25 5.497a.75.75 0 0 1-.75-.75V4A1.5 1.5 0 0 0 3 5.5v1h10v-1A1.5 1.5 0 0 0 11.5 4v.75a.75.75 0 0 1-1.5 0V4H6v.747a.75.75 0 0 1-.75.75M10 2.5H6v-.752a.75.75 0 1 0-1.5 0V2.5a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h7a3 3 0 0 0 3-3v-6a3 3 0 0 0-3-3v-.75a.75.75 0 0 0-1.5 0zM3 8v3.5A1.5 1.5 0 0 0 4.5 13h7a1.5 1.5 0 0 0 1.5-1.5V8z",
          }),
        ],
      );
  },
});

/** Gravity UI `chevron-down` (MIT), inlined for the date-field docs. */
export const ChevronDownIcon = defineComponent({
  name: "DateFieldChevronDownIcon",
  props: iconProps,
  setup(props) {
    return () =>
      h(
        "svg",
        {
          class: props.class,
          width: "1em",
          height: "1em",
          viewBox: "0 0 16 16",
          fill: "currentColor",
          "aria-hidden": "true",
        },
        [
          h("path", {
            "fill-rule": "evenodd",
            d: "M2.97 5.47a.75.75 0 0 1 1.06 0L8 9.44l3.97-3.97a.75.75 0 1 1 1.06 1.06l-4.5 4.5a.75.75 0 0 1-1.06 0l-4.5-4.5a.75.75 0 0 1 0-1.06",
          }),
        ],
      );
  },
});
