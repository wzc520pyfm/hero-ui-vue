import { CalendarDate, parseZonedDateTime } from "@internationalized/date";
import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";
import { isWeekend, parseDate, parseTime } from "../index";
import { I18nProvider } from "../i18n";
import { DateField } from "./index";

function DefaultField(extra: Record<string, unknown> = {}) {
  return h(DateField, { locale: "en-US", shouldForceLeadingZeros: true, ...extra }, () => [
    h(DateField.Group, () =>
      h(DateField.Input, null, {
        default: ({ segment }: { segment: { type: string } }) => h(DateField.Segment, { segment }),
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


  it("uses the official { segment } slot payload and keeps legacy v-slot=\"segment\" compatible", () => {
    const officialTypes: string[] = [];
    const legacyTypes: string[] = [];
    const official = mount(
      defineComponent({
        setup() {
          return () =>
            h(DateField, { locale: "en-US" }, () =>
              h(DateField.Group, () =>
                h(DateField.Input, null, {
                  default: (payload: { segment: { type: string }; type?: string }) => {
                    officialTypes.push(payload.segment.type);
                    return h(DateField.Segment, { segment: payload.segment });
                  },
                }),
              ),
            );
        },
      }),
    );
    official.unmount();
    const legacy = mount(
      defineComponent({
        setup() {
          return () =>
            h(DateField, { locale: "en-US" }, () =>
              h(DateField.Group, () =>
                h(DateField.Input, null, {
                  default: (segment: { type: string }) => {
                    legacyTypes.push(segment.type);
                    return h(DateField.Segment, { segment });
                  },
                }),
              ),
            );
        },
      }),
    );
    legacy.unmount();
    expect(officialTypes).toContain("month");
    expect(legacyTypes).toEqual(officialTypes);
  });

  it("defaults hideTimeZone to false so a zoned value shows a time zone segment", () => {
    const zoned = parseZonedDateTime("2024-06-15T14:30:00[America/Los_Angeles]");
    const shown = mount(
      defineComponent({
        setup() {
          return () => DefaultField({ defaultValue: zoned, granularity: "minute" });
        },
      }),
    );
    expect(
      shown
        .findAll("[data-slot='date-input-group-segment']")
        .some((item) => item.attributes("data-type") === "timeZoneName"),
    ).toBe(true);
    shown.unmount();
    const hidden = mount(
      defineComponent({
        setup() {
          return () => DefaultField({ defaultValue: zoned, granularity: "minute", hideTimeZone: true });
        },
      }),
    );
    expect(
      hidden
        .findAll("[data-slot='date-input-group-segment']")
        .some((item) => item.attributes("data-type") === "timeZoneName"),
    ).toBe(false);
    hidden.unmount();
  });

  it("marks the field invalid when the value is outside minValue / maxValue or validate fails", () => {
    const tooEarly = mount(
      defineComponent({
        setup() {
          return () =>
            DefaultField({
              defaultValue: new CalendarDate(2020, 1, 1),
              minValue: new CalendarDate(2024, 1, 1),
            });
        },
      }),
    );
    expect(tooEarly.get("[data-slot='date-field']").attributes("data-invalid")).toBe("true");
    tooEarly.unmount();

    const custom = mount(
      defineComponent({
        setup() {
          return () =>
            DefaultField({
              defaultValue: new CalendarDate(2024, 6, 15),
              validate: (value: CalendarDate | null) =>
                value && value.day === 15 ? "The 15th is reserved." : true,
            });
        },
      }),
    );
    expect(custom.get("[data-slot='date-field']").attributes("data-invalid")).toBe("true");
    custom.unmount();
  });

  it("inherits locale from I18nProvider when the locale prop is omitted", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(I18nProvider, { locale: "de-DE" }, () =>
              h(DateField, { shouldForceLeadingZeros: true, defaultValue: new CalendarDate(2024, 6, 15) }, () =>
                h(DateField.Group, () =>
                  h(DateField.Input, null, {
                    default: ({ segment }: { segment: { type: string } }) =>
                      h(DateField.Segment, { segment }),
                  }),
                ),
              ),
            );
        },
      }),
    );
    const literals = wrapper
      .findAll("[data-slot='date-input-group-segment']")
      .filter((item) => item.attributes("data-type") === "literal")
      .map((item) => item.text());
    expect(literals.join("")).toContain(".");
    wrapper.unmount();
  });

  it("maps official render to as without leaking the prop, and re-exports the date parsers", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(DateField, { as: "section", "data-custom": "date-field", locale: "en-US" }, () => "Date");
        },
      }),
    );
    const root = wrapper.get("[data-slot='date-field']");
    expect(root.element.tagName).toBe("SECTION");
    expect(root.attributes("data-custom")).toBe("date-field");
    expect(root.attributes("as")).toBeUndefined();
    expect(parseDate("2025-02-03").toString()).toBe("2025-02-03");
    expect(parseZonedDateTime("2025-02-03T08:45:00[America/Los_Angeles]").hour).toBe(8);
    expect(parseTime("09:00").hour).toBe(9);
    expect(isWeekend(parseDate("2025-02-08"), "en-US")).toBe(true);
    wrapper.unmount();
  });

  it("uses locale placeholders for an empty field instead of the English fallback", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(I18nProvider, { locale: "de-DE" }, () =>
              h(DateField, { shouldForceLeadingZeros: true }, () =>
                h(DateField.Group, () =>
                  h(DateField.Input, null, {
                    default: ({ segment }: { segment: { type: string } }) =>
                      h(DateField.Segment, { segment }),
                  }),
                ),
              ),
            );
        },
      }),
    );
    expect(editable(wrapper, "day").text()).toBe("tt");
    expect(editable(wrapper, "month").text()).toBe("mm");
    expect(editable(wrapper, "year").text()).toBe("jjjj");
    wrapper.unmount();

    const chinese = mount(
      defineComponent({
        setup() {
          return () =>
            h(I18nProvider, { locale: "zh-CN" }, () =>
              h(DateField, () =>
                h(DateField.Group, () =>
                  h(DateField.Input, null, {
                    default: ({ segment }: { segment: { type: string } }) =>
                      h(DateField.Segment, { segment }),
                  }),
                ),
              ),
            );
        },
      }),
    );
    expect(editable(chinese, "year").text()).toBe("年");
    expect(editable(chinese, "month").text()).toBe("月");
    expect(editable(chinese, "day").text()).toBe("日");
    chinese.unmount();
  });
});
