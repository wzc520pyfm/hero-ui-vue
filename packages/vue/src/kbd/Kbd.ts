import { computed, defineComponent, h, inject, provide, useAttrs, type PropType } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { kbdVariants, type KbdVariants } from "@heroui/styles";
import { normalizeClass, omitClass } from "../utils/class-name";
import { kbdKeysLabelMap, kbdKeysMap, type KbdKey } from "./constants";
import { kbdContextKey } from "./context";

export type KbdVariant = NonNullable<KbdVariants["variant"]>;
export type { KbdKey };

export const KbdRoot = defineComponent({
  name: "HeroKbd",
  inheritAttrs: false,
  props: {
    variant: {
      type: String as PropType<KbdVariant>,
      default: "default",
    },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const variantSlots = computed(() => kbdVariants({ variant: props.variant }));
    provide(kbdContextKey, { slots: variantSlots });
    const className = computed(() =>
      variantSlots.value.base({ class: normalizeClass(attrs.class) }),
    );

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: "kbd",
          class: className.value,
          "data-slot": "kbd",
        },
        () => slots.default?.(),
      );
  },
});

export const KbdAbbr = defineComponent({
  name: "HeroKbdAbbr",
  inheritAttrs: false,
  props: {
    keyValue: {
      type: String as PropType<KbdKey>,
      required: true,
    },
    title: {
      type: String,
      default: undefined,
    },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(kbdContextKey, null);
    const className = computed(() => {
      const slotsFn = ctx?.slots.value ?? kbdVariants();
      return slotsFn.abbr({ class: normalizeClass(attrs.class) });
    });

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: "abbr",
          class: className.value,
          title: props.title ?? kbdKeysLabelMap[props.keyValue],
          "data-slot": "kbd-abbr",
        },
        () => slots.default?.() ?? kbdKeysMap[props.keyValue],
      );
  },
});

export const KbdContent = defineComponent({
  name: "HeroKbdContent",
  inheritAttrs: false,
  setup(_, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(kbdContextKey, null);
    const className = computed(() => {
      const slotsFn = ctx?.slots.value ?? kbdVariants();
      return slotsFn.content({ class: normalizeClass(attrs.class) });
    });

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: "span",
          class: className.value,
          "data-slot": "kbd-content",
        },
        () => slots.default?.(),
      );
  },
});
