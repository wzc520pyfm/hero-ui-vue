import { mount, flushPromises } from "@vue/test-utils";
import { setInteractionModality } from "@hero-ui-vue/behavior";
import { defineComponent, h, nextTick, ref, type Ref } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Autocomplete } from "../autocomplete";
import { Button } from "../button";
import { ColorPicker } from "../color-picker";
import { DatePicker } from "../date-picker";
import { DateRangePicker } from "../date-range-picker";
import { Dropdown } from "../dropdown";
import { ListBox } from "../list-box";
import { SearchField } from "../search-field";
import { Select } from "../select";
import { useFocusTrap } from "./focus-trap";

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

function escape() {
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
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

/** Flush the open rAF that moves focus into the popup before spying on restore. */
async function flushOpenFocus() {
  await nextFrame();
  await nextFrame();
}

/**
 * Escape only closes. Restore runs from the popover unmount, after the exit
 * hold, on the next frame, and only while focus is still on the body.
 */
async function finishExit(slot: string) {
  const popover = document.querySelector(`[data-slot='${slot}']`);
  expect(popover).not.toBeNull();
  popover!.dispatchEvent(new Event("animationend"));
  await nextTick();
  await flushPromises();
  await nextFrame();
}

/**
 * Official `focusSafely` waits out the virtual path on `requestAnimationFrame`
 * (`runAfterTransition`). Capture that callback without freezing Vue's timers.
 */
function captureAnimationFrames() {
  const frames: FrameRequestCallback[] = [];
  const spy = vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
    frames.push(callback);
    return frames.length;
  });
  return {
    frames,
    restore: () => spy.mockRestore(),
    flush() {
      const pending = frames.splice(0);
      for (const frame of pending) frame(0);
    },
  };
}

function callsFor(spy: { mock: { calls: unknown[][]; instances: unknown[] } }, element: Element) {
  return spy.mock.calls.filter((_, index) => spy.mock.instances[index] === element);
}

