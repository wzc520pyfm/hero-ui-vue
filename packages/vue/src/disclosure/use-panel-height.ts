import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch, type Ref } from "vue";

/** Measure the panel body so official `--disclosure-panel-height` can animate. */
export function usePanelHeight(isExpanded: Ref<boolean>) {
  const panelRef = ref<HTMLElement | null>(null);
  const contentHeight = ref(0);
  let observer: ResizeObserver | null = null;

  function resolveEl(inst: unknown): HTMLElement | null {
    const raw = inst as { $el?: HTMLElement } | HTMLElement | null;
    if (!raw) return null;
    if (raw instanceof HTMLElement) return raw;
    const el = raw.$el;
    return el instanceof HTMLElement ? el : null;
  }

  function measure() {
    const panel = panelRef.value;
    if (!panel) return;
    const inner = (panel.firstElementChild as HTMLElement | null) ?? panel;
    contentHeight.value = inner.scrollHeight;
  }

  function bind(el: HTMLElement | null) {
    observer?.disconnect();
    observer = null;
    if (!el || typeof ResizeObserver === "undefined") return;
    observer = new ResizeObserver(() => measure());
    const target = (el.firstElementChild as HTMLElement | null) ?? el;
    observer.observe(target);
  }

  function setPanelRef(inst: unknown) {
    const el = resolveEl(inst);
    panelRef.value = el;
    bind(el);
    void nextTick(measure);
  }

  onMounted(() => {
    void nextTick(measure);
  });
  onBeforeUnmount(() => {
    observer?.disconnect();
    observer = null;
  });
  watch(isExpanded, () => {
    void nextTick(measure);
  });

  const style = computed(() => ({
    "--disclosure-panel-height": isExpanded.value ? `${contentHeight.value}px` : "0px",
  }));

  return { setPanelRef, style, measure };
}
