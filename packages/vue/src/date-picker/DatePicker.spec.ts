import { CalendarDate } from "@internationalized/date";
import { flushPromises, mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { afterEach, describe, expect, it } from "vitest";
import { Calendar } from "../calendar";
import { DateField } from "../date-field";
import { DatePicker } from "./index";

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
