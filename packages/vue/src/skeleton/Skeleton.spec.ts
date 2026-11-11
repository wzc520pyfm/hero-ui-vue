import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { Skeleton } from "./Skeleton";

describe("Skeleton", () => {
  it("defaults to shimmer and always sets data-slot", () => {
    const wrapper = mount(Skeleton, { attrs: { class: "h-10 rounded-lg" } });
    const el = wrapper.get('[data-slot="skeleton"]');
    expect(el.classes()).toEqual(
      expect.arrayContaining(["skeleton", "skeleton--shimmer", "h-10", "rounded-lg"]),
    );
    expect(el.attributes("aria-hidden")).toBe("true");
  });

  it("switches animation classes", async () => {
    const wrapper = mount(Skeleton, { props: { animationType: "pulse" } });
    expect(wrapper.get('[data-slot="skeleton"]').classes()).toContain("skeleton--pulse");
    await wrapper.setProps({ animationType: "none" });
    expect(wrapper.get('[data-slot="skeleton"]').classes()).toContain("skeleton--none");
    expect(wrapper.get('[data-slot="skeleton"]').classes()).not.toContain("skeleton--pulse");
  });
});
