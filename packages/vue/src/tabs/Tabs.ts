import {
  computed,
  defineComponent,
  h,
  inject,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  watch,
  useAttrs,
  useId,
  type PropType,
} from "vue";
import {
  BehaviorElement,
  focusSafely,
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
  usePress,
  type PressEvent,
} from "@hero-ui-vue/behavior";
import { tabsVariants, type TabsVariants } from "@heroui/styles";
import { useControllableValue } from "../field";
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
} from "../icons";
import { ScrollShadow } from "../scroll-shadow";
import { normalizeClass, omitClass } from "../utils/class-name";
import {
  tabsContextKey,
  tabsListContainerContextKey,
  tabsTabContextKey,
  type TabsContext,
  type TabsIndicatorSnapshotHolder,
  type TabsKey,
  type TabsOrientation,
} from "./context";

export type TabsVariant = NonNullable<TabsVariants["variant"]>;
export type TabsAlign = NonNullable<TabsVariants["align"]>;
export type { TabsKey, TabsOrientation };

export type TabsSlotState = {
  selectedKey: TabsKey | undefined;
};

function resolveEl(inst: unknown): HTMLElement | null {
  const raw = inst as { $el?: HTMLElement } | HTMLElement | null;
  if (!raw) return null;
  if (raw instanceof HTMLElement) return raw;
  const el = raw.$el;
  return el instanceof HTMLElement ? el : null;
}

export const TabsRoot = defineComponent({
  name: "HeroTabs",
  inheritAttrs: false,
  props: {
    variant: { type: String as PropType<TabsVariant>, default: "primary" },
    orientation: { type: String as PropType<TabsOrientation>, default: "horizontal" },
    align: { type: String as PropType<TabsAlign>, default: "center" },
    selectedKey: { type: [String, Number] as PropType<TabsKey | undefined>, default: undefined },
    defaultSelectedKey: {
      type: [String, Number] as PropType<TabsKey | undefined>,
      default: undefined,
    },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  emits: {
    "update:selectedKey": (_key: TabsKey) => true,
    "selection-change": (_key: TabsKey) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const tabIds = ref<TabsKey[]>([]);
    const tabEls = new Map<TabsKey, HTMLElement>();
    const isIndicatorReady = ref(false);
    const indicatorSnapshot: TabsIndicatorSnapshotHolder = { current: null };
    const reactId = useId();

    const { current, set } = useControllableValue<TabsKey | undefined>({
      modelValue: () => props.selectedKey,
      value: () => props.selectedKey,
      defaultValue: () => props.defaultSelectedKey,
      fallback: undefined,
      onChange: (value) => {
        if (value === undefined) return;
        emit("update:selectedKey", value);
        emit("selection-change", value);
      },
    });

    function registerTab(key: TabsKey) {
      if (!tabIds.value.includes(key)) {
        tabIds.value = [...tabIds.value, key];
      }
      if (current.value === undefined) set(key);
    }

    function unregisterTab(key: TabsKey) {
      tabIds.value = tabIds.value.filter((id) => id !== key);
      tabEls.delete(key);
    }

    function registerTabEl(key: TabsKey, el: HTMLElement | null) {
      if (el) tabEls.set(key, el);
      else tabEls.delete(key);
    }

    function select(key: TabsKey) {
      set(key);
    }

    function enabledKeys() {
      return tabIds.value.filter((id) => {
        const el = tabEls.get(id);
        return el?.getAttribute("aria-disabled") !== "true";
      });
    }

    function triggerId(key: TabsKey) {
      return `tabs-tab-${reactId}-${String(key).replace(/\s+/g, "-")}`;
    }
    function panelId(key: TabsKey) {
      return `tabs-panel-${reactId}-${String(key).replace(/\s+/g, "-")}`;
    }

    const variantSlots = computed(() =>
      tabsVariants({ align: props.align, variant: props.variant }),
    );
    const ctx: TabsContext = {
      slots: variantSlots,
      orientation: computed(() => props.orientation),
      selectedKey: current,
      isIndicatorReady,
      indicatorSnapshot,
      select,
      registerTab,
      unregisterTab,
      registerTabEl,
      enabledKeys,
      tabIds,
      triggerId,
      panelId,
    };
    provide(tabsContextKey, ctx);

    let frame = 0;
    onMounted(() => {
      frame = requestAnimationFrame(() => {
        isIndicatorReady.value = true;
      });
    });
    onBeforeUnmount(() => {
      if (frame) cancelAnimationFrame(frame);
    });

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
          "data-slot": "tabs",
          "data-orientation": props.orientation,
        },
        () =>
          slots.default?.({
            selectedKey: current.value,
          } satisfies TabsSlotState) ?? slots.default?.(),
      );
  },
});

