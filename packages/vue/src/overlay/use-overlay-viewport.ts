import { computed, getCurrentScope, onScopeDispose, ref, type ComputedRef } from "vue";

function readViewport() {
  if (typeof window === "undefined") return { width: 0, height: 0 };
  const vv = window.visualViewport;
  const width = vv && Number.isFinite(vv.width) ? vv.width : window.innerWidth;
  const height = vv && Number.isFinite(vv.height) ? vv.height : window.innerHeight;
  return { width, height };
}

function readPageSize() {
  if (typeof document === "undefined") {
    return { width: undefined as number | undefined, height: undefined as number | undefined };
  }
  const body = document.body;
  const bodyScrollable =
    !!body &&
    (body.scrollHeight > body.clientHeight || body.scrollWidth > body.clientWidth);
  const scrollingElement =
    (bodyScrollable ? body : document.scrollingElement || document.documentElement) ??
    document.documentElement;
  if (!scrollingElement) return { width: undefined, height: undefined };
  const rect =
    typeof scrollingElement.getBoundingClientRect === "function"
      ? scrollingElement.getBoundingClientRect()
      : { width: 0, height: 0 };
  // Prevent Firefox from adding scrollbars when the page has a fractional
  // width/height, matching React Aria's ModalOverlay / Sheet geometry.
  const fractionalWidthDifference = rect.width % 1;
  const fractionalHeightDifference = rect.height % 1;
  return {
    width: scrollingElement.scrollWidth - fractionalWidthDifference,
    height: scrollingElement.scrollHeight - fractionalHeightDifference,
  };
}

/**
 * Tracks the visual viewport (including the software keyboard) and the page
 * size, and exposes the CSS custom properties React Aria sets on its modal and
 * Sheet overlays. Hero UI 3.2.9 styles read these for overlay height plus the
 * bottom Sheet keyboard spacer (`--sheet-scroll-padding-y`).
 */
export function useOverlayViewportStyle(options: { sheet?: boolean } = {}): ComputedRef<
  Record<string, string>
> {
  const initial = readViewport();
  const width = ref(initial.width);
  const height = ref(initial.height);
  const initialPage = readPageSize();
  const pageWidth = ref(initialPage.width);
  const pageHeight = ref(initialPage.height);

  function update() {
    const next = readViewport();
    width.value = next.width;
    height.value = next.height;
    const page = readPageSize();
    pageWidth.value = page.width;
    pageHeight.value = page.height;
  }

  if (typeof window !== "undefined") {
    const vv = window.visualViewport;
    vv?.addEventListener?.("resize", update);
    vv?.addEventListener?.("scroll", update);
    window.addEventListener("resize", update);
    window.addEventListener("orientationchange", update);
    if (getCurrentScope()) {
      onScopeDispose(() => {
        vv?.removeEventListener?.("resize", update);
        vv?.removeEventListener?.("scroll", update);
        window.removeEventListener("resize", update);
        window.removeEventListener("orientationchange", update);
      });
    }
  }

  return computed(() => {
    const style: Record<string, string> = {
      "--visual-viewport-width": `${width.value}px`,
      "--visual-viewport-height": `${height.value}px`,
    };
    if (pageWidth.value !== undefined) style["--page-width"] = `${pageWidth.value}px`;
    if (pageHeight.value !== undefined) style["--page-height"] = `${pageHeight.value}px`;
    if (options.sheet) {
      style["--sheet-scroll-padding-x"] = "calc(100vw - var(--visual-viewport-width))";
      style["--sheet-scroll-padding-y"] = "calc(100dvh - var(--visual-viewport-height))";
    }
    return style;
  });
}
