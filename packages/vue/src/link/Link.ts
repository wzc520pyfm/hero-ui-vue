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

function invokeHandler(handler: unknown, event: Event) {
  if (typeof handler === "function") {
    handler(event);
    return;
  }
  if (Array.isArray(handler)) {
    for (const entry of handler) invokeHandler(entry, event);
  }
}

/** Native anchors already expose link semantics. Every other host does not. */
function isNativeAnchor(as: unknown): boolean {
  return as === "a";
}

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

    return () => {
      const rawAttrs = omitClass(attrs as Record<string, unknown>);
      const callerTabIndex = rawAttrs.tabindex ?? rawAttrs.tabIndex;
      delete rawAttrs.tabindex;
      delete rawAttrs.tabIndex;
      const callerRole = rawAttrs.role;
      delete rawAttrs.role;
      const userClick = rawAttrs.onClick ?? rawAttrs.onclick;
      delete rawAttrs.onClick;
      delete rawAttrs.onclick;
      const attrHref = rawAttrs.href;
      delete rawAttrs.href;

      const nativeAnchor = isNativeAnchor(props.as);
      if (props.isDisabled) {
        // RouterLink navigates from `to`; a leftover click would too.
        delete rawAttrs.to;
      }

      const tabIndex = props.isDisabled
        ? -1
        : callerTabIndex !== undefined
          ? callerTabIndex
          : nativeAnchor
            ? undefined
            : 0;
      const role = callerRole != null && callerRole !== ""
        ? callerRole
        : nativeAnchor
          ? undefined
          : "link";

      return h(
        BehaviorElement,
        {
          ...rawAttrs,
          ...pressProps,
          ...hoverProps,
          ...focusProps,
          onBlur: (event: FocusEvent) => {
            pressProps.onBlur(event);
            focusProps.onBlur(event);
          },
          onClick: (event: MouseEvent) => {
            pressProps.onClick?.(event);
            if (props.isDisabled) {
              event.preventDefault();
              event.stopPropagation();
              return;
            }
            invokeHandler(userClick, event);
          },
          as: props.as,
          href: props.isDisabled ? undefined : (props.href ?? (attrHref as string | undefined)),
          target: props.target,
          rel: props.rel,
          download: props.download === false ? undefined : props.download,
          autofocus: props.autoFocus || undefined,
          class: className.value,
          ...dataAttrs.value,
          role,
          "aria-disabled": props.isDisabled ? "true" : undefined,
          tabindex: tabIndex,
        },
        () => slots.default?.({
          isPressed: isPressed.value,
          isHovered: isHovered.value,
          isFocused: isFocused.value,
          isFocusVisible: isFocusVisible.value,
          isDisabled: props.isDisabled,
        } satisfies LinkSlotState) ?? slots.default?.(),
      );
    };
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
