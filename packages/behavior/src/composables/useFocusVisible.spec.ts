import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h } from "vue";
import { mount } from "@vue/test-utils";
import {
  getInteractionModality,
  hasSetupGlobalListeners,
  setInteractionModality,
  useFocusVisible,
} from "./useFocusVisible";

/**
 * A focus event happy-dom will not mark trusted. Modality tracking ignores
 * untrusted focus and only treats a trusted focus with no preceding key,
 * pointer, or window restoration as virtual.
 */
function trustedFocus(element: HTMLElement) {
  const event = new FocusEvent("focus", { bubbles: true });
  Object.defineProperty(event, "isTrusted", { value: true });
  element.dispatchEvent(event);
}

function append<K extends "button" | "input">(tag: K) {
  const element = document.createElement(tag);
  document.body.append(element);
  return element;
}

/** Clear the window-blur and preceding-event flags without changing modality. */
function settleFocusState() {
  window.dispatchEvent(new FocusEvent("blur"));
  const sink = append("button");
  trustedFocus(sink);
  sink.remove();
}

function mountTracker() {
  return mount(
    defineComponent({
      setup() {
        useFocusVisible();
        return () => h("span");
      },
    }),
  );
}

function pointerEventName(type: "down" | "move" | "up"): string {
  if (typeof PointerEvent !== "undefined") return `pointer${type}`;
  const mouse = { down: "mousedown", move: "mousemove", up: "mouseup" } as const;
  return mouse[type];
}

function dispatchPointer(target: EventTarget, type: "down" | "move" | "up") {
  const name = pointerEventName(type);
  const EventCtor = typeof PointerEvent !== "undefined" ? PointerEvent : MouseEvent;
  target.dispatchEvent(new EventCtor(name, { bubbles: true }));
}

