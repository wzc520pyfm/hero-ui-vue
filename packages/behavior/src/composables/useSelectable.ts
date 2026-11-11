import { computed, toValue, type ComputedRef } from "vue";
import { toHeroDataAttrs } from "../attributes";
import type { HeroDataAttrs, UseSelectableOptions } from "../types";

/** Helper for later collection/toggle components. Not used by this MVP's four components. */
export function useSelectable(options: UseSelectableOptions = {}): {
  isSelected: ComputedRef<boolean>;
  selectedAttrs: ComputedRef<HeroDataAttrs>;
} {
  const isSelected = computed(() => Boolean(toValue(options.isSelected)));
  const selectedAttrs = computed(() => toHeroDataAttrs({ selected: isSelected.value }));
  return { isSelected, selectedAttrs };
}
