import { flushPromises, mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { afterEach, describe, expect, it } from "vitest";
import AllowsNonContiguousRanges from "./range-calendar/AllowsNonContiguousRanges.vue";
import Controlled from "./range-calendar/Controlled.vue";
import ControlledZh from "./range-calendar/ControlledZh.vue";
import AllowsNonContiguousRangesZh from "./range-calendar/AllowsNonContiguousRangesZh.vue";
import AnchorUnavailableDates from "./range-calendar/AnchorUnavailableDates.vue";
import AnchorUnavailableDatesZh from "./range-calendar/AnchorUnavailableDatesZh.vue";
import BookingCalendar from "./range-calendar/BookingCalendar.vue";
import BookingCalendarZh from "./range-calendar/BookingCalendarZh.vue";
import DayView from "./range-calendar/DayView.vue";
import DayViewZh from "./range-calendar/DayViewZh.vue";
import DefaultValue from "./range-calendar/DefaultValue.vue";
import DefaultValueZh from "./range-calendar/DefaultValueZh.vue";
import Disabled from "./range-calendar/Disabled.vue";
import DisabledZh from "./range-calendar/DisabledZh.vue";
import FocusedValue from "./range-calendar/FocusedValue.vue";
import FocusedValueZh from "./range-calendar/FocusedValueZh.vue";
import InternationalCalendar from "./range-calendar/InternationalCalendar.vue";
import InternationalCalendarZh from "./range-calendar/InternationalCalendarZh.vue";
import Invalid from "./range-calendar/Invalid.vue";
import InvalidZh from "./range-calendar/InvalidZh.vue";
import MinMaxDates from "./range-calendar/MinMaxDates.vue";
import MinMaxDatesZh from "./range-calendar/MinMaxDatesZh.vue";
import MultipleMonths from "./range-calendar/MultipleMonths.vue";
import MultipleMonthsZh from "./range-calendar/MultipleMonthsZh.vue";
import ReadOnly from "./range-calendar/ReadOnly.vue";
import ReadOnlyZh from "./range-calendar/ReadOnlyZh.vue";
import UnavailableDates from "./range-calendar/UnavailableDates.vue";
import UnavailableDatesZh from "./range-calendar/UnavailableDatesZh.vue";
import WeekView from "./range-calendar/WeekView.vue";
import WeekViewZh from "./range-calendar/WeekViewZh.vue";
import WeeksInMonth from "./range-calendar/WeeksInMonth.vue";
import WeeksInMonthZh from "./range-calendar/WeeksInMonthZh.vue";
import WithIndicators from "./range-calendar/WithIndicators.vue";
import WithIndicatorsZh from "./range-calendar/WithIndicatorsZh.vue";
import YearPicker from "./range-calendar/YearPicker.vue";
import YearPickerZh from "./range-calendar/YearPickerZh.vue";

afterEach(() => {
  document.body.innerHTML = "";
});

describe("wave 33 range calendar examples", () => {
  it("renders the official English examples", async () => {
    expect(mount(Disabled).text()).toContain("Range calendar is disabled");
    expect(mount(YearPicker).find("[data-slot='calendar-year-picker-trigger']").exists()).toBe(true);
    expect(mount(DefaultValue).find("[data-selected='true']").exists()).toBe(true);
    expect(mount(Controlled).text()).toContain("Selected range: (none)");
    expect(mount(Controlled).text()).toContain("Set Holidays");
    expect(mount(MinMaxDates).text()).toContain("Select dates between today and");
    expect(mount(UnavailableDates).text()).toContain("Some days are unavailable");
    expect(mount(AnchorUnavailableDates).text()).toContain("only dates within 7 days are available");
    expect(mount(WeeksInMonth).text()).toContain("Always shows 6 weeks");
    const weeks = mount(WeekView, { attachTo: document.body });
    expect(weeks.text()).toContain("Visible weeks");
    expect(weeks.get("[data-slot='range-calendar']").classes()).toContain("range-calendar--week-view");
    weeks.get("[data-slot='select-trigger']").element.dispatchEvent(
      new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 1, pointerType: "mouse" }),
    );
    weeks.get("[data-slot='select-trigger']").element.dispatchEvent(
      new PointerEvent("pointerup", { bubbles: true, button: 0, pointerId: 1, pointerType: "mouse" }),
    );
    await nextTick();
    await flushPromises();
    expect(document.body.textContent).toContain("1 week");
    expect(mount(DayView).text()).toContain("Visible days");
    expect(mount(DayView).get("[data-slot='range-calendar']").classes()).toContain("range-calendar--day-view");
    expect(mount(AllowsNonContiguousRanges).text()).toContain("Non-contiguous ranges are allowed");
    expect(mount(ReadOnly).text()).toContain("Range calendar is read-only");
    expect(mount(Invalid).text()).toContain("Maximum stay duration is 1 week");
    expect(mount(FocusedValue).text()).toContain("Focused: 2025-06-15");
    expect(mount(FocusedValue).text()).toContain("Go to Christmas");
    expect(mount(WithIndicators).find("[data-slot='range-calendar-cell-indicator']").exists()).toBe(true);
    expect(mount(BookingCalendar).text()).toContain("Blocked dates");
    expect(mount(BookingCalendar).text()).toContain("Weekend/Unavailable");
    expect(mount(MultipleMonths).findAll("[data-slot='range-calendar-grid']").length).toBe(2);
    const indian = mount(InternationalCalendar);
    await flushPromises();
    expect(indian.get("[data-slot='calendar-year-picker-trigger-heading']").text()).toContain("शक");
    expect(indian.text()).toContain("रवि");
  });

  it("renders the official Chinese examples", async () => {
    expect(mount(DisabledZh).text()).toContain("区间日历已禁用");
    expect(mount(YearPickerZh).find("[data-slot='calendar-year-picker-trigger']").exists()).toBe(true);
    expect(mount(DefaultValueZh).get("[aria-label='行程日期']").exists()).toBe(true);
    expect(mount(ControlledZh).text()).toContain("已选区间： （无）");
    expect(mount(ControlledZh).text()).toContain("设为节假日");
    expect(mount(MinMaxDatesZh).text()).toContain("请在今天与");
    expect(mount(UnavailableDatesZh).text()).toContain("部分日期不可选");
    expect(mount(AnchorUnavailableDatesZh).text()).toContain("仅前后 7 天内的日期可选");
    expect(mount(WeeksInMonthZh).text()).toContain("每月固定显示 6 周");
    expect(mount(WeekViewZh).text()).toContain("可见周数");
    expect(mount(DayViewZh).text()).toContain("可见天数");
    expect(mount(AllowsNonContiguousRangesZh).text()).toContain("允许跨不可选日期选择非连续区间");
    expect(mount(ReadOnlyZh).text()).toContain("区间日历为只读");
    expect(mount(InvalidZh).text()).toContain("最长入住时间为 1 周");
    expect(mount(FocusedValueZh).text()).toContain("聚焦： 2025-06-15");
    expect(mount(WithIndicatorsZh).find("[data-slot='range-calendar-cell-indicator']").exists()).toBe(true);
    expect(mount(BookingCalendarZh).text()).toContain("不可订日期");
    expect(mount(BookingCalendarZh).text()).toContain("周末/不可用");
    expect(mount(MultipleMonthsZh).findAll("[data-slot='range-calendar-grid']").length).toBe(2);
    expect(mount(InternationalCalendarZh).get("[aria-label='行程日期']").exists()).toBe(true);
  });
});
