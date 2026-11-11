import {
  cloneVNode,
  Comment,
  computed,
  defineComponent,
  Fragment,
  h,
  inject,
  provide,
  Text,
  useAttrs,
  useId,
  type PropType,
  type VNode,
} from "vue";
import {
  BehaviorElement,
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
  usePress,
  type PressEvent,
} from "@hero-ui-vue/behavior";
import { accordionVariants, type AccordionVariants } from "@heroui/styles";
import { useControllableValue } from "../field";
import { ChevronDownIcon } from "../icons";
import { surfaceContextKey, type SurfaceContext } from "../surface/Surface";
import {
  disclosureGroupContextKey,
  type DisclosureGroupContext,
} from "../disclosure/context";
import { toggleKey, useExpandedKeys, type DisclosureKey } from "../disclosure/expanded-keys";
import { usePanelHeight } from "../disclosure/use-panel-height";
import { normalizeClass, omitClass } from "../utils/class-name";
import { flattenVNodes } from "../utils/vnode";
import {
  accordionContextKey,
  accordionItemContextKey,
  type AccordionContext,
  type AccordionItemContext,
} from "./context";

export type AccordionVariant = NonNullable<AccordionVariants["variant"]>;

export type AccordionSlotState = {
  expandedKeys: Set<DisclosureKey>;
  isDisabled: boolean;
};

export type AccordionItemSlotState = {
  isExpanded: boolean;
  isDisabled: boolean;
};

function expandedAttr(isExpanded: boolean): "true" | undefined {
  return isExpanded ? "true" : undefined;
}

function mergeIndicator(node: VNode, className: string, isExpanded: boolean): VNode {
  return cloneVNode(node, {
    class: className,
    "data-slot": "accordion-indicator",
    "data-expanded": expandedAttr(isExpanded),
  });
}

const DEFAULT_SURFACE: SurfaceContext = { variant: "default" };

export const AccordionRoot = defineComponent({
  name: "HeroAccordion",
  inheritAttrs: false,
  props: {
    allowsMultipleExpanded: { type: Boolean, default: false },
    defaultExpandedKeys: {
      type: [Object, Array] as PropType<Iterable<DisclosureKey> | undefined>,
      default: undefined,
    },
    expandedKeys: {
      type: [Object, Array] as PropType<Iterable<DisclosureKey> | undefined>,
      default: undefined,
    },
    isDisabled: { type: Boolean, default: false },
    variant: { type: String as PropType<AccordionVariant>, default: "default" },
    hideSeparator: { type: Boolean, default: false },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  emits: {
    "update:expandedKeys": (_keys: Set<DisclosureKey>) => true,
    "expanded-change": (_keys: Set<DisclosureKey>) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const pendingDefaults = new Set<DisclosureKey>();
    const { current, set, isControlled } = useExpandedKeys({
      modelValue: () => props.expandedKeys,
      expandedKeys: () => props.expandedKeys,
      defaultExpandedKeys: () => props.defaultExpandedKeys,
      onChange: (keys) => {
        emit("update:expandedKeys", keys);
        emit("expanded-change", keys);
      },
    });

    function register(key: DisclosureKey, options?: { defaultExpanded?: boolean }) {
      if (!options?.defaultExpanded || isControlled.value) return;
      if (current.value.has(key) || pendingDefaults.has(key)) return;
      pendingDefaults.add(key);
      set(toggleKey(current.value, key, true, props.allowsMultipleExpanded));
    }

    function toggle(key: DisclosureKey, next?: boolean) {
      if (props.isDisabled) return;
      const target = next ?? !current.value.has(key);
      set(toggleKey(current.value, key, target, props.allowsMultipleExpanded));
    }

    const group: DisclosureGroupContext = {
      expandedKeys: current,
      isDisabled: computed(() => props.isDisabled),
      allowsMultipleExpanded: computed(() => props.allowsMultipleExpanded),
      toggle,
      register,
    };
    provide(disclosureGroupContextKey, group);

    const variantSlots = computed(() => accordionVariants({ variant: props.variant }));
    const accordion: AccordionContext = {
      slots: variantSlots,
      hideSeparator: computed(() => props.hideSeparator),
      isDisabled: computed(() => props.isDisabled),
    };
    provide(accordionContextKey, accordion);

    if (props.variant === "surface") {
      provide(
        surfaceContextKey,
        computed(() => DEFAULT_SURFACE),
      );
    }

    const className = computed(() =>
      variantSlots.value.base({ class: normalizeClass(attrs.class) }),
    );
    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "accordion",
        disabled: props.isDisabled,
      }),
    );

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "aria-disabled": props.isDisabled ? "true" : undefined,
          ...dataAttrs.value,
        },
        () =>
          slots.default?.({
            expandedKeys: current.value,
            isDisabled: props.isDisabled,
          } satisfies AccordionSlotState) ?? slots.default?.(),
      );
  },
});

