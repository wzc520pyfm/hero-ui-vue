import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { ScrollShadow } from "./ScrollShadow";

describe("ScrollShadow", () => {
  it("sets official classes, CSS variables and auto mode attributes", () => {
    const wrapper = mount(ScrollShadow, {
      props: { orientation: "horizontal", size: 80, offset: 12, hideScrollBar: true },
      slots: { default: "<p>content</p>" },
    });
    const el = wrapper.get('[data-slot="scroll-shadow"]');
    expect(el.classes()).toEqual(
      expect.arrayContaining([
        "scroll-shadow",
        "scroll-shadow--horizontal",
        "scroll-shadow--fade",
        "scroll-shadow--hide-scrollbar",
      ]),
    );
    expect(el.attributes("data-orientation")).toBe("horizontal");
    expect(el.attributes("data-scroll-shadow-mode")).toBe("auto");
    expect(el.attributes("data-scroll-shadow-size")).toBe("80");
    const style = el.attributes("style") ?? "";
    expect(style).toContain("--scroll-shadow-size: 80px");
    expect(style).toContain("--scroll-shadow-offset: 12px");
  });

  it("applies controlled visibility data attributes and omits false flags", async () => {
    const wrapper = mount(ScrollShadow, {
      props: { visibility: "both", orientation: "vertical" },
    });
    const el = wrapper.get('[data-slot="scroll-shadow"]');
    expect(el.attributes("data-scroll-shadow-mode")).toBe("manual");
    expect(el.attributes("data-top-bottom-scroll")).toBe("true");
    expect(el.attributes("data-top-scroll")).toBeUndefined();

    await wrapper.setProps({ visibility: "top" });
    expect(wrapper.get('[data-slot="scroll-shadow"]').attributes("data-top-scroll")).toBe("true");
    expect(wrapper.get('[data-slot="scroll-shadow"]').attributes("data-top-bottom-scroll")).toBeUndefined();
  });
});
