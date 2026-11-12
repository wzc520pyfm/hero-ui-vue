import type { HeroDataAttrs, InteractionState } from "./types";

/** Build Hero UI data-* attributes, emitting a key only when the state is active. */
export function toHeroDataAttrs(state: InteractionState): HeroDataAttrs {
  const attrs: HeroDataAttrs = {};

  if (state.slot) attrs["data-slot"] = state.slot;
  if (state.pressed) attrs["data-pressed"] = "true";
  if (state.hovered) attrs["data-hovered"] = "true";
  if (state.focused) attrs["data-focused"] = "true";
  if (state.focusVisible) attrs["data-focus-visible"] = "true";
  if (state.focusWithin) attrs["data-focus-within"] = "true";
  if (state.disabled) attrs["data-disabled"] = "true";
  if (state.pending) attrs["data-pending"] = "true";
  if (state.selected) attrs["data-selected"] = "true";
  if (state.entering) attrs["data-entering"] = "true";
  if (state.exiting) attrs["data-exiting"] = "true";
  if (state.invalid) attrs["data-invalid"] = "true";
  if (state.open) attrs["data-open"] = "true";
  if (state.expanded) attrs["data-expanded"] = "true";
  if (state.placement) attrs["data-placement"] = state.placement;

  return attrs;
}
