import { CalendarDate } from "@internationalized/date";
import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";
import { RangeCalendar } from "./index";
import type { RangeCalendarValue } from "./RangeCalendar";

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

const june = new CalendarDate(2024, 6, 10);

function DefaultRange(extra: Record<string, unknown> = {}) {
  return h(RangeCalendar, { locale: "en-US", defaultFocusedValue: june, ...extra }, () => [
    h(RangeCalendar.Header, () => [
      h(RangeCalendar.Heading),
      h(RangeCalendar.NavButton, { slot: "previous" }),
      h(RangeCalendar.NavButton, { slot: "next" }),
    ]),
    h(RangeCalendar.Grid, () => [h(RangeCalendar.GridHeader), h(RangeCalendar.GridBody)]),
  ]);
}

function inMonth(wrapper: ReturnType<typeof mount>, day: string) {
  return wrapper
    .findAll("[data-slot='range-calendar-cell']")
    .find((item) => item.text() === day && item.attributes("data-outside-month") !== "true")!;
}

describe("RangeCalendar", () => {
  it("renders official range classes and the inner cell button", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () => DefaultRange();
        },
      }),
      { attachTo: document.body },
    );
    const root = wrapper.get("[data-slot='range-calendar']");
    expect(root.classes()).toContain("range-calendar");
    expect(wrapper.get("[data-slot='range-calendar-heading']").text()).toMatch(/June 2024/);
    const cell = inMonth(wrapper, "10");
    expect(cell.classes()).toContain("range-calendar__cell");
    const button = cell.get("[data-slot='range-calendar-cell-button']");
    expect(button.classes()).toContain("range-calendar__cell-button");
  });

  it("selects a date range across two clicks", async () => {
    const value = ref<RangeCalendarValue>(null);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            DefaultRange({
              modelValue: value.value,
              "onUpdate:modelValue": (next: RangeCalendarValue) => {
                value.value = next;
              },
            });
        },
      }),
      { attachTo: document.body },
    );
    pointerClick(inMonth(wrapper, "10").element);
    await nextTick();
    expect(value.value?.start.day).toBe(10);
    expect(value.value?.end.day).toBe(10);
    expect(inMonth(wrapper, "10").attributes("data-selection-start")).toBe("true");
    expect(inMonth(wrapper, "10").attributes("data-selection-end")).toBe("true");
    expect(
      inMonth(wrapper, "10").get("[data-slot='range-calendar-cell-button']").attributes("data-selected"),
    ).toBe("true");

    pointerClick(inMonth(wrapper, "18").element);
    await nextTick();
    expect(value.value?.start.day).toBe(10);
    expect(value.value?.end.day).toBe(18);
    expect(inMonth(wrapper, "10").attributes("data-selection-start")).toBe("true");
    expect(inMonth(wrapper, "18").attributes("data-selection-end")).toBe("true");
    expect(inMonth(wrapper, "14").attributes("data-selected")).toBe("true");
    expect(
      inMonth(wrapper, "14").get("[data-slot='range-calendar-cell-button']").attributes("data-selected"),
    ).toBeUndefined();
  });

  it("swaps inverted ranges and starts a new range after completion", async () => {
    const value = ref<RangeCalendarValue>(null);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            DefaultRange({
              modelValue: value.value,
              "onUpdate:modelValue": (next: RangeCalendarValue) => {
                value.value = next;
              },
            });
        },
      }),
      { attachTo: document.body },
    );
    pointerClick(inMonth(wrapper, "20").element);
    await nextTick();
    pointerClick(inMonth(wrapper, "12").element);
    await nextTick();
    expect(value.value?.start.day).toBe(12);
    expect(value.value?.end.day).toBe(20);
    pointerClick(inMonth(wrapper, "5").element);
    await nextTick();
    expect(value.value?.start.day).toBe(5);
    expect(value.value?.end.day).toBe(5);
  });


  it("applies official range-calendar--week-view and range-calendar--day-view root classes", () => {
    const week = mount(
      defineComponent({
        setup() {
          return () => DefaultRange({ visibleDuration: { weeks: 2 } });
        },
      }),
    );
    expect(week.get("[data-slot='range-calendar']").classes()).toContain("range-calendar--week-view");
    week.unmount();

    const day = mount(
      defineComponent({
        setup() {
          return () => DefaultRange({ visibleDuration: { days: 7 } });
        },
      }),
    );
    expect(day.get("[data-slot='range-calendar']").classes()).toContain("range-calendar--day-view");
    day.unmount();
  });
});
