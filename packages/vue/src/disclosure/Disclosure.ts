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
import { disclosureVariants } from "@heroui/styles";
import { useControllableValue } from "../field";
import { ChevronDownIcon } from "../icons";
import { normalizeClass, omitClass } from "../utils/class-name";
import { flattenVNodes } from "../utils/vnode";
import {
  disclosureContextKey,
  disclosureGroupContextKey,
  disclosureHeadingContextKey,
  type DisclosureContext,
} from "./context";
import type { DisclosureKey } from "./expanded-keys";
import { usePanelHeight } from "./use-panel-height";

export type DisclosureSlotState = {
  isExpanded: boolean;
  isDisabled: boolean;
};

function expandedAttr(isExpanded: boolean): "true" | undefined {
  return isExpanded ? "true" : undefined;
}

function mergeIndicator(node: VNode, className: string, isExpanded: boolean): VNode {
  return cloneVNode(node, {
    class: className,
    "data-slot": "disclosure-indicator",
    "data-expanded": expandedAttr(isExpanded),
  });
}

export const DisclosureRoot = defineComponent({
  name: "HeroDisclosure",
  inheritAttrs: false,
  props: {
    isExpanded: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    defaultExpanded: { type: Boolean, default: false },
    isDisabled: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    id: { type: [String, Number] as PropType<DisclosureKey | undefined>, default: undefined },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  emits: {
    "update:isExpanded": (_value: boolean) => true,
    "expanded-change": (_value: boolean) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const group = inject(disclosureGroupContextKey, null);
    const reactId = useId();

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

    const key = computed(() => props.id);

    const isExpanded = computed(() => {
      if (props.isExpanded !== undefined) return props.isExpanded;
      if (group && key.value !== undefined) return group.expandedKeys.value.has(key.value);
      return current.value;
    });

    const isDisabled = computed(
      () => Boolean(props.isDisabled) || Boolean(group?.isDisabled.value),
    );

    function toggle(next?: boolean) {
      if (isDisabled.value) return;
      const target = next ?? !isExpanded.value;
      if (group && key.value !== undefined) {
        group.toggle(key.value, target);
      }
      set(target);
    }

    if (group && key.value !== undefined) {
      group.register(key.value, { defaultExpanded: props.defaultExpanded });
    }

    const variantSlots = computed(() => disclosureVariants());
    const triggerId = computed(
      () => `disclosure-trigger-${String(key.value ?? reactId).replace(/\s+/g, "-")}`,
    );
    const panelId = computed(
      () => `disclosure-panel-${String(key.value ?? reactId).replace(/\s+/g, "-")}`,
    );

    const ctx: DisclosureContext = {
      slots: variantSlots,
      isExpanded,
      isDisabled,
      toggle,
      triggerId,
      panelId,
    };
    provide(disclosureContextKey, ctx);

    const className = computed(() =>
      variantSlots.value.base({ class: normalizeClass(attrs.class) }),
    );
    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "disclosure",
        disabled: isDisabled.value,
      }),
    );

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-expanded": expandedAttr(isExpanded.value),
          ...dataAttrs.value,
        },
        () =>
          slots.default?.({
            isExpanded: isExpanded.value,
            isDisabled: isDisabled.value,
          } satisfies DisclosureSlotState) ?? slots.default?.(),
      );
  },
});

export const DisclosureHeading = defineComponent({
  name: "HeroDisclosureHeading",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "h3" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(disclosureContextKey, null);
    provide(disclosureHeadingContextKey, { active: true });
    const className = computed(() =>
      (ctx?.slots.value ?? disclosureVariants()).heading({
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
          "data-slot": "disclosure-heading",
        },
        () => slots.trigger?.() ?? slots.default?.(),
      );
  },
});

export const DisclosureTrigger = defineComponent({
  name: "HeroDisclosureTrigger",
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
    const ctx = inject(disclosureContextKey, null);
    const isDisabled = computed(
      () => Boolean(props.isDisabled) || Boolean(ctx?.isDisabled.value),
    );
    const { isPressed, pressProps } = usePress({
      isDisabled,
      onPress: (event) => {
        ctx?.toggle();
        emit("press", event);
      },
    });
    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });
    const className = computed(() =>
      (ctx?.slots.value ?? disclosureVariants()).trigger({
        class: normalizeClass(attrs.class),
      }),
    );
    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "disclosure-trigger",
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
          id: ctx?.triggerId.value,
          "aria-expanded": ctx ? (ctx.isExpanded.value ? "true" : "false") : undefined,
          "aria-controls": ctx?.panelId.value,
          "aria-disabled": isDisabled.value ? "true" : undefined,
          disabled: props.as === "button" ? isDisabled.value || undefined : undefined,
          ...dataAttrs.value,
        },
        () =>
          slots.default?.({
            isExpanded: ctx?.isExpanded.value ?? false,
            isDisabled: isDisabled.value,
          } satisfies DisclosureSlotState) ?? slots.default?.(),
      );
  },
});

export const DisclosureContent = defineComponent({
  name: "HeroDisclosureContent",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(disclosureContextKey, null);
    const isExpanded = computed(() => ctx?.isExpanded.value ?? false);
    const { setPanelRef, style } = usePanelHeight(isExpanded);
    const className = computed(() =>
      (ctx?.slots.value ?? disclosureVariants()).content({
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
          id: ctx?.panelId.value,
          style: {
            ...style.value,
            ...(typeof attrs.style === "object" && attrs.style ? (attrs.style as object) : {}),
          },
          "data-slot": "disclosure-content",
          "data-expanded": expandedAttr(isExpanded.value),
          "aria-hidden": isExpanded.value ? "false" : "true",
          "aria-labelledby": ctx?.triggerId.value,
          inert: isExpanded.value ? undefined : true,
        },
        () => slots.default?.(),
      );
  },
});

export const DisclosureBody = defineComponent({
  name: "HeroDisclosureBody",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(disclosureContextKey, null);
    const variantSlots = computed(() => ctx?.slots.value ?? disclosureVariants());
    const className = computed(() => variantSlots.value.body({}));
    const innerClass = computed(() =>
      variantSlots.value.bodyInner({ class: normalizeClass(attrs.class) }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          as: props.as,
          class: className.value,
          "data-slot": "disclosure-body",
        },
        () =>
          h(
            "div",
            {
              ...omitClass(attrs as Record<string, unknown>),
              class: innerClass.value,
            },
            slots.default?.(),
          ),
      );
  },
});

export const DisclosureIndicator = defineComponent({
  name: "HeroDisclosureIndicator",
  inheritAttrs: false,
  setup(_, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(disclosureContextKey, null);
    const isExpanded = computed(() => ctx?.isExpanded.value ?? false);
    const className = computed(() =>
      (ctx?.slots.value ?? disclosureVariants()).indicator({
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
            "data-slot": "disclosure-indicator",
            "data-expanded": expandedAttr(isExpanded.value),
          },
          children,
        );
      }
      return ChevronDownIcon({
        ...rest,
        class: className.value,
        "data-slot": "disclosure-indicator",
        "data-expanded": expandedAttr(isExpanded.value),
      } as never);
    };
  },
});
