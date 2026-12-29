import { getCurrentScope, onScopeDispose, ref, watch, type Ref } from "vue";

/**
 * Returns `source()` with changes applied two animation frames later. The first
 * read uses the source value as-is, so SSR and `defaultOpen` output match.
 *
 * On iOS WebKit, React Aria's modal popover adds a global `overscroll-behavior`
 * stylesheet and `overflow: hidden` on `<html>` (layout effect) and marks
 * outside content inert (passive effect) in the same commit that flips `isOpen`.
 * Flipping `data-open` in that commit can drop the indicator's rotate
 * transition, so Hero UI 3.2.9 defers the indicator attribute by two frames.
 */
export function useFrameDeferred(source: () => boolean): Ref<boolean> {
  const deferred = ref(source());
  let outer = 0;
  let inner = 0;
  let generation = 0;

  function cancel() {
    generation += 1;
    const view = typeof window !== "undefined" ? window : undefined;
    if (view && typeof view.cancelAnimationFrame === "function") {
      if (outer) view.cancelAnimationFrame(outer);
      if (inner) view.cancelAnimationFrame(inner);
    }
    outer = 0;
    inner = 0;
  }

  const view = typeof window !== "undefined" ? window : undefined;
  const raf =
    view && typeof view.requestAnimationFrame === "function"
      ? view.requestAnimationFrame.bind(view)
      : undefined;

  watch(
    source,
    (value) => {
      cancel();
      if (value === deferred.value) return;
      if (!raf) {
        deferred.value = value;
        return;
      }
      const token = generation;
      outer = raf(() => {
        outer = 0;
        // Schedule the second frame from the first frame's callback so
        // cancellation between frames can still stop the update.
        inner = raf(() => {
          inner = 0;
          if (token !== generation) return;
          deferred.value = value;
        });
      });
    },
    { flush: "post" },
  );

  if (getCurrentScope()) onScopeDispose(cancel);

  return deferred;
}
