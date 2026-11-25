import { CalendarDate, CalendarDateTime, Time, parseZonedDateTime } from "@internationalized/date";
import { flushPromises, mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { afterEach, describe, expect, it } from "vitest";
import { RangeCalendar } from "../range-calendar";
import { DateField } from "../date-field";
import { TimeField } from "../time-field";
import { DateRangePicker, type DateRangePickerValue } from "./index";
import type { TimeValue } from "../date-input-group/types";

type RangeSlotState = {
  value: DateRangePickerValue;
  timeRange: { start: TimeValue | null; end: TimeValue | null } | null;
  setTimeRange: (value: { start: TimeValue | null; end: TimeValue | null }) => void;
};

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

  it("exposes timeRange and setTimeRange for a zoned date-time range", async () => {
    const start = parseZonedDateTime("2026-02-03T08:45:00[America/Los_Angeles]");
    const end = parseZonedDateTime("2026-02-10T18:45:00[America/Los_Angeles]");
    const value = ref<DateRangePickerValue>({ start, end });
    let state: RangeSlotState | null = null;
    wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              DateRangePicker,
              {
                locale: "en-US",
                granularity: "minute",
                hourCycle: 12,
                modelValue: value.value,
                "onUpdate:modelValue": (next: DateRangePickerValue) => {
                  value.value = next;
                },
              },
              (slot: { state: RangeSlotState }) => {
                state = slot.state;
                const range = slot.state.timeRange;
                return h(
                  "span",
                  { "data-testid": "time" },
                  range?.start && range.end ? `${range.start.hour}:${range.start.minute}-${range.end.hour}:${range.end.minute}` : "none",
                );
              },
            );
        },
      }),
      { attachTo: document.body },
    );
    expect(typeof state!.setTimeRange).toBe("function");
    expect(state!.timeRange?.start?.hour).toBe(8);
    expect(state!.timeRange?.start?.minute).toBe(45);
    expect(state!.timeRange?.end?.hour).toBe(18);
    expect(state!.timeRange?.end?.minute).toBe(45);
    expect(state!.timeRange?.start && "timeZone" in state!.timeRange.start).toBe(true);
    expect(state!.timeRange?.end && "timeZone" in state!.timeRange.end).toBe(true);
    state!.setTimeRange({
      end: state!.timeRange!.end as TimeValue,
      start: start.set({ hour: 15, minute: 5 }),
    });
    await nextTick();
    expect(value.value?.start.year).toBe(2026);
    expect(value.value?.start.month).toBe(2);
    expect(value.value?.start.day).toBe(3);
    expect(value.value?.end.day).toBe(10);
    expect(state!.timeRange?.start?.hour).toBe(15);
    expect(state!.timeRange?.start?.minute).toBe(5);
    expect(state!.timeRange?.end?.hour).toBe(18);
    expect(state!.timeRange?.end?.minute).toBe(45);
    expect(state!.timeRange?.start && "timeZone" in state!.timeRange.start && state!.timeRange.start.timeZone).toBe(
      "America/Los_Angeles",
    );
    expect(state!.timeRange?.end && "timeZone" in state!.timeRange.end && state!.timeRange.end.timeZone).toBe(
      "America/Los_Angeles",
    );
    expect(wrapper.get("[data-testid='time']").text()).toBe("15:5-18:45");
  });

  it("merges a plain Time into each side of the selected range", async () => {
    const start = parseZonedDateTime("2026-02-03T08:45:00[America/Los_Angeles]");
    const end = parseZonedDateTime("2026-02-10T18:45:00[America/Los_Angeles]");
    let state: RangeSlotState | null = null;
    wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              DateRangePicker,
              { granularity: "minute", defaultValue: { start, end } },
              (slot: { state: RangeSlotState }) => {
                state = slot.state;
                return null;
              },
            );
        },
      }),
    );
    state!.setTimeRange({ start: new Time(16, 30), end: new Time(19, 0) });
    await nextTick();
    expect(state!.value?.start).toBeInstanceOf(CalendarDateTime);
    expect(state!.value?.end).toBeInstanceOf(CalendarDateTime);
    expect(state!.value?.start.year).toBe(2026);
    expect(state!.value?.start.month).toBe(2);
    expect(state!.value?.start.day).toBe(3);
    expect(state!.value?.end.day).toBe(10);
    expect(state!.timeRange?.start?.hour).toBe(16);
    expect(state!.timeRange?.start?.minute).toBe(30);
    expect(state!.timeRange?.end?.hour).toBe(19);
    expect(state!.timeRange?.end?.minute).toBe(0);
    expect(state!.value?.start && "timeZone" in state!.value.start).toBe(false);
    expect(state!.value?.end && "timeZone" in state!.value.end).toBe(false);
  });

  it("keeps a date-only range without a timeRange", () => {
    let state: RangeSlotState | null = null;
    wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              DateRangePicker,
              {
                granularity: "day",
                defaultValue: {
                  start: new CalendarDate(2025, 2, 3),
                  end: new CalendarDate(2025, 2, 10),
                },
              },
              (slot: { state: RangeSlotState }) => {
                state = slot.state;
                return null;
              },
            );
        },
      }),
    );
    expect(state!.value?.start).toBeInstanceOf(CalendarDate);
    expect(state!.value?.end).toBeInstanceOf(CalendarDate);
    expect(state!.timeRange).toBeNull();
  });

  it("holds a pending timeRange until both dates are selected", async () => {
    let state: RangeSlotState | null = null;
    wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              DateRangePicker,
              { locale: "en-US", granularity: "minute", shouldForceLeadingZeros: true },
              (slot: { state: RangeSlotState }) => {
                state = slot.state;
                return [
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
                    h(DateField.Suffix, () => h(DateRangePicker.Trigger, () => h(DateRangePicker.TriggerIndicator))),
                  ]),
                  h(DateRangePicker.Popover, () => [
                    h(RangeCalendar, { locale: "en-US", defaultFocusedValue: june }, () => [
                      h(RangeCalendar.Header, () => [
                        h(RangeCalendar.Heading),
                        h(RangeCalendar.NavButton, { slot: "previous" }),
                        h(RangeCalendar.NavButton, { slot: "next" }),
                      ]),
                      h(RangeCalendar.Grid, () => [h(RangeCalendar.GridHeader), h(RangeCalendar.GridBody)]),
                    ]),
                    h(TimeField, {
                      "aria-label": "Start Time",
                      granularity: "minute",
                      value: slot.state.timeRange?.start ?? null,
                      onChange: (next: TimeValue | null) =>
                        slot.state.setTimeRange({
                          end: slot.state.timeRange?.end as TimeValue,
                          start: next as TimeValue,
                        }),
                    }),
                    h(TimeField, {
                      "aria-label": "End Time",
                      granularity: "minute",
                      value: slot.state.timeRange?.end ?? null,
                      onChange: (next: TimeValue | null) =>
                        slot.state.setTimeRange({
                          end: next as TimeValue,
                          start: slot.state.timeRange?.start as TimeValue,
                        }),
                    }),
                  ]),
                ];
              },
            );
        },
      }),
      { attachTo: document.body },
    );
    expect(state!.value).toBeNull();
    expect(state!.timeRange).toBeNull();
    state!.setTimeRange({ start: new Time(9, 15), end: new Time(17, 30) });
    await nextTick();
    expect(state!.value).toBeNull();
    expect(state!.timeRange?.start).toBeInstanceOf(Time);
    expect(state!.timeRange?.start?.hour).toBe(9);
    expect(state!.timeRange?.start?.minute).toBe(15);
    expect(state!.timeRange?.end?.hour).toBe(17);
    expect(state!.timeRange?.end?.minute).toBe(30);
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
    pointerClick(inMonth("18")!);
    await nextTick();
    await flushPromises();
    expect(state!.value?.start).toBeInstanceOf(CalendarDateTime);
    expect(state!.value?.end).toBeInstanceOf(CalendarDateTime);
    expect(state!.value?.start.year).toBe(2024);
    expect(state!.value?.start.month).toBe(6);
    expect(state!.value?.start.day).toBe(10);
    expect(state!.value?.end.day).toBe(18);
    expect(state!.timeRange?.start?.hour).toBe(9);
    expect(state!.timeRange?.start?.minute).toBe(15);
    expect(state!.timeRange?.end?.hour).toBe(17);
    expect(state!.timeRange?.end?.minute).toBe(30);
  });

  it("keeps each side's time when the calendar selects a new range", async () => {
    const start = parseZonedDateTime("2026-02-03T08:45:00[America/Los_Angeles]");
    const end = parseZonedDateTime("2026-02-10T18:45:00[America/Los_Angeles]");
    let state: RangeSlotState | null = null;
    wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              DateRangePicker,
              {
                locale: "en-US",
                granularity: "minute",
                hourCycle: 12,
                defaultValue: { start, end },
              },
              (slot: { state: RangeSlotState }) => {
                state = slot.state;
                return [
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
                    h(DateField.Suffix, () => h(DateRangePicker.Trigger, () => h(DateRangePicker.TriggerIndicator))),
                  ]),
                  h(DateRangePicker.Popover, () =>
                    h(RangeCalendar, { locale: "en-US" }, () => [
                      h(RangeCalendar.Header, () => [
                        h(RangeCalendar.Heading),
                        h(RangeCalendar.NavButton, { slot: "previous" }),
                        h(RangeCalendar.NavButton, { slot: "next" }),
                      ]),
                      h(RangeCalendar.Grid, () => [h(RangeCalendar.GridHeader), h(RangeCalendar.GridBody)]),
                    ]),
                  ),
                ];
              },
            );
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
    pointerClick(inMonth("20")!);
    await nextTick();
    await flushPromises();
    expect(state!.value?.start.year).toBe(2026);
    expect(state!.value?.start.month).toBe(2);
    expect(state!.value?.start.day).toBe(12);
    expect(state!.value?.end.day).toBe(20);
    expect(state!.timeRange?.start?.hour).toBe(8);
    expect(state!.timeRange?.start?.minute).toBe(45);
    expect(state!.timeRange?.end?.hour).toBe(18);
    expect(state!.timeRange?.end?.minute).toBe(45);
    expect(state!.value?.start && "timeZone" in state!.value.start && state!.value.start.timeZone).toBe(
      "America/Los_Angeles",
    );
    expect(state!.value?.end && "timeZone" in state!.value.end && state!.value.end.timeZone).toBe(
      "America/Los_Angeles",
    );
  });
});
