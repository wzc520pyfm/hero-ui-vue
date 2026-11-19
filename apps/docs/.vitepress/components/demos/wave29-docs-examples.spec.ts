import { readFileSync } from "node:fs";
import { join } from "node:path";
import { flushPromises, mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import ColorFieldBasicZh from "./color-field/BasicZh.vue";
import ColorFieldForm from "./color-field/FormExample.vue";
import ColorFieldFormZh from "./color-field/FormExampleZh.vue";
import ColorSliderBasicZh from "./color-slider/BasicZh.vue";
import ComboBasicZh from "./combo-box/BasicZh.vue";
import ComboAsync from "./combo-box/AsynchronousLoading.vue";
import ComboIndicator from "./combo-box/CustomIndicator.vue";

const docsRoot = join(import.meta.dirname, "../../../");
const CHEVRON =
  "M3.58 4.109a.75.75 0 0 0 1.061 1.06L8 1.811l3.354 3.353a.75.75 0 0 0 1.06-1.06L8.53.22a.75.75 0 0 0-1.06 0zm8.84 7.782a.75.75 0 1 0-1.061-1.06l-3.36 3.358-3.353-3.353a.75.75 0 1 0-1.06 1.06L7.47 15.78a.75.75 0 0 0 1.06 0z";

afterEach(() => {
  document.body.innerHTML = "";
  vi.unstubAllGlobals();
});

describe("wave 29 docs examples", () => {
  it("uses official Chinese copy on the earlier ColorField, ColorSlider, and ComboBox demos", async () => {
    expect(mount(ColorFieldBasicZh).text()).toContain("颜色");
    expect(mount(ColorSliderBasicZh).text()).toContain("色相");
    const combo = mount(ComboBasicZh, { attachTo: document.body });
    expect(combo.text()).toContain("最喜欢的动物");
    expect(combo.get("input").attributes("placeholder")).toBe("搜索动物…");
    combo.get("[data-slot='combo-box-trigger']").element.dispatchEvent(
      new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 1, pointerType: "mouse" }),
    );
    combo.get("[data-slot='combo-box-trigger']").element.dispatchEvent(
      new PointerEvent("pointerup", { bubbles: true, button: 0, pointerId: 1, pointerType: "mouse" }),
    );
    await nextTick();
    expect(document.body.textContent).toContain("土豚");
    combo.unmount();
  });

  it("renders the ColorField form example in English and Chinese", () => {
    const english = mount(ColorFieldForm);
    expect(english.text()).toContain("Brand Color");
    expect(english.text()).toContain("Choose your brand's primary color");
    expect(english.text()).toContain("Save Color");
    expect(english.get("button").attributes("disabled")).toBeDefined();

    const chinese = mount(ColorFieldFormZh);
    expect(chinese.text()).toContain("品牌色");
    expect(chinese.text()).toContain("选择品牌主色");
    expect(chinese.text()).toContain("保存颜色");
    expect(chinese.get("button").attributes("disabled")).toBeDefined();
  });

  it("inlines the Gravity UI chevron on the ComboBox custom indicator", () => {
    const wrapper = mount(ComboIndicator, { attachTo: document.body });
    expect(wrapper.get("[data-slot='combo-box-trigger'] svg path").attributes("d")).toBe(CHEVRON);
    wrapper.unmount();
  });

  it("loads ComboBox options through ListBox.Collection", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => ({
        json: async () => ({ next: null, results: [{ name: "Luke Skywalker" }] }),
      })),
    );
    const wrapper = mount(ComboAsync, { attachTo: document.body });
    expect(wrapper.text()).toContain("Pick a Character");
    expect(wrapper.get("input").attributes("placeholder")).toBe("Star Wars characters...");
    await nextTick();
    await flushPromises();
    await nextTick();
    wrapper.get("[data-slot='combo-box-trigger']").element.dispatchEvent(
      new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 1, pointerType: "mouse" }),
    );
    wrapper.get("[data-slot='combo-box-trigger']").element.dispatchEvent(
      new PointerEvent("pointerup", { bubbles: true, button: 0, pointerId: 1, pointerType: "mouse" }),
    );
    await nextTick();
    await flushPromises();
    expect(document.body.textContent).toContain("Luke Skywalker");
    wrapper.unmount();
  });

  it("wires the new examples on the English and Chinese pages", () => {
    const english = readFileSync(join(docsRoot, "vue/components/combo-box.md"), "utf8");
    const chinese = readFileSync(join(docsRoot, "zh/vue/components/combo-box.md"), "utf8");
    for (const name of [
      "FullWidth",
      "AsynchronousLoading",
      "CustomIndicator",
      "FormValue",
      "MultipleSelection",
      "WithSections",
    ]) {
      expect(english).toContain(`<Demo name="combo-box/${name}" />`);
      expect(chinese).toContain(`<Demo name="combo-box/${name}Zh" />`);
    }
    expect(english).toContain("validationBehavior");
    expect(chinese).toContain("validationBehavior");
    const colorField = readFileSync(join(docsRoot, "vue/components/color-field.md"), "utf8");
    const colorFieldZh = readFileSync(join(docsRoot, "zh/vue/components/color-field.md"), "utf8");
    expect(colorField).toContain('<Demo name="color-field/FormExample" />');
    expect(colorFieldZh).toContain('<Demo name="color-field/FormExampleZh" />');
    expect(colorFieldZh).toContain('<Demo name="color-field/BasicZh" />');
    expect(readFileSync(join(docsRoot, "zh/vue/components/color-slider.md"), "utf8")).toContain(
      '<Demo name="color-slider/BasicZh" />',
    );
  });
});
