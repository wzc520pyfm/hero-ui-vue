import { h, type FunctionalComponent } from "vue";

/**
 * Gravity UI `chevrons-expand-vertical` (MIT), the glyph the official Select
 * custom-indicator example loads from `@gravity-ui/icons`.
 */
export const ChevronsExpandVertical: FunctionalComponent = (_props, { attrs }) =>
  h(
    "svg",
    {
      "aria-hidden": "true",
      fill: "none",
      height: "100%",
      viewBox: "0 0 16 16",
      width: "100%",
      xmlns: "http://www.w3.org/2000/svg",
      ...attrs,
    },
    h("path", {
      "clip-rule": "evenodd",
      d: "M3.58 4.109a.75.75 0 0 0 1.061 1.06L8 1.811l3.354 3.353a.75.75 0 0 0 1.06-1.06L8.53.22a.75.75 0 0 0-1.06 0zm8.84 7.782a.75.75 0 1 0-1.061-1.06l-3.36 3.358-3.353-3.353a.75.75 0 1 0-1.06 1.06L7.47 15.78a.75.75 0 0 0 1.06 0z",
      fill: "currentColor",
      "fill-rule": "evenodd",
    }),
  );