describe("overlay focusSafely restore", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
    setInteractionModality("keyboard");
    document.body.replaceChildren();
  });

  it("auto-focuses the first tabbable element with preventScroll", async () => {
    setInteractionModality("keyboard");
    const active = ref(false);
    const wrapper = mount(trapHarness(active), { attachTo: document.body });
    const focus = vi.spyOn(HTMLElement.prototype, "focus");

    active.value = true;
    await nextTick();
    await flushPromises();

    const first = document.getElementById("trap-first") as HTMLButtonElement;
    expect(callsFor(focus, first)).toEqual([[{ preventScroll: true }]]);
    expect(document.activeElement).toBe(first);
    wrapper.unmount();
  });

  it("defers auto-focus while the modality is virtual, then focuses with preventScroll", async () => {
    setInteractionModality("virtual");
    const active = ref(false);
    const wrapper = mount(trapHarness(active), { attachTo: document.body });
    const frames = captureAnimationFrames();
    const focus = vi.spyOn(HTMLElement.prototype, "focus");

    active.value = true;
    await nextTick();
    await flushPromises();

    const first = document.getElementById("trap-first") as HTMLButtonElement;
    expect(callsFor(focus, first)).toEqual([]);
    expect(document.activeElement).not.toBe(first);

    frames.flush();

    expect(callsFor(focus, first)).toEqual([[{ preventScroll: true }]]);
    expect(document.activeElement).toBe(first);
    frames.restore();
    wrapper.unmount();
  });

  it("restores the previously focused element with preventScroll", async () => {
    setInteractionModality("keyboard");
    const active = ref(false);
    const wrapper = mount(trapHarness(active), { attachTo: document.body });
    const outside = document.getElementById("trap-outside") as HTMLButtonElement;
    outside.focus();

    active.value = true;
    await nextTick();
    await flushPromises();

    const frames = captureAnimationFrames();
    const focus = vi.spyOn(outside, "focus");
    active.value = false;
    await nextTick();
    await flushPromises();

    expect(focus).not.toHaveBeenCalled();
    frames.flush();

    expect(focus).toHaveBeenCalledTimes(1);
    expect(focus).toHaveBeenCalledWith({ preventScroll: true });
    expect(document.activeElement).toBe(outside);
    frames.restore();
    wrapper.unmount();
  });

  it("defers restore while the modality is virtual, then focuses with preventScroll", async () => {
    setInteractionModality("keyboard");
    const active = ref(false);
    const wrapper = mount(trapHarness(active), { attachTo: document.body });
    const outside = document.getElementById("trap-outside") as HTMLButtonElement;
    outside.focus();
    active.value = true;
    await nextTick();
    await flushPromises();

    setInteractionModality("virtual");
    const frames = captureAnimationFrames();
    const focus = vi.spyOn(outside, "focus");
    active.value = false;
    await nextTick();
    await flushPromises();

    expect(focus).not.toHaveBeenCalled();
    frames.flush();
    expect(focus).not.toHaveBeenCalled();
    frames.flush();
    expect(focus).toHaveBeenCalledTimes(1);
    expect(focus).toHaveBeenCalledWith({ preventScroll: true });
    expect(document.activeElement).toBe(outside);
    frames.restore();
    wrapper.unmount();
  });

  it("does not restore focus to an element that disconnected before restore", async () => {
    setInteractionModality("keyboard");
    const active = ref(false);
    const wrapper = mount(trapHarness(active), { attachTo: document.body });
    const outside = document.getElementById("trap-outside") as HTMLButtonElement;
    outside.focus();
    active.value = true;
    await nextTick();
    await flushPromises();

    const focus = vi.spyOn(outside, "focus");
    const restored: Event[] = [];
    outside.addEventListener("react-aria-focus-scope-restore", (event) => {
      restored.push(event);
    });
    outside.remove();
    active.value = false;
    await nextTick();
    await flushPromises();
    await nextFrame();

    expect(focus).not.toHaveBeenCalled();
    expect(restored).toEqual([]);
    wrapper.unmount();
  });

  it("does not steal focus when another element is already focused", async () => {
    setInteractionModality("keyboard");
    const active = ref(false);
    const wrapper = mount(trapHarness(active), { attachTo: document.body });
    const outside = document.getElementById("trap-outside") as HTMLButtonElement;
    outside.focus();
    active.value = true;
    await nextTick();
    await flushPromises();

    const other = document.createElement("button");
    other.id = "trap-other";
    document.body.append(other);
    other.focus();
    const frames = captureAnimationFrames();
    const focus = vi.spyOn(outside, "focus");
    active.value = false;
    await nextTick();
    await flushPromises();
    frames.flush();

    expect(focus).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(other);
    frames.restore();
    wrapper.unmount();
  });

  it("does not restore on the frame when focus has left the body", async () => {
    setInteractionModality("keyboard");
    const active = ref(false);
    const wrapper = mount(trapHarness(active), { attachTo: document.body });
    const outside = document.getElementById("trap-outside") as HTMLButtonElement;
    outside.focus();
    active.value = true;
    await nextTick();
    await flushPromises();

    const frames = captureAnimationFrames();
    const focus = vi.spyOn(outside, "focus");
    active.value = false;
    await nextTick();
    await flushPromises();
    expect(focus).not.toHaveBeenCalled();
    const other = document.createElement("button");
    document.body.append(other);
    other.focus();
    frames.flush();

    expect(focus).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(other);
    frames.restore();
    wrapper.unmount();
  });

  it("does not restore when react-aria-focus-scope-restore is canceled", async () => {
    setInteractionModality("keyboard");
    const active = ref(false);
    const wrapper = mount(trapHarness(active), { attachTo: document.body });
    const outside = document.getElementById("trap-outside") as HTMLButtonElement;
    outside.focus();
    active.value = true;
    await nextTick();
    await flushPromises();

    const seen: Event[] = [];
    const onRestore = (event: Event) => {
      seen.push(event);
      event.preventDefault();
    };
    document.body.addEventListener("react-aria-focus-scope-restore", onRestore);
    const frames = captureAnimationFrames();
    const focus = vi.spyOn(outside, "focus");
    try {
      active.value = false;
      await nextTick();
      await flushPromises();
      expect(seen).toEqual([]);
      frames.flush();

      expect(seen).toHaveLength(1);
      expect(seen[0]?.bubbles).toBe(true);
      expect(seen[0]?.cancelable).toBe(true);
      expect(seen[0]?.target).toBe(outside);
      expect(focus).not.toHaveBeenCalled();
      expect(document.activeElement).toBe(document.body);
    } finally {
      document.body.removeEventListener("react-aria-focus-scope-restore", onRestore);
      frames.restore();
      wrapper.unmount();
    }
  });

  it("keeps Tab containment on raw focus so the target can scroll into view", async () => {
    setInteractionModality("keyboard");
    const active = ref(false);
    const wrapper = mount(trapHarness(active), { attachTo: document.body });
    active.value = true;
    await nextTick();
    await flushPromises();

    const first = document.getElementById("trap-first") as HTMLButtonElement;
    const last = document.getElementById("trap-last") as HTMLButtonElement;
    first.focus();
    const focus = vi.spyOn(last, "focus");
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Tab", shiftKey: true, bubbles: true, cancelable: true }),
    );

    expect(focus).toHaveBeenCalledTimes(1);
    expect(focus.mock.calls[0]).toEqual([]);
    expect(document.activeElement).toBe(last);
    wrapper.unmount();
  });

  it("restores Select trigger focus on Escape through focusSafely after unmount", async () => {
    const wrapper = await openSelect();
    await flushOpenFocus();
    const trigger = wrapper.get("[data-slot='select-trigger']").element as HTMLButtonElement;
    const focus = vi.spyOn(trigger, "focus");

    escape();

    expect(focus).not.toHaveBeenCalled();
    expect(document.activeElement).not.toBe(trigger);
    await finishExit("select-popover");
    expect(focus).toHaveBeenCalledTimes(1);
    expect(focus).toHaveBeenCalledWith({ preventScroll: true });
    expect(document.activeElement).toBe(trigger);
    wrapper.unmount();
  });

  it("does not restore Select focus when react-aria-focus-scope-restore is canceled", async () => {
    const wrapper = await openSelect();
    await flushOpenFocus();
    const trigger = wrapper.get("[data-slot='select-trigger']").element as HTMLButtonElement;
    const focus = vi.spyOn(trigger, "focus");
    const seen: Event[] = [];
    const onRestore = (event: Event) => {
      seen.push(event);
      event.preventDefault();
    };
    trigger.addEventListener("react-aria-focus-scope-restore", onRestore);
    try {
      escape();
      await finishExit("select-popover");

      expect(seen).toHaveLength(1);
      expect(seen[0]?.bubbles).toBe(true);
      expect(seen[0]?.cancelable).toBe(true);
      expect(focus).not.toHaveBeenCalled();
      expect(document.activeElement).not.toBe(trigger);
    } finally {
      trigger.removeEventListener("react-aria-focus-scope-restore", onRestore);
      wrapper.unmount();
    }
  });

  it("does not focus a disconnected Select trigger on Escape", async () => {
    const wrapper = await openSelect();
    await flushOpenFocus();
    const trigger = wrapper.get("[data-slot='select-trigger']").element as HTMLButtonElement;
    const focus = vi.spyOn(trigger, "focus");
    trigger.remove();

    escape();
    await finishExit("select-popover");

    expect(focus).not.toHaveBeenCalled();
    wrapper.unmount();
  });

  it("still moves open Select list focus through focusSafely", async () => {
    setInteractionModality("keyboard");
    const focus = vi.spyOn(HTMLElement.prototype, "focus");
    const wrapper = mount(selectHarness(), { attachTo: document.body });
    pointerClick(wrapper.get("[data-slot='select-trigger']").element);
    await nextTick();
    await flushPromises();
    await nextFrame();

    const list = document.querySelector("[data-slot='list-box']") as HTMLElement;
    expect(list).not.toBeNull();
    expect(callsFor(focus, list)).toEqual([[{ preventScroll: true }]]);
    wrapper.unmount();
  });

  it("restores Autocomplete indicator button focus on Escape through focusSafely after unmount", async () => {
    const wrapper = await openAutocomplete();
    await flushOpenFocus();
    const indicator = wrapper.get("[data-slot='autocomplete-indicator-button']")
      .element as HTMLButtonElement;
    const focus = vi.spyOn(indicator, "focus");

    escape();

    expect(focus).not.toHaveBeenCalled();
    expect(document.activeElement).not.toBe(indicator);
    await finishExit("autocomplete-popover");
    expect(focus).toHaveBeenCalledTimes(1);
    expect(focus).toHaveBeenCalledWith({ preventScroll: true });
    expect(document.activeElement).toBe(indicator);
    wrapper.unmount();
  });

  it("does not move open Autocomplete focus onto the listbox", async () => {
    setInteractionModality("keyboard");
    const focus = vi.spyOn(HTMLElement.prototype, "focus");
    const wrapper = mount(autocompleteHarness(), { attachTo: document.body });
    pointerClick(wrapper.get("[data-slot='autocomplete-trigger']").element);
    await nextTick();
    await flushPromises();
    await nextFrame();

    const list = document.querySelector("[data-slot='list-box']") as HTMLElement;
    expect(list).not.toBeNull();
    expect(list.hasAttribute("tabindex")).toBe(false);
    expect(callsFor(focus, list)).toEqual([]);
    expect(document.activeElement).not.toBe(list);
    wrapper.unmount();
  });

  it("restores Dropdown trigger focus on Escape through focusSafely after unmount", async () => {
    const wrapper = await openDropdown();
    await flushOpenFocus();
    const trigger = wrapper.get("button").element as HTMLButtonElement;
    const focus = vi.spyOn(trigger, "focus");

    escape();

    expect(focus).not.toHaveBeenCalled();
    expect(document.activeElement).not.toBe(trigger);
    await finishExit("dropdown-popover");
    expect(focus).toHaveBeenCalledTimes(1);
    expect(focus).toHaveBeenCalledWith({ preventScroll: true });
    expect(document.activeElement).toBe(trigger);
    wrapper.unmount();
  });

  it("still moves open Dropdown menu focus through focusSafely", async () => {
    setInteractionModality("keyboard");
    const focus = vi.spyOn(HTMLElement.prototype, "focus");
    const wrapper = mount(dropdownHarness(), { attachTo: document.body });
    pointerClick(wrapper.get("button").element);
    await nextTick();
    await flushPromises();
    await nextFrame();

    const menu = document.querySelector("[data-slot='dropdown-menu']") as HTMLElement;
    expect(menu).not.toBeNull();
    expect(callsFor(focus, menu)).toEqual([[{ preventScroll: true }]]);
    wrapper.unmount();
  });

  it("restores DatePicker trigger focus on the next frame after Escape with raw focus", async () => {
    const wrapper = await openDatePicker();
    const trigger = wrapper.get("[data-slot='date-picker-trigger']").element as HTMLButtonElement;
    const focus = vi.spyOn(trigger, "focus");

    escape();

    expect(focus).not.toHaveBeenCalled();
    await nextFrame();
    expect(focus.mock.calls).toEqual([[]]);
    expect(document.activeElement).toBe(trigger);
    wrapper.unmount();
  });

  it("still calls raw focus on a disconnected DatePicker trigger on the next frame after Escape", async () => {
    const wrapper = await openDatePicker();
    const trigger = wrapper.get("[data-slot='date-picker-trigger']").element as HTMLButtonElement;
    const focus = vi.spyOn(trigger, "focus");
    trigger.remove();

    escape();

    expect(focus).not.toHaveBeenCalled();
    await nextFrame();
    expect(focus.mock.calls).toEqual([[]]);
    wrapper.unmount();
  });

  it("restores DateRangePicker trigger focus on the next frame after Escape with raw focus", async () => {
    const wrapper = await openDateRangePicker();
    const trigger = wrapper.get("[data-slot='date-range-picker-trigger']").element as HTMLButtonElement;
    const focus = vi.spyOn(trigger, "focus");

    escape();

    expect(focus).not.toHaveBeenCalled();
    await nextFrame();
    expect(focus.mock.calls).toEqual([[]]);
    expect(document.activeElement).toBe(trigger);
    wrapper.unmount();
  });

  it("still calls raw focus on a disconnected DateRangePicker trigger on the next frame after Escape", async () => {
    const wrapper = await openDateRangePicker();
    const trigger = wrapper.get("[data-slot='date-range-picker-trigger']").element as HTMLButtonElement;
    const focus = vi.spyOn(trigger, "focus");
    trigger.remove();

    escape();

    expect(focus).not.toHaveBeenCalled();
    await nextFrame();
    expect(focus.mock.calls).toEqual([[]]);
    wrapper.unmount();
  });

  it("restores ColorPicker trigger focus on Escape through focusSafely after unmount", async () => {
    const wrapper = await openColorPicker();
    await flushOpenFocus();
    const trigger = wrapper.get("[data-slot='color-picker-trigger']").element as HTMLButtonElement;
    const focus = vi.spyOn(trigger, "focus");

    escape();

    expect(focus).not.toHaveBeenCalled();
    expect(document.activeElement).not.toBe(trigger);
    await finishExit("color-picker-popover");
    expect(focus).toHaveBeenCalledTimes(1);
    expect(focus).toHaveBeenCalledWith({ preventScroll: true });
    expect(document.activeElement).toBe(trigger);
    wrapper.unmount();
  });

  it("does not focus a disconnected ColorPicker trigger on Escape", async () => {
    const wrapper = await openColorPicker();
    await flushOpenFocus();
    const trigger = wrapper.get("[data-slot='color-picker-trigger']").element as HTMLButtonElement;
    const focus = vi.spyOn(trigger, "focus");
    trigger.remove();

    escape();
    await finishExit("color-picker-popover");

    expect(focus).not.toHaveBeenCalled();
    wrapper.unmount();
  });
});

