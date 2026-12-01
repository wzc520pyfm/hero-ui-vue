import { flushPromises, mount } from "@vue/test-utils";
import { defineComponent, h, nextTick } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ColorPicker } from "./index";

/**
 * Official ColorPicker popover is a RAC Popover. Escape only calls onClose.
 * FocusScope restores the trigger from the unmount cleanup, on the next frame,
 * and only when focus has fallen through to the document body.
 */

function pointerClick(el: Element) {
  el.dispatchEvent(
    new PointerEvent("pointerdown", {
      bubbles: true,
      button: 0,
      pointerId: 1,
      pointerType: "mouse",
      clientX: 8,
      clientY: 8,
    }),
  );
  el.dispatchEvent(
    new PointerEvent("pointerup", {
      bubbles: true,
      button: 0,
      pointerId: 1,
      pointerType: "mouse",
      clientX: 8,
      clientY: 8,
    }),
  );
}

function keydown(target: EventTarget, key: string) {
  target.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
}

async function nextFrame() {
  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("requestAnimationFrame did not run")), 1000);
    requestAnimationFrame(() => {
      clearTimeout(timer);
      resolve();
    });
  });
}

async function settleOpen() {
  await nextTick();
  await flushPromises();
  await nextFrame();
  await nextFrame();
}

function finishExit() {
  const popover = document.querySelector("[data-slot='color-picker-popover']");
  expect(popover).not.toBeNull();
  popover!.dispatchEvent(new Event("animationend"));
}

function colorPickerHarness() {
  return defineComponent({
    setup() {
      return () =>
        h(ColorPicker, () => [
          h(ColorPicker.Trigger, () => "Color"),
          h(ColorPicker.Popover, () => h("div", "Picker")),
        ]);
    },
  });
}

async function openColorPicker() {
  const wrapper = mount(colorPickerHarness(), { attachTo: document.body });
  const trigger = wrapper.get("[data-slot='color-picker-trigger']").element as HTMLButtonElement;
  pointerClick(trigger);
  await settleOpen();
  expect(document.querySelector("[data-slot='color-picker-popover']")).not.toBeNull();
  return { wrapper, trigger };
}

describe("ColorPicker close focus", () => {
  afterEach(() => {
    document.body.replaceChildren();
  });

  it("does not focus the trigger on Escape until the popover unmounts", async () => {
    const { wrapper, trigger } = await openColorPicker();
    const focus = vi.spyOn(trigger, "focus");

    keydown(document, "Escape");
    await nextTick();

    expect(document.querySelector("[data-slot='color-picker-popover']")).not.toBeNull();
    expect(focus).not.toHaveBeenCalled();

    finishExit();
    await nextTick();
    expect(focus).not.toHaveBeenCalled();

    await nextFrame();
    await nextTick();

    expect(document.querySelector("[data-slot='color-picker-popover']")).toBeNull();
    expect(document.activeElement).toBe(trigger);
    expect(trigger.getAttribute("data-focus-visible")).toBe("true");
    expect(focus.mock.calls).toEqual([[{ preventScroll: true }]]);
    wrapper.unmount();
  });

  it("restores the trigger after an outside click that leaves focus on body", async () => {
    const { wrapper, trigger } = await openColorPicker();
    const outside = document.createElement("div");
    document.body.append(outside);

    outside.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, button: 0 }));
    await nextTick();
    finishExit();
    await nextTick();
    await flushPromises();
    await nextFrame();
    await nextTick();

    expect(document.activeElement).toBe(trigger);
    expect(trigger.hasAttribute("data-focus-visible")).toBe(false);
    wrapper.unmount();
    outside.remove();
  });

  it("leaves focus on another control clicked outside the popover", async () => {
    const { wrapper, trigger } = await openColorPicker();
    const other = document.createElement("button");
    other.type = "button";
    other.textContent = "Other";
    document.body.append(other);
    other.focus();

    other.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, button: 0 }));
    await nextTick();
    finishExit();
    await nextTick();
    await flushPromises();
    await nextFrame();
    await nextTick();

    expect(document.activeElement).toBe(other);
    expect(document.activeElement).not.toBe(trigger);
    wrapper.unmount();
    other.remove();
  });

  it("does not steal focus on Escape when another control is focused before the restore frame", async () => {
    const { wrapper, trigger } = await openColorPicker();
    const other = document.createElement("button");
    other.type = "button";
    other.textContent = "Other";
    document.body.append(other);

    keydown(document, "Escape");
    await nextTick();
    finishExit();
    await nextTick();
    await flushPromises();
    other.focus();
    await nextFrame();
    await nextTick();

    expect(document.activeElement).toBe(other);
    expect(document.activeElement).not.toBe(trigger);
    wrapper.unmount();
    other.remove();
  });
});