export const AccordionItem = defineComponent({
  name: "HeroAccordionItem",
  inheritAttrs: false,
  props: {
    id: { type: [String, Number] as PropType<DisclosureKey | undefined>, default: undefined },
    isDisabled: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    defaultExpanded: { type: Boolean, default: false },
    isExpanded: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  emits: {
    "update:isExpanded": (_value: boolean) => true,
    "expanded-change": (_value: boolean) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const accordion = inject(accordionContextKey, null);
    const group = inject(disclosureGroupContextKey, null);
    const reactId = useId();
    const key = computed(() => props.id ?? reactId);

    const { current, set } = useControllableValue<boolean>({
      modelValue: () => props.isExpanded,
      value: () => props.isExpanded,
      defaultValue: () => props.defaultExpanded,
      fallback: false,
      onChange: (value) => {
        emit("update:isExpanded", value);
        emit("expanded-change", value);
      },
    });

    const isExpanded = computed(() => {
      if (props.isExpanded !== undefined) return props.isExpanded;
      if (group) return group.expandedKeys.value.has(key.value);
      return current.value;
    });
    const isDisabled = computed(
      () => Boolean(props.isDisabled) || Boolean(accordion?.isDisabled.value),
    );

    function toggle(next?: boolean) {
      if (isDisabled.value) return;
      const target = next ?? !isExpanded.value;
      group?.toggle(key.value, target);
      set(target);
    }

    group?.register(key.value, { defaultExpanded: props.defaultExpanded });

    const variantSlots = computed(() => accordion?.slots.value ?? accordionVariants());
    const triggerId = computed(
      () => `accordion-trigger-${String(key.value).replace(/\s+/g, "-")}`,
    );
    const panelId = computed(
      () => `accordion-panel-${String(key.value).replace(/\s+/g, "-")}`,
    );
    const item: AccordionItemContext = {
      slots: variantSlots,
      isExpanded,
      isDisabled,
      toggle,
      triggerId,
      panelId,
    };
    provide(accordionItemContextKey, item);

    const className = computed(() =>
      variantSlots.value.item({ class: normalizeClass(attrs.class) }),
    );

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "accordion-item",
          "data-hide-separator": accordion?.hideSeparator.value ? "true" : undefined,
          "data-expanded": expandedAttr(isExpanded.value),
        },
        () =>
          slots.default?.({
            isExpanded: isExpanded.value,
            isDisabled: isDisabled.value,
          } satisfies AccordionItemSlotState) ?? slots.default?.(),
      );
  },
});

export const AccordionHeading = defineComponent({
  name: "HeroAccordionHeading",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "h3" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const item = inject(accordionItemContextKey, null);
    const className = computed(() =>
      (item?.slots.value ?? accordionVariants()).heading({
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
          "data-slot": "accordion-heading",
        },
        () => slots.default?.(),
      );
  },
});

