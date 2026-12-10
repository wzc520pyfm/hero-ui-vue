import {
  computed,
  defineComponent,
  h,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  useAttrs,
  type PropType,
} from "vue";
import { normalizeClass, omitClass } from "../utils/class-name";
import {
  DEFAULT_TABLE_LAYOUT,
  tableVirtualizerContextKey,
  type TableLayoutOptions,
} from "./context";

/** Vue port of RAC `TableLayout` (not React Aria). Pass to `Virtualizer` `layout`. */
export const TableLayout = Object.freeze({ kind: "table" as const });

/** Vue port of RAC `ListLayout` (not React Aria). Pass to `Virtualizer` `layout`. */
export const ListLayout = Object.freeze({ kind: "list" as const });

export type TableLayoutKind = typeof TableLayout;
export type ListLayoutKind = typeof ListLayout;

export function isTableLayout(layout: unknown): boolean {
  return (
    layout === TableLayout ||
    (typeof layout === "object" && layout != null && (layout as { kind?: string }).kind === "table")
  );
}

export function isListLayout(layout: unknown): boolean {
  return (
    layout === ListLayout ||
    (typeof layout === "object" && layout != null && (layout as { kind?: string }).kind === "list")
  );
}

export function findListScrollElement(from: HTMLElement | null): HTMLElement | null {
  if (!from) return null;
  return from.querySelector<HTMLElement>("[data-slot='list-box']") ?? from;
}

const TABLE_SCROLL_CANDIDATES =
  "[data-slot='table-resizable-container'], [data-slot='table-scroll-container'], [data-slot='table-content']";

function overflowAllowsScroll(value: string | undefined) {
  return value === "auto" || value === "scroll" || value === "overlay";
}

/** The element's own overflow style lets it scroll vertically (overflow hidden/clip cannot). */
function permitsVerticalScroll(el: HTMLElement) {
  if (typeof window === "undefined") return false;
  const style = window.getComputedStyle(el);
  return overflowAllowsScroll(style.overflowY) || overflowAllowsScroll(style.overflow);
}

/**
 * The element actually scrolls vertically: its overflow style permits it and its
 * content is taller than its box. Note that `overflow-x: auto` makes a `visible`
 * overflow-y compute to `auto`, so an outer wrapper (`.table__scroll-container`)
 * can look scrollable while only the inner `table-content` really scrolls.
 */
function scrollsVertically(el: HTMLElement) {
  return permitsVerticalScroll(el) && el.scrollHeight > el.clientHeight + 1;
}

export function findTableScrollElement(from: HTMLElement | null): HTMLElement | null {
  if (!from) return null;
  const nodes = Array.from(from.querySelectorAll<HTMLElement>(TABLE_SCROLL_CANDIDATES));
  // Prefer the innermost candidate that really scrolls vertically (document order
  // puts ancestors before descendants).
  for (let i = nodes.length - 1; i >= 0; i -= 1) {
    if (scrollsVertically(nodes[i]!)) return nodes[i]!;
  }
  // Nothing overflows yet (first paint, tests): innermost candidate whose style permits it.
  for (let i = nodes.length - 1; i >= 0; i -= 1) {
    if (permitsVerticalScroll(nodes[i]!)) return nodes[i]!;
  }
  return (
    from.querySelector<HTMLElement>("[data-slot='table-content']") ??
    from.querySelector<HTMLElement>("[data-slot='table-scroll-container']") ??
    from
  );
}

function styleWithFullWidth(style: unknown): unknown {
  if (Array.isArray(style)) return [...style, { width: "100%" }];
  if (typeof style === "string") {
    return style.trim() ? `${style.trim().replace(/;?$/, ";")}width:100%` : "width:100%";
  }
  return {
    ...((style && typeof style === "object" ? style : {}) as Record<string, unknown>),
    width: "100%",
  };
}

export const Virtualizer = defineComponent({
  name: "HeroVirtualizer",
  inheritAttrs: false,
  props: {
    layout: { type: [Object, Function, String] as PropType<unknown>, default: () => TableLayout },
    layoutOptions: { type: Object as PropType<TableLayoutOptions>, default: undefined },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const rootRef = ref<HTMLElement | null>(null);
    const scrollTop = ref(0);
    const viewportHeight = ref(0);
    const viewportWidth = ref(0);
    let attached: HTMLElement | null = null;
    let resizeObserver: ResizeObserver | null = null;

    function measure() {
      if (!attached) return;
      viewportHeight.value = attached.clientHeight;
      // Column widths follow the outer wrapper's width (as before), so an inner
      // vertical scrollbar does not shrink the columns and add horizontal scroll.
      const widthHost =
        attached.closest<HTMLElement>("[data-slot='table-scroll-container']") ??
        attached.closest<HTMLElement>("[data-slot='table-resizable-container']") ??
        attached;
      viewportWidth.value = widthHost.clientWidth || attached.offsetWidth;
    }

    function onScroll() {
      if (!attached) return;
      measure();
      const fromElement = attached.scrollTop;
      const canScroll = attached.scrollHeight > attached.clientHeight + 1;
      // Keep a programmatic offset when the element has no overflow yet (tests, first paint).
      if (!canScroll && scrollTop.value > fromElement) return;
      scrollTop.value = fromElement;
    }

    function attach(el: HTMLElement | null) {
      if (attached) {
        attached.removeEventListener("scroll", onScroll);
      }
      if (resizeObserver) {
        resizeObserver.disconnect();
        resizeObserver = null;
      }
      attached = el;
      if (el) {
        el.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
        if (typeof ResizeObserver !== "undefined") {
          resizeObserver = new ResizeObserver(() => {
            measure();
          });
          resizeObserver.observe(el);
        }
      }
    }

    function setScrollTop(value: number) {
      const next = Math.max(0, value);
      scrollTop.value = next;
      if (attached && attached.scrollTop !== next) attached.scrollTop = next;
    }

    const layout = computed(() => props.layout ?? TableLayout);
    const listLayout = computed(() => isListLayout(layout.value));
    provide(tableVirtualizerContextKey, {
      layout,
      isTableLayout: computed(() => isTableLayout(layout.value)),
      isListLayout: listLayout,
      isVirtualized: computed(() => isTableLayout(layout.value)),
      layoutOptions: computed(() => ({
        ...DEFAULT_TABLE_LAYOUT,
        ...props.layoutOptions,
      })),
      scrollTop,
      viewportHeight,
      viewportWidth,
      registerScrollElement: attach,
      setScrollTop,
    });

    onMounted(() => {
      const root = rootRef.value;
      attach(listLayout.value ? findListScrollElement(root) : findTableScrollElement(root));
    });
    onBeforeUnmount(() => {
      attach(null);
      if (resizeObserver) {
        resizeObserver.disconnect();
        resizeObserver = null;
      }
    });

    return () =>
      h(
        props.as as string,
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: normalizeClass(attrs.class),
          style: isTableLayout(layout.value)
            ? styleWithFullWidth(attrs.style)
            : (attrs.style as Record<string, unknown> | undefined),
          "data-slot": "virtualizer",
          ref: (el: unknown) => {
            const node = el as { $el?: HTMLElement } | HTMLElement | null;
            rootRef.value =
              node && typeof node === "object" && "$el" in node
                ? (node.$el ?? null)
                : ((node as HTMLElement | null) ?? null);
          },
        },
        slots.default?.(),
      );
  },
});
