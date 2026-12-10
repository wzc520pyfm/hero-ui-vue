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

function isScrollable(el: HTMLElement) {
  const style = typeof window !== "undefined" ? window.getComputedStyle(el) : undefined;
  const overflowY = style?.overflowY ?? "";
  const overflow = style?.overflow ?? "";
  return (
    overflowY === "auto" ||
    overflowY === "scroll" ||
    overflow === "auto" ||
    overflow === "scroll" ||
    el.scrollHeight > el.clientHeight + 1
  );
}

export function findTableScrollElement(from: HTMLElement | null): HTMLElement | null {
  if (!from) return null;
  const nodes = from.querySelectorAll<HTMLElement>(
    "[data-slot='table-resizable-container'], [data-slot='table-scroll-container'], [data-slot='table-content']",
  );
  for (const el of nodes) {
    if (isScrollable(el)) return el;
  }
  return (
    from.querySelector<HTMLElement>("[data-slot='table-content']") ??
    from.querySelector<HTMLElement>("[data-slot='table-scroll-container']") ??
    from
  );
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
      viewportWidth.value = attached.clientWidth;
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
