import { flushPromises, mount } from "@vue/test-utils";
import { defineComponent, h, nextTick } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ListBox } from "../list-box";
import { SearchField } from "../search-field";
import { Autocomplete } from "./index";

/**
 * Official Autocomplete popover is a RAC Popover. The search input lives inside
 * that popover and keeps virtual focus while it is open. Escape only calls
 * onClose. When the popover unmounts, the input is gone and FocusScope restores
 * the node focused when the scope mounted (the trigger, after a press).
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
  const popover = document.querySelector("[data-slot='autocomplete-popover']");
  expect(popover).not.toBeNull();
  popover!.dispatchEvent(new Event("animationend"));
}

function autocompleteHarness() {
  return defineComponent({
    setup() {
      return () =>
        h(Autocomplete, () => [
          h(Autocomplete.Trigger, () => [h(Autocomplete.Value), h(Autocomplete.Indicator)]),
          h(Autocomplete.Popover, () =>
            h(Autocomplete.Filter, () => [
              h(SearchField, { "aria-label": "Search animals" }, () =>
                h(SearchField.Group, () => [h(SearchField.SearchIcon), h(SearchField.Input)]),
              ),
              h(ListBox, { "aria-label": "Animals" }, () => [
                h(ListBox.Item, { id: "cat", textValue: "Cat" }, () => "Cat"),
                h(ListBox.Item, { id: "dog", textValue: "Dog" }, () => "Dog"),
              ]),
            ]),
          ),
        ]);
    },
  });
}

async function openAutocomplete() {
  const wrapper = mount(autocompleteHarness(), { attachTo: document.body });
  const trigger = wrapper.get("[data-slot='autocomplete-trigger']").element as HTMLElement;
  const indicator = wrapper.get("[data-slot='autocomplete-indicator-button']")
    .element as HTMLButtonElement;
  pointerClick(trigger);
  await settleOpen();
  expect(document.querySelector("[data-slot='autocomplete-popover']")).not.toBeNull();
  return { wrapper, trigger, indicator };
}

describe("Autocomplete close focus", () => {
  afterEach(() => {
    document.body.replaceChildren();
  });

  it("does not focus the indicator button on Escape until the popover unmounts", async () => {
    const { wrapper, trigger, indicator } = await openAutocomplete();
    const focus = vi.spyOn(indicator, "focus");

    keydown(document, "Escape");
    await nextTick();

    expect(document.querySelector("[data-slot='autocomplete-popover']")).not.toBeNull();
    expect(focus).not.toHaveBeenCalled();

    finishExit();
    await nextTick();
    expect(focus).not.toHaveBeenCalled();

    await nextFrame();
    await nextTick();

    expect(document.querySelector("[data-slot='autocomplete-popover']")).toBeNull();
    expect(document.querySelector("[data-slot='search-field-input'], input")).toBeNull();
    expect(document.activeElement).toBe(indicator);
    expect(trigger.getAttribute("data-focus-visible")).toBe("true");
    expect(focus.mock.calls).toEqual([[{ preventScroll: true }]]);
    wrapper.unmount();
  });

  it("restores the indicator button after a pointer option click once the input unmounts", async () => {
    const { wrapper, trigger, indicator } = await openAutocomplete();
    const focus = vi.spyOn(indicator, "focus");
    const option = document.querySelector("[data-slot='list-box-item']") as HTMLElement;

    pointerClick(option);
    await nextTick();
    await nextFrame();

    expect(document.querySelector("[data-slot='autocomplete-popover']")).not.toBeNull();
    expect(focus).not.toHaveBeenCalled();

    finishExit();
    await nextTick();
    expect(focus).not.toHaveBeenCalled();

    await nextFrame();
    await nextTick();

    expect(document.querySelector("[data-slot='autocomplete-popover']")).toBeNull();
    expect(document.activeElement).toBe(indicator);
    expect(trigger.hasAttribute("data-focus-visible")).toBe(false);
    expect(focus.mock.calls).toEqual([[{ preventScroll: true }]]);
    wrapper.unmount();
  });

  it("restores the indicator button after an outside click that leaves focus on body", async () => {
    const { wrapper, trigger, indicator } = await openAutocomplete();
    const outside = document.createElement("div");
    document.body.append(outside);

    outside.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, button: 0 }));
    await nextTick();
    finishExit();
    await nextTick();
    await flushPromises();
    await nextFrame();
    await nextTick();

    expect(document.activeElement).toBe(indicator);
    expect(trigger.hasAttribute("data-focus-visible")).toBe(false);
    wrapper.unmount();
    outside.remove();
  });

  it("leaves focus on another control clicked outside the popover", async () => {
    const { wrapper, trigger } = await openAutocomplete();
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
    const { wrapper, trigger } = await openAutocomplete();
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
