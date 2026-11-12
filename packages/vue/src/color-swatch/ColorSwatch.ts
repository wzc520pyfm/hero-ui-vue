import { computed, defineComponent, h, useAttrs, type PropType, type CSSProperties } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { colorSwatchVariants, type ColorSwatchVariants } from "@heroui/styles";
import { toColor, useOptionalColorValue, type Color, type ColorValue } from "../color";
import { resolveLocale } from "../i18n";
import { normalizeClass, omitClass } from "../utils/class-name";

export type ColorSwatchShape = NonNullable<ColorSwatchVariants["shape"]>;
export type ColorSwatchSize = NonNullable<ColorSwatchVariants["size"]>;

export const ColorSwatch = defineComponent({
  name: "HeroColorSwatch",
  inheritAttrs: false,
  props: {
    color: { type: [String, Object] as PropType<ColorValue | Color>, default: undefined },
    colorName: { type: String, default: undefined },
    shape: { type: String as PropType<ColorSwatchShape>, default: "circle" },
    size: { type: String as PropType<ColorSwatchSize>, default: "md" },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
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
      const style: CSSProperties = {
        ...(attrs.style as CSSProperties | undefined),
        ["--color-swatch-current" as string]: color?.toString("css") ?? "transparent",
      };
      const rest = omitClass(attrs as Record<string, unknown>);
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
