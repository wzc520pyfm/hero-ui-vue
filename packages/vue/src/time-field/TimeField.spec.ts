import { parseZonedDateTime, Time } from "@internationalized/date";
import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";
import { I18nProvider } from "../i18n";
import { TimeField } from "./index";

function DefaultField(extra: Record<string, unknown> = {}) {
  return h(TimeField, { locale: "en-US", hourCycle: 24, shouldForceLeadingZeros: true, ...extra }, () => [
    h(TimeField.Group, () =>
      h(TimeField.Input, null, {
        default: ({ segment }: { segment: { type: string } }) => h(TimeField.Segment, { segment }),
      }),
    ),
  ]);
}

function editable(wrapper: ReturnType<typeof mount>, type: string) {
  return wrapper
    .findAll("[data-slot='date-input-group-segment']")
    .find((item) => item.attributes("data-type") === type)!;
}

describe("TimeField", () => {
  it("renders official time-field classes and hour/minute segments", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () => DefaultField();
        },
      }),
      { attachTo: document.body },
    );
    expect(wrapper.get("[data-slot='time-field']").classes()).toContain("time-field");
    expect(wrapper.get("[data-slot='date-input-group']").classes()).toContain("date-input-group");
    expect(editable(wrapper, "hour").text()).toBe("\u2013\u2013");
    expect(editable(wrapper, "minute").text()).toBe("\u2013\u2013");
    expect(
      wrapper.findAll("[data-slot='date-input-group-segment']").some((item) => item.attributes("data-type") === "second"),
    ).toBe(false);
  });

  it("commits a time value on arrow increment and typable minutes", async () => {
    const value = ref<Time | null>(null);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            DefaultField({
              modelValue: value.value,
              placeholderValue: new Time(9, 30),
              "onUpdate:modelValue": (next: Time | null) => {
                value.value = next;
              },
            });
        },
      }),
      { attachTo: document.body },
    );
    await editable(wrapper, "hour").trigger("keydown", { key: "ArrowUp" });
    await nextTick();
    expect(value.value?.hour).toBe(10);
    expect(value.value?.minute).toBe(30);
    await editable(wrapper, "minute").trigger("keypress", { key: "4" });
    await editable(wrapper, "minute").trigger("keypress", { key: "5" });
    await nextTick();
    expect(value.value?.minute).toBe(45);
  });

  it("shows seconds when granularity is second", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () => DefaultField({ granularity: "second", defaultValue: new Time(1, 2, 3) });
        },
      }),
      { attachTo: document.body },
    );
    expect(editable(wrapper, "second").text()).toBe("03");
  });


  it("defaults hideTimeZone to false and shows a time zone segment for zoned values", () => {
    const zoned = parseZonedDateTime("2024-06-15T14:30:00[America/Los_Angeles]");
    const shown = mount(
      defineComponent({
        setup() {
          return () => DefaultField({ defaultValue: zoned });
        },
      }),
    );
    expect(
      shown
        .findAll("[data-slot='date-input-group-segment']")
        .some((item) => item.attributes("data-type") === "timeZoneName"),
    ).toBe(true);
    shown.unmount();
  });

  it("applies official minValue, maxValue, and validate", () => {
    const tooLate = mount(
      defineComponent({
        setup() {
          return () =>
            DefaultField({
              defaultValue: new Time(18, 0),
              maxValue: new Time(12, 0),
            });
        },
      }),
    );
    expect(tooLate.get("[data-slot='time-field']").attributes("data-invalid")).toBe("true");
    tooLate.unmount();

    const tooEarly = mount(
      defineComponent({
        setup() {
          return () =>
            DefaultField({
              defaultValue: new Time(8, 0),
              minValue: new Time(9, 0),
            });
        },
      }),
    );
    expect(tooEarly.get("[data-slot='time-field']").attributes("data-invalid")).toBe("true");
    tooEarly.unmount();

    const custom = mount(
      defineComponent({
        setup() {
          return () =>
            DefaultField({
              defaultValue: new Time(11, 0),
              validate: (value: Time | null) => (value && value.hour === 11 ? "Closed at 11." : true),
            });
        },
      }),
    );
    expect(custom.get("[data-slot='time-field']").attributes("data-invalid")).toBe("true");
    custom.unmount();
  });

  it("maps official render to as and uses locale placeholders from I18nProvider", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(I18nProvider, { locale: "de-DE" }, () =>
              h(TimeField, { as: "section", "data-custom": "time", hourCycle: 12 }, () =>
                h(TimeField.Group, () =>
                  h(TimeField.Input, null, {
                    default: ({ segment }: { segment: { type: string } }) =>
                      h(TimeField.Segment, { segment }),
                  }),
                ),
              ),
            );
        },
      }),
    );
    const root = wrapper.get("[data-slot='time-field']");
    expect(root.element.tagName).toBe("SECTION");
    expect(root.attributes("data-custom")).toBe("time");
    expect(root.attributes("as")).toBeUndefined();
    expect(editable(wrapper, "hour").text()).toBe("\u2013\u2013");
    expect(editable(wrapper, "dayPeriod").text().length).toBeGreaterThan(0);
    wrapper.unmount();
  });
});
