import { CalendarDate } from "@internationalized/date";
import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";
import { I18nProvider } from "../i18n";
import { Calendar } from "./index";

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

function DefaultCalendar(extra: Record<string, unknown> = {}) {
  return h(Calendar, { locale: "en-US", defaultFocusedValue: june, ...extra }, () => [
    h(Calendar.Header, () => [
      h(Calendar.Heading),
      h(Calendar.NavButton, { slot: "previous" }),
      h(Calendar.NavButton, { slot: "next" }),
    ]),
    h(Calendar.Grid, () => [h(Calendar.GridHeader), h(Calendar.GridBody)]),
  ]);
}

describe("Calendar", () => {
  it("renders official classes, data-slots, and the focused month", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () => DefaultCalendar();
        },
      }),
      { attachTo: document.body },
    );
    const root = wrapper.get("[data-slot='calendar']");
    expect(root.classes()).toContain("calendar");
    expect(wrapper.get("[data-slot='calendar-header']").classes()).toContain("calendar__header");
    expect(wrapper.get("[data-slot='calendar-heading']").text()).toMatch(/June 2024/);
    expect(wrapper.get("[data-slot='calendar-grid']").classes()).toContain("calendar__grid");
    const cells = wrapper.findAll("[data-slot='calendar-cell']");
    expect(cells.length).toBeGreaterThanOrEqual(28);
    const focused = wrapper.get("[data-focused='true']");
    expect(focused.text()).toBe("15");
    const navs = wrapper.findAll("[data-slot='calendar-nav-button']");
    expect(navs).toHaveLength(2);
    expect(navs[0]!.attributes("slot")).toBe("previous");
    expect(navs[1]!.attributes("slot")).toBe("next");
    expect(navs[0]!.find("[data-slot='calendar-nav-button-icon']").exists()).toBe(true);
  });

  it("returns onChange in the value calendar when the display locale uses another calendar", async () => {
    const value = ref<CalendarDate | null>(new CalendarDate(2024, 6, 15));
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(I18nProvider, { locale: "hi-IN-u-ca-indian" }, () =>
              h(
                Calendar,
                {
                  modelValue: value.value,
                  "onUpdate:modelValue": (next: CalendarDate | null) => {
                    value.value = next;
                  },
                  defaultFocusedValue: june,
                },
                () => [
                  h(Calendar.Header, () => [
                    h(Calendar.Heading),
                    h(Calendar.NavButton, { slot: "previous" }),
                    h(Calendar.NavButton, { slot: "next" }),
                  ]),
                  h(Calendar.Grid, () => [h(Calendar.GridHeader), h(Calendar.GridBody)]),
                ],
              ),
            );
        },
      }),
      { attachTo: document.body },
    );
    const cell = wrapper
      .findAll("[data-slot='calendar-cell']")
      .find((item) => item.attributes("data-outside-month") !== "true");
    expect(cell).toBeTruthy();
    pointerClick(cell!.element);
    await nextTick();
    expect(value.value?.calendar.identifier).toBe("gregory");
    wrapper.unmount();
  });

  it("selects a date through v-model and change", async () => {
    const value = ref<CalendarDate | null>(null);
    const changes: unknown[] = [];
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            DefaultCalendar({
              modelValue: value.value,
              "onUpdate:modelValue": (next: CalendarDate | null) => {
                value.value = next;
              },
              onChange: (next: CalendarDate | null) => changes.push(next),
            });
        },
      }),
      { attachTo: document.body },
    );
    const cell = wrapper
      .findAll("[data-slot='calendar-cell']")
      .find((item) => item.text() === "18" && item.attributes("data-outside-month") !== "true");
    expect(cell).toBeTruthy();
    pointerClick(cell!.element);
    await nextTick();
    expect(value.value).toBeTruthy();
    expect(value.value?.year).toBe(2024);
    expect(value.value?.month).toBe(6);
    expect(value.value?.day).toBe(18);
    expect(changes).toHaveLength(1);
    expect(cell!.attributes("data-selected")).toBe("true");
  });

  it("navigates months with next/previous buttons", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () => DefaultCalendar();
        },
      }),
      { attachTo: document.body },
    );
    const next = wrapper
      .findAll("[data-slot='calendar-nav-button']")
      .find((item) => item.attributes("slot") === "next")!;
    pointerClick(next.element);
    await nextTick();
    expect(wrapper.get("[data-slot='calendar-heading']").text()).toMatch(/July 2024/);
    const prev = wrapper
      .findAll("[data-slot='calendar-nav-button']")
      .find((item) => item.attributes("slot") === "previous")!;
    pointerClick(prev.element);
    await nextTick();
    expect(wrapper.get("[data-slot='calendar-heading']").text()).toMatch(/June 2024/);
  });

  it("supports multiple selection and keyboard arrows", async () => {
    const value = ref<CalendarDate[] | null>(null);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            DefaultCalendar({
              selectionMode: "multiple",
              modelValue: value.value,
              "onUpdate:modelValue": (next: CalendarDate[] | null) => {
                value.value = next;
              },
            });
        },
      }),
      { attachTo: document.body },
    );
    const day = (n: string) =>
      wrapper
        .findAll("[data-slot='calendar-cell']")
        .find((item) => item.text() === n && item.attributes("data-outside-month") !== "true")!;
    pointerClick(day("10").element);
    await nextTick();
    pointerClick(day("12").element);
    await nextTick();
    expect(value.value).toHaveLength(2);
    expect(day("10").attributes("data-selected")).toBe("true");
    expect(day("12").attributes("data-selected")).toBe("true");

    await wrapper.get("[data-slot='calendar']").trigger("keydown", { key: "ArrowRight" });
    expect(wrapper.get("[data-focused='true']").text()).toBe("13");
  });

  it("opens the year picker and focuses a selected year", async () => {
    const open = ref(false);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Calendar,
              {
                locale: "en-US",
                defaultFocusedValue: june,
                isYearPickerOpen: open.value,
                "onUpdate:isYearPickerOpen": (next: boolean) => {
                  open.value = next;
                },
              },
              () => [
                h(Calendar.Header, () => [
                  h(Calendar.Heading),
                  h(Calendar.YearPickerTrigger, () => [
                    h(Calendar.YearPickerTriggerHeading),
                    h(Calendar.YearPickerTriggerIndicator),
                  ]),
                  h(Calendar.NavButton, { slot: "previous" }),
                  h(Calendar.NavButton, { slot: "next" }),
                ]),
                h(Calendar.Grid, () => [h(Calendar.GridHeader), h(Calendar.GridBody)]),
                h(Calendar.YearPickerGrid, { visibleYears: 12 }, () =>
                  h(Calendar.YearPickerGridBody),
                ),
              ],
            );
        },
      }),
      { attachTo: document.body },
    );
    const trigger = wrapper.get("[data-slot='calendar-year-picker-trigger']");
    expect(trigger.classes()).toContain("calendar-year-picker__trigger");
    expect(wrapper.get("[data-slot='calendar-year-picker-trigger-heading']").text()).toMatch(
      /June 2024/,
    );
    pointerClick(trigger.element);
    await nextTick();
    expect(open.value).toBe(true);
    expect(wrapper.get("[data-slot='calendar']").attributes("data-open")).toBe("true");
    const years = wrapper.findAll("[data-slot='calendar-year-picker-year-cell']");
    expect(years.length).toBe(12);
    const y2025 = years.find((item) => item.text() === "2025")!;
    pointerClick(y2025.element);
    await nextTick();
    expect(open.value).toBe(false);
    expect(wrapper.get("[data-slot='calendar-heading']").text()).toMatch(/June 2025/);
  });

  it("does not select unavailable or disabled dates", async () => {
    const value = ref<CalendarDate | null>(null);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            DefaultCalendar({
              modelValue: value.value,
              "onUpdate:modelValue": (next: CalendarDate | null) => {
                value.value = next;
              },
              isDateUnavailable: (date: CalendarDate) => date.day === 20,
              minValue: new CalendarDate(2024, 6, 1),
              maxValue: new CalendarDate(2024, 6, 30),
            });
        },
      }),
      { attachTo: document.body },
    );
    const day = (n: string) =>
      wrapper
        .findAll("[data-slot='calendar-cell']")
        .find((item) => item.text() === n && item.attributes("data-outside-month") !== "true")!;
    expect(day("20").attributes("data-unavailable")).toBe("true");
    pointerClick(day("20").element);
    await nextTick();
    expect(value.value).toBeNull();
  });


  it("applies official calendar--week-view and calendar--day-view root classes", () => {
    const week = mount(
      defineComponent({
        setup() {
          return () => DefaultCalendar({ visibleDuration: { weeks: 2 } });
        },
      }),
    );
    expect(week.get("[data-slot='calendar']").classes()).toContain("calendar--week-view");
    expect(week.get("[data-slot='calendar']").classes()).not.toContain("calendar--day-view");
    week.unmount();

    const day = mount(
      defineComponent({
        setup() {
          return () => DefaultCalendar({ visibleDuration: { days: 7 } });
        },
      }),
    );
    expect(day.get("[data-slot='calendar']").classes()).toContain("calendar--day-view");
    expect(day.get("[data-slot='calendar']").classes()).not.toContain("calendar--week-view");
    day.unmount();
  });

  it("inherits locale from I18nProvider when the calendar locale prop is omitted", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(I18nProvider, { locale: "de-DE" }, () =>
              h(Calendar, { defaultFocusedValue: june }, () => [
                h(Calendar.Header, () => [
                  h(Calendar.Heading),
                  h(Calendar.NavButton, { slot: "previous" }),
                  h(Calendar.NavButton, { slot: "next" }),
                ]),
                h(Calendar.Grid, () => [h(Calendar.GridHeader), h(Calendar.GridBody)]),
              ]),
            );
        },
      }),
    );
    expect(wrapper.get("[data-slot='calendar-heading']").text()).toMatch(/Juni 2024/);
    wrapper.unmount();
  });

  it("defaults YearPickerGrid visibleYears to 20, or the min/max year span, and honors format", async () => {
    const open = ref(true);
    const defaultCount = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Calendar,
              {
                locale: "en-US",
                defaultFocusedValue: june,
                isYearPickerOpen: open.value,
              },
              () => [
                h(Calendar.Header, () => [
                  h(Calendar.Heading),
                  h(Calendar.YearPickerTrigger, () => [
                    h(Calendar.YearPickerTriggerHeading),
                    h(Calendar.YearPickerTriggerIndicator),
                  ]),
                ]),
                h(Calendar.Grid, () => [h(Calendar.GridHeader), h(Calendar.GridBody)]),
                h(Calendar.YearPickerGrid, () => h(Calendar.YearPickerGridBody)),
              ],
            );
        },
      }),
    );
    expect(defaultCount.findAll("[data-slot='calendar-year-picker-year-cell']")).toHaveLength(20);
    defaultCount.unmount();

    const span = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Calendar,
              {
                locale: "en-US",
                defaultFocusedValue: june,
                isYearPickerOpen: true,
                minValue: new CalendarDate(2020, 1, 1),
                maxValue: new CalendarDate(2025, 12, 31),
              },
              () => [
                h(Calendar.Header, () => h(Calendar.Heading)),
                h(Calendar.Grid, () => [h(Calendar.GridHeader), h(Calendar.GridBody)]),
                h(Calendar.YearPickerGrid, () => h(Calendar.YearPickerGridBody)),
              ],
            );
        },
      }),
    );
    const spanYears = span.findAll("[data-slot='calendar-year-picker-year-cell']");
    expect(spanYears).toHaveLength(6);
    expect(spanYears.map((item) => item.text())).toEqual(["2020", "2021", "2022", "2023", "2024", "2025"]);
    span.unmount();

    const formatted = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Calendar,
              {
                locale: "en-US",
                defaultFocusedValue: june,
                isYearPickerOpen: true,
                minValue: new CalendarDate(2024, 1, 1),
                maxValue: new CalendarDate(2025, 12, 31),
              },
              () => [
                h(Calendar.Header, () => h(Calendar.Heading)),
                h(Calendar.Grid, () => [h(Calendar.GridHeader), h(Calendar.GridBody)]),
                h(
                  Calendar.YearPickerGrid,
                  { format: { year: "2-digit" } },
                  () => h(Calendar.YearPickerGridBody),
                ),
              ],
            );
        },
      }),
    );
    expect(formatted.findAll("[data-slot='calendar-year-picker-year-cell']").map((item) => item.text())).toEqual([
      "24",
      "25",
    ]);
    formatted.unmount();
  });
});
