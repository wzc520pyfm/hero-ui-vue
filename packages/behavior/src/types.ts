import type { MaybeRefOrGetter } from "vue";

/**
 * Hero UI CSS-recognized interaction / structure attributes.
 * Boolean flags are omitted when false, and set to the string "true" when on
 * (matching official selectors such as [data-pressed="true"]).
 */
export interface HeroDataAttrs {
  "data-slot"?: string;
  "data-pressed"?: "true";
  "data-hovered"?: "true";
  "data-focused"?: "true";
  "data-focus-visible"?: "true";
  "data-focus-within"?: "true";
  "data-disabled"?: "true";
  "data-pending"?: "true";
  "data-selected"?: "true";
  "data-entering"?: "true";
  "data-exiting"?: "true";
  "data-placement"?: string;
  "data-invalid"?: "true";
  "data-open"?: "true";
  "data-expanded"?: "true";
}

export interface InteractionState {
  slot?: string | null;
  pressed?: boolean;
  hovered?: boolean;
  focused?: boolean;
  focusVisible?: boolean;
  focusWithin?: boolean;
  disabled?: boolean;
  pending?: boolean;
  selected?: boolean;
  entering?: boolean;
  exiting?: boolean;
  invalid?: boolean;
  placement?: string | null;
  open?: boolean;
  expanded?: boolean;
}

export type PointerType = "mouse" | "pen" | "touch" | "keyboard";

export interface PressEvent {
  type: "pressstart" | "pressend" | "press";
  pointerType: PointerType;
  target: EventTarget | null;
  shiftKey: boolean;
  ctrlKey: boolean;
  metaKey: boolean;
  altKey: boolean;
  x: number;
  y: number;
  originalEvent: Event;
}

export interface UsePressOptions {
  isDisabled?: MaybeRefOrGetter<boolean | undefined>;
  isPending?: MaybeRefOrGetter<boolean | undefined>;
  onPress?: (event: PressEvent) => void;
  onPressStart?: (event: PressEvent) => void;
  onPressEnd?: (event: PressEvent) => void;
}

export interface UseHoverOptions {
  isDisabled?: MaybeRefOrGetter<boolean | undefined>;
}

export interface UseFocusVisibleOptions {
  isDisabled?: MaybeRefOrGetter<boolean | undefined>;
}

export interface UseSelectableOptions {
  isSelected?: MaybeRefOrGetter<boolean | undefined>;
}

export interface UsePresenceStateOptions {
  present?: MaybeRefOrGetter<boolean | undefined>;
}

export interface UseInvalidOptions {
  isInvalid?: MaybeRefOrGetter<boolean | undefined>;
}

export interface UsePlacementOptions {
  placement?: MaybeRefOrGetter<string | undefined | null>;
}

/**
 * Stable adapter contract. A future vue-aria adapter should keep the same
 * composable signatures and data-* mapping; only the host element + input
 * handling behind BehaviorElement / usePress may change.
 */
export interface BehaviorAdapter {
  readonly name: "reka" | "vue-aria";
}
