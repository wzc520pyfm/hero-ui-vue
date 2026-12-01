import { onMounted, ref, toValue, type Ref } from "vue";
import type { UseFocusVisibleOptions } from "../types";

/**
 * Input modality shared by focus rings and `focusSafely`.
 *
 * Official `getInteractionModality()` starts unset (`null`) and can return
 * `'virtual'` again after keyboard or pointer input: a trusted focus with no
 * preceding key/pointer (screen reader), or a virtual click. Programmatic
 * `HTMLElement.focus` is patched so it counts as a preceding event and does
 * not look like that screen-reader focus.
 */
export type InteractionModality = "keyboard" | "pointer" | "virtual";

let currentModality: InteractionModality | null = null;
let hasEventBeforeFocus = false;
let hasBlurredWindowRecently = false;

interface NativeFocus {
  (this: HTMLElement, options?: FocusOptions): void;
}

export const hasSetupGlobalListeners = new Map<Window, { focus: NativeFocus }>();

export function getInteractionModality(): InteractionModality | null {
  return currentModality;
}

export function setInteractionModality(modality: InteractionModality): void {
  currentModality = modality;
}

function isMac() {
  return typeof navigator !== "undefined" && /^Mac/i.test(navigator.platform);
}

function isAndroid() {
  return typeof navigator !== "undefined" && /Android/i.test(navigator.userAgent);
}

/** Unmodified keys that should reveal keyboard focus. Alt is included on macOS. */
function isValidKey(event: KeyboardEvent) {
  return !(
    event.metaKey ||
    (!isMac() && event.altKey) ||
    event.ctrlKey ||
    event.key === "Control" ||
    event.key === "Shift" ||
    event.key === "Meta"
  );
}

/**
 * Keyboards, assistive tech, and `element.click()` synthesize a click whose
 * `detail` is 0. Android TalkBack is the exception and is detected separately.
 */
function isVirtualClick(event: MouseEvent): boolean {
  const pointer = event as PointerEvent;
  if (pointer.pointerType === "" && event.isTrusted) return true;
  if (isAndroid() && pointer.pointerType) {
    return event.type === "click" && event.buttons === 1;
  }
  return event.detail === 0 && !pointer.pointerType;
}

function handleKeyboardEvent(event: KeyboardEvent) {
  hasEventBeforeFocus = true;
  if (isValidKey(event)) currentModality = "keyboard";
}

function handlePointerEvent(event: PointerEvent | MouseEvent) {
  currentModality = "pointer";
  if (event.type === "pointerdown" || event.type === "mousedown") {
    hasEventBeforeFocus = true;
  }
}

function handleClickEvent(event: MouseEvent) {
  if (!isVirtualClick(event)) return;
  hasEventBeforeFocus = true;
  currentModality = "virtual";
}

function handleFocusEvent(event: FocusEvent) {
  const target = event.target;
  // Restoring the window focuses the window itself. That is not a virtual
  // cursor move, and the follow-up element focus must not become one either.
  if (target === window) {
    hasBlurredWindowRecently = true;
    return;
  }
  if (target === document || !event.isTrusted) return;

  if (!hasEventBeforeFocus && !hasBlurredWindowRecently) {
    currentModality = "virtual";
  }
  hasEventBeforeFocus = false;
  hasBlurredWindowRecently = false;
}

function handleWindowBlur() {
  hasEventBeforeFocus = false;
  hasBlurredWindowRecently = true;
}

/** Owner document of an `invalid` event target on the default window. */
function eventOwnerDocument(target: EventTarget | null): Document {
  if (typeof window !== "undefined" && target === window) return window.document;
  if (target instanceof Document) return target;
  if (target instanceof Node && target.ownerDocument) return target.ownerDocument;
  return document;
}

function handleInvalidEvent(event: Event) {
  const startingActiveElement = eventOwnerDocument(event.target).activeElement;
  queueMicrotask(() => {
    // A forms library may move focus to the first invalid field after the
    // form becomes invalid. Keyboard modality makes the focus ring visible.
    if (eventOwnerDocument(event.target).activeElement !== startingActiveElement) {
      setInteractionModality("keyboard");
    }
  });
}

