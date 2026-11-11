import { mount } from "@vue/test-utils";
import { defineComponent, h } from "vue";
import { describe, expect, it } from "vitest";
import { Surface, useSurfaceContext } from "./index";

describe("Surface", () => {
  it("applies official variant classes and provides context", () => {
    const Probe = defineComponent({
      setup() {
        const ctx = useSurfaceContext();
        return () => h("span", { "data-test": "variant" }, ctx?.variant ?? "");
      },
    });
    const Host = defineComponent({
      setup() {
        return () => h(Surface, { variant: "secondary", class: "p-6" }, () => h(Probe));
      },
    });
    const wrapper = mount(Host);
    const el = wrapper.get('[data-slot="surface"]');
    expect(el.classes()).toEqual(expect.arrayContaining(["surface", "surface--secondary", "p-6"]));
    expect(wrapper.get("[data-test='variant']").text()).toBe("secondary");
  });
});
