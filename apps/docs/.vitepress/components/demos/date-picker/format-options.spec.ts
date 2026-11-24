import { readFileSync } from "node:fs";
import { join } from "node:path";
import { flushPromises, mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import FormatOptions from "./FormatOptions.vue";
import FormatOptionsZh from "./FormatOptionsZh.vue";

const docsRoot = join(import.meta.dirname, "../../../../");

describe("DatePicker format options", () => {
  it("documents the official example in English and Chinese", () => {
    const english = readFileSync(join(docsRoot, "vue/components/date-picker.md"), "utf8");
    const chinese = readFileSync(join(docsRoot, "zh/vue/components/date-picker.md"), "utf8");
    expect(english).toContain("### Format Options");
    expect(english).toContain(
      "Control how DatePicker values are displayed with props such as `granularity`, `hourCycle`, `hideTimeZone`, and `shouldForceLeadingZeros`.",
    );
    expect(english).toContain('<Demo name="date-picker/FormatOptions" />');
    expect(english.indexOf("### Format Options")).toBeGreaterThan(english.indexOf("### Validation"));
    expect(english.indexOf("### Format Options")).toBeLessThan(english.indexOf("### Form Example"));
    expect(english).not.toContain("Format Options example stays omitted");
    expect(chinese).toContain("### 格式选项");
    expect(chinese).toContain(
      "使用 `granularity`、`hourCycle`、`hideTimeZone`、`shouldForceLeadingZeros` 等 props 控制 DatePicker 值的显示方式。",
    );
    expect(chinese).toContain('<Demo name="date-picker/FormatOptionsZh" />');
    expect(chinese.indexOf("### 格式选项")).toBeGreaterThan(chinese.indexOf("### 表单校验"));
    expect(chinese.indexOf("### 格式选项")).toBeLessThan(chinese.indexOf("### 表单示例"));
    expect(chinese).not.toContain("格式选项示例仍略过");
  });

  it("matches the official date, time, and control copy", () => {
    const english = readFileSync(join(import.meta.dirname, "FormatOptions.vue"), "utf8");
    const chinese = readFileSync(join(import.meta.dirname, "FormatOptionsZh.vue"), "utf8");
    expect(english).toContain("parseDate(\"2026-02-03\")");
    expect(english).toContain("parseZonedDateTime(`2026-02-03T08:45:00[${localTimeZone}]`)");
    expect(english).toContain('ref<Granularity>("minute")');
    expect(english).toContain("ref<HourCycle>(12)");
    expect(english).toContain("state.timeValue");
    expect(english).toContain("state.setTimeValue");
    expect(english).toContain(">Date and time<");
    expect(english).toContain('aria-label="Event date"');
    expect(english).toContain('aria-label="Time"');
    expect(english).toContain(">Time<");
    expect(english).toContain(">Granularity<");
    expect(english).toContain(">Hour cycle<");
    expect(english).toContain("Hide timezone");
    expect(english).toContain("Force leading zeros");
    expect(english).toContain('{ label: "Day", value: "day" }');
    expect(english).toContain('{ label: "12-hour", value: 12 }');
    expect(english).toContain('{ label: "24-hour", value: 24 }');
    expect(chinese).toContain(">日期和时间<");
    expect(chinese).toContain('aria-label="活动日期"');
    expect(chinese).toContain('aria-label="时间"');
    expect(chinese).toContain(">时间<");
    expect(chinese).toContain(">粒度<");
    expect(chinese).toContain(">小时制<");
    expect(chinese).toContain("隐藏时区");
    expect(chinese).toContain("强制前导零");
    expect(chinese).toContain('{ label: "日", value: "day" }');
    expect(chinese).toContain('{ label: "12 小时制", value: 12 }');
    expect(chinese).toContain('{ label: "24 小时制", value: 24 }');
    expect(chinese).toContain("state.timeValue");
    expect(chinese).toContain("state.setTimeValue");
  });

  it("renders the time field from the picker slot and updates it", async () => {
    const english = mount(FormatOptions, { attachTo: document.body });
    await flushPromises();
    expect(english.text()).toContain("Date and time");
    expect(english.text()).toContain("Granularity");
    expect(english.text()).toContain("Hour cycle");
    expect(english.text()).toContain("Hide timezone");
    expect(english.text()).toContain("Force leading zeros");
    expect(english.text()).toContain("Minute");
    expect(english.text()).toContain("12-hour");
    expect(english.get("[data-type='hour']").text()).toMatch(/8/);
    expect(english.get("[data-type='minute']").text()).toBe("45");
    english.get("[data-slot='date-picker-trigger']").element.dispatchEvent(
      new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 1, pointerType: "mouse" }),
    );
    english.get("[data-slot='date-picker-trigger']").element.dispatchEvent(
      new PointerEvent("pointerup", { bubbles: true, button: 0, pointerId: 1, pointerType: "mouse" }),
    );
    await english.vm.$nextTick();
    const popover = document.querySelector("[data-slot='date-picker-popover']");
    expect(popover?.textContent).toContain("Time");
    const timeField = popover?.querySelector("[data-slot='time-field']");
    expect(timeField).not.toBeNull();
    const timeHour = timeField?.querySelector("[data-type='hour']");
    expect(timeHour?.textContent).toMatch(/8/);
    timeHour?.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true }));
    await flushPromises();
    expect(timeField?.querySelector("[data-type='hour']")?.textContent).toMatch(/9/);
    expect(english.get("[data-slot='date-input-group'] [data-type='hour']").text()).toMatch(/9/);
    expect(english.get("[data-slot='date-input-group'] [data-type='minute']").text()).toBe("45");
    english.unmount();

    const chinese = mount(FormatOptionsZh, { attachTo: document.body });
    expect(chinese.text()).toContain("日期和时间");
    expect(chinese.text()).toContain("粒度");
    expect(chinese.text()).toContain("小时制");
    expect(chinese.text()).toContain("隐藏时区");
    expect(chinese.text()).toContain("强制前导零");
    expect(chinese.get("[data-type='minute']").text()).toBe("45");
    chinese.unmount();
  });
});
