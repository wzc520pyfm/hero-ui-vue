import { onBeforeUnmount, ref, toValue, type Ref } from "vue";
import type { PointerType, PressEvent, UsePressOptions } from "../types";

function isDisabledLike(options: UsePressOptions): boolean {
  return Boolean(toValue(options.isDisabled) || toValue(options.isPending));
}

function pointerTypeOf(event: PointerEvent): PointerType {
  if (event.pointerType === "pen" || event.pointerType === "touch") {
    return event.pointerType;
  }
  return "mouse";
}

function makePressEvent(
  type: PressEvent["type"],
  pointerType: PointerType,
  event: Event,
  x = 0,
  y = 0,
): PressEvent {
  const key = event as KeyboardEvent;
  return {
    type,
    pointerType,
    target: event.target,
    shiftKey: "shiftKey" in event ? Boolean(key.shiftKey) : false,
    ctrlKey: "ctrlKey" in event ? Boolean(key.ctrlKey) : false,
    metaKey: "metaKey" in event ? Boolean(key.metaKey) : false,
    altKey: "altKey" in event ? Boolean(key.altKey) : false,
    x,
    y,
    originalEvent: event,
  };
}

function isActivationKey(event: KeyboardEvent, el: EventTarget | null): boolean {
  const key = event.key;
  if (key !== "Enter" && key !== " " && key !== "Spacebar") return false;
  const element = el instanceof HTMLElement ? el : null;
  if (!element) return true;
  const tag = element.tagName;
  const role = element.getAttribute("role");
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return false;
  if (tag === "A" && key !== "Enter") return false;
  if (tag === "BUTTON" || role === "button" || tag === "A") return true;
  return true;
}

/**
 * Press interactions for buttons (pointer + Space/Enter).
 * Emits Hero-style pressed state via the returned `isPressed` ref.
 */
export function usePress(options: UsePressOptions = {}): {
  isPressed: Ref<boolean>;
  pressProps: {
    onPointerdown: (event: PointerEvent) => void;
    onPointerup: (event: PointerEvent) => void;
    onPointercancel: (event: PointerEvent) => void;
    onLostpointercapture: (event: PointerEvent) => void;
    onKeydown: (event: KeyboardEvent) => void;
    onKeyup: (event: KeyboardEvent) => void;
    onBlur: (event: FocusEvent) => void;
    onClick: (event: MouseEvent) => void;
  };
} {
  const isPressed = ref(false);
  const activePointerId = ref<number | null>(null);
  const activeKey = ref<string | null>(null);
  let targetEl: HTMLElement | null = null;

  function cleanupCapture() {
    if (targetEl && activePointerId.value != null) {
      try {
        targetEl.releasePointerCapture(activePointerId.value);
      } catch {
        // already released
      }
    }
    targetEl = null;
    activePointerId.value = null;
  }

  function startPress(event: PressEvent) {
    if (isDisabledLike(options) || isPressed.value) return;
    isPressed.value = true;
    options.onPressStart?.(event);
  }

  function endPress(event: PressEvent, firePress: boolean) {
    const wasPressed = isPressed.value;
    isPressed.value = false;
    cleanupCapture();
    activeKey.value = null;
    if (!wasPressed) return;
    options.onPressEnd?.(event);
    if (firePress && !isDisabledLike(options)) {
      options.onPress?.(
        makePressEvent("press", event.pointerType, event.originalEvent, event.x, event.y),
      );
    }
  }

  function onPointerDown(event: PointerEvent) {
    if (event.button !== 0 || isDisabledLike(options)) return;
    const el = event.currentTarget as HTMLElement;
    targetEl = el;
    activePointerId.value = event.pointerId;
    try {
      el.setPointerCapture(event.pointerId);
    } catch {
      // jsdom / happy-dom may not implement capture
    }
    startPress(makePressEvent("pressstart", pointerTypeOf(event), event, event.clientX, event.clientY));
  }

  function onPointerUp(event: PointerEvent) {
    if (activePointerId.value != null && event.pointerId !== activePointerId.value) return;
    endPress(makePressEvent("pressend", pointerTypeOf(event), event, event.clientX, event.clientY), true);
  }

  function onPointerCancel(event: PointerEvent) {
    if (activePointerId.value != null && event.pointerId !== activePointerId.value) return;
    endPress(makePressEvent("pressend", pointerTypeOf(event), event, event.clientX, event.clientY), false);
  }

  function onKeyDown(event: KeyboardEvent) {
    if (isDisabledLike(options) || event.repeat) return;
    if (!isActivationKey(event, event.currentTarget)) return;
    if (event.key === " " || event.key === "Spacebar") event.preventDefault();
    activeKey.value = event.key;
    startPress(makePressEvent("pressstart", "keyboard", event));
  }

  function onKeyUp(event: KeyboardEvent) {
    if (activeKey.value == null || event.key !== activeKey.value) return;
    endPress(makePressEvent("pressend", "keyboard", event), true);
  }

  function onLostPointerCapture(event: PointerEvent) {
    if (activePointerId.value != null && event.pointerId !== activePointerId.value) return;
    if (!isPressed.value) return;
    endPress(makePressEvent("pressend", pointerTypeOf(event), event, event.clientX, event.clientY), false);
  }

  function onBlur(event: FocusEvent) {
    if (!isPressed.value) return;
    endPress(makePressEvent("pressend", activeKey.value ? "keyboard" : "mouse", event), false);
  }

  onBeforeUnmount(() => {
    isPressed.value = false;
    cleanupCapture();
  });

  function onClick(event: MouseEvent) {
    // Disabled hosts are not natively inert (span, router component, anchor
    // whose href was removed). Swallow the click so it cannot navigate.
    if (!isDisabledLike(options)) return;
    event.preventDefault();
    event.stopPropagation();
  }

  return {
    isPressed,
    pressProps: {
      onPointerdown: onPointerDown,
      onPointerup: onPointerUp,
      onPointercancel: onPointerCancel,
      onLostpointercapture: onLostPointerCapture,
      onKeydown: onKeyDown,
      onKeyup: onKeyUp,
      onBlur,
      onClick,
    },
  };
}
