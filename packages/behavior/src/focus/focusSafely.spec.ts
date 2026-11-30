import { afterEach, describe, expect, it, vi } from "vitest";
import { focusSafely } from "./focusSafely";
import {
  getInteractionModality,
  hasSetupGlobalListeners,
  setInteractionModality,
} from "../composables/useFocusVisible";

/**
 * A focus event happy-dom will not mark trusted. Official modality tracking
 * ignores untrusted focus and only treats a trusted focus with no preceding
 * key or pointer (screen reader) as virtual.
 */
function trustedFocus(element: HTMLElement) {
  const event = new FocusEvent("focus", { bubbles: true });
  Object.defineProperty(event, "isTrusted", { value: true });
  element.dispatchEvent(event);
}

function appendButton(text = "Button") {
  const button = document.createElement("button");
  button.textContent = text;
  document.body.appendChild(button);
  return button;
}

describe("focusSafely", () => {
  afterEach(() => {
    vi.useRealTimers();
    document.body.replaceChildren();
    setInteractionModality("keyboard");
  });

  it("starts with no modality, so focus is not on the virtual path", () => {
    expect(getInteractionModality()).toBeNull();
  });

  it("does nothing when the element is not connected", () => {
    setInteractionModality("keyboard");
    const button = document.createElement("button");
    const focus = vi.spyOn(button, "focus");

    focusSafely(button);

    expect(focus).not.toHaveBeenCalled();
    expect(document.activeElement).not.toBe(button);
  });

  it("focuses a connected element immediately with preventScroll when modality is not virtual", () => {
    setInteractionModality("keyboard");
    const button = appendButton();
    const focus = vi.spyOn(button, "focus");

    focusSafely(button);

    expect(focus).toHaveBeenCalledTimes(1);
    expect(focus).toHaveBeenCalledWith({ preventScroll: true });
    expect(document.activeElement).toBe(button);
  });

  it("focuses immediately for pointer modality as well", () => {
    setInteractionModality("pointer");
    const button = appendButton();
    const focus = vi.spyOn(button, "focus");

    focusSafely(button);

    expect(focus).toHaveBeenCalledWith({ preventScroll: true });
    expect(document.activeElement).toBe(button);
  });

  it("waits for in-flight transitions, then focuses with preventScroll when focus is still on the previous element", () => {
    setInteractionModality("virtual");
    vi.useFakeTimers();
    const previous = appendButton("previous");
    const target = appendButton("target");
    previous.focus();
    const focus = vi.spyOn(target, "focus");

    focusSafely(target);

    expect(focus).not.toHaveBeenCalled();
    vi.runAllTimers();

    expect(focus).toHaveBeenCalledTimes(1);
    expect(focus).toHaveBeenCalledWith({ preventScroll: true });
    expect(document.activeElement).toBe(target);
  });

  it("focuses after the virtual delay when focus was lost to the document body", () => {
    setInteractionModality("virtual");
    vi.useFakeTimers();
    const previous = appendButton("previous");
    const target = appendButton("target");
    previous.focus();
    const focus = vi.spyOn(target, "focus");

    focusSafely(target);
    previous.blur();
    expect(document.activeElement).toBe(document.body);

    vi.runAllTimers();

    expect(focus).toHaveBeenCalledWith({ preventScroll: true });
    expect(document.activeElement).toBe(target);
  });

  it("does not focus on the virtual path when focus has moved to another element", () => {
    setInteractionModality("virtual");
    vi.useFakeTimers();
    const previous = appendButton("previous");
    const target = appendButton("target");
    const other = appendButton("other");
    previous.focus();
    const focus = vi.spyOn(target, "focus");

    focusSafely(target);
    other.focus();
    vi.runAllTimers();

    expect(focus).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(other);
  });

  it("does not focus on the virtual path when the element disconnects before the delay", () => {
    setInteractionModality("virtual");
    vi.useFakeTimers();
    const target = appendButton("target");
    const focus = vi.spyOn(target, "focus");

    focusSafely(target);
    target.remove();
    vi.runAllTimers();

    expect(focus).not.toHaveBeenCalled();
  });

  it("waits until an in-flight CSS transition ends before the virtual focus", () => {
    setInteractionModality("virtual");
    vi.useFakeTimers();
    const target = appendButton("target");
    const focus = vi.spyOn(target, "focus");
    target.dispatchEvent(transition("transitionrun", "opacity"));

    focusSafely(target);
    vi.runAllTimers();
    expect(focus).not.toHaveBeenCalled();

    target.dispatchEvent(transition("transitionend", "opacity"));

    expect(focus).toHaveBeenCalledTimes(1);
    expect(focus).toHaveBeenCalledWith({ preventScroll: true });
  });

  it("returns to virtual after keyboard input when a virtual click occurs", () => {
    const button = appendButton();
    button.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
    expect(getInteractionModality()).toBe("keyboard");

    button.dispatchEvent(new MouseEvent("click", { bubbles: true, detail: 0 }));
    expect(getInteractionModality()).toBe("virtual");

    vi.useFakeTimers();
    const target = appendButton("target");
    const focus = vi.spyOn(target, "focus");
    focusSafely(target);
    expect(focus).not.toHaveBeenCalled();
    vi.runAllTimers();
    expect(focus).toHaveBeenCalledWith({ preventScroll: true });
  });

  it("returns to virtual after keyboard input when focus arrives with no preceding key or pointer", () => {
    const button = appendButton("current");
    button.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", bubbles: true }));
    trustedFocus(button);
    expect(getInteractionModality()).toBe("keyboard");

    const next = appendButton("screen reader");
    trustedFocus(next);

    expect(getInteractionModality()).toBe("virtual");
  });

  it("does not treat an untrusted focus event as virtual", () => {
    const button = appendButton();
    button.dispatchEvent(new KeyboardEvent("keydown", { key: "a", bubbles: true }));
    trustedFocus(button);
    expect(getInteractionModality()).toBe("keyboard");

    const next = appendButton("synthetic");
    next.dispatchEvent(new FocusEvent("focus", { bubbles: true }));

    expect(getInteractionModality()).toBe("keyboard");
  });

  it("does not treat programmatic focus() as a screen-reader focus", () => {
    const button = appendButton();
    button.dispatchEvent(new KeyboardEvent("keydown", { key: "a", bubbles: true }));
    trustedFocus(button);
    expect(getInteractionModality()).toBe("keyboard");

    // HTMLElement.focus is patched so programmatic focus sets the "event already
    // happened" flag. The original is kept for browser-restored focus, which
    // happy-dom cannot mark trusted, so the screen-reader case above uses an
    // explicitly trusted event instead of the saved function.
    const nativeFocus = hasSetupGlobalListeners.get(window)?.focus;
    expect(nativeFocus).toBeTypeOf("function");
    expect(nativeFocus).not.toBe(HTMLElement.prototype.focus);

    const next = appendButton("programmatic");
    next.focus();
    expect(getInteractionModality()).toBe("keyboard");
  });
});

function transition(type: string, propertyName: string) {
  const event = new Event(type, { bubbles: true });
  Object.defineProperty(event, "propertyName", { value: propertyName });
  return event;
}