describe("useFocusVisible global listeners", () => {
  beforeEach(() => {
    settleFocusState();
  });

  afterEach(() => {
    document.body.replaceChildren();
    vi.restoreAllMocks();
    if (!hasSetupGlobalListeners.has(window)) {
      mountTracker().unmount();
    }
    setInteractionModality("keyboard");
  });

  it("hears keyboard, pointer, and click events on the document, not on the window", () => {
    const button = append("button");
    setInteractionModality("pointer");

    window.dispatchEvent(new KeyboardEvent("keydown", { key: "a", bubbles: true }));
    window.dispatchEvent(new KeyboardEvent("keyup", { key: "a", bubbles: true }));
    expect(getInteractionModality()).toBe("pointer");

    button.dispatchEvent(new KeyboardEvent("keyup", { key: "a", bubbles: true }));
    expect(getInteractionModality()).toBe("keyboard");

    setInteractionModality("pointer");
    button.dispatchEvent(new KeyboardEvent("keydown", { key: "a", bubbles: true }));
    expect(getInteractionModality()).toBe("keyboard");

    setInteractionModality("keyboard");
    dispatchPointer(window, "down");
    dispatchPointer(window, "move");
    dispatchPointer(window, "up");
    expect(getInteractionModality()).toBe("keyboard");

    dispatchPointer(button, "move");
    expect(getInteractionModality()).toBe("pointer");
    setInteractionModality("keyboard");
    dispatchPointer(button, "down");
    expect(getInteractionModality()).toBe("pointer");

    setInteractionModality("keyboard");
    window.dispatchEvent(new MouseEvent("click", { bubbles: true, detail: 0 }));
    expect(getInteractionModality()).toBe("keyboard");
    button.dispatchEvent(new MouseEvent("click", { bubbles: true, detail: 0 }));
    expect(getInteractionModality()).toBe("virtual");
  });

  it("keeps blur tracking on the window and still sees element focus", () => {
    const button = append("button");
    setInteractionModality("pointer");

    // Bubble-phase window blur is the restoration guard. An element blur does
    // not bubble, so it must not count as leaving the window.
    button.dispatchEvent(new FocusEvent("blur"));
    trustedFocus(button);
    expect(getInteractionModality()).toBe("virtual");

    setInteractionModality("pointer");
    settleFocusState();
    window.dispatchEvent(new FocusEvent("blur"));
    trustedFocus(button);
    expect(getInteractionModality()).toBe("pointer");
  });

  it("sets keyboard modality in a microtask when invalid moves focus", async () => {
    setInteractionModality("pointer");
    let focusVisible!: ReturnType<typeof useFocusVisible>;
    const wrapper = mount(
      defineComponent({
        setup() {
          focusVisible = useFocusVisible();
          return () => h("button");
        },
      }),
    );
    const current = append("button");
    const invalid = append("input");
    current.focus();

    invalid.addEventListener("invalid", () => {
      invalid.focus();
    });
    invalid.dispatchEvent(new Event("invalid", { cancelable: true }));

    expect(getInteractionModality()).toBe("pointer");
    focusVisible.focusProps.onFocus(new FocusEvent("focus"));
    expect(focusVisible.isFocusVisible.value).toBe(false);

    await Promise.resolve();

    expect(document.activeElement).toBe(invalid);
    expect(getInteractionModality()).toBe("keyboard");
    focusVisible.focusProps.onBlur(new FocusEvent("blur"));
    focusVisible.focusProps.onFocus(new FocusEvent("focus"));
    expect(focusVisible.isFocused.value).toBe(true);
    expect(focusVisible.isFocusVisible.value).toBe(true);
    wrapper.unmount();
  });

  it("keeps modality when invalid does not move focus", async () => {
    setInteractionModality("pointer");
    const invalid = append("input");
    invalid.focus();

    invalid.dispatchEvent(new Event("invalid", { cancelable: true }));
    await Promise.resolve();

    expect(document.activeElement).toBe(invalid);
    expect(getInteractionModality()).toBe("pointer");
  });

  it("ignores an invalid event dispatched on the window", async () => {
    setInteractionModality("pointer");
    const current = append("button");
    const next = append("input");
    current.focus();
    const moveFocus = () => {
      next.focus();
    };
    window.addEventListener("invalid", moveFocus);
    window.dispatchEvent(new Event("invalid", { cancelable: true }));
    window.removeEventListener("invalid", moveFocus);

    await Promise.resolve();

    expect(document.activeElement).toBe(next);
    expect(getInteractionModality()).toBe("pointer");
  });

  it("tears tracking down on beforeunload and restores native focus", async () => {
    const nativeFocus = hasSetupGlobalListeners.get(window)?.focus;
    expect(nativeFocus).toEqual(expect.any(Function));
    expect(HTMLElement.prototype.focus).not.toBe(nativeFocus);

    setInteractionModality("pointer");
    const patched = append("button");
    patched.focus();
    trustedFocus(patched);
    expect(getInteractionModality()).toBe("pointer");

    const documentRemove = vi.spyOn(document, "removeEventListener");
    const windowRemove = vi.spyOn(window, "removeEventListener");
    window.dispatchEvent(new Event("beforeunload"));

    expect(hasSetupGlobalListeners.has(window)).toBe(false);
    expect(HTMLElement.prototype.focus).toBe(nativeFocus);
    for (const type of [
      "keydown",
      "keyup",
      "click",
      "invalid",
      pointerEventName("down"),
      pointerEventName("move"),
      pointerEventName("up"),
    ]) {
      expect(documentRemove).toHaveBeenCalledWith(type, expect.any(Function), true);
    }
    expect(windowRemove).toHaveBeenCalledWith("focus", expect.any(Function), true);
    expect(windowRemove).toHaveBeenCalledWith("blur", expect.any(Function), false);
    const removedFromWindow = windowRemove.mock.calls.map((call) => call[0]);
    expect(removedFromWindow).not.toContain("keydown");
    expect(removedFromWindow).not.toContain("click");
    expect(removedFromWindow).not.toContain("invalid");
    expect(removedFromWindow).not.toContain(pointerEventName("down"));

    setInteractionModality("pointer");
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "a", bubbles: true }));
    const invalid = append("input");
    invalid.addEventListener("invalid", () => {
      invalid.focus();
    });
    const current = append("button");
    current.focus();
    invalid.dispatchEvent(new Event("invalid", { cancelable: true }));
    await Promise.resolve();
    expect(getInteractionModality()).toBe("pointer");

    const restored = append("button");
    restored.focus();
    mountTracker().unmount();
    trustedFocus(restored);
    expect(getInteractionModality()).toBe("virtual");
  });

  it("attaches document and window listeners again after teardown", () => {
    window.dispatchEvent(new Event("beforeunload"));
    expect(hasSetupGlobalListeners.has(window)).toBe(false);

    const documentAdd = vi.spyOn(document, "addEventListener");
    const windowAdd = vi.spyOn(window, "addEventListener");
    mountTracker().unmount();

    expect(documentAdd.mock.calls.map((call) => [call[0], call[2]])).toEqual([
      ["keydown", true],
      ["keyup", true],
      ["click", true],
      ["invalid", true],
      [pointerEventName("down"), true],
      [pointerEventName("move"), true],
      [pointerEventName("up"), true],
    ]);
    expect(windowAdd.mock.calls.map((call) => [call[0], call[2]])).toEqual([
      ["focus", true],
      ["blur", false],
      ["beforeunload", { once: true }],
    ]);

    setInteractionModality("pointer");
    append("button").dispatchEvent(new KeyboardEvent("keydown", { key: "a", bubbles: true }));
    expect(getInteractionModality()).toBe("keyboard");

    window.dispatchEvent(new Event("beforeunload"));
    expect(hasSetupGlobalListeners.has(window)).toBe(false);
    setInteractionModality("pointer");
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "a", bubbles: true }));
    expect(getInteractionModality()).toBe("pointer");
  });
});
