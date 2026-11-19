import { readFileSync } from "node:fs";
import { join } from "node:path";
import { flushPromises, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import CalendarStyles from "./calendar/CustomStyles.vue";
import CalendarStylesZh from "./calendar/CustomStylesZh.vue";
import ColorAreaStyles from "./color-area/CustomStyles.vue";
import ColorFieldStyles from "./color-field/CustomStyles.vue";
import ColorFieldStylesZh from "./color-field/CustomStylesZh.vue";
import ColorPickerStyles from "./color-picker/CustomStyles.vue";
import ColorPickerStylesZh from "./color-picker/CustomStylesZh.vue";
import ColorSliderStyles from "./color-slider/CustomStyles.vue";
import ColorSliderStylesZh from "./color-slider/CustomStylesZh.vue";
import ColorSwatchStyles from "./color-swatch/CustomStyles.vue";
import ColorSwatchStylesZh from "./color-swatch/CustomStylesZh.vue";
import ColorSwatchRender from "./color-swatch/RenderFunction.vue";
import ColorSwatchRenderZh from "./color-swatch/RenderFunctionZh.vue";
import ColorSwatchA11y from "./color-swatch/Accessibility.vue";
import ColorSwatchA11yZh from "./color-swatch/AccessibilityZh.vue";
import ColorSwatchPickerStyles from "./color-swatch-picker/CustomStyles.vue";
import ComboStyles from "./combo-box/CustomStyles.vue";
import ComboStylesZh from "./combo-box/CustomStylesZh.vue";
import DateFieldStyles from "./date-field/CustomStyles.vue";
import DateFieldStylesZh from "./date-field/CustomStylesZh.vue";
import DatePickerStyles from "./date-picker/CustomStyles.vue";
import DatePickerStylesZh from "./date-picker/CustomStylesZh.vue";
import DateRangeStyles from "./date-range-picker/CustomStyles.vue";
import DateRangeStylesZh from "./date-range-picker/CustomStylesZh.vue";
import RangeCalendarStyles from "./range-calendar/CustomStyles.vue";
import RangeCalendarStylesZh from "./range-calendar/CustomStylesZh.vue";
import TagStyles from "./tag-group/CustomStyles.vue";
import TagStylesZh from "./tag-group/CustomStylesZh.vue";
import TimeStyles from "./time-field/CustomStyles.vue";
import TimeStylesZh from "./time-field/CustomStylesZh.vue";
import Professions from "./sheet/ProfessionsPicker.vue";
import ProfessionsZh from "./sheet/ProfessionsPickerZh.vue";

const docsRoot = join(import.meta.dirname, "../../../");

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

afterEach(() => {
  document.body.innerHTML = "";
});

describe("wave 27 custom-style demos", () => {
  it("renders official calendar, color, and field copy", () => {
    expect(mount(CalendarStyles).get("[aria-label='Custom styled calendar']").classes()).toContain(
      "rounded-2xl",
    );
    expect(mount(CalendarStylesZh).get("[aria-label='自定义样式日历']").exists()).toBe(true);
    expect(mount(ColorAreaStyles).get("[data-slot='color-area-thumb']").classes()).toContain("border-4");

    expect(mount(ColorFieldStyles).text()).toContain("Accent color");
    expect(mount(ColorFieldStyles).text()).toContain("Applied to buttons, links, and focus rings.");
    expect(mount(ColorFieldStylesZh).text()).toContain("强调色");
    expect(mount(ColorFieldStylesZh).text()).toContain("应用于按钮、链接和焦点环。");

    expect(mount(ColorPickerStyles).text()).toContain("Theme color");
    expect(mount(ColorPickerStylesZh).text()).toContain("主题色");
    expect(readFileSync(join(import.meta.dirname, "color-picker/CustomStylesZh.vue"), "utf8")).toContain(
      'aria-label="颜色区域"',
    );

    expect(mount(ColorSliderStyles).text()).toContain("Hue");
    expect(mount(ColorSliderStyles).get("[data-slot='color-slider-track']").classes()).toContain("ring-border");
    expect(mount(ColorSliderStylesZh).text()).toContain("色相");

    const swatches = mount(ColorSwatchStyles);
    expect(swatches.text()).toContain("Glow Effect");
    expect(swatches.text()).toContain("Gradient");
    const styles = swatches.findAll("[data-slot='color-swatch']").map((node) => node.attributes("style") ?? "");
    expect(styles.some((style) => style.includes("box-shadow"))).toBe(true);
    expect(readFileSync(join(import.meta.dirname, "color-swatch/CustomStyles.vue"), "utf8")).toContain(
      "linear-gradient",
    );
    expect(mount(ColorSwatchStylesZh).text()).toContain("发光效果");
    expect(mount(ColorSwatchStylesZh).text()).toContain("渐变");

    expect(mount(ColorSwatchRender).get("[data-custom='blue']").attributes("aria-label")).toBe("Blue");
    expect(mount(ColorSwatchRenderZh).get("[data-custom='fuchsia']").attributes("aria-label")).toBe("品红");
    expect(mount(ColorSwatchA11y).get("[aria-label='Primary brand color']").exists()).toBe(true);
    expect(mount(ColorSwatchA11yZh).get("[aria-label='主品牌色']").exists()).toBe(true);

    expect(mount(ColorSwatchPickerStyles).get("[data-slot='color-swatch-picker']").classes()).toContain(
      "rounded-2xl",
    );
  });

  it("renders official picker, date, tag, and time copy", () => {
    expect(mount(ComboStyles).text()).toContain("Framework");
    expect(mount(ComboStyles).get("input").attributes("placeholder")).toBe("Search...");
    expect(mount(ComboStylesZh).text()).toContain("框架");
    expect(mount(ComboStylesZh).get("input").attributes("placeholder")).toBe("搜索…");

    expect(mount(DateFieldStyles).text()).toContain("Due date");
    expect(mount(DateFieldStylesZh).text()).toContain("截止日期");
    expect(mount(DatePickerStyles).text()).toContain("Event date");
    expect(readFileSync(join(import.meta.dirname, "date-picker/CustomStylesZh.vue"), "utf8")).toContain(
      'aria-label="活动日期"',
    );
    expect(mount(DateRangeStyles).text()).toContain("Stay dates");
    expect(mount(DateRangeStylesZh).text()).toContain("入住日期");
    expect(readFileSync(join(import.meta.dirname, "date-range-picker/CustomStylesZh.vue"), "utf8")).toContain(
      'aria-label="入住日期"',
    );

    expect(mount(RangeCalendarStyles).get("[aria-label='Hotel stay']").classes()).toContain("ring-success/10");
    expect(mount(RangeCalendarStylesZh).get("[aria-label='酒店入住']").exists()).toBe(true);

    const tags = mount(TagStyles);
    expect(tags.text()).toContain("News");
    expect(tags.text()).toContain("Shopping");
    expect(tags.get("[aria-label='Topics']").exists()).toBe(true);
    expect(mount(TagStylesZh).text()).toContain("资讯");
    expect(mount(TagStylesZh).text()).toContain("购物");

    expect(mount(TimeStyles).text()).toContain("Reminder time");
    expect(mount(TimeStyles).text()).toContain("Daily check-in notification.");
    expect(mount(TimeStylesZh).text()).toContain("提醒时间");
    expect(mount(TimeStylesZh).text()).toContain("每日签到通知。");
  });

  it("ports the sheet professions picker", async () => {
    const source = readFileSync(join(import.meta.dirname, "sheet/professions.ts"), "utf8");
    expect(source).toContain("Software Developers");
    expect(source).toContain("软件开发人员");
    const picker = mount(Professions, { attachTo: document.body });
    expect(picker.text()).toContain("Choose Occupation");
    expect(picker.text()).toContain("Selected:");
    pointerClick(picker.get("button").element);
    await flushPromises();
    expect(document.body.textContent).toContain("Accountants and Auditors");
    const match = document.querySelector("[data-slot='list-box-item']");
    expect(match?.textContent).toContain("Accountants and Auditors");
    pointerClick(match!);
    await flushPromises();
    expect(picker.text()).toContain("Accountants and Auditors");

    const chinese = mount(ProfessionsZh, { attachTo: document.body });
    expect(chinese.text()).toContain("选择职业");
    expect(chinese.text()).toContain("已选择：");
    pointerClick(chinese.get("button").element);
    await flushPromises();
    expect(document.body.textContent).toContain("会计师和审计师");
    const input = [...document.querySelectorAll("[data-slot='search-field-input']")].at(-1) as
      | HTMLInputElement
      | undefined;
    expect(input?.getAttribute("placeholder")).toBe("搜索");
    if (input) {
      input.value = "没有这个职业";
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }
    await flushPromises();
    expect(document.body.textContent).toContain("未找到职业。");
  });

  it("wires English and Chinese pages to the matching demos", () => {
    const localized = [
      "calendar",
      "color-field",
      "color-picker",
      "color-slider",
      "color-swatch",
      "combo-box",
      "date-field",
      "date-picker",
      "date-range-picker",
      "range-calendar",
      "tag-group",
      "time-field",
    ];
    for (const slug of localized) {
      const english = readFileSync(join(docsRoot, `vue/components/${slug}.md`), "utf8");
      const chinese = readFileSync(join(docsRoot, `zh/vue/components/${slug}.md`), "utf8");
      expect(english, slug).toContain(`<Demo name="${slug}/CustomStyles" />`);
      expect(chinese, slug).toContain(`<Demo name="${slug}/CustomStylesZh" />`);
      expect(english, slug).toContain("## Customization");
      expect(chinese, slug).toContain("## 自定义样式");
    }
    for (const slug of ["color-area", "color-swatch-picker"]) {
      const chinese = readFileSync(join(docsRoot, `zh/vue/components/${slug}.md`), "utf8");
      expect(chinese).toContain(`<Demo name="${slug}/CustomStyles" />`);
      expect(chinese).not.toContain("CustomStylesZh");
    }
    const sheet = readFileSync(join(docsRoot, "vue/components/sheet.md"), "utf8");
    const sheetZh = readFileSync(join(docsRoot, "zh/vue/components/sheet.md"), "utf8");
    expect(sheet).toContain("355px initial snap point");
    expect(sheet).toContain('<Demo name="sheet/ProfessionsPicker" />');
    expect(sheet).not.toContain("not exported yet");
    expect(sheetZh).toContain('<Demo name="sheet/ProfessionsPickerZh" />');
    expect(sheetZh).toContain("355px");
    expect(sheetZh).not.toContain("尚未导出");
  });
});