function trapHarness(active: Ref<boolean>) {
  return defineComponent({
    setup() {
      const container = ref<HTMLElement | null>(null);
      useFocusTrap(container, active);
      return () =>
        h("div", [
          h("button", { id: "trap-outside", type: "button" }, "Outside"),
          active.value
            ? h("div", { ref: container, id: "trap-root" }, [
                h("button", { id: "trap-first", type: "button" }, "First"),
                h("button", { id: "trap-last", type: "button" }, "Last"),
              ])
            : null,
        ]);
    },
  });
}

function selectHarness() {
  return defineComponent({
    setup() {
      return () =>
        h(Select, () => [
          h(Select.Trigger, () => [h(Select.Value), h(Select.Indicator)]),
          h(Select.Popover, () =>
            h(ListBox, { "aria-label": "Animals" }, () => [
              h(ListBox.Item, { id: "cat" }, () => "Cat"),
              h(ListBox.Item, { id: "dog" }, () => "Dog"),
            ]),
          ),
        ]);
    },
  });
}

function autocompleteHarness() {
  return defineComponent({
    setup() {
      return () =>
        h(Autocomplete, () => [
          h(Autocomplete.Trigger, () => [
            h(Autocomplete.Value),
            h(Autocomplete.Indicator),
          ]),
          h(Autocomplete.Popover, () =>
            h(Autocomplete.Filter, () => [
              h(SearchField, { "aria-label": "Filter" }, () =>
                h(SearchField.Group, () => [h(SearchField.SearchIcon), h(SearchField.Input)]),
              ),
              h(ListBox, { "aria-label": "Animals" }, () => [
                h(ListBox.Item, { id: "cat" }, () => "Cat"),
                h(ListBox.Item, { id: "dog" }, () => "Dog"),
              ]),
            ]),
          ),
        ]);
    },
  });
}

