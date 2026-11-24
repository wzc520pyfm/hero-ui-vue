import type { SheetPlacement, SheetSnapPoint } from "./context";

/** Matches HeroUI handle dragging: a flick past this speed advances one detent. */
export const SHEET_SNAP_VELOCITY = 0.4;

/**
 * Movement before a panel swipe takes the pointer. A click stays a click.
 * Official body swipes are native scroll, which also ignores a stationary press.
 */
export const SHEET_PANEL_DRAG_SLOP = 8;

export interface SheetSnapMetrics {
  width: number;
  height: number;
  rootFontSize: number;
}

export interface SheetSnapGeometry {
  placement: SheetPlacement;
  axis: "x" | "y";
  viewport: number;
  detents: number[];
}

export interface SheetSnapSettleInput {
  detents: number[];
  current: number;
  /** Positive grows the sheet away from its edge, in px/ms. */
  growVelocity: number;
  viewport: number;
  isDismissable: boolean;
}

export interface SheetSnapSettleResult {
  dismiss: boolean;
  size: number;
  expanded: boolean;
  fade: number;
}

export function sheetSnapAxis(placement: SheetPlacement): "x" | "y" {
  return placement === "left" || placement === "right" ? "x" : "y";
}

/** Pointer movement that reveals more of the sheet. Bottom and right grow when the pointer moves up or left. */
export function sheetGrowSign(placement: SheetPlacement): 1 | -1 {
  return placement === "bottom" || placement === "right" ? -1 : 1;
}

export function readSheetSnapMetrics(): SheetSnapMetrics {
  const rootFontSize =
    typeof document === "undefined"
      ? 16
      : Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  return {
    width: typeof window === "undefined" ? 0 : window.innerWidth,
    height: typeof window === "undefined" ? 0 : window.innerHeight,
    rootFontSize,
  };
}

export function sheetSnapViewport(
  placement: SheetPlacement,
  isDetached: boolean,
  metrics: SheetSnapMetrics,
): number {
  const full = sheetSnapAxis(placement) === "x" ? metrics.width : metrics.height;
  const inset = isDetached ? metrics.rootFontSize : 0;
  return Math.max(0, full - inset);
}

export function resolveSnapLength(
  point: SheetSnapPoint,
  viewport: number,
  rootFontSize: number,
): number | null {
  if (typeof point === "number") return Number.isFinite(point) ? point : null;
  const value = point.trim();
  const amount = Number.parseFloat(value);
  if (!Number.isFinite(amount)) return null;
  if (value.endsWith("%")) return (amount / 100) * viewport;
  if (value.endsWith("rem")) return amount * rootFontSize;
  if (value.endsWith("px")) return amount;
  return null;
}

/** Partial detents in ascending pixels. Full height stays implicit, matching a dropped trailing sentinel. */
export function sheetSnapDetents(
  points: readonly SheetSnapPoint[],
  viewport: number,
  rootFontSize: number,
): number[] {
  const sizes: number[] = [];
  for (const point of points) {
    const size = resolveSnapLength(point, viewport, rootFontSize);
    if (size == null || size <= 0) continue;
    if (viewport > 0 && size >= viewport - 0.5) continue;
    sizes.push(size);
  }
  sizes.sort((left, right) => left - right);
  return sizes.filter((size, index) => index === 0 || size - sizes[index - 1] > 0.5);
}

export function sheetSnapGeometry(
  placement: SheetPlacement,
  isDetached: boolean,
  points: readonly SheetSnapPoint[] | undefined,
): SheetSnapGeometry {
  const metrics = readSheetSnapMetrics();
  const viewport = sheetSnapViewport(placement, isDetached, metrics);
  return {
    placement,
    axis: sheetSnapAxis(placement),
    viewport,
    detents: points?.length ? sheetSnapDetents(points, viewport, metrics.rootFontSize) : [],
  };
}

export function clampSheetSize(size: number, viewport: number): number {
  const nonNegative = Math.max(0, size);
  return viewport > 0 ? Math.min(viewport, nonNegative) : nonNegative;
}

export function snapSizeToCss(size: number): string {
  const rounded = Math.round(size * 100) / 100;
  return `${rounded}px`;
}

/** Backdrop stays clear through the partial detents and fades in only past the last one. */
export function sheetBackdropFade(size: number, detents: readonly number[], viewport: number): number {
  const last = detents[detents.length - 1];
  if (last == null) return 0;
  if (viewport <= last) return size >= viewport - 0.5 ? 1 : 0;
  if (size <= last) return 0;
  return Math.min(1, Math.max(0, (size - last) / (viewport - last)));
}

function nearestTarget(targets: readonly number[], current: number): number {
  return targets.reduce((best, target) =>
    Math.abs(target - current) < Math.abs(best - current) ? target : best,
  );
}

export function settleSheetSnap(input: SheetSnapSettleInput): SheetSnapSettleResult {
  const current = clampSheetSize(input.current, input.viewport);
  const targets = [...input.detents];
  if (input.viewport > 0) targets.push(input.viewport);
  if (input.isDismissable) targets.unshift(0);

  let chosen = nearestTarget(targets, current);
  if (input.growVelocity > SHEET_SNAP_VELOCITY) {
    const higher = targets.filter((target) => target > current + 0.5);
    if (higher.length > 0) chosen = Math.min(...higher);
  } else if (input.growVelocity < -SHEET_SNAP_VELOCITY) {
    const lower = targets.filter((target) => target < current - 0.5);
    if (lower.length > 0) chosen = Math.max(...lower);
  }

  if (chosen <= 0.5) {
    return {
      dismiss: input.isDismissable,
      size: input.detents[0] ?? 0,
      expanded: false,
      fade: 0,
    };
  }

  const expanded = input.viewport > 0 && chosen >= input.viewport - 0.5;
  const size = expanded ? input.viewport : chosen;
  return {
    dismiss: false,
    size,
    expanded,
    fade: sheetBackdropFade(size, input.detents, input.viewport),
  };
}

/**
 * React Aria keeps the body from scrolling until the sheet is fully expanded.
 * After that, `overscroll-behavior: auto` chains a swipe to the sheet only when
 * the body is already at that scroll edge. Horizontal sheets scroll on Y, so a
 * horizontal swipe is never consumed by the body.
 */
export function sheetBodyConsumesSwipe(input: {
  axis: "x" | "y";
  expanded: boolean;
  /** True when the pointer is revealing more of the sheet. */
  grows: boolean;
  scrollTop: number;
  scrollHeight: number;
  clientSize: number;
}): boolean {
  if (input.axis !== "y" || !input.expanded) return false;
  if (input.scrollHeight - input.clientSize <= 1) return false;
  if (input.grows) return input.scrollTop + input.clientSize < input.scrollHeight - 1;
  return input.scrollTop > 1;
}

export function prefersReducedSheetMotion(): boolean {
  return (
    typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
