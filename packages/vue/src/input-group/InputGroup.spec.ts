import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, h } from "vue";
import { InputGroup } from "./index";

describe("InputGroup", () => {
  it("renders official slots, classes, and focuses the input when the group is clicked", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(InputGroup, { variant: "secondary", fullWidth: true }, () => [
              h(InputGroup.Prefix, () => "@"),
              h(InputGroup.Input, { placeholder: "username" }),
              h(InputGroup.Suffix, () => ".com"),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    const root = wrapper.get("[data-slot='input-group']");
    expect(root.classes()).toEqual(
      expect.arrayContaining(["input-group", "input-group--secondary", "input-group--full-width"]),
    );
    expect(root.attributes("role")).toBe("group");
    expect(wrapper.get("[data-slot='input-group-prefix']").classes()).toContain(
      "input-group__prefix",
    );
    expect(wrapper.get("[data-slot='input-group-suffix']").classes()).toContain(
      "input-group__suffix",
    );
    const input = wrapper.get("[data-slot='input-group-input']");
    expect(input.classes()).toContain("input-group__input");

    let focused = false;
    const el = input.element as HTMLInputElement;
    el.focus = () => {
      focused = true;
    };
    await root.trigger("click");
    expect(focused).toBe(true);
    wrapper.unmount();
  });
});
