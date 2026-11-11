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

  it("accepts a parsed Color value and exposes a hex accessible name", () => {
    const wrapper = mount(ColorSwatch, {
      props: { color: parseColor("#00ff00") },
    });
    const root = wrapper.get('[data-slot="color-swatch"]');
    expect(root.attributes("aria-label")).toBe("#00FF00");
    expect(root.classes()).toEqual(
      expect.arrayContaining(["color-swatch", "color-swatch--circle", "color-swatch--md"]),
    );
  });

  it("uses colorName when provided", () => {
    const wrapper = mount(ColorSwatch, {
      props: { color: "#000000", colorName: "Pitch black" },
    });
    expect(wrapper.get('[data-slot="color-swatch"]').attributes("aria-label")).toBe("Pitch black");
  });
});
