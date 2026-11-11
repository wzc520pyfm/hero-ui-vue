import { CalendarDate } from "@internationalized/date";
import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";
import { DateField } from "./index";

function DefaultField(extra: Record<string, unknown> = {}) {
  return h(DateField, { locale: "en-US", shouldForceLeadingZeros: true, ...extra }, () => [
    h(DateField.Group, () =>
      h(DateField.Input, null, {
        default: (segment: { type: string }) => h(DateField.Segment, { segment }),
      }),
    ),
  ]);
}

function segments(wrapper: ReturnType<typeof mount>) {
  return wrapper.findAll("[data-slot='date-input-group-segment']");
}

function editable(wrapper: ReturnType<typeof mount>, type: string) {
  return segments(wrapper).find((item) => item.attributes("data-type") === type)!;
}

describe("DateField", () => {
  it("renders official classes, data-slots, and placeholder segments", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () => DefaultField();
        },
      }),
      { attachTo: document.body },
    );
    expect(wrapper.get("[data-slot='date-field']").classes()).toContain("date-field");
    const group = wrapper.get("[data-slot='date-input-group']");
    expect(group.classes()).toContain("date-input-group");
    expect(group.classes()).toContain("date-input-group--primary");
    expect(wrapper.get("[data-slot='date-input-group-input']").classes()).toContain(
      "date-input-group__input",
    );
    const month = editable(wrapper, "month");
    const day = editable(wrapper, "day");
    const year = editable(wrapper, "year");
    expect(month.attributes("data-placeholder")).toBe("true");
    expect(month.text()).toBe("mm");
    expect(day.text()).toBe("dd");
    expect(year.text()).toBe("yyyy");
    expect(segments(wrapper).some((item) => item.attributes("data-type") === "literal")).toBe(true);
  });

  it("commits a value when incrementing a segment and supports v-model", async () => {
    const value = ref<CalendarDate | null>(null);
    const changes: unknown[] = [];
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            DefaultField({
              modelValue: value.value,
              placeholderValue: new CalendarDate(2024, 6, 15),
              "onUpdate:modelValue": (next: CalendarDate | null) => {
                value.value = next;
              },
              onChange: (next: CalendarDate | null) => changes.push(next),
            });
        },
      }),
      { attachTo: document.body },
    );
    const month = editable(wrapper, "month");
    await month.trigger("keydown", { key: "ArrowUp" });
    await nextTick();
    expect(value.value).toBeTruthy();
    expect(value.value?.year).toBe(2024);
    expect(value.value?.month).toBe(7);
    expect(value.value?.day).toBe(15);
    expect(changes).toHaveLength(1);
    expect(editable(wrapper, "month").attributes("data-placeholder")).toBeUndefined();
    expect(editable(wrapper, "month").text()).toBe("07");
  });

  it("types digits into a segment and writes a hidden form value", async () => {
    const value = ref<CalendarDate | null>(new CalendarDate(2024, 1, 5));
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            DefaultField({
              name: "birthday",
              modelValue: value.value,
              "onUpdate:modelValue": (next: CalendarDate | null) => {
                value.value = next;
              },
            });
        },
      }),
      { attachTo: document.body },
    );
    expect(wrapper.get("input[type='hidden']").attributes("name")).toBe("birthday");
    expect(wrapper.get("input[type='hidden']").element).toHaveProperty("value", "2024-01-05");
    const day = editable(wrapper, "day");
    await day.trigger("keypress", { key: "2" });
    await day.trigger("keypress", { key: "8" });
    await nextTick();
    expect(value.value?.day).toBe(28);
    expect(wrapper.get("input[type='hidden']").element).toHaveProperty("value", "2024-01-28");
  });

  it("marks the field required and does not edit when disabled", async () => {
    const value = ref<CalendarDate | null>(new CalendarDate(2024, 6, 15));
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            DefaultField({
              modelValue: value.value,
              "onUpdate:modelValue": (next: CalendarDate | null) => {
                value.value = next;
              },
              isRequired: true,
              isDisabled: true,
            });
        },
      }),
      { attachTo: document.body },
    );
    expect(wrapper.get("[data-slot='date-field']").attributes("data-required")).toBe("true");
    expect(wrapper.get("[data-slot='date-input-group']").attributes("data-disabled")).toBe("true");
    await editable(wrapper, "day").trigger("keydown", { key: "ArrowUp" });
    await nextTick();
    expect(value.value?.day).toBe(15);
  });
});