function dropdownHarness() {
  return defineComponent({
    setup() {
      return () =>
        h(Dropdown, () => [
          h(Dropdown.Trigger, () => h(Button, () => "Actions")),
          h(Dropdown.Popover, () =>
            h(Dropdown.Menu, () => [h(Dropdown.Item, { id: "new" }, () => "New file")]),
          ),
        ]);
    },
  });
}

async function openSelect() {
  const wrapper = mount(selectHarness(), { attachTo: document.body });
  pointerClick(wrapper.get("[data-slot='select-trigger']").element);
  await nextTick();
  await flushPromises();
  expect(document.querySelector("[data-slot='select-popover']")).not.toBeNull();
  return wrapper;
}

async function openAutocomplete() {
  const wrapper = mount(autocompleteHarness(), { attachTo: document.body });
  pointerClick(wrapper.get("[data-slot='autocomplete-trigger']").element);
  await nextTick();
  await flushPromises();
  expect(document.querySelector("[data-slot='autocomplete-popover']")).not.toBeNull();
  return wrapper;
}

async function openDropdown() {
  const wrapper = mount(dropdownHarness(), { attachTo: document.body });
  pointerClick(wrapper.get("button").element);
  await nextTick();
  await flushPromises();
  expect(document.querySelector("[data-slot='dropdown-popover']")).not.toBeNull();
  return wrapper;
}