export const TabsListContainer = defineComponent({
  name: "HeroTabsListContainer",
  inheritAttrs: false,
  setup(_, { slots }) {
    const attrs = useAttrs();
    provide(tabsListContainerContextKey, {
      className: computed(() => normalizeClass(attrs.class)),
      attrs: computed(() => omitClass(attrs as Record<string, unknown>)),
    });
    return () => slots.default?.();
  },
});

function scrollList(el: HTMLElement | null, orientation: TabsOrientation, direction: 1 | -1) {
  if (!el) return;
  const isVertical = orientation === "vertical";
  const size = isVertical ? el.clientHeight : el.clientWidth;
  const scrollSize = isVertical ? el.scrollHeight : el.scrollWidth;
  const maxScroll = Math.max(0, scrollSize - size);
  const isRTL = !isVertical && getComputedStyle(el).direction === "rtl";
  const delta = direction * size * 0.8 * (isRTL ? -1 : 1);
  const current = isVertical ? el.scrollTop : el.scrollLeft;
  const next = Math.min(isRTL ? 0 : maxScroll, Math.max(isRTL ? -maxScroll : 0, current + delta));
  if (next === current) return;
  el.scrollTo({
    behavior: "smooth",
    [isVertical ? "top" : "left"]: next,
  });
}

export const TabsList = defineComponent({
  name: "HeroTabsList",
  inheritAttrs: false,
  setup(_, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(tabsContextKey, null);
    const container = inject(tabsListContainerContextKey, null);
    const scrollerRef = ref<HTMLElement | null>(null);
    const orientation = computed(() => ctx?.orientation.value ?? "horizontal");
    const className = computed(() =>
      (ctx?.slots.value ?? tabsVariants()).tabList({
        class: normalizeClass(attrs.class),
      }),
    );

    function onKeydown(event: KeyboardEvent) {
      if (!ctx) return;
      const vertical = orientation.value === "vertical";
      const isRTL =
        typeof document !== "undefined" && document.documentElement.dir === "rtl" && !vertical;
      const keys = ctx.enabledKeys();
      if (!keys.length) return;
      const selected = ctx.selectedKey.value;
      const index = Math.max(0, keys.findIndex((id) => id === selected));
      let nextIndex = index;
      const key = event.key;
      if (key === "Home") nextIndex = 0;
      else if (key === "End") nextIndex = keys.length - 1;
      else if ((!vertical && key === "ArrowRight") || (vertical && key === "ArrowDown")) {
        nextIndex = isRTL ? index - 1 : index + 1;
      } else if ((!vertical && key === "ArrowLeft") || (vertical && key === "ArrowUp")) {
        nextIndex = isRTL ? index + 1 : index - 1;
      } else {
        return;
      }
      event.preventDefault();
      const wrapped = (nextIndex + keys.length) % keys.length;
      const next = keys[wrapped];
      ctx.select(next);
      const el = document.getElementById(ctx.triggerId(next));
      if (el) focusSafely(el);
    }

    const listProps = () => ({
      ...omitClass(attrs as Record<string, unknown>),
      role: "tablist",
      "aria-orientation": orientation.value,
      "data-slot": "tabs-list",
      "data-orientation": orientation.value,
      class: className.value,
      onKeydown,
    });

    return () => {
      const listChildren = slots.default?.();
      if (!container) {
        return h(BehaviorElement, { as: "div", ...listProps() }, () => listChildren);
      }
      const slotsFn = ctx?.slots.value ?? tabsVariants();
      const isVertical = orientation.value === "vertical";
      return h(
        BehaviorElement,
        {
          ...container.attrs.value,
          as: "div",
          class: slotsFn.tabListContainer({ class: container.className.value }),
          "data-slot": "tabs-list-container",
        },
        () => [
          h(
            ScrollShadow,
            {
              hideScrollBar: true,
              class: slotsFn.scroller(),
              orientation: orientation.value,
              size: 64,
              ref: (inst: unknown) => {
                scrollerRef.value = resolveEl(inst);
              },
            },
            () => h("div", listProps(), listChildren),
          ),
          h(
            "button",
            {
              type: "button",
              tabindex: -1,
              "aria-label": isVertical ? "Scroll tabs up" : "Scroll tabs left",
              class: slotsFn.scrollPrev(),
              onClick: () => scrollList(scrollerRef.value, orientation.value, -1),
            },
            [isVertical ? ChevronUpIcon() : ChevronLeftIcon()],
          ),
          h(
            "button",
            {
              type: "button",
              tabindex: -1,
              "aria-label": isVertical ? "Scroll tabs down" : "Scroll tabs right",
              class: slotsFn.scrollNext(),
              onClick: () => scrollList(scrollerRef.value, orientation.value, 1),
            },
            [isVertical ? ChevronDownIcon() : ChevronRightIcon()],
          ),
        ],
      );
    };
  },
});

