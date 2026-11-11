import { computed, toValue, type ComputedRef } from "vue";
import { toHeroDataAttrs } from "../attributes";
import type { HeroDataAttrs, UsePlacementOptions } from "../types";

/** Helper for later overlays (Popover / Tooltip / Select). */
export function usePlacement(options: UsePlacementOptions = {}): {
  placement: ComputedRef<string | undefined>;
  placementAttrs: ComputedRef<HeroDataAttrs>;
} {
  const placement = computed(() => toValue(options.placement) ?? undefined);
  const placementAttrs = computed(() => toHeroDataAttrs({ placement: placement.value }));
  return { placement, placementAttrs };
}
