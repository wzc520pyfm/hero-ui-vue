import { readFileSync } from "node:fs";
import { join } from "node:path";
import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

const wave31Demos = import.meta.glob(
  [
    "./accordion/RenderFunction*.vue",
    "./calendar/{Disabled,ReadOnly,DefaultValue,MinMaxDates,UnavailableDates,WeeksInMonth,WeekView,DayView,FocusedValue,WithIndicators,CustomIcons,BookingCalendar,InternationalCalendar}*.vue",
    "./date-field/{Granularity,RenderFunction}*.vue",
    "./date-picker/{Disabled,WithValidation,FormExample,WithCustomIndicator,RenderFunction,InternationalCalendar,FormatOptions}*.vue",
    "./date-range-picker/{Disabled,Controlled,WithValidation,FormExample,WithCustomIndicator,RenderFunction,InternationalCalendar,FormatOptions}*.vue",
    "./tag-group/{Sizes,Variants,Disabled,SelectionModes,Controlled,WithErrorMessage,WithListData,WithPrefix,WithRemoveButton,RenderFunction}*.vue",
    "./time-field/{WithPrefixIcon,WithSuffixIcon,WithPrefixAndSuffix,OnSurface,WithDescription,Required,Disabled,FullWidth,Invalid,Controlled,FormExample,WithValidation,RenderFunction}*.vue",
  ],
  { eager: true },
);
import AccordionRender from "./accordion/RenderFunction.vue";
import AccordionRenderZh from "./accordion/RenderFunctionZh.vue";
import CalendarBooking from "./calendar/BookingCalendar.vue";
import CalendarDefault from "./calendar/DefaultValue.vue";
import CalendarUnavailable from "./calendar/UnavailableDates.vue";
import DatePickerForm from "./date-picker/FormExample.vue";
import DateRangeControlled from "./date-range-picker/Controlled.vue";
import TagList from "./tag-group/WithListData.vue";
import DateFieldGranularity from "./date-field/Granularity.vue";
import DateFieldRender from "./date-field/RenderFunction.vue";
import DateFieldRenderZh from "./date-field/RenderFunctionZh.vue";
import DatePickerRender from "./date-picker/RenderFunction.vue";
import TagRender from "./tag-group/RenderFunction.vue";
import TagRenderZh from "./tag-group/RenderFunctionZh.vue";
import TagSizes from "./tag-group/Sizes.vue";
import TimeRender from "./time-field/RenderFunction.vue";
import TimeValidation from "./time-field/WithValidation.vue";

const docsRoot = join(import.meta.dirname, "../../../");

