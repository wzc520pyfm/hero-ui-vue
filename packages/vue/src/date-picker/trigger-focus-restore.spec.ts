import { CalendarDate } from "@internationalized/date";
import { flushPromises, mount } from "@vue/test-utils";
import { defineComponent, h, nextTick } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Calendar } from "../calendar";
import { RangeCalendar } from "../range-calendar";
import { DatePicker } from "./index";
import { DateRangePicker } from "../date-range-picker";

/**
 * Official Hero UI 3.2.8 (`c3373a155`) DatePicker and DateRangePicker roots:
 * while the popover is open, a capturing `window` keydown with no meta/ctrl/alt
 * arms trigger restore. On close, `requestAnimationFrame(() => trigger.focus())`
 * runs and the flag is cleared. That `focus()` is raw — no `preventScroll`.
 * Modifier-only keydowns and closes with no prior non-modifier keydown do not
 * restore. Shift does not block the flag.
 */

const june = new CalendarDate(2024, 6, 15);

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

function keydown(target: EventTarget, init: KeyboardEventInit) {
  target.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, cancelable: true, ...init }));
}

function outsidePointer() {
  const outside = document.createElement("button");
  outside.type = "button";
  outside.textContent = "Outside";
  document.body.appendChild(outside);
  outside.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, cancelable: true, button: 0 }));
  outside.remove();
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

function cell(slot: string, day: string) {
  return [...document.querySelectorAll(`[data-slot='${slot}']`)].find(
    (item) => item.textContent === day && item.getAttribute("data-outside-month") !== "true",
  );
}

function datePickerHarness() {
  return defineComponent({
    setup() {
      return () =>
        h(DatePicker, { locale: "en-US" }, () => [
          h(DatePicker.Trigger, () => "Open"),
          h(DatePicker.Popover, () =>
            h(Calendar, { locale: "en-US", defaultFocusedValue: june }, () => [
              h(Calendar.Header, () => [
                h(Calendar.Heading),
                h(Calendar.NavButton, { slot: "previous" }),
                h(Calendar.NavButton, { slot: "next" }),
              ]),
              h(Calendar.Grid, () => [h(Calendar.GridHeader), h(Calendar.GridBody)]),
            ]),
          ),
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
          h(DateRangePicker.Popover, () =>
            h(RangeCalendar, { locale: "en-US", defaultFocusedValue: june }, () => [
              h(RangeCalendar.Header, () => [
                h(RangeCalendar.Heading),
                h(RangeCalendar.NavButton, { slot: "previous" }),
                h(RangeCalendar.NavButton, { slot: "next" }),
              ]),
              h(RangeCalendar.Grid, () => [h(RangeCalendar.GridHeader), h(RangeCalendar.GridBody)]),
            ]),
          ),
        ]);
    },
  });
}

let wrapper: ReturnType<typeof mount> | undefined;

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  document.body.replaceChildren();
});

async function openPicker(slot: "date-picker" | "date-range-picker") {
  const trigger = wrapper!.get(`[data-slot='${slot}-trigger']`).element as HTMLButtonElement;
  pointerClick(trigger);
  await nextTick();
  await flushPromises();
  expect(document.querySelector(`[data-slot='${slot}-popover']`)).not.toBeNull();
  return trigger;
}

