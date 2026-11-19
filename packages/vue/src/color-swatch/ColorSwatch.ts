import { computed, defineComponent, h, useAttrs, type PropType, type StyleValue } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { colorSwatchVariants, type ColorSwatchVariants } from "@heroui/styles";
import { toColor, useOptionalColorValue, type Color, type ColorValue } from "../color";
import { resolveLocale } from "../i18n";
import { normalizeClass, omitClass } from "../utils/class-name";

export type ColorSwatchShape = NonNullable<ColorSwatchVariants["shape"]>;
export type ColorSwatchSize = NonNullable<ColorSwatchVariants["size"]>;

/** Official ColorSwatch `style` render props. Vue maps the function to `renderStyle`. */
export type ColorSwatchRenderProps = {
  color: Color;
};

export const ColorSwatch = defineComponent({
  name: "HeroColorSwatch",
  inheritAttrs: false,
  props: {
    color: { type: [String, Object] as PropType<ColorValue | Color>, default: undefined },
    colorName: { type: String, default: undefined },
    shape: { type: String as PropType<ColorSwatchShape>, default: "circle" },
    size: { type: String as PropType<ColorSwatchSize>, default: "md" },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
    /**
     * Official function `style`. Object `style` still uses Vue's `style` attribute.
     * Vue normalizes a function `style` before the component sees it.
     * The returned style is applied after `--color-swatch-current`, matching Hero UI.
     */
    renderStyle: {
      type: Function as PropType<(state: ColorSwatchRenderProps) => StyleValue>,
      default: undefined,
    },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const inherited = useOptionalColorValue();
    const resolved = computed(() => {
      if (props.color != null) return toColor(props.color, "#fff0");
      return inherited?.value.value ?? toColor("#fff0")!;
    });
    const className = computed(() =>
      colorSwatchVariants({
        shape: props.shape,
        size: props.size,
        class: normalizeClass(attrs.class),
      }),
    );
    const label = computed(() => {
      const provided = attrs["aria-label"];
      if (typeof provided === "string" && provided.length) return provided;
      if (props.colorName) return props.colorName;
      if (resolved.value) return resolved.value.getColorName(resolveLocale());
      return "transparent";
    });

    return () => {
      const color = resolved.value;
      const style: StyleValue[] = [
        { ["--color-swatch-current" as string]: color?.toString("css") ?? "transparent" },
      ];
      if (attrs.style != null) style.push(attrs.style as StyleValue);
      if (color && props.renderStyle) {
        const extra = props.renderStyle({ color });
        if (extra != null) style.push(extra);
      }
      const rest = omitClass(attrs as Record<string, unknown>);
      delete rest.style;
      return h(
        BehaviorElement,
        {
          ...rest,
          as: props.as,
          class: className.value,
          style,
          "data-slot": "color-swatch",
          role: "img",
          "aria-label": label.value,
        },
        () => slots.default?.(),
      );
    };
  },
});