describe("wave 31 docs examples", () => {
  it("renders every new example without throwing", () => {
    for (const [path, module] of Object.entries(wave31Demos)) {
      const component = (module as { default: object }).default;
      expect(component, path).toBeTruthy();
      const wrapper = mount(component);
      expect(wrapper.html().length, path).toBeGreaterThan(20);
      wrapper.unmount();
    }
  });

  it("maps the accordion render function onto as and data-custom", () => {
    const english = mount(AccordionRender);
    const root = english.get("[data-slot='accordion']");
    expect(root.element.tagName).toBe("DIV");
    expect(root.attributes("data-custom")).toBe("accordion");
    expect(root.attributes("as")).toBeUndefined();
    expect(english.get("[data-custom='trigger']").element.tagName).toBe("BUTTON");
    expect(english.text()).toContain("How do I place an order?");
    expect(mount(AccordionRenderZh).text()).toContain("如何下单？");
  });

  it("re-exports date parsers through the granularity and default-value examples", () => {
    const granularity = mount(DateFieldGranularity);
    expect(granularity.text()).toContain("Appointment Date");
    expect(granularity.text()).toContain("2/3/2025");
    expect(granularity.text()).toContain("Granularity");
    const field = mount(DateFieldRender);
    const root = field.get("[data-slot='date-field']");
    expect(root.element.tagName).toBe("DIV");
    expect(root.attributes("data-custom")).toBe("date-field");
    expect(root.attributes("as")).toBeUndefined();
    expect(field.get("[data-custom='date-field-label']").element.tagName).toBe("SPAN");
    expect(field.get("[data-custom='date-field-group']").attributes("data-custom")).toBe("date-field-group");
    expect(mount(DateFieldRenderZh).text()).toContain("日期");
    expect(mount(CalendarDefault).text()).toContain("14");
  });

  it("ports tag, time, and picker examples the public API can express", () => {
    expect(mount(TagSizes).text()).toContain("Small");
    expect(mount(TagRender).get("[data-slot='tag-group']").attributes("data-custom")).toBe("foo");
    const tagZh = mount(TagRenderZh);
    expect(tagZh.text()).toContain("资讯");
    expect(tagZh.text()).toContain("旅行");
    expect(tagZh.text()).toContain("游戏");
    expect(tagZh.text()).toContain("购物");
    expect(tagZh.text()).not.toContain("News");
    const rangeValidation = readFileSync(
      join(import.meta.dirname, "date-range-picker/WithValidation.vue"),
      "utf8",
    );
    const rangeForm = readFileSync(join(import.meta.dirname, "date-range-picker/FormExample.vue"), "utf8");
    expect(rangeValidation).toContain("Select a valid range starting today or later.");
    expect(rangeValidation).not.toContain("Please choose a valid range in the future.");
    expect(rangeForm).toContain("Please choose a valid range in the future.");
    expect(mount(TimeRender).get("[data-slot='time-field']").attributes("data-custom")).toBe("foo");
    expect(mount(TimeValidation).text()).toContain("Enter a time between 9:00 AM and 5:00 PM");
    expect(mount(DatePickerRender).get("[data-custom='date-picker-trigger']").element.tagName).toBe("BUTTON");
    expect(mount(CalendarUnavailable).text()).toContain("Weekends are unavailable");
    expect(mount(CalendarBooking).text()).toContain("Has bookings");
    expect(mount(TagList).text()).toContain("Fred");
    expect(mount(DatePickerForm).text()).toContain("Submit");
    expect(mount(DateRangeControlled).text()).toContain("Current value:");
  });

  it("wires the new examples and leaves the dishonest format-options examples out", () => {
    const pages: Array<[string, string[]]> = [
      ["vue/components/accordion.md", ["accordion/RenderFunction"]],
      ["zh/vue/components/accordion.md", ["accordion/RenderFunctionZh"]],
      ["vue/components/tag-group.md", ["tag-group/Sizes", "tag-group/WithListData", "tag-group/RenderFunction"]],
      ["zh/vue/components/tag-group.md", ["tag-group/SizesZh", "tag-group/WithListDataZh"]],
      ["vue/components/calendar.md", ["calendar/BookingCalendar", "calendar/InternationalCalendar", "calendar/WeekView"]],
      ["zh/vue/components/calendar.md", ["calendar/BookingCalendarZh", "calendar/WeekViewZh"]],
      ["vue/components/time-field.md", ["time-field/FormExample", "time-field/RenderFunction"]],
      ["vue/components/date-field.md", ["date-field/Granularity", "date-field/RenderFunction"]],
      ["zh/vue/components/date-field.md", ["date-field/GranularityZh", "date-field/RenderFunctionZh"]],
      ["vue/components/date-picker.md", ["date-picker/WithValidation", "date-picker/FormatOptions", "date-picker/InternationalCalendar"]],
      ["vue/components/date-range-picker.md", ["date-range-picker/Controlled", "date-range-picker/FormatOptions", "date-range-picker/RenderFunction"]],
    ];
    for (const [file, names] of pages) {
      const source = readFileSync(join(docsRoot, file), "utf8");
      for (const name of names) expect(source).toContain(`<Demo name="${name}" />`);
    }
    const picker = readFileSync(join(docsRoot, "vue/components/date-picker.md"), "utf8");
    const pickerZh = readFileSync(join(docsRoot, "zh/vue/components/date-picker.md"), "utf8");
    const range = readFileSync(join(docsRoot, "vue/components/date-range-picker.md"), "utf8");
    const rangeZh = readFileSync(join(docsRoot, "zh/vue/components/date-range-picker.md"), "utf8");
    expect(picker).toContain("### Format Options");
    expect(picker).toContain('<Demo name="date-picker/FormatOptions" />');
    expect(picker).not.toContain("Format Options example stays omitted");
    expect(pickerZh).toContain("### 格式选项");
    expect(pickerZh).toContain('<Demo name="date-picker/FormatOptionsZh" />');
    expect(pickerZh).not.toContain("格式选项示例仍略过");
    expect(range).toContain("### Format Options");
    expect(range).toContain('<Demo name="date-range-picker/FormatOptions" />');
    expect(range).not.toContain("Format Options example stays omitted");
    expect(rangeZh).toContain("### 格式选项");
    expect(rangeZh).toContain('<Demo name="date-range-picker/FormatOptionsZh" />');
    expect(rangeZh).not.toContain("格式选项示例仍略过");
    const css = readFileSync(join(docsRoot, ".vitepress/theme/style.css"), "utf8");
    expect(css).toContain('font-family: "Inter Fallback"');
    expect(css).toContain("size-adjust: 107.12%");
    expect(css).toContain("size-adjust: 134.59%");
    const calendar = readFileSync(join(docsRoot, "vue/components/calendar.md"), "utf8");
    const calendarZh = readFileSync(join(docsRoot, "zh/vue/components/calendar.md"), "utf8");
    expect(calendar).toContain("Set `weeksInMonth` to a fixed value");
    expect(calendar).toContain("The example below shows the Indian calendar system:");
    expect(calendarZh).toContain("将 `weeksInMonth` 设为固定值");
    expect(calendarZh).toContain("以下示例展示印度历法系统：");
    const accordionZh = readFileSync(join(docsRoot, "zh/vue/components/accordion.md"), "utf8");
    expect(accordionZh).toContain("### 表面样式");
    expect(accordionZh).toContain("### 受控组件");
    expect(accordionZh).toContain("### 常见问题布局");
  });
});
