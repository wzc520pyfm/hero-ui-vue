import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import Basic from "./Basic.vue";
import BasicZh from "./BasicZh.vue";
import CustomStyles from "./CustomStyles.vue";
import CustomStylesZh from "./CustomStylesZh.vue";
import OnSurface from "./OnSurface.vue";
import OnSurfaceZh from "./OnSurfaceZh.vue";

function expectProfileForm(wrapper: ReturnType<typeof mount>, legend: string) {
  const root = wrapper.get("[data-slot='fieldset']");
  expect(root.element.tagName.toLowerCase()).toBe("fieldset");
  expect(root.classes()).toContain("fieldset");
  expect(wrapper.get("[data-slot='fieldset-legend']").text()).toContain(legend);
  expect(wrapper.get("[data-slot='fieldset-field-group']").classes()).toContain(
    "fieldset__field-group",
  );
  expect(wrapper.get("[data-slot='fieldset-actions']").classes()).toContain("fieldset__actions");
  const email = wrapper.get("input[name='email']");
  expect(email.attributes("type")).toBe("email");
  expect(wrapper.get("button[type='submit']").text()).toBeTruthy();
  expect(wrapper.get("button[type='reset']").exists()).toBe(true);
}

describe("Fieldset docs examples", () => {
  it("renders the English and Chinese basic forms like Hero UI 3.2.8", () => {
    expectProfileForm(mount(Basic), "Profile Settings");
    expectProfileForm(mount(BasicZh), "个人资料设置");
  });

  it("renders the custom style forms with the same field group", () => {
    expectProfileForm(mount(CustomStyles), "Profile Settings");
    expectProfileForm(mount(CustomStylesZh), "个人资料设置");
  });

  it("uses the secondary control variant inside Surface", () => {
    for (const demo of [mount(OnSurface), mount(OnSurfaceZh)]) {
      const inputs = demo.findAll("input.input--secondary, textarea.input--secondary");
      expect(inputs.length).toBeGreaterThanOrEqual(2);
      expect(demo.get("input[name='email']").attributes("type")).toBe("email");
      expect(demo.get("[data-slot='fieldset-field-group']").exists()).toBe(true);
    }
  });
});
