import { computed, toValue, type ComputedRef } from "vue";
import { toHeroDataAttrs } from "../attributes";
import type { HeroDataAttrs, UsePresenceStateOptions } from "../types";

export type PresencePhase = "idle" | "entering" | "exiting";

/**
 * Entering / exiting flags for later overlay animation (Popover, Modal, etc.).
 * This MVP exposes the helper so future components can emit
 * data-entering / data-exiting without inventing a second convention.
 */
export function usePresenceState(options: UsePresenceStateOptions = {}): {
  present: ComputedRef<boolean>;
  presenceAttrs: (phase?: PresencePhase) => HeroDataAttrs;
} {
  const present = computed(() => Boolean(toValue(options.present)));

  function presenceAttrs(phase: PresencePhase = "idle"): HeroDataAttrs {
    return toHeroDataAttrs({
      entering: phase === "entering",
      exiting: phase === "exiting",
    });
  }

  return { present, presenceAttrs };
}