describe("DatePicker close-after-non-modifier-keydown trigger restore", () => {
  it("focuses the trigger on the next frame with raw focus after a non-modifier keydown and an outside click", async () => {
    wrapper = mount(datePickerHarness(), { attachTo: document.body });
    const trigger = await openPicker("date-picker");
    const focus = vi.spyOn(trigger, "focus");

    keydown(window, { key: "ArrowDown" });
    outsidePointer();

    // happy-dom runs requestAnimationFrame as setImmediate, so the deferral has
    // to be observed before the test yields back to the event loop.
    expect(focus).not.toHaveBeenCalled();
    await nextFrame();
    expect(document.querySelector("[data-slot='date-picker-popover']")?.getAttribute("data-exiting")).toBe("true");
    expect(focus.mock.calls).toEqual([[]]);
    expect(document.activeElement).toBe(trigger);
  });

  it("does not focus the trigger when an outside click closes the popover without a non-modifier keydown", async () => {
    wrapper = mount(datePickerHarness(), { attachTo: document.body });
    const trigger = await openPicker("date-picker");
    const focus = vi.spyOn(trigger, "focus");

    outsidePointer();
    await nextTick();
    await flushPromises();
    await nextFrame();

    expect(focus).not.toHaveBeenCalled();
    expect(document.activeElement).not.toBe(trigger);
  });

  it.each([
    ["meta", { key: "k", metaKey: true }],
    ["ctrl", { key: "k", ctrlKey: true }],
    ["alt", { key: "ArrowDown", altKey: true }],
  ])("does not focus the trigger after a %s keydown and an outside click", async (_name, init) => {
    wrapper = mount(datePickerHarness(), { attachTo: document.body });
    const trigger = await openPicker("date-picker");
    const focus = vi.spyOn(trigger, "focus");

    keydown(document, init);
    outsidePointer();
    await nextFrame();

    expect(focus).not.toHaveBeenCalled();
  });

  it("still arms restore when the keydown includes shift", async () => {
    wrapper = mount(datePickerHarness(), { attachTo: document.body });
    const trigger = await openPicker("date-picker");
    const focus = vi.spyOn(trigger, "focus");

    keydown(document, { key: "ArrowDown", shiftKey: true });
    outsidePointer();
    await nextFrame();

    expect(focus.mock.calls).toEqual([[]]);
  });

  it("keeps the flag armed when a later modifier keydown follows a non-modifier keydown", async () => {
    wrapper = mount(datePickerHarness(), { attachTo: document.body });
    const trigger = await openPicker("date-picker");
    const focus = vi.spyOn(trigger, "focus");

    keydown(document, { key: "ArrowDown" });
    keydown(document, { key: "k", metaKey: true });
    outsidePointer();
    await nextFrame();

    expect(focus.mock.calls).toEqual([[]]);
  });

  it("clears the flag on close so the next pointer close does not focus the trigger", async () => {
    wrapper = mount(datePickerHarness(), { attachTo: document.body });
    const trigger = await openPicker("date-picker");
    const focus = vi.spyOn(trigger, "focus");

    keydown(document, { key: "ArrowDown" });
    outsidePointer();
    await nextFrame();
    expect(focus).toHaveBeenCalledTimes(1);
    focus.mockClear();

    pointerClick(trigger);
    await nextTick();
    await flushPromises();
    outsidePointer();
    await nextFrame();

    expect(focus).not.toHaveBeenCalled();
  });

  it("ignores keydowns from before the popover is open", async () => {
    wrapper = mount(datePickerHarness(), { attachTo: document.body });
    const trigger = wrapper.get("[data-slot='date-picker-trigger']").element as HTMLButtonElement;
    keydown(trigger, { key: "Enter" });
    trigger.dispatchEvent(new KeyboardEvent("keyup", { key: "Enter", bubbles: true, cancelable: true }));
    await nextTick();
    await flushPromises();
    expect(document.querySelector("[data-slot='date-picker-popover']")).not.toBeNull();

    const focus = vi.spyOn(trigger, "focus");
    outsidePointer();
    await nextFrame();

    expect(focus).not.toHaveBeenCalled();
  });

  it("arms restore from a capturing window listener before a document capture listener can stop the event", async () => {
    const stop = (event: Event) => event.stopImmediatePropagation();
    document.addEventListener("keydown", stop, true);
    try {
      wrapper = mount(datePickerHarness(), { attachTo: document.body });
      const trigger = await openPicker("date-picker");
      const focus = vi.spyOn(trigger, "focus");

      keydown(document.body, { key: "End" });
      outsidePointer();
      await nextFrame();

      expect(focus.mock.calls).toEqual([[]]);
    } finally {
      document.removeEventListener("keydown", stop, true);
    }
  });

  it("focuses the trigger on the next frame when selecting a date closes the popover after a non-modifier keydown", async () => {
    wrapper = mount(datePickerHarness(), { attachTo: document.body });
    const trigger = await openPicker("date-picker");
    const focus = vi.spyOn(trigger, "focus");

    keydown(document, { key: "ArrowLeft" });
    pointerClick(cell("calendar-cell", "18")!);

    expect(focus).not.toHaveBeenCalled();
    await nextFrame();
    expect(document.querySelector("[data-slot='date-picker-popover']")?.getAttribute("data-exiting")).toBe("true");
    expect(focus.mock.calls).toEqual([[]]);
  });

  it("does not focus the trigger when selecting a date closes the popover without a prior non-modifier keydown", async () => {
    wrapper = mount(datePickerHarness(), { attachTo: document.body });
    const trigger = await openPicker("date-picker");
    const focus = vi.spyOn(trigger, "focus");

    pointerClick(cell("calendar-cell", "18")!);
    await nextTick();
    await flushPromises();
    await nextFrame();

    expect(focus).not.toHaveBeenCalled();
  });

  it("focuses the trigger on the next frame with raw focus after Escape", async () => {
    wrapper = mount(datePickerHarness(), { attachTo: document.body });
    const trigger = await openPicker("date-picker");
    const focus = vi.spyOn(trigger, "focus");

    keydown(document, { key: "Escape" });

    expect(focus).not.toHaveBeenCalled();
    await nextFrame();
    expect(focus.mock.calls).toEqual([[]]);
    expect(document.activeElement).toBe(trigger);
  });

  it("closes on ctrl+Escape without restoring trigger focus", async () => {
    wrapper = mount(datePickerHarness(), { attachTo: document.body });
    const trigger = await openPicker("date-picker");
    const focus = vi.spyOn(trigger, "focus");

    keydown(document, { key: "Escape", ctrlKey: true });
    await nextTick();
    await flushPromises();
    await nextFrame();

    expect(document.querySelector("[data-slot='date-picker-popover']")?.getAttribute("data-exiting")).toBe("true");
    expect(focus).not.toHaveBeenCalled();
  });

  it("does not restore a second picker's trigger when only the open picker received the keydown", async () => {
    wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h("div", [
              h(datePickerHarness()),
              h(DateRangePicker, { locale: "en-US" }, () => [
                h(DateRangePicker.Trigger, () => "Range"),
                h(DateRangePicker.Popover, () => h("div", "Calendar")),
              ]),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    const trigger = await openPicker("date-picker");
    const rangeTrigger = wrapper.get("[data-slot='date-range-picker-trigger']").element as HTMLButtonElement;
    const focus = vi.spyOn(trigger, "focus");
    const rangeFocus = vi.spyOn(rangeTrigger, "focus");

    keydown(document, { key: "ArrowDown" });
    outsidePointer();
    await nextFrame();

    expect(focus.mock.calls).toEqual([[]]);
    expect(rangeFocus).not.toHaveBeenCalled();
  });
});

describe("DateRangePicker close-after-non-modifier-keydown trigger restore", () => {
  it("focuses the trigger on the next frame with raw focus after a non-modifier keydown and an outside click", async () => {
    wrapper = mount(dateRangePickerHarness(), { attachTo: document.body });
    const trigger = await openPicker("date-range-picker");
    const focus = vi.spyOn(trigger, "focus");

    keydown(window, { key: "ArrowDown" });
    outsidePointer();

    expect(focus).not.toHaveBeenCalled();
    await nextFrame();
    expect(focus.mock.calls).toEqual([[]]);
    expect(document.activeElement).toBe(trigger);
  });

  it("does not focus the trigger when an outside click closes the popover without a non-modifier keydown", async () => {
    wrapper = mount(dateRangePickerHarness(), { attachTo: document.body });
    const trigger = await openPicker("date-range-picker");
    const focus = vi.spyOn(trigger, "focus");

    outsidePointer();
    await nextFrame();

    expect(focus).not.toHaveBeenCalled();
  });

  it.each([
    ["meta", { key: "k", metaKey: true }],
    ["ctrl", { key: "k", ctrlKey: true }],
    ["alt", { key: "ArrowDown", altKey: true }],
  ])("does not focus the trigger after a %s keydown and an outside click", async (_name, init) => {
    wrapper = mount(dateRangePickerHarness(), { attachTo: document.body });
    const trigger = await openPicker("date-range-picker");
    const focus = vi.spyOn(trigger, "focus");

    keydown(document, init);
    outsidePointer();
    await nextFrame();

    expect(focus).not.toHaveBeenCalled();
  });

  it("still arms restore when the keydown includes shift", async () => {
    wrapper = mount(dateRangePickerHarness(), { attachTo: document.body });
    const trigger = await openPicker("date-range-picker");
    const focus = vi.spyOn(trigger, "focus");

    keydown(document, { key: "Tab", shiftKey: true });
    outsidePointer();
    await nextFrame();

    expect(focus.mock.calls).toEqual([[]]);
  });

  it("focuses the trigger on the next frame when a completed range closes the popover after a non-modifier keydown", async () => {
    wrapper = mount(dateRangePickerHarness(), { attachTo: document.body });
    const trigger = await openPicker("date-range-picker");
    const focus = vi.spyOn(trigger, "focus");

    keydown(document, { key: "ArrowRight" });
    pointerClick(cell("range-calendar-cell", "10")!);
    await nextTick();
    await flushPromises();
    expect(document.querySelector("[data-slot='date-range-picker-popover']")).not.toBeNull();
    expect(focus).not.toHaveBeenCalled();

    pointerClick(cell("range-calendar-cell", "18")!);
    expect(focus).not.toHaveBeenCalled();
    await nextFrame();
    expect(document.querySelector("[data-slot='date-range-picker-popover']")?.getAttribute("data-exiting")).toBe(
      "true",
    );
    expect(focus.mock.calls).toEqual([[]]);
  });

  it("does not focus the trigger when a completed range closes the popover without a prior non-modifier keydown", async () => {
    wrapper = mount(dateRangePickerHarness(), { attachTo: document.body });
    const trigger = await openPicker("date-range-picker");
    const focus = vi.spyOn(trigger, "focus");

    pointerClick(cell("range-calendar-cell", "10")!);
    await nextTick();
    await flushPromises();
    pointerClick(cell("range-calendar-cell", "18")!);
    await nextTick();
    await flushPromises();
    await nextFrame();

    expect(focus).not.toHaveBeenCalled();
  });

  it("focuses the trigger on the next frame with raw focus after Escape", async () => {
    wrapper = mount(dateRangePickerHarness(), { attachTo: document.body });
    const trigger = await openPicker("date-range-picker");
    const focus = vi.spyOn(trigger, "focus");

    keydown(document, { key: "Escape" });

    expect(focus).not.toHaveBeenCalled();
    await nextFrame();
    expect(focus.mock.calls).toEqual([[]]);
    expect(document.activeElement).toBe(trigger);
  });

  it("arms restore from a capturing window listener before a document capture listener can stop the event", async () => {
    const stop = (event: Event) => event.stopImmediatePropagation();
    document.addEventListener("keydown", stop, true);
    try {
      wrapper = mount(dateRangePickerHarness(), { attachTo: document.body });
      const trigger = await openPicker("date-range-picker");
      const focus = vi.spyOn(trigger, "focus");

      keydown(document.body, { key: "End" });
      outsidePointer();
      await nextFrame();

      expect(focus.mock.calls).toEqual([[]]);
    } finally {
      document.removeEventListener("keydown", stop, true);
    }
  });
});
