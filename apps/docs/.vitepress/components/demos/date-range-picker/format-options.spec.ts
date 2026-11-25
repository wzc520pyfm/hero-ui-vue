import { readFileSync } from "node:fs";
import { join } from "node:path";
import { flushPromises, mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import FormatOptions from "./FormatOptions.vue";
import FormatOptionsZh from "./FormatOptionsZh.vue";

const docsRoot = join(import.meta.dirname, "../../../../");

function pointerClick(el: Element) {
  el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 1, pointerType: "mouse" }));
  el.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, button: 0, pointerId: 1, pointerType: "mouse" }));
}

describe("DateRangePicker format options", () => {
  it("documents the official example in English and Chinese", () => {
    const english = readFileSync(join(docsRoot, "vue/components/date-range-picker.md"), "utf8");
    const chinese = readFileSync(join(docsRoot, "zh/vue/components/date-range-picker.md"), "utf8");
    expect(english).toContain("### Format Options");
    expect(english).toContain(
      "Control how DateRangePicker values are displayed with props such as `granularity`, `hourCycle`, `hideTimeZone`, and `shouldForceLeadingZeros`.",
    );
    expect(english).toContain('<Demo name="date-range-picker/FormatOptions" />');
    expect(english.indexOf("### Format Options")).toBeGreaterThan(english.indexOf("### Validation"));
    expect(english.indexOf("### Format Options")).toBeLessThan(english.indexOf("### Form Example"));
    expect(english).not.toContain("Format Options example stays omitted");
    expect(english).toContain("state.timeRange");
    expect(english).toContain("state.setTimeRange");
    expect(chinese).toContain("### 格式选项");
    expect(chinese).toContain(
      "使用 `granularity`、`hourCycle`、`hideTimeZone`、`shouldForceLeadingZeros` 等 props 控制 DateRangePicker 值的显示方式。",
    );
    expect(chinese).toContain('<Demo name="date-range-picker/FormatOptionsZh" />');
    expect(chinese.indexOf("### 格式选项")).toBeGreaterThan(chinese.indexOf("### 表单校验"));
    expect(chinese.indexOf("### 格式选项")).toBeLessThan(chinese.indexOf("### 表单示例"));
    expect(chinese).not.toContain("格式选项示例仍略过");
    expect(chinese).toContain("state.timeRange");
    expect(chinese).toContain("state.setTimeRange");
  });

  it("matches the official range, time, and control copy", () => {
    const english = readFileSync(join(import.meta.dirname, "FormatOptions.vue"), "utf8");
    const chinese = readFileSync(join(import.meta.dirname, "FormatOptionsZh.vue"), "utf8");
    expect(english).toContain('parseDate("2025-02-10")');
    expect(english).toContain('parseDate("2025-02-03")');
    expect(english).toContain("parseZonedDateTime(`2026-02-10T18:45:00[${localTimeZone}]`)");
    expect(english).toContain("parseZonedDateTime(`2026-02-03T08:45:00[${localTimeZone}]`)");
    expect(english).toContain('ref<Granularity>("minute")');
    expect(english).toContain("ref<HourCycle>(12)");
    expect(english).toContain("state.timeRange?.start");
    expect(english).toContain("state.timeRange?.end");
    expect(english).toContain("state.setTimeRange");
    expect(english).toContain(">Date range<");
    expect(english).toContain('aria-label="Trip dates"');
    expect(english).toContain('aria-label="Start Time"');
    expect(english).toContain('aria-label="End Time"');
    expect(english).toContain(">Start Time<");
    expect(english).toContain(">End Time<");
    expect(english).toContain("Selected:");
    expect(english).toContain("No date selected");
    expect(english).toContain(">Format Options<");
    expect(english).toContain(">Granularity<");
    expect(english).toContain(">Hour cycle<");
    expect(english).toContain("Hide timezone");
    expect(english).toContain("Force leading zeros");
    expect(english).toContain('{ label: "Day", value: "day" }');
    expect(english).toContain('{ label: "12-hour", value: 12 }');
    expect(english).toContain('{ label: "24-hour", value: 24 }');
    expect(chinese).toContain(">日期范围<");
    expect(chinese).toContain('aria-label="出行日期"');
    expect(chinese).toContain('aria-label="开始时间"');
    expect(chinese).toContain('aria-label="结束时间"');
    expect(chinese).toContain(">开始时间<");
    expect(chinese).toContain(">结束时间<");
    expect(chinese).toContain("已选：");
    expect(chinese).toContain("未选择日期");
    expect(chinese).toContain(">格式选项<");
    expect(chinese).toContain(">粒度<");
    expect(chinese).toContain(">小时制<");
    expect(chinese).toContain("隐藏时区");
    expect(chinese).toContain("强制前导零");
    expect(chinese).toContain('{ label: "日", value: "day" }');
    expect(chinese).toContain('{ label: "12 小时制", value: 12 }');
    expect(chinese).toContain('{ label: "24 小时制", value: 24 }');
    expect(chinese).toContain("state.timeRange?.start");
    expect(chinese).toContain("state.setTimeRange");
  });

  it("renders both time fields from the picker slot and updates the start time", async () => {
    const english = mount(FormatOptions, { attachTo: document.body });
    await flushPromises();
    expect(english.text()).toContain("Date range");
    expect(english.text()).toContain("Granularity");
    expect(english.text()).toContain("Hour cycle");
    expect(english.text()).toContain("Hide timezone");
    expect(english.text()).toContain("Force leading zeros");
    expect(english.text()).toContain("Format Options");
    expect(english.text()).toContain("Minute");
    expect(english.text()).toContain("12-hour");
    const inputs = english.findAll("[data-slot='date-input-group-input']");
    expect(inputs).toHaveLength(2);
    expect(inputs[0]!.get("[data-type='day']").text()).toMatch(/3/);
    expect(inputs[0]!.get("[data-type='hour']").text()).toMatch(/8/);
    expect(inputs[0]!.get("[data-type='minute']").text()).toBe("45");
    expect(inputs[1]!.get("[data-type='day']").text()).toMatch(/10/);
    expect(inputs[1]!.get("[data-type='minute']").text()).toBe("45");
    pointerClick(english.get("[data-slot='date-range-picker-trigger']").element);
    await english.vm.$nextTick();
    await flushPromises();
    const popover = document.querySelector("[data-slot='date-range-picker-popover']");
    expect(popover?.textContent).toContain("Start Time");
    expect(popover?.textContent).toContain("End Time");
    expect(popover?.textContent).toContain("Selected:");
    expect(popover?.textContent).toContain("2026");
    const timeFields = popover?.querySelectorAll("[data-slot='time-field']");
    expect(timeFields?.length).toBe(2);
    const startHour = timeFields?.[0]?.querySelector("[data-type='hour']");
    const endHour = timeFields?.[1]?.querySelector("[data-type='hour']");
    expect(startHour?.textContent).toMatch(/8/);
    expect(endHour?.textContent).toMatch(/6|18/);
    startHour?.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true }));
    await flushPromises();
    expect(timeFields?.[0]?.querySelector("[data-type='hour']")?.textContent).toMatch(/9/);
    expect(inputs[0]!.get("[data-type='hour']").text()).toMatch(/9/);
    expect(inputs[0]!.get("[data-type='minute']").text()).toBe("45");
    expect(inputs[1]!.get("[data-type='minute']").text()).toBe("45");
    expect(timeFields?.[1]?.querySelector("[data-type='hour']")?.textContent).toMatch(/6|18/);
    english.unmount();

    const chinese = mount(FormatOptionsZh, { attachTo: document.body });
    expect(chinese.text()).toContain("日期范围");
    expect(chinese.text()).toContain("粒度");
    expect(chinese.text()).toContain("小时制");
    expect(chinese.text()).toContain("隐藏时区");
    expect(chinese.text()).toContain("强制前导零");
    expect(chinese.text()).toContain("格式选项");
    const chineseInputs = chinese.findAll("[data-slot='date-input-group-input']");
    expect(chineseInputs[0]!.get("[data-type='hour']").text()).toMatch(/8/);
    expect(chineseInputs[1]!.get("[data-type='minute']").text()).toBe("45");
    chinese.unmount();
  });
});
