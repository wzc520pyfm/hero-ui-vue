import { CalendarDate } from "@internationalized/date";
import { flushPromises, mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { afterEach, describe, expect, it } from "vitest";
import { RangeCalendar } from "../range-calendar";
import { DateField } from "../date-field";
import { DateRangePicker, type DateRangePickerValue } from "./index";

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

function DefaultPicker(extra: Record<string, unknown> = {}) {
  return h(DateRangePicker, { locale: "en-US", shouldForceLeadingZeros: true, ...extra }, () => [
    h(DateField.Group, () => [
      h(DateField.InputContainer, () => [
        h(DateField.Input, { slot: "start" }, {
          default: ({ segment }: { segment: { type: string } }) => h(DateField.Segment, { segment }),
        }),
        h(DateRangePicker.RangeSeparator),
        h(DateField.Input, { slot: "end" }, {
          default: ({ segment }: { segment: { type: string } }) => h(DateField.Segment, { segment }),
        }),
      ]),
      h(DateField.Suffix, () =>
        h(DateRangePicker.Trigger, () => h(DateRangePicker.TriggerIndicator)),
      ),
    ]),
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
}

let wrapper: ReturnType<typeof mount> | undefined;

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
});

describe("DateRangePicker", () => {
  it("renders official range classes, two inputs, and a separator", () => {
    wrapper = mount(
      defineComponent({
        setup() {
          return () => DefaultPicker();
        },
      }),
      { attachTo: document.body },
    );
    expect(wrapper.get("[data-slot='date-range-picker']").classes()).toContain("date-range-picker");
    expect(wrapper.get("[data-slot='date-range-picker-trigger']").classes()).toContain(
      "date-range-picker__trigger",
    );
    expect(wrapper.get("[data-slot='date-range-picker-range-separator']").text()).toContain("-");
    expect(wrapper.findAll("[data-slot='date-input-group-input']")).toHaveLength(2);
  });

  it("selects a complete range from the calendar and then closes", async () => {
    const value = ref<DateRangePickerValue>(null);
    wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            DefaultPicker({
              modelValue: value.value,
              "onUpdate:modelValue": (next: DateRangePickerValue) => {
                value.value = next;
              },
            });
        },
      }),
      { attachTo: document.body },
    );
    pointerClick(wrapper.get("[data-slot='date-range-picker-trigger']").element);
    await nextTick();
    await flushPromises();
    const inMonth = (day: string) =>
      [...document.querySelectorAll("[data-slot='range-calendar-cell']")].find(
        (item) => item.textContent === day && item.getAttribute("data-outside-month") !== "true",
      );
    pointerClick(inMonth("10")!);
    await nextTick();
    await flushPromises();
    expect(value.value?.start.day).toBe(10);
    expect(document.querySelector("[data-slot='date-range-picker-popover']")).not.toBeNull();
    pointerClick(inMonth("18")!);
    await nextTick();
    await flushPromises();
    expect(value.value?.start.day).toBe(10);
    expect(value.value?.end.day).toBe(18);
    expect(document.querySelector("[data-slot='date-range-picker-popover']")?.getAttribute("data-exiting")).toBe("true");
    await new Promise((resolve) => setTimeout(resolve, 350));
    expect(document.querySelector("[data-slot='date-range-picker-popover']")).toBeNull();
  });


  it("closes when the same day is selected as both start and end, matching official RAC behavior", async () => {
    const value = ref<DateRangePickerValue>(null);
    wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            DefaultPicker({
              modelValue: value.value,
              "onUpdate:modelValue": (next: DateRangePickerValue) => {
                value.value = next;
              },
            });
        },
      }),
      { attachTo: document.body },
    );
    pointerClick(wrapper.get("[data-slot='date-range-picker-trigger']").element);
    await nextTick();
    await flushPromises();
    const inMonth = (day: string) =>
      [...document.querySelectorAll("[data-slot='range-calendar-cell']")].find(
        (item) => item.textContent === day && item.getAttribute("data-outside-month") !== "true",
      );
    pointerClick(inMonth("12")!);
    await nextTick();
    await flushPromises();
    expect(value.value?.start.day).toBe(12);
    expect(document.querySelector("[data-slot='date-range-picker-popover']")).not.toBeNull();
    pointerClick(inMonth("12")!);
    await nextTick();
    await flushPromises();
    expect(value.value?.start.day).toBe(12);
    expect(value.value?.end.day).toBe(12);
    expect(document.querySelector("[data-slot='date-range-picker-popover']")?.getAttribute("data-exiting")).toBe("true");
  });

  it("maps official render to as without leaking the prop", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(DateRangePicker, { as: "section", "data-custom": "range" }, () => "Range");
        },
      }),
    );
    const root = wrapper.get("[data-slot='date-range-picker']");
    expect(root.element.tagName).toBe("SECTION");
    expect(root.attributes("data-custom")).toBe("range");
    expect(root.attributes("as")).toBeUndefined();
    wrapper.unmount();
  });
});