function setupGlobalFocusEvents() {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (hasSetupGlobalListeners.has(window)) return;

  const prototype = window.HTMLElement.prototype;
  const focus = prototype.focus;
  // defineProperty, not assignment: `focus` may be a getter-only accessor.
  Reflect.defineProperty(prototype, "focus", {
    configurable: true,
    writable: true,
    value(this: HTMLElement, options?: FocusOptions) {
      hasEventBeforeFocus = true;
      focus.call(this, options);
    },
  });

  // Keyboard, pointer, click, and invalid belong to the owner document.
  // `invalid` does not bubble, so the document listener is capture-phase.
  // Focus and blur stay on the window so they run before document listeners.
  document.addEventListener("keydown", handleKeyboardEvent, true);
  document.addEventListener("keyup", handleKeyboardEvent, true);
  document.addEventListener("click", handleClickEvent, true);
  document.addEventListener("invalid", handleInvalidEvent, true);

  window.addEventListener("focus", handleFocusEvent, true);
  window.addEventListener("blur", handleWindowBlur, false);

  if (typeof PointerEvent !== "undefined") {
    document.addEventListener("pointerdown", handlePointerEvent, true);
    document.addEventListener("pointermove", handlePointerEvent, true);
    document.addEventListener("pointerup", handlePointerEvent, true);
  } else if (typeof process !== "undefined" && process.env.NODE_ENV === "test") {
    document.addEventListener("mousedown", handlePointerEvent, true);
    document.addEventListener("mousemove", handlePointerEvent, true);
    document.addEventListener("mouseup", handlePointerEvent, true);
  }

  window.addEventListener(
    "beforeunload",
    () => {
      tearDownWindowFocusTracking();
    },
    { once: true },
  );

  hasSetupGlobalListeners.set(window, { focus });
}

function tearDownWindowFocusTracking() {
  const saved = hasSetupGlobalListeners.get(window);
  if (!saved) return;

  Reflect.defineProperty(window.HTMLElement.prototype, "focus", {
    configurable: true,
    writable: true,
    value: saved.focus,
  });

  document.removeEventListener("keydown", handleKeyboardEvent, true);
  document.removeEventListener("keyup", handleKeyboardEvent, true);
  document.removeEventListener("click", handleClickEvent, true);
  document.removeEventListener("invalid", handleInvalidEvent, true);

  window.removeEventListener("focus", handleFocusEvent, true);
  window.removeEventListener("blur", handleWindowBlur, false);

  if (typeof PointerEvent !== "undefined") {
    document.removeEventListener("pointerdown", handlePointerEvent, true);
    document.removeEventListener("pointermove", handlePointerEvent, true);
    document.removeEventListener("pointerup", handlePointerEvent, true);
  } else if (typeof process !== "undefined" && process.env.NODE_ENV === "test") {
    document.removeEventListener("mousedown", handlePointerEvent, true);
    document.removeEventListener("mousemove", handlePointerEvent, true);
    document.removeEventListener("mouseup", handlePointerEvent, true);
  }

  hasSetupGlobalListeners.delete(window);
}

if (typeof document !== "undefined") {
  setupGlobalFocusEvents();
}

export function useFocusVisible(options: UseFocusVisibleOptions = {}): {
  isFocused: Ref<boolean>;
  isFocusVisible: Ref<boolean>;
  focusProps: {
    onFocus: (event: FocusEvent) => void;
    onBlur: (event: FocusEvent) => void;
  };
} {
  const isFocused = ref(false);
  const isFocusVisible = ref(false);

  onMounted(() => {
    setupGlobalFocusEvents();
  });

  function onFocus() {
    if (toValue(options.isDisabled)) return;
    isFocused.value = true;
    // Pointer is the only modality that hides the focus ring. `null` (no
    // input yet) and `virtual` still show it, matching the previous default.
    isFocusVisible.value = getInteractionModality() !== "pointer";
  }

  function onBlur() {
    isFocused.value = false;
    isFocusVisible.value = false;
  }

  return {
    isFocused,
    isFocusVisible,
    focusProps: {
      onFocus,
      onBlur,
    },
  };
}
