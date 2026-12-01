import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import Basic from "./Basic.vue";
import BasicZh from "./BasicZh.vue";
import CustomStyles from "./CustomStyles.vue";
import CustomStylesZh from "./CustomStylesZh.vue";
import RenderFunction from "./RenderFunction.vue";
import RenderFunctionZh from "./RenderFunctionZh.vue";

function expectFormDemo(wrapper: ReturnType<typeof mount>) {
  const form = wrapper.get("form");
  expect(form.exists()).toBe(true);

  const email = wrapper.get("input[name='email']");
  expect(email.attributes("type")).toBe("email");

  const submit = wrapper.get("button[type='submit']");
  expect(submit.exists()).toBe(true);
}

describe("Form docs examples", () => {
  it("renders Basic demos with TextField-forwarded validation attrs", () => {
    for (const demo of [mount(Basic), mount(BasicZh)]) {
      expectFormDemo(demo);
      const password = demo.get("input[name='password']");
      expect(password.attributes("type")).toBe("password");
      expect(password.attributes("minlength")).toBe("8");
      expect(demo.get("button[type='reset']").exists()).toBe(true);
    }
  });

  it("renders CustomStyles demos", () => {
    for (const demo of [mount(CustomStyles), mount(CustomStylesZh)]) {
      expectFormDemo(demo);
      expect(demo.get("form").classes()).toContain("bg-surface");
    }
  });

  it("renders RenderFunction demos with extra form attributes", () => {
    for (const demo of [mount(RenderFunction), mount(RenderFunctionZh)]) {
      expectFormDemo(demo);
      expect(demo.get("form").attributes("data-custom")).toBe("foo");
      const password = demo.get("input[name='password']");
      expect(password.attributes("type")).toBe("password");
      expect(password.attributes("minlength")).toBe("8");
    }
  });
});
