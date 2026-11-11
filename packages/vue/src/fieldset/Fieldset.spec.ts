import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, h } from "vue";
import { Fieldset } from "./index";

describe("Fieldset", () => {
  it("renders official slots and classes", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Fieldset, () => [
              h(Fieldset.Legend, () => "Account"),
              h(Fieldset.Group, () => "fields"),
              h(Fieldset.Actions, () => "save"),
            ]);
        },
      }),
    );
    const root = wrapper.get("[data-slot='fieldset']");
    expect(root.element.tagName.toLowerCase()).toBe("fieldset");
    expect(root.classes()).toContain("fieldset");
    expect(wrapper.get("[data-slot='fieldset-legend']").classes()).toContain("fieldset__legend");
    expect(wrapper.get("[data-slot='fieldset-field-group']").classes()).toContain(
      "fieldset__field-group",
    );
    expect(wrapper.get("[data-slot='fieldset-actions']").classes()).toContain("fieldset__actions");
    expect(root.attributes("data-disabled")).toBeUndefined();
  });

  it("emits data-disabled only when the native disabled attribute is set", async () => {
    const wrapper = mount(Fieldset, {
      props: { disabled: true },
      slots: { default: "content" },
    });
    const root = wrapper.get("fieldset");
    expect(root.attributes("data-disabled")).toBe("true");
    expect(root.attributes("disabled")).toBeDefined();
    await wrapper.setProps({ disabled: false });
    expect(wrapper.get("fieldset").attributes("data-disabled")).toBeUndefined();
  });
});