export const AccordionTrigger = defineComponent({
  name: "HeroAccordionTrigger",
  inheritAttrs: false,
  props: {
    isDisabled: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    as: { type: [String, Object] as PropType<string | object>, default: "button" },
    type: { type: String as PropType<"button" | "submit" | "reset">, default: "button" },
  },
  emits: {
    press: (_event: PressEvent) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const item = inject(accordionItemContextKey, null);
    const isDisabled = computed(
      () => Boolean(props.isDisabled) || Boolean(item?.isDisabled.value),
    );
    const { isPressed, pressProps } = usePress({
      isDisabled,
      onPress: (event) => {
        item?.toggle();
        emit("press", event);
      },
    });
    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });
    const className = computed(() =>
      (item?.slots.value ?? accordionVariants()).trigger({
        class: normalizeClass(attrs.class),
      }),
    );
    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "accordion-trigger",
        pressed: isPressed.value,
        hovered: isHovered.value,
        focused: isFocused.value,
        focusVisible: isFocusVisible.value,
        disabled: isDisabled.value,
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
          id: item?.triggerId.value,
          "aria-expanded": item ? (item.isExpanded.value ? "true" : "false") : undefined,
          "aria-controls": item?.panelId.value,
          "aria-disabled": isDisabled.value ? "true" : undefined,
          disabled: props.as === "button" ? isDisabled.value || undefined : undefined,
          ...dataAttrs.value,
        },
        () =>
          slots.default?.({
            isExpanded: item?.isExpanded.value ?? false,
            isDisabled: isDisabled.value,
          } satisfies AccordionItemSlotState) ?? slots.default?.(),
      );
  },
});

export const AccordionPanel = defineComponent({
  name: "HeroAccordionPanel",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const item = inject(accordionItemContextKey, null);
    const isExpanded = computed(() => item?.isExpanded.value ?? false);
    const { setPanelRef, style } = usePanelHeight(isExpanded);
    const className = computed(() =>
      (item?.slots.value ?? accordionVariants()).panel({
        class: normalizeClass(attrs.class),
      }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          ref: setPanelRef,
          class: className.value,
          id: item?.panelId.value,
          style: {
            ...style.value,
            ...(typeof attrs.style === "object" && attrs.style ? (attrs.style as object) : {}),
          },
          "data-slot": "accordion-panel",
          "data-expanded": expandedAttr(isExpanded.value),
          "aria-hidden": isExpanded.value ? "false" : "true",
          "aria-labelledby": item?.triggerId.value,
          inert: isExpanded.value ? undefined : true,
        },
        () => slots.default?.(),
      );
  },
});

export const AccordionBody = defineComponent({
  name: "HeroAccordionBody",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const item = inject(accordionItemContextKey, null);
    const variantSlots = computed(() => item?.slots.value ?? accordionVariants());
    return () =>
      h(
        BehaviorElement,
        {
          as: props.as,
          class: variantSlots.value.body({}),
          "data-slot": "accordion-body",
        },
        () =>
          h(
            "div",
            {
              ...omitClass(attrs as Record<string, unknown>),
              class: variantSlots.value.bodyInner({ class: normalizeClass(attrs.class) }),
            },
            slots.default?.(),
          ),
      );
  },
});

export const AccordionIndicator = defineComponent({
  name: "HeroAccordionIndicator",
  inheritAttrs: false,
  setup(_, { slots }) {
    const attrs = useAttrs();
    const item = inject(accordionItemContextKey, null);
    const isExpanded = computed(() => item?.isExpanded.value ?? false);
    const className = computed(() =>
      (item?.slots.value ?? accordionVariants()).indicator({
        class: normalizeClass(attrs.class),
      }),
    );
    return () => {
      const children = flattenVNodes(slots.default?.());
      const rest = omitClass(attrs as Record<string, unknown>);
      if (children.length === 1) {
        const only = children[0];
        if (only.type !== Text && only.type !== Comment && only.type !== Fragment) {
          return mergeIndicator(only, className.value, isExpanded.value);
        }
      }
      if (children.length) {
        return h(
          "span",
          {
            ...rest,
            class: className.value,
            "data-slot": "accordion-indicator",
            "data-expanded": expandedAttr(isExpanded.value),
          },
          children,
        );
      }
      return ChevronDownIcon({
        ...rest,
        class: className.value,
        "data-slot": "accordion-indicator",
        "data-expanded": expandedAttr(isExpanded.value),
      } as never);
    };
  },
});
