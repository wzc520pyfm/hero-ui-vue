import { computed, defineComponent, h, inject, provide, useAttrs, type PropType } from "vue";
import {
  BehaviorElement,
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
  usePress,
  type PressEvent,
} from "@hero-ui-vue/behavior";
import { paginationVariants, type PaginationVariants } from "@heroui/styles";
import { ChevronLeftIcon, ChevronRightIcon } from "../icons";
import { normalizeClass, omitClass } from "../utils/class-name";
import { paginationContextKey, type PaginationContext } from "./context";

export type PaginationSize = NonNullable<PaginationVariants["size"]>;

export const PaginationRoot = defineComponent({
  name: "HeroPagination",
  inheritAttrs: false,
  props: {
    size: { type: String as PropType<PaginationSize>, default: "md" },
    as: { type: [String, Object] as PropType<string | object>, default: "nav" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const variantSlots = computed(() => paginationVariants({ size: props.size }));
    provide(paginationContextKey, { slots: variantSlots } satisfies PaginationContext);
    const className = computed(() =>
      variantSlots.value.base({ class: normalizeClass(attrs.class) }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "pagination",
          role: "navigation",
          "aria-label": (attrs["aria-label"] as string | undefined) ?? "pagination",
        },
        () => slots.default?.(),
      );
  },
});

export const PaginationSummary = defineComponent({
  name: "HeroPaginationSummary",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(paginationContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? paginationVariants()).summary({
        class: normalizeClass(attrs.class),
      }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "pagination-summary",
          dir: (attrs.dir as string | undefined) ?? "auto",
        },
        () => slots.default?.(),
      );
  },
});

export const PaginationContent = defineComponent({
  name: "HeroPaginationContent",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "ul" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(paginationContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? paginationVariants()).content({
        class: normalizeClass(attrs.class),
      }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "pagination-content",
        },
        () => slots.default?.(),
      );
  },
});

export const PaginationItem = defineComponent({
  name: "HeroPaginationItem",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "li" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(paginationContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? paginationVariants()).item({
        class: normalizeClass(attrs.class),
      }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "pagination-item",
        },
        () => slots.default?.(),
      );
  },
});

function usePaginationButton(
  isDisabled: () => boolean,
  onPress: (event: PressEvent) => void,
) {
  const disabled = computed(isDisabled);
  const press = usePress({ isDisabled: disabled, onPress });
  const hover = useHover({ isDisabled: disabled });
  const focus = useFocusVisible({ isDisabled: disabled });
  return { disabled, ...press, ...hover, ...focus };
}

export const PaginationLink = defineComponent({
  name: "HeroPaginationLink",
  inheritAttrs: false,
  props: {
    isActive: { type: Boolean, default: false },
    isDisabled: { type: Boolean, default: false },
    as: { type: [String, Object] as PropType<string | object>, default: "button" },
    type: { type: String as PropType<"button" | "submit" | "reset">, default: "button" },
  },
  emits: {
    press: (_event: PressEvent) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const ctx = inject(paginationContextKey, null);
    const { disabled, isPressed, pressProps, isHovered, hoverProps, isFocused, isFocusVisible, focusProps } =
      usePaginationButton(
        () => props.isDisabled,
        (event) => emit("press", event),
      );
    const className = computed(() =>
      (ctx?.slots.value ?? paginationVariants()).link({
        class: normalizeClass(attrs.class),
      }),
    );
    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "pagination-link",
        pressed: isPressed.value,
        hovered: isHovered.value,
        focused: isFocused.value,
        focusVisible: isFocusVisible.value,
        disabled: disabled.value,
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
          type: props.as === "button" ? props.type : undefined,
          class: className.value,
          "data-active": props.isActive ? "true" : undefined,
          "aria-current": props.isActive ? "page" : undefined,
          "aria-disabled": disabled.value ? "true" : undefined,
          disabled: props.as === "button" ? disabled.value || undefined : undefined,
          ...dataAttrs.value,
        },
        () => slots.default?.(),
      );
  },
});

function navButton(name: string, slot: string) {
  return defineComponent({
    name,
    inheritAttrs: false,
    props: {
      isDisabled: { type: Boolean, default: false },
      as: { type: [String, Object] as PropType<string | object>, default: "button" },
      type: { type: String as PropType<"button" | "submit" | "reset">, default: "button" },
    },
    emits: {
      press: (_event: PressEvent) => true,
    },
    setup(props, { emit, slots }) {
      const attrs = useAttrs();
      const ctx = inject(paginationContextKey, null);
      const { disabled, isPressed, pressProps, isHovered, hoverProps, isFocused, isFocusVisible, focusProps } =
        usePaginationButton(
          () => props.isDisabled,
          (event) => emit("press", event),
        );
      const className = computed(() => {
        const base = (ctx?.slots.value ?? paginationVariants()).link({
          class: normalizeClass(attrs.class),
        });
        return `${base} pagination__link--nav`.trim();
      });
      const dataAttrs = computed(() =>
        toHeroDataAttrs({
          slot,
          pressed: isPressed.value,
          hovered: isHovered.value,
          focused: isFocused.value,
          focusVisible: isFocusVisible.value,
          disabled: disabled.value,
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
            type: props.as === "button" ? props.type : undefined,
            class: className.value,
            "data-slot": slot,
            "aria-disabled": disabled.value ? "true" : undefined,
            disabled: props.as === "button" ? disabled.value || undefined : undefined,
            ...dataAttrs.value,
          },
          () => slots.default?.(),
        );
    },
  });
}

export const PaginationPrevious = navButton("HeroPaginationPrevious", "pagination-previous");
export const PaginationNext = navButton("HeroPaginationNext", "pagination-next");

function navIcon(name: string, slot: string, fallback: () => import("vue").VNode) {
  return defineComponent({
    name,
    inheritAttrs: false,
    setup(_, { slots }) {
      const attrs = useAttrs();
      return () => {
        const children = slots.default?.();
        return h(
          "span",
          {
            ...omitClass(attrs as Record<string, unknown>),
            class: normalizeClass(attrs.class),
            "data-slot": slot,
            "aria-hidden": "true",
          },
          children && children.length ? children : [fallback()],
        );
      };
    },
  });
}

export const PaginationPreviousIcon = navIcon(
  "HeroPaginationPreviousIcon",
  "pagination-previous-icon",
  () => ChevronLeftIcon(),
);
export const PaginationNextIcon = navIcon(
  "HeroPaginationNextIcon",
  "pagination-next-icon",
  () => ChevronRightIcon(),
);

export const PaginationEllipsis = defineComponent({
  name: "HeroPaginationEllipsis",
  inheritAttrs: false,
  setup(_, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(paginationContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? paginationVariants()).ellipsis({
        class: normalizeClass(attrs.class),
      }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: "span",
          class: className.value,
          "data-slot": "pagination-ellipsis",
          "aria-hidden": "true",
        },
        () => slots.default?.() ?? "\u2026",
      );
  },
});
