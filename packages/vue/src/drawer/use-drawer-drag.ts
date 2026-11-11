import { onBeforeUnmount, type Ref } from "vue";
import type { DrawerPlacement } from "./context";

const DRAG_THRESHOLD = 8;
const DISMISS_FRACTION = 0.3;
const VELOCITY_THRESHOLD = 0.5;

export function useDrawerDrag(
  dialogRef: Ref<HTMLElement | null>,
  placement: Ref<DrawerPlacement>,
  isDismissable: Ref<boolean>,
  close: () => void,
) {
  let dragging = false;
  let active = false;
  let startPos = 0;
  let currentOffset = 0;
  let velocity = 0;
  let lastTime = 0;
  let lastPos = 0;

  const isVertical = () => placement.value === "top" || placement.value === "bottom";
  const getPos = (e: PointerEvent) => (isVertical() ? e.clientY : e.clientX);

  function clamp(delta: number) {
    switch (placement.value) {
      case "bottom":
      case "right":
        return Math.max(0, delta);
      case "top":
      case "left":
        return Math.min(0, delta);
      default:
        return delta;
    }
  }

  function snapBack(el: HTMLElement) {
    el.style.transition = "transform 300ms cubic-bezier(0.32, 0.72, 0, 1)";
    el.style.transform = "";
    el.addEventListener(
      "transitionend",
      () => {
        el.style.transition = "";
      },
      { once: true },
    );
  }

  function onPointerDown(e: PointerEvent) {
    if (!isDismissable.value || e.button !== 0) return;
    const target = e.target as HTMLElement;
    const current = e.currentTarget as HTMLElement;
    if (target.closest('[data-slot="drawer-dialog"]') !== current) return;
    if (
      target.closest(
        "input, textarea, button, [role='button'], select, a, [data-slot='drawer-body']",
      )
    ) {
      return;
    }
    dragging = true;
    active = false;
    startPos = getPos(e);
    lastPos = startPos;
    lastTime = Date.now();
    currentOffset = 0;
    velocity = 0;
  }

  function onPointerMove(e: PointerEvent) {
    const el = dialogRef.value;
    if (!dragging || !el) return;
    const pos = getPos(e);
    const rawDelta = pos - startPos;
    const delta = clamp(rawDelta);
    if (!active) {
      if (Math.abs(rawDelta) < DRAG_THRESHOLD) return;
      active = true;
      el.style.transition = "none";
      el.setPointerCapture(e.pointerId);
    }
    currentOffset = delta;
    const now = Date.now();
    const dt = now - lastTime;
    if (dt > 0) {
      velocity = (pos - lastPos) / dt;
      lastTime = now;
      lastPos = pos;
    }
    const axis = isVertical() ? "Y" : "X";
    el.style.transform = `translate${axis}(${delta}px)`;
  }

  function onPointerUp(e: PointerEvent) {
    if (!dragging) return;
    dragging = false;
    const el = dialogRef.value;
    if (!el || !active) {
      active = false;
      return;
    }
    active = false;
    try {
      el.releasePointerCapture(e.pointerId);
    } catch {
      /* already released */
    }
    const dimension = isVertical() ? el.offsetHeight : el.offsetWidth;
    const shouldDismiss =
      Math.abs(currentOffset) > dimension * DISMISS_FRACTION ||
      Math.abs(velocity) > VELOCITY_THRESHOLD;
    if (shouldDismiss) {
      el.style.transition = "";
      close();
    } else {
      snapBack(el);
    }
    currentOffset = 0;
    velocity = 0;
  }

  function onPointerCancel(e: PointerEvent) {
    if (!dragging) return;
    const wasActive = active;
    dragging = false;
    active = false;
    currentOffset = 0;
    velocity = 0;
    const el = dialogRef.value;
    if (!el) return;
    try {
      el.releasePointerCapture(e.pointerId);
    } catch {
      /* already released */
    }
    if (wasActive) snapBack(el);
  }

  function onLostPointerCapture(e: PointerEvent) {
    if (e.target !== e.currentTarget) return;
    onPointerCancel(e);
  }

  onBeforeUnmount(() => {
    dragging = false;
  });

  return {
    dragHandlers: () =>
      isDismissable.value
        ? {
            onPointerdown: onPointerDown,
            onPointermove: onPointerMove,
            onPointerup: onPointerUp,
            onPointercancel: onPointerCancel,
            onLostpointercapture: onLostPointerCapture,
          }
        : {},
  };
}
