import { readFileSync } from "node:fs";
import { join } from "node:path";
import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { describe, expect, it } from "vitest";
import FeaturesAndAddOnsZh from "./FeaturesAndAddOnsZh.vue";
import Validation from "./Validation.vue";
import ValidationZh from "./ValidationZh.vue";

const docsRoot = join(import.meta.dirname, "../../../../");

function pointerClick(el: Element) {
  el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 1 }));
  el.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, button: 0, pointerId: 1 }));
}

describe("CheckboxGroup docs demos", () => {
  it("shows the official required-group error until one preference is selected", async () => {
    const wrapper = mount(Validation);
    await nextTick();
    expect(wrapper.find("[data-slot='field-error']").exists()).toBe(false);
    const invalid = new Event("invalid", { bubbles: true, cancelable: true });
    wrapper.get("input").element.dispatchEvent(invalid);
    await nextTick();
    expect(wrapper.get("[data-slot='field-error']").text()).toBe(
      "Please select at least one notification method.",
    );
    pointerClick(wrapper.get("[data-slot='checkbox-content']").element);
    await nextTick();
    expect(wrapper.find("[data-slot='field-error']").exists()).toBe(false);
  });

  it("uses the official Chinese validation alert and features copy", () => {
    const zh = readFileSync(join(import.meta.dirname, "ValidationZh.vue"), "utf8");
    expect(zh).toContain("已选偏好：");
    expect(zh).toContain("请至少选择一种通知方式。");
    const features = mount(FeaturesAndAddOnsZh);
    expect(features.text()).toContain("通知偏好");
    expect(features.text()).toContain("选择接收更新的方式");
    expect(features.text()).toContain("邮件通知");
    const page = readFileSync(join(docsRoot, "zh/vue/components/checkbox-group.md"), "utf8");
    expect(page).toContain('checkbox-group/FeaturesAndAddOnsZh');
    expect(mount(ValidationZh).text()).toContain("偏好设置");
  });
});
