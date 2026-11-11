import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { Description } from "./Description";

describe("Description", () => {
  it("renders official class and data-slot", () => {
    const wrapper = mount(Description, { slots: { default: "Helper text" } });
    const el = wrapper.get("[data-slot='description']");
    expect(el.classes()).toContain("description");
    expect(el.text()).toBe("Helper text");
    expect(el.element.tagName.toLowerCase()).toBe("div");
  });
});
