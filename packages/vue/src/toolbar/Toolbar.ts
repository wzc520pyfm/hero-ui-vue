import { computed, defineComponent, h, onMounted, provide, ref, useAttrs, type PropType } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { toolbarVariants, type ToolbarVariants } from "@heroui/styles";
import { normalizeClass, omitClass } from "../utils/class-name";
import { isElementRtl } from "../utils/direction";
import { toolbarContextKey, type ToolbarOrientation } from "./context";

export type { ToolbarOrientation };
export type { ToolbarVariants };

function isDisabledElement(el: HTMLElement) {
  return (
    (el as HTMLButtonElement).disabled === true ||
    el.getAttribute("aria-disabled") === "true" ||
    el.getAttribute("data-disabled") === "true"
  );
}

function isCandidate(el: HTMLElement, root: HTMLElement) {
  const owner = el.closest("[data-slot='toolbar']");
  if (owner && owner !== root) return false;
  if (el === root) return false;
  if (isDisabledElement(el)) return false;
  if (el.hidden || el.getAttribute("aria-hidden") === "true") return false;
  const style = typeof window !== "undefined" ? window.getComputedStyle(el) : undefined;
  if (style && (style.display === "none" || style.visibility === "hidden")) return false;
  return true;
}

function getToolbarItems(root: HTMLElement): HTMLElement[] {
  const selector = [
    "button",
    "a[href]",
    "input",
    "select",
    "textarea",
    '[role="button"]',
    '[role="checkbox"]',
    '[role="radio"]',
    '[role="switch"]',
    '[role="menuitem"]',
    '[role="option"]',
    "[tabindex]",
  ].join(",");
  const seen = new Set<HTMLElement>();
  const items: HTMLElement[] = [];
  for (const node of root.querySelectorAll<HTMLElement>(selector)) {
    if (!isCandidate(node, root) || seen.has(node)) continue;
    seen.add(node);
    items.push(node);
  }
  return items;
}

function syncRovingTabIndex(root: HTMLElement, current?: HTMLElement | null) {
  const items = getToolbarItems(root);
  const active =
    current && items.includes(current)
      ? current
      : (items.find((item) => item.tabIndex === 0) ?? items[0]);
  for (const item of items) {
    item.tabIndex = item === active ? 0 : -1;
  }
  return { items, active };
}

export const ToolbarRoot = defineComponent({
  name: "HeroToolbar",
  inheritAttrs: false,
  props: {
    orientation: {
      type: String as PropType<ToolbarOrientation>,
      default: "horizontal",
    },
    isAttached: {
      type: Boolean,
      default: false,
    },
    as: {
      type: [String, Object] as PropType<string | object>,
      default: "div",
    },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const rootEl = ref<HTMLElement | null>(null);
    const orientation = computed(() => props.orientation);
    const isAttached = computed(() => props.isAttached);
    provide(toolbarContextKey, { orientation, isAttached });

    const className = computed(() =>
      toolbarVariants({
        orientation: props.orientation,
        isAttached: props.isAttached || undefined,
        class: normalizeClass(attrs.class),
      }),
    );

    function setElement(el: unknown) {
      const node = el && typeof el === "object" && "$el" in el ? (el as { $el: unknown }).$el : el;
      rootEl.value = node instanceof HTMLElement ? node : null;
    }

    function onKeydown(event: KeyboardEvent) {
      const root = rootEl.value;
      if (!root) return;
      const horizontal = props.orientation === "horizontal";
      const rtl = horizontal && isElementRtl(root);
      const nextKey = horizontal ? (rtl ? "ArrowLeft" : "ArrowRight") : "ArrowDown";
      const prevKey = horizontal ? (rtl ? "ArrowRight" : "ArrowLeft") : "ArrowUp";
      if (
        event.key !== nextKey &&
        event.key !== prevKey &&
        event.key !== "Home" &&
        event.key !== "End"
      ) {
        return;
      }
      const focus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      const { items } = syncRovingTabIndex(root, focus);
      if (!items.length) return;
      const current = focus ? items.indexOf(focus) : 0;
      let index = current < 0 ? 0 : current;
      if (event.key === "Home") index = 0;
      else if (event.key === "End") index = items.length - 1;
      else if (event.key === nextKey) index = (index + 1) % items.length;
      else index = (index - 1 + items.length) % items.length;
      event.preventDefault();
      const target = items[index]!;
      syncRovingTabIndex(root, target);
      target.focus();
    }

    function onFocusIn(event: FocusEvent) {
      const root = rootEl.value;
      if (!root) return;
      const target = event.target instanceof HTMLElement ? event.target : null;
      const items = getToolbarItems(root);
      const current = target && items.includes(target) ? target : undefined;
      syncRovingTabIndex(root, current);
    }

    onMounted(() => {
      if (rootEl.value) syncRovingTabIndex(rootEl.value);
    });

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ref: setElement,
          as: props.as,
          class: className.value,
          role: "toolbar",
          "data-slot": "toolbar",
          "data-orientation": props.orientation,
          "aria-orientation": props.orientation,
          onKeydown,
          onFocusin: onFocusIn,
        },
        () => slots.default?.({ orientation: props.orientation }),
      );
  },
});

export const Toolbar = Object.assign(ToolbarRoot, {
  Root: ToolbarRoot,
});