export const TabsTab = defineComponent({
  name: "HeroTabsTab",
  inheritAttrs: false,
  props: {
    id: { type: [String, Number] as PropType<TabsKey>, required: true },
    isDisabled: { type: Boolean, default: false },
    href: { type: String, default: undefined },
    as: { type: [String, Object] as PropType<string | object>, default: undefined },
  },
  emits: {
    press: (_event: PressEvent) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const ctx = inject(tabsContextKey, null);
    ctx?.registerTab(props.id);
    onBeforeUnmount(() => ctx?.unregisterTab(props.id));

    const isSelected = computed(() => ctx?.selectedKey.value === props.id);
    provide(tabsTabContextKey, { isSelected });
    const isDisabled = computed(() => props.isDisabled);
    const { isPressed, pressProps } = usePress({
      isDisabled,
      onPress: (event) => {
        if (!isDisabled.value) ctx?.select(props.id);
        emit("press", event);
      },
    });
    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });
    const className = computed(() =>
      (ctx?.slots.value ?? tabsVariants()).tab({ class: normalizeClass(attrs.class) }),
    );
    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "tabs-tab",
        pressed: isPressed.value,
        hovered: isHovered.value,
        focused: isFocused.value,
        focusVisible: isFocusVisible.value,
        disabled: isDisabled.value,
        selected: isSelected.value,
      }),
    );
    const as = computed(() => props.as ?? (props.href ? "a" : "button"));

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
          as: as.value,
          type: as.value === "button" ? "button" : undefined,
          href: as.value === "a" && !isDisabled.value ? props.href : undefined,
          ref: (inst: unknown) => ctx?.registerTabEl(props.id, resolveEl(inst)),
          class: className.value,
          id: ctx?.triggerId(props.id),
          role: "tab",
          "aria-selected": isSelected.value ? "true" : "false",
          "aria-controls": ctx?.panelId(props.id),
          "aria-disabled": isDisabled.value ? "true" : undefined,
          disabled: as.value === "button" ? isDisabled.value || undefined : undefined,
          tabindex: isDisabled.value ? -1 : isSelected.value ? 0 : -1,
          ...dataAttrs.value,
        },
        () => slots.default?.({ isSelected: isSelected.value, isDisabled: isDisabled.value }),
      );
  },
});

type StyleRecord = Record<string, string>;

function readComputedStyleValue(style: CSSStyleDeclaration, property: string): string {
  const value = (style as unknown as StyleRecord)[property];
  return typeof value === "string" && value !== "" ? value : style.getPropertyValue(property);
}

function readInlineStyleValue(element: HTMLElement, property: string): string {
  const value = (element.style as unknown as StyleRecord)[property];
  return typeof value === "string" ? value : element.style.getPropertyValue(property);
}

function writeInlineStyleValue(element: HTMLElement, property: string, value: string) {
  (element.style as unknown as StyleRecord)[property] = value;
}

function getElementAnimations(element: HTMLElement): Animation[] {
  // happy-dom does not implement Element.getAnimations.
  return typeof element.getAnimations === "function" ? element.getAnimations() : [];
}

/**
 * Stores the outgoing indicator's rect and the computed values of its
 * transitioned properties on the owning Tabs root.
 */
function captureIndicatorSnapshot(element: HTMLElement, holder: TabsIndicatorSnapshotHolder) {
  const style = window.getComputedStyle(element);
  // `none` covers data-animation-ready="false" and prefers-reduced-motion.
  if (style.transitionProperty === "none") return;
  const properties = style.transitionProperty.split(/\s*,\s*/).filter(Boolean);
  holder.current = {
    rect: element.getBoundingClientRect(),
    style: properties.map((property) => [property, readComputedStyleValue(style, property)]),
  };
}

/**
 * Shared-element (FLIP) step: moves the freshly mounted indicator back to the
 * previous indicator's position/size via inline styles, then restores the
 * inline styles on the next frame so the CSS transition
 * (`transition-property: translate, width, height`) animates it to its place.
 */
