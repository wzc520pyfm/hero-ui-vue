import { computed, defineComponent, h, useAttrs, type PropType } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { typographyVariants, type TypographyVariants } from "@heroui/styles";
import { normalizeClass, omitClass } from "../utils/class-name";

export type TypographyType = NonNullable<TypographyVariants["type"]>;
export type TypographyAlign = NonNullable<TypographyVariants["align"]>;
export type TypographyColor = NonNullable<TypographyVariants["color"]>;
export type TypographyWeight = NonNullable<TypographyVariants["weight"]>;

const defaultElementByType: Record<TypographyType, string> = {
  body: "p",
  "body-sm": "p",
  "body-xs": "p",
  code: "code",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6",
};

export const TypographyRoot = defineComponent({
  name: "HeroTypography",
  inheritAttrs: false,
  props: {
    type: { type: String as PropType<TypographyType>, default: "body" },
    align: { type: String as PropType<TypographyAlign>, default: "start" },
    color: { type: String as PropType<TypographyColor>, default: "default" },
    weight: { type: String as PropType<TypographyWeight>, default: undefined },
    truncate: { type: Boolean, default: false },
    as: { type: [String, Object] as PropType<string | object>, default: undefined },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const className = computed(() =>
      typographyVariants({
        type: props.type,
        align: props.align,
        color: props.color,
        weight: props.weight,
        truncate: props.truncate,
      }).base({ class: normalizeClass(attrs.class) }),
    );

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as ?? defaultElementByType[props.type],
          class: className.value,
          "data-slot": "typography",
          "data-type": props.type,
        },
        () => slots.default?.(),
      );
  },
});

export const TypographyHeading = defineComponent({
  name: "HeroTypographyHeading",
  inheritAttrs: false,
  props: {
    level: { type: Number as PropType<1 | 2 | 3 | 4 | 5 | 6>, default: 1 },
    align: { type: String as PropType<TypographyAlign>, default: undefined },
    color: { type: String as PropType<TypographyColor>, default: undefined },
    weight: { type: String as PropType<TypographyWeight>, default: undefined },
    truncate: { type: Boolean, default: false },
    as: { type: [String, Object] as PropType<string | object>, default: undefined },
  },
  setup(props, { slots, attrs }) {
    return () =>
      h(
        TypographyRoot,
        {
          ...attrs,
          type: `h${props.level}` as TypographyType,
          align: props.align,
          color: props.color,
          weight: props.weight,
          truncate: props.truncate,
          as: props.as,
        },
        () => slots.default?.(),
      );
  },
});

export const TypographyParagraph = defineComponent({
  name: "HeroTypographyParagraph",
  inheritAttrs: false,
  props: {
    size: { type: String as PropType<"base" | "sm" | "xs">, default: "base" },
    align: { type: String as PropType<TypographyAlign>, default: undefined },
    color: { type: String as PropType<TypographyColor>, default: undefined },
    weight: { type: String as PropType<TypographyWeight>, default: undefined },
    truncate: { type: Boolean, default: false },
    as: { type: [String, Object] as PropType<string | object>, default: undefined },
  },
  setup(props, { slots, attrs }) {
    const type = computed<TypographyType>(() =>
      props.size === "base" ? "body" : (`body-${props.size}` as TypographyType),
    );
    return () =>
      h(
        TypographyRoot,
        {
          ...attrs,
          type: type.value,
          align: props.align,
          color: props.color,
          weight: props.weight,
          truncate: props.truncate,
          as: props.as,
        },
        () => slots.default?.(),
      );
  },
});

export const TypographyCode = defineComponent({
  name: "HeroTypographyCode",
  inheritAttrs: false,
  setup(_, { slots, attrs }) {
    return () => h(TypographyRoot, { ...attrs, type: "code" }, () => slots.default?.());
  },
});

export const TypographyProse = defineComponent({
  name: "HeroTypographyProse",
  inheritAttrs: false,
  setup(_, { slots }) {
    const attrs = useAttrs();
    const className = computed(() =>
      typographyVariants().prose({ class: normalizeClass(attrs.class) }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: "div",
          class: className.value,
          "data-slot": "prose",
        },
        () => slots.default?.(),
      );
  },
});
