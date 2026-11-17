import { onBeforeUnmount, watch, type Ref } from "vue";

export type OverlayPlacement =
  | "top"
  | "bottom"
  | "left"
  | "right"
  | "top start"
  | "top end"
  | "bottom start"
  | "bottom end"
  | "left top"
  | "left bottom"
  | "right top"
  | "right bottom";

export function placeAnchoredOverlay(options: {
  trigger: HTMLElement;
  floating: HTMLElement;
  placement: OverlayPlacement;
  offset: number;
  shouldFlip: boolean;
}): OverlayPlacement {
  const floatingEl = options.floating;
  // Measure after switching to fixed. A static block is as wide as its parent,
  // so the first rect would center a viewport-wide box and leave the popover
  // pinned to the left of the trigger once it shrinks to its content.
  floatingEl.style.position = "fixed";
  floatingEl.style.zIndex = "50";
  const tr = options.trigger.getBoundingClientRect();
  // Official overlay CSS sizes the panel with min-width: var(--trigger-width).
  // Set it inline before measuring so a still-narrow popover is not centered
  // as a smaller box and left a few pixels off the trigger.
  floatingEl.style.setProperty("--trigger-width", `${tr.width}px`);
  floatingEl.style.minWidth = `${tr.width}px`;
  // offsetWidth ignores the enter animation's scale transform. Measuring the
  // transformed border box centers a slightly smaller menu and leaves it
  // a few pixels to the right of the trigger after the animation ends.
  const fl = { width: floatingEl.offsetWidth, height: floatingEl.offsetHeight };
  const { offset } = options;
  let placement = options.placement;
  const [main, cross] = placement.split(" ") as [string, string | undefined];

  const space = {
    top: tr.top,
    bottom: window.innerHeight - tr.bottom,
    left: tr.left,
    right: window.innerWidth - tr.right,
  };

  if (options.shouldFlip) {
    if (main === "top" && space.top < fl.height + offset && space.bottom > space.top) placement = cross ? (`bottom ${cross}` as OverlayPlacement) : "bottom";
    else if (main === "bottom" && space.bottom < fl.height + offset && space.top > space.bottom) placement = cross ? (`top ${cross}` as OverlayPlacement) : "top";
    else if (main === "left" && space.left < fl.width + offset && space.right > space.left) placement = cross ? (`right ${cross}` as OverlayPlacement) : "right";
    else if (main === "right" && space.right < fl.width + offset && space.left > space.right) placement = cross ? (`left ${cross}` as OverlayPlacement) : "left";
  }

  const [axis, align] = placement.split(" ") as [string, string | undefined];
  let top = 0;
  let left = 0;

  if (axis === "top" || axis === "bottom") {
    top = axis === "top" ? tr.top - fl.height - offset : tr.bottom + offset;
    if (align === "start") left = tr.left;
    else if (align === "end") left = tr.right - fl.width;
    else left = tr.left + tr.width / 2 - fl.width / 2;
  } else {
    left = axis === "left" ? tr.left - fl.width - offset : tr.right + offset;
    if (align === "top") top = tr.top;
    else if (align === "bottom") top = tr.bottom - fl.height;
    else top = tr.top + tr.height / 2 - fl.height / 2;
  }

  const floating = options.floating;
  floating.style.position = "fixed";
  floating.style.top = `${Math.max(8, top)}px`;
  floating.style.left = `${Math.max(8, left)}px`;
  floating.dataset.placement = placement;
  return placement;
}

export function useAnchorPosition(options: {
  trigger: Ref<HTMLElement | null>;
  floating: Ref<HTMLElement | null>;
  placement: Ref<OverlayPlacement>;
  offset: Ref<number>;
  shouldFlip: Ref<boolean>;
  active: Ref<boolean>;
}) {
  let resolved: OverlayPlacement = options.placement.value;

  function update() {
    const trigger = options.trigger.value;
    const floating = options.floating.value;
    if (!options.active.value || !trigger || !floating) return;
    resolved = placeAnchoredOverlay({
      trigger,
      floating,
      placement: options.placement.value,
      offset: options.offset.value,
      shouldFlip: options.shouldFlip.value,
    });
  }

  const stop = watch(
    () => [options.active.value, options.trigger.value, options.floating.value, options.placement.value, options.offset.value] as const,
    () => {
      if (typeof requestAnimationFrame === "function") requestAnimationFrame(update);
      else update();
    },
    { flush: "post", immediate: true },
  );

  if (typeof window !== "undefined") {
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);
    onBeforeUnmount(() => {
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
      stop();
    });
  }

  return { update, resolved: () => resolved };
}