function datePickerHarness() {
  return defineComponent({
    setup() {
      return () =>
        h(DatePicker, { locale: "en-US" }, () => [
          h(DatePicker.Trigger, () => "Open"),
          h(DatePicker.Popover, () => h("div", "Calendar")),
        ]);
    },
  });
}

function dateRangePickerHarness() {
  return defineComponent({
    setup() {
      return () =>
        h(DateRangePicker, { locale: "en-US" }, () => [
          h(DateRangePicker.Trigger, () => "Open"),
          h(DateRangePicker.Popover, () => h("div", "Calendar")),
        ]);
    },
  });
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

async function openDatePicker() {
  const wrapper = mount(datePickerHarness(), { attachTo: document.body });
  pointerClick(wrapper.get("[data-slot='date-picker-trigger']").element);
  await nextTick();
  await flushPromises();
  expect(document.querySelector("[data-slot='date-picker-popover']")).not.toBeNull();
  return wrapper;
}

async function openDateRangePicker() {
  const wrapper = mount(dateRangePickerHarness(), { attachTo: document.body });
  pointerClick(wrapper.get("[data-slot='date-range-picker-trigger']").element);
  await nextTick();
  await flushPromises();
  expect(document.querySelector("[data-slot='date-range-picker-popover']")).not.toBeNull();
  return wrapper;
}

async function openColorPicker() {
  const wrapper = mount(colorPickerHarness(), { attachTo: document.body });
  pointerClick(wrapper.get("[data-slot='color-picker-trigger']").element);
  await nextTick();
  await flushPromises();
  expect(document.querySelector("[data-slot='color-picker-popover']")).not.toBeNull();
  return wrapper;
}
