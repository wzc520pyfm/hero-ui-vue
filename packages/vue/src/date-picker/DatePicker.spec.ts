import { CalendarDate, CalendarDateTime, Time, parseZonedDateTime, type DateValue } from "@internationalized/date";
import { flushPromises, mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { afterEach, describe, expect, it } from "vitest";
import { Calendar } from "../calendar";
import { DateField } from "../date-field";
import { TimeField } from "../time-field";
import { DatePicker } from "./index";
import type { TimeValue } from "../date-input-group/types";

type PickerSlotState = {
  value: DateValue | null;
  timeValue: TimeValue | null;
  setTimeValue: (value: TimeValue | null) => void;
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

const june = new CalendarDate(2024, 6, 15);

function DefaultPicker(extra: Record<string, unknown> = {}) {
  return h(DatePicker, { locale: "en-US", shouldForceLeadingZeros: true, ...extra }, () => [
    h(DateField.Group, () => [
      h(DateField.Input, null, {
        default: ({ segment }: { segment: { type: string } }) => h(DateField.Segment, { segment }),
      }),
      h(DateField.Suffix, () =>
        h(DatePicker.Trigger, () => h(DatePicker.TriggerIndicator)),
      ),
    ]),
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
}

let wrapper: ReturnType<typeof mount> | undefined;

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
});

describe("DatePicker", () => {
  it("renders official classes and opens the popover from the trigger", async () => {
    wrapper = mount(
      defineComponent({
        setup() {
          return () => DefaultPicker();
        },
      }),
      { attachTo: document.body },
    );
    const root = wrapper.get("[data-slot='date-picker']");
    expect(root.classes()).toContain("date-picker");
    expect(wrapper.get("[data-slot='date-input-group']").classes()).toContain("date-input-group");
    const trigger = wrapper.get("[data-slot='date-picker-trigger']");
    expect(trigger.classes()).toContain("date-picker__trigger");
    expect(wrapper.get("[data-slot='date-picker-trigger-indicator']").exists()).toBe(true);
    expect(document.querySelector("[data-slot='date-picker-popover']")).toBeNull();
    pointerClick(trigger.element);
    await nextTick();
    await flushPromises();
    const popover = document.querySelector("[data-slot='date-picker-popover']");
    expect(popover).not.toBeNull();
    expect(popover!.className).toContain("date-picker__popover");
    expect(document.querySelector("[data-slot='calendar']")).not.toBeNull();
  });

  it("selects a calendar date into v-model and closes the popover", async () => {
    const value = ref<CalendarDate | null>(null);
    wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            DefaultPicker({
              modelValue: value.value,
              "onUpdate:modelValue": (next: CalendarDate | null) => {
                value.value = next;
              },
            });
        },
      }),
      { attachTo: document.body },
    );
    pointerClick(wrapper.get("[data-slot='date-picker-trigger']").element);
    await nextTick();
    await flushPromises();
    const cell = [...document.querySelectorAll("[data-slot='calendar-cell']")].find(
      (item) => item.textContent === "18" && item.getAttribute("data-outside-month") !== "true",
    );
    expect(cell).toBeTruthy();
    pointerClick(cell!);
    await nextTick();
    await flushPromises();
    expect(value.value?.year).toBe(2024);
    expect(value.value?.month).toBe(6);
    expect(value.value?.day).toBe(18);
    expect(document.querySelector("[data-slot='date-picker-popover']")?.getAttribute("data-exiting")).toBe("true");
    await new Promise((resolve) => setTimeout(resolve, 350));
    expect(document.querySelector("[data-slot='date-picker-popover']")).toBeNull();
    expect(wrapper.get("[data-type='day']").text()).toBe("18");
  });

  it("exposes timeValue and setTimeValue for a zoned date-time", async () => {
    const initial = parseZonedDateTime("2026-02-03T08:45:00[America/Los_Angeles]");
    const value = ref<DateValue | null>(initial);
    let state: PickerSlotState | null = null;
    wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              DatePicker,
              {
                locale: "en-US",
                granularity: "minute",
                hourCycle: 12,
                modelValue: value.value,
                "onUpdate:modelValue": (next: DateValue | null) => {
                  value.value = next;
                },
              },
              (slot: { state: PickerSlotState }) => {
                state = slot.state;
                const time = slot.state.timeValue;
                return h("span", { "data-testid": "time" }, time ? `${time.hour}:${time.minute}` : "none");
              },
            );
        },
      }),
      { attachTo: document.body },
    );
    expect(typeof state!.setTimeValue).toBe("function");
    expect(state!.timeValue?.hour).toBe(8);
    expect(state!.timeValue?.minute).toBe(45);
    expect("timeZone" in state!.timeValue!).toBe(true);
    state!.setTimeValue(initial.set({ hour: 15, minute: 5 }));
    await nextTick();
    expect(value.value?.year).toBe(2026);
    expect(value.value?.month).toBe(2);
    expect(value.value?.day).toBe(3);
    expect(state!.timeValue?.hour).toBe(15);
    expect(state!.timeValue?.minute).toBe(5);
    expect(state!.timeValue && "timeZone" in state!.timeValue && state!.timeValue.timeZone).toBe(
      "America/Los_Angeles",
    );
    expect(wrapper.get("[data-testid='time']").text()).toBe("15:5");
    state!.setTimeValue(null);
    await nextTick();
    expect(state!.timeValue?.hour).toBe(15);
  });

  it("merges a plain Time into the selected date", async () => {
    const initial = parseZonedDateTime("2026-02-03T08:45:00[America/Los_Angeles]");
    let state: PickerSlotState | null = null;
    wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(DatePicker, { granularity: "minute", defaultValue: initial }, (slot: { state: PickerSlotState }) => {
              state = slot.state;
              return null;
            });
        },
      }),
    );
    state!.setTimeValue(new Time(16, 30));
    await nextTick();
    expect(state!.value).toBeInstanceOf(CalendarDateTime);
    expect(state!.value?.year).toBe(2026);
    expect(state!.value?.month).toBe(2);
    expect(state!.value?.day).toBe(3);
    expect(state!.timeValue?.hour).toBe(16);
    expect(state!.timeValue?.minute).toBe(30);
    expect(state!.value && "timeZone" in state!.value).toBe(false);
  });

  it("keeps a date-only value without a timeValue", () => {
    let state: PickerSlotState | null = null;
    wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              DatePicker,
              { granularity: "day", defaultValue: new CalendarDate(2026, 2, 3) },
              (slot: { state: PickerSlotState }) => {
                state = slot.state;
                return null;
              },
            );
        },
      }),
    );
    expect(state!.value).toBeInstanceOf(CalendarDate);
    expect(state!.timeValue).toBeNull();
  });

  it("holds a pending timeValue until a date is selected", async () => {
    let state: PickerSlotState | null = null;
    wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              DatePicker,
              { locale: "en-US", granularity: "minute", shouldForceLeadingZeros: true },
              (slot: { state: PickerSlotState }) => {
                state = slot.state;
                return [
                  h(DateField.Group, () => [
                    h(DateField.Input, null, {
                      default: ({ segment }: { segment: { type: string } }) => h(DateField.Segment, { segment }),
                    }),
                    h(DateField.Suffix, () => h(DatePicker.Trigger, () => h(DatePicker.TriggerIndicator))),
                  ]),
                  h(DatePicker.Popover, () => [
                    h(Calendar, { locale: "en-US", defaultFocusedValue: june }, () => [
                      h(Calendar.Header, () => [
                        h(Calendar.Heading),
                        h(Calendar.NavButton, { slot: "previous" }),
                        h(Calendar.NavButton, { slot: "next" }),
                      ]),
                      h(Calendar.Grid, () => [h(Calendar.GridHeader), h(Calendar.GridBody)]),
                    ]),
                    h(
                      TimeField,
                      {
                        "aria-label": "Time",
                        granularity: "minute",
                        value: slot.state.timeValue,
                        onChange: (next: TimeValue | null) => slot.state.setTimeValue(next),
                      },
                      () => h(TimeField.Group, () => h(TimeField.Input)),
                    ),
                  ]),
                ];
              },
            );
        },
      }),
      { attachTo: document.body },
    );
    expect(state!.value).toBeNull();
    expect(state!.timeValue).toBeNull();
    state!.setTimeValue(new Time(9, 15));
    await nextTick();
    expect(state!.value).toBeNull();
    expect(state!.timeValue).toBeInstanceOf(Time);
    expect(state!.timeValue?.hour).toBe(9);
    expect(state!.timeValue?.minute).toBe(15);
    pointerClick(wrapper.get("[data-slot='date-picker-trigger']").element);
    await nextTick();
    await flushPromises();
    const cell = [...document.querySelectorAll("[data-slot='calendar-cell']")].find(
      (item) => item.textContent === "18" && item.getAttribute("data-outside-month") !== "true",
    );
    expect(cell).toBeTruthy();
    pointerClick(cell!);
    await nextTick();
    await flushPromises();
    expect(state!.value).toBeInstanceOf(CalendarDateTime);
    expect(state!.value?.year).toBe(2024);
    expect(state!.value?.month).toBe(6);
    expect(state!.value?.day).toBe(18);
    expect(state!.timeValue?.hour).toBe(9);
    expect(state!.timeValue?.minute).toBe(15);
  });

  it("keeps the existing time when the calendar selects a new day", async () => {
    const initial = parseZonedDateTime("2026-02-03T08:45:00[America/Los_Angeles]");
    let state: PickerSlotState | null = null;
    wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              DatePicker,
              {
                locale: "en-US",
                granularity: "minute",
                hourCycle: 12,
                defaultValue: initial,
              },
              (slot: { state: PickerSlotState }) => {
                state = slot.state;
                return [
                  h(DateField.Group, () => [
                    h(DateField.Input, null, {
                      default: ({ segment }: { segment: { type: string } }) => h(DateField.Segment, { segment }),
                    }),
                    h(DateField.Suffix, () => h(DatePicker.Trigger, () => h(DatePicker.TriggerIndicator))),
                  ]),
                  h(DatePicker.Popover, () =>
                    h(Calendar, { locale: "en-US" }, () => [
                      h(Calendar.Header, () => [
                        h(Calendar.Heading),
                        h(Calendar.NavButton, { slot: "previous" }),
                        h(Calendar.NavButton, { slot: "next" }),
                      ]),
                      h(Calendar.Grid, () => [h(Calendar.GridHeader), h(Calendar.GridBody)]),
                    ]),
                  ),
                ];
              },
            );
        },
      }),
      { attachTo: document.body },
    );
    pointerClick(wrapper.get("[data-slot='date-picker-trigger']").element);
    await nextTick();
    await flushPromises();
    const cell = [...document.querySelectorAll("[data-slot='calendar-cell']")].find(
      (item) => item.textContent === "18" && item.getAttribute("data-outside-month") !== "true",
    );
    expect(cell).toBeTruthy();
    pointerClick(cell!);
    await nextTick();
    await flushPromises();
    expect(state!.value?.year).toBe(2026);
    expect(state!.value?.month).toBe(2);
    expect(state!.value?.day).toBe(18);
    expect(state!.timeValue?.hour).toBe(8);
    expect(state!.timeValue?.minute).toBe(45);
    expect(state!.value && "timeZone" in state!.value && state!.value.timeZone).toBe("America/Los_Angeles");
  });

  it("anchors the popover to the date field group", async () => {
    function stubRect(el: Element, box: { left: number; top: number; width: number; height: number }) {
      el.getBoundingClientRect = () =>
        ({
          x: box.left,
          y: box.top,
          left: box.left,
          top: box.top,
          width: box.width,
          height: box.height,
          right: box.left + box.width,
          bottom: box.top + box.height,
          toJSON() {
            return {};
          },
        }) as DOMRect;
    }
    wrapper = mount(
      defineComponent({
        setup() {
          return () => DefaultPicker();
        },
      }),
      { attachTo: document.body },
    );
    const group = wrapper.get("[data-slot='date-input-group']").element;
    const button = wrapper.get("[data-slot='date-picker-trigger']").element;
    stubRect(group, { left: 100, top: 40, width: 288, height: 36 });
    stubRect(button, { left: 360, top: 40, width: 28, height: 36 });
    pointerClick(button);
    await nextTick();
    await flushPromises();
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const popover = document.querySelector("[data-slot='date-picker-popover']") as HTMLElement;
    const left = Number.parseFloat(popover.style.left);
    const center = left + popover.offsetWidth / 2;
    expect(Math.abs(center - (100 + 144))).toBeLessThan(2);
    expect(Math.abs(center - (360 + 14))).toBeGreaterThan(50);
  });

  it("maps official render to as without leaking the prop", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () => h(DatePicker, { as: "section", "data-custom": "picker" }, () => "Date");
        },
      }),
    );
    const root = wrapper.get("[data-slot='date-picker']");
    expect(root.element.tagName).toBe("SECTION");
    expect(root.attributes("data-custom")).toBe("picker");
    expect(root.attributes("as")).toBeUndefined();
    wrapper.unmount();
  });
});
