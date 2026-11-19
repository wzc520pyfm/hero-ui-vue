import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { parseColor } from "../color";
import { ColorSwatch } from "./index";

describe("ColorSwatch", () => {
  it("applies official shape / size classes and the current-color CSS variable", () => {
    const wrapper = mount(ColorSwatch, {
      props: { color: "#F43F5E", shape: "square", size: "lg" },
    });
    const root = wrapper.get('[data-slot="color-swatch"]');
    expect(root.classes()).toEqual(
      expect.arrayContaining(["color-swatch", "color-swatch--square", "color-swatch--lg"]),
    );
    expect(root.attributes("role")).toBe("img");
    const style = root.attributes("style") ?? "";
    expect(style).toContain("--color-swatch-current");
    expect(style.toLowerCase()).toContain("rgba(244, 63, 94");
  });

  it("accepts a parsed Color value and defaults aria-label to getColorName()", () => {
    const color = parseColor("#00ff00");
    const wrapper = mount(ColorSwatch, {
      props: { color },
    });
    const root = wrapper.get('[data-slot="color-swatch"]');
    expect(root.attributes("aria-label")).toBe(color.getColorName("en-US"));
    expect(root.classes()).toEqual(
      expect.arrayContaining(["color-swatch", "color-swatch--circle", "color-swatch--md"]),
    );
  });

  it("does not overwrite a caller-provided aria-label", () => {
    const wrapper = mount(ColorSwatch, {
      props: { color: "#00ff00", colorName: "Should not win" },
      attrs: { "aria-label": "Green from caller" },
    });
    expect(wrapper.get('[data-slot="color-swatch"]').attributes("aria-label")).toBe("Green from caller");
  });

  it("lets renderStyle override the swatch after the current-color variable", () => {
    const wrapper = mount(ColorSwatch, {
      props: {
        color: "#0485F7",
        renderStyle: ({ color }) => ({
          background: `linear-gradient(135deg, ${color.toString("css")}, white)`,
          boxShadow: `0 0 20px 2px ${color.toString("css")}`,
        }),
      },
    });
    const style = wrapper.get('[data-slot="color-swatch"]').attributes("style") ?? "";
    expect(style).toContain("--color-swatch-current");
    expect(style).toContain("box-shadow");
    expect(style).toContain("rgba(4, 133, 247");
    expect(style.indexOf("--color-swatch-current")).toBeLessThan(style.indexOf("box-shadow"));
  });

  it("uses colorName when provided", () => {
    const wrapper = mount(ColorSwatch, {
      props: { color: "#000000", colorName: "Pitch black" },
    });
    expect(wrapper.get('[data-slot="color-swatch"]').attributes("aria-label")).toBe("Pitch black");
  });
});
