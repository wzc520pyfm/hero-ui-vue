import { readFileSync } from "node:fs";
import { join } from "node:path";
import { flushPromises, mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { afterEach, describe, expect, it } from "vitest";
import ColorAreaRender from "./color-area/RenderFunction.vue";
import ColorFieldRender from "./color-field/RenderFunction.vue";
import ColorFieldRenderZh from "./color-field/RenderFunctionZh.vue";
import ColorSliderRender from "./color-slider/RenderFunction.vue";
import ColorSliderRenderZh from "./color-slider/RenderFunctionZh.vue";
import ColorSwatchPickerIndicator from "./color-swatch-picker/CustomIndicator.vue";
import ColorSwatchPickerRender from "./color-swatch-picker/RenderFunction.vue";
import ComboRender from "./combo-box/RenderFunction.vue";
import ComboRenderZh from "./combo-box/RenderFunctionZh.vue";

const docsRoot = join(import.meta.dirname, "../../../");

const HEART_FILL =
  "M4.76 1.5c-1.278 0-2.365.459-3.127 1.296C.878 3.624.5 4.758.5 6.013c0 2.18 1.11 3.917 2.52 5.268";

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

async function openCombo(wrapper: ReturnType<typeof mount>) {
  pointerClick(wrapper.get("[data-slot='combo-box-trigger']").element);
  await nextTick();
  await flushPromises();
}

afterEach(() => {
  document.body.innerHTML = "";
});

describe("wave 28 official render examples", () => {
  it("renders the ColorArea render function as a div and thumb div", () => {
    const wrapper = mount(ColorAreaRender, { attachTo: document.body });
    const area = wrapper.get("[data-slot='color-area']");
    const thumb = wrapper.get("[data-slot='color-area-thumb']");
    expect(area.element.tagName).toBe("DIV");
    expect(thumb.element.tagName).toBe("DIV");
    expect(area.attributes("data-custom")).toBe("slider");
    expect(thumb.attributes("data-custom")).toBe("thumb");
    expect(area.classes()).toContain("color-area");
    expect(thumb.classes()).toContain("color-area__thumb");
    wrapper.unmount();
  });

  it("renders the ColorField render function in English and Chinese", () => {
    const english = mount(ColorFieldRender, { attachTo: document.body });
    const field = english.get("[data-slot='color-field']");
    const group = english.get("[data-slot='color-input-group']");
    expect(field.element.tagName).toBe("DIV");
    expect(group.element.tagName).toBe("DIV");
    expect(field.attributes("data-custom")).toBe("foo");
    expect(group.attributes("data-custom")).toBe("foo");
    expect(field.classes()).toContain("w-[280px]");
    expect(english.text()).toContain("Color");
    expect(english.get("input").element.tagName).toBe("INPUT");
    english.unmount();

    const chinese = mount(ColorFieldRenderZh, { attachTo: document.body });
    expect(chinese.get("[data-slot='color-field']").attributes("data-custom")).toBe("foo");
    expect(chinese.get("[data-slot='color-input-group']").attributes("data-custom")).toBe("foo");
    expect(chinese.text()).toContain("颜色");
    expect(chinese.text()).not.toContain("Color");
    chinese.unmount();
  });

  it("renders the ColorSlider render function in English and Chinese", () => {
    const english = mount(ColorSliderRender, { attachTo: document.body });
    const slider = english.get("[data-slot='color-slider']");
    expect(slider.element.tagName).toBe("DIV");
    expect(slider.attributes("data-custom")).toBe("foo");
    expect(slider.classes()).toContain("w-full");
    expect(slider.classes()).toContain("max-w-xs");
    expect(english.text()).toContain("Hue");
    expect(english.get("[data-slot='color-slider-track']").exists()).toBe(true);
    english.unmount();

    const chinese = mount(ColorSliderRenderZh, { attachTo: document.body });
    expect(chinese.get("[data-slot='color-slider']").attributes("data-custom")).toBe("foo");
    expect(chinese.text()).toContain("色相");
    expect(chinese.text()).not.toContain("Hue");
    chinese.unmount();
  });

  it("renders the ColorSwatchPicker render function and custom heart indicator", () => {
    const rendered = mount(ColorSwatchPickerRender, { attachTo: document.body });
    const picker = rendered.get("[data-slot='color-swatch-picker']");
    expect(picker.element.tagName).toBe("DIV");
    expect(picker.attributes("data-custom")).toBe("foo");
    expect(picker.classes()).toContain("color-swatch-picker");
    expect(rendered.findAll("[data-slot='color-swatch-picker-item']")).toHaveLength(7);
    expect(rendered.findAll("[data-slot='color-swatch-picker-checkmark']")).toHaveLength(7);
    rendered.unmount();

    const indicator = mount(ColorSwatchPickerIndicator, { attachTo: document.body });
    expect(indicator.findAll("[data-slot='color-swatch-picker-item']")).toHaveLength(7);
    expect(indicator.findAll("[data-slot='color-swatch-picker-checkmark']")).toHaveLength(0);
    const hearts = indicator.findAll("[data-slot='color-swatch-picker-indicator'] svg");
    expect(hearts).toHaveLength(7);
    expect(hearts[0].find("path").attributes("d")).toContain(HEART_FILL);
    indicator.unmount();
  });

  it("renders the ComboBox render function in English and Chinese", async () => {
    const english = mount(ComboRender, { attachTo: document.body });
    const box = english.get("[data-slot='combo-box']");
    expect(box.element.tagName).toBe("DIV");
    expect(box.attributes("data-custom")).toBe("foo");
    expect(box.attributes("as")).toBeUndefined();
    expect(box.classes()).toContain("w-[256px]");
    expect(english.text()).toContain("Favorite Animal");
    expect(english.get("input").attributes("placeholder")).toBe("Search animals...");
    await openCombo(english);
    expect(document.body.textContent).toContain("Aardvark");
    expect(document.body.textContent).toContain("Kangaroo");
    english.unmount();

    const chinese = mount(ComboRenderZh, { attachTo: document.body });
    const chineseBox = chinese.get("[data-slot='combo-box']");
    expect(chineseBox.element.tagName).toBe("DIV");
    expect(chineseBox.attributes("data-custom")).toBe("foo");
    expect(chinese.text()).toContain("最喜欢的动物");
    expect(chinese.get("input").attributes("placeholder")).toBe("搜索动物…");
    await openCombo(chinese);
    expect(document.body.textContent).toContain("土豚");
    expect(document.body.textContent).toContain("袋鼠");
    expect(document.body.textContent).not.toContain("Favorite Animal");
    chinese.unmount();
  });

  it("documents the official ColorSwatch style render props with renderStyle", () => {
    const english = readFileSync(join(docsRoot, "vue/components/color-swatch.md"), "utf8");
    const chinese = readFileSync(join(docsRoot, "zh/vue/components/color-swatch.md"), "utf8");
    expect(english).toContain("### Style Render Props");
    expect(english).toContain('boxShadow: `0 4px 14px ${color.toString("css")}80`');
    expect(english).toContain("renderStyle");
    expect(english).not.toMatch(/style=\{\(\{ color \}\)/);
    expect(chinese).toContain("### Style Render");
    expect(chinese).toContain('boxShadow: `0 4px 14px ${color.toString("css")}80`');
    expect(chinese).toContain("renderStyle");
    expect(chinese).toContain("color.toString(\"css\")");
    expect(chinese).toContain("getChannelValue(\"alpha\")");
  });
});
