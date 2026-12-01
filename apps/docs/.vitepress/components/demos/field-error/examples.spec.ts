import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { describe, expect, it } from "vitest";
import Basic from "./Basic.vue";
import BasicZh from "./BasicZh.vue";
import CustomStyles from "./CustomStyles.vue";
import CustomStylesZh from "./CustomStylesZh.vue";

async function settled() {
  await nextTick();
  await nextTick();
}

describe("FieldError docs demos", () => {
  it("shows the official username error for a short value and hides it once the value is long enough", async () => {
    const wrapper = mount(Basic);
    await settled();
    const input = wrapper.get("input");
    expect(input.element.value).toBe("jr");
    const error = wrapper.get("[data-slot='field-error']");
    expect(error.element.tagName.toLowerCase()).toBe("span");
    expect(error.attributes("slot")).toBe("errorMessage");
    expect(error.attributes("role")).toBeUndefined();
    expect(error.text()).toBe("Username must be at least 3 characters");
    expect(input.attributes("aria-describedby")?.split(/\s+/)).toContain(error.attributes("id"));

    await input.setValue("ada");
    await settled();
    expect(wrapper.find("[data-slot='field-error']").exists()).toBe(false);
    expect(input.attributes("aria-describedby") ?? "").not.toContain(error.attributes("id") ?? "missing");

    await input.setValue("a");
    await settled();
    expect(wrapper.get("[data-slot='field-error']").text()).toBe(
      "Username must be at least 3 characters",
    );

    await input.setValue("");
    await settled();
    expect(wrapper.find("[data-slot='field-error']").exists()).toBe(false);
  });

  it("uses the official Chinese copy and the styled handle error", async () => {
    const zh = mount(BasicZh);
    await settled();
    expect(zh.get("input").element.value).toBe("jr");
    expect(zh.get("[data-slot='field-error']").text()).toBe("用户名至少需要 3 个字符");

    const styled = mount(CustomStyles);
    await settled();
    const handle = styled.get("[data-slot='field-error']");
    expect(handle.text()).toBe("Handle must be at least 3 characters");
    expect(handle.classes()).toContain("font-medium");

    const styledZh = mount(CustomStylesZh);
    await settled();
    expect(styledZh.get("[data-slot='field-error']").text()).toBe("用户名至少需要 3 个字符");
    expect(styledZh.get("label").text()).toBe("用户名");
  });
});
