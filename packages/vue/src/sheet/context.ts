import { inject, type ComputedRef, type InjectionKey, type Ref } from "vue";
import type { sheetVariants } from "@heroui/styles";

export type SheetPlacement = "top" | "bottom" | "left" | "right";
export type SheetBackdropVariant = "opaque" | "blur" | "transparent";
export type SheetSnapPoint = number | string;

export type SheetStyleContext = {
  slots: ComputedRef<ReturnType<typeof sheetVariants>>;
  placement: Ref<SheetPlacement>;
  variant: Ref<SheetBackdropVariant>;
  isDismissable: Ref<boolean>;
  isDetached: Ref<boolean>;
  isNested: Ref<boolean>;
  hasDescendants: Ref<boolean>;
  snapPoints: Ref<SheetSnapPoint[] | undefined>;
  /** Visible snap size in px. Null uses the first detent. */
  snapSize: Ref<number | null>;
  snapExpanded: Ref<boolean>;
  snapDragging: Ref<boolean>;
  /** 0 through the partial detents, then up to 1 at the implicit full sheet. */
  snapFade: Ref<number>;
  headingId: string;
  registerDescendant: (open: boolean) => void;
};

export const sheetContextKey = Symbol("hero-ui-vue-sheet") as InjectionKey<SheetStyleContext>;

export function useSheetContext(): SheetStyleContext | null {
  return inject(sheetContextKey, null);
}

export function requireSheetContext(): SheetStyleContext {
  const ctx = useSheetContext();
  if (!ctx) throw new Error("Sheet.NestedRoot must be placed in another Sheet");
  return ctx;
}

export function normalizeSnapPoints(
  snapPoints?: Array<number | string>,
): SheetSnapPoint[] | undefined {
  if (!snapPoints?.length) return undefined;
  const points = snapPoints.filter((point, index) => {
    const isLast = index === snapPoints.length - 1;
    if (!isLast) return true;
    return point !== 1 && point !== "1" && point !== "100%";
  });
  return points.length > 0 ? points : undefined;
}

export function snapToCss(point: SheetSnapPoint): string {
  return typeof point === "number" ? `${point}px` : point;
}
