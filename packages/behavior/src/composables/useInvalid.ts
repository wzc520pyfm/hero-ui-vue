import { computed, toValue, type ComputedRef } from "vue";
import { toHeroDataAttrs } from "../attributes";
import type { HeroDataAttrs, UseInvalidOptions } from "../types";

/** Helper for later form controls. */
export function useInvalid(options: UseInvalidOptions = {}): {
  isInvalid: ComputedRef<boolean>;
  invalidAttrs: ComputedRef<HeroDataAttrs>;
} {
  const isInvalid = computed(() => Boolean(toValue(options.isInvalid)));
  const invalidAttrs = computed(() => toHeroDataAttrs({ invalid: isInvalid.value }));
  return { isInvalid, invalidAttrs };
}
