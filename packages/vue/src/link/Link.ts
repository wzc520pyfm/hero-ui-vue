import { computed, defineComponent, h, inject, provide, useAttrs, type PropType } from "vue";
import {
  BehaviorElement,
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
  usePress,
  type PressEvent,
} from "@hero-ui-vue/behavior";
import { linkVariants } from "@heroui/styles";
import { ExternalLinkIcon } from "../icons";
import { normalizeClass, omitClass } from "../utils/class-name";
import { linkContextKey } from "./context";

export type LinkSlotState = {
  isPressed: boolean;
  isHovered: boolean;
  isFocused: boolean;
  isFocusVisible: boolean;
  isDisabled: boolean;
};

export const LinkRoot = defineComponent({
  name: "HeroLink",
  inheritAttrs: false,
  props: {
    href: { type: String, default: undefined },
    target: { type: String, default: undefined },
    rel: { type: String, default: undefined },
    download: { type: [Boolean, String] as PropType<boolean | string>, default: undefined },
    isDisabled: { type: Boolean, default: false },
    autoFocus: { type: Boolean, default: false },
    /**
     * Official React `render` maps to the Vue `as` prop. `"a"` renders the
     * default anchor host; a string tag or component overrides it (props
     * like `href`/`target`/`rel`/`download` are forwarded to the host).
     */
    as: {
      type: [String, Object] as PropType<string | object>,
      default: "a",
    },
  },
  emits: {
    press: (_event: PressEvent) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const isDisabled = computed(() => props.isDisabled);
    const variantSlots = computed(() => linkVariants());
    provide(linkContextKey, { slots: variantSlots });

    const { isPressed, pressProps } = usePress({
      isDisabled,
      onPress: (event) => emit("press", event),
    });
    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });

    const className = computed(() =>
      variantSlots.value.base({ class: normalizeClass(attrs.class) }),
    );
    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "link",
        pressed: isPressed.value,
        hovered: isHovered.value,
        focused: isFocused.value,
        focusVisible: isFocusVisible.value,
        disabled: props.isDisabled,
      }),
    );

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...pressProps,
          ...hoverProps,
          ...focusProps,
          onBlur: (event: FocusEvent) => {
            pressProps.onBlur(event);
            focusProps.onBlur(event);
          },
          as: props.as,
          href: props.isDisabled ? undefined : props.href,
          target: props.target,
          rel: props.rel,
          download: props.download === false ? undefined : props.download,
          autofocus: props.autoFocus || undefined,
          class: className.value,
          ...dataAttrs.value,
          "aria-disabled": props.isDisabled ? "true" : undefined,
          tabindex: props.isDisabled ? -1 : undefined,
        },
        () => slots.default?.({
          isPressed: isPressed.value,
          isHovered: isHovered.value,
          isFocused: isFocused.value,
          isFocusVisible: isFocusVisible.value,
          isDisabled: props.isDisabled,
        } satisfies LinkSlotState) ?? slots.default?.(),
      );
  },
});

export const LinkIcon = defineComponent({
  name: "HeroLinkIcon",
  inheritAttrs: false,
  setup(_, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(linkContextKey, null);
    const className = computed(() => {
      const slotsFn = ctx?.slots.value ?? linkVariants();
      return slotsFn.icon({ class: normalizeClass(attrs.class) });
    });

    return () => {
      const children = slots.default?.();
      const hasCustom = Boolean(children && children.length);
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: "span",
          class: className.value,
          "data-slot": "link-icon",
          "data-default-icon": hasCustom ? undefined : "true",
        },
        () => (hasCustom ? children : ExternalLinkIcon()),
      );
    };
  },
});