function applyIndicatorSnapshot(element: HTMLElement, holder: TabsIndicatorSnapshotHolder) {
  const snapshot = holder.current;
  if (!snapshot) return;
  // Consume it so it is never reused (e.g. by a later mount).
  holder.current = null;

  const animations = getElementAnimations(element);
  const previousInline = snapshot.style.map(([property, previousValue]) => {
    const inlineValue = readInlineStyleValue(element, property);
    if (property === "translate") {
      const currentRect = element.getBoundingClientRect();
      const deltaX = snapshot.rect.left - currentRect.left;
      const deltaY = snapshot.rect.top - currentRect.top;
      element.style.translate = `${deltaX}px ${deltaY}px`;
    } else {
      writeInlineStyleValue(element, property, previousValue);
    }
    return [property, inlineValue] as [string, string];
  });

  // Cancel animations newly started by the inline assignments above.
  for (const animation of getElementAnimations(element)) {
    if (!animations.includes(animation)) animation.cancel();
  }

  requestAnimationFrame(() => {
    for (const [property, inlineValue] of previousInline) {
      writeInlineStyleValue(element, property, inlineValue);
    }
  });
}

export const TabsIndicator = defineComponent({
  name: "HeroTabsIndicator",
  inheritAttrs: false,
  setup(_, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(tabsContextKey, null);
    const tabCtx = inject(tabsTabContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? tabsVariants()).tabIndicator({
        class: normalizeClass(attrs.class),
      }),
    );

    // Element of the rendered span (a plain variable: no reactivity needed).
    let indicatorEl: HTMLElement | null = null;
    const setIndicatorEl = (inst: unknown) => {
      indicatorEl = resolveEl(inst);
    };
    const isSelected = () => tabCtx?.isSelected.value === true;

    // All `pre` watchers run before the DOM patch: when this indicator's tab
    // goes from selected to unselected, its span is still in the DOM here,
    // regardless of whether the old tab is before or after the new one.
    watch(
      isSelected,
      (selected, wasSelected) => {
        if (selected || !wasSelected || !ctx) return;
        if (indicatorEl) captureIndicatorSnapshot(indicatorEl, ctx.indicatorSnapshot);
      },
      { flush: "pre" },
    );

    // `post` watchers run after the DOM patch: the newly selected span exists.
    watch(
      isSelected,
      (selected, wasSelected) => {
        if (!selected || wasSelected || !ctx) return;
        if (indicatorEl) applyIndicatorSnapshot(indicatorEl, ctx.indicatorSnapshot);
      },
      { flush: "post" },
    );

    onMounted(() => {
      // Covers an indicator that is created already selected (e.g. v-if).
      // Initial mount of the Tabs has no snapshot, so nothing animates.
      if (ctx && isSelected() && indicatorEl) {
        applyIndicatorSnapshot(indicatorEl, ctx.indicatorSnapshot);
      }
    });

    onBeforeUnmount(() => {
      // The whole indicator component is going away (e.g. its tab is removed in
      // the same tick the selection moves). If its span is still rendered, keep
      // its snapshot so a replacement indicator can animate from it, as React
      // Aria does in its layout-effect cleanup.
      if (ctx && indicatorEl) {
        captureIndicatorSnapshot(indicatorEl, ctx.indicatorSnapshot);
      }
    });

    return () => {
      if (!tabCtx?.isSelected.value) return null;
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: "span",
          ref: setIndicatorEl,
          class: className.value,
          "data-slot": "tabs-indicator",
          "data-animation-ready": ctx?.isIndicatorReady.value ? "true" : "false",
          "aria-hidden": "true",
        },
        () => slots.default?.(),
      );
    };
  },
});

export const TabsPanel = defineComponent({
  name: "HeroTabsPanel",
  inheritAttrs: false,
  props: {
    id: { type: [String, Number] as PropType<TabsKey>, required: true },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(tabsContextKey, null);
    const isSelected = computed(() => ctx?.selectedKey.value === props.id);
    const className = computed(() =>
      (ctx?.slots.value ?? tabsVariants()).tabPanel({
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
          id: ctx?.panelId(props.id),
          role: "tabpanel",
          "data-slot": "tabs-panel",
          "data-orientation": ctx?.orientation.value,
          "aria-labelledby": ctx?.triggerId(props.id),
          hidden: isSelected.value ? undefined : true,
          tabindex: 0,
        },
        () => (isSelected.value ? slots.default?.() : undefined),
      );
  },
});

export const TabsSeparator = defineComponent({
  name: "HeroTabsSeparator",
  inheritAttrs: false,
  setup(_, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(tabsContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? tabsVariants()).separator({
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
          "data-slot": "tabs-separator",
          "aria-hidden": "true",
        },
        () => slots.default?.(),
      );
  },
});
