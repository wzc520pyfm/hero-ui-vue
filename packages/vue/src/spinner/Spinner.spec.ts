import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { Spinner } from "./Spinner";

describe("Spinner", () => {
  it("uses official classes, status role and gradient svg", () => {
    const wrapper = mount(Spinner, { props: { color: "current", size: "sm" } });
    const el = wrapper.get('[data-slot="spinner"]');
    expect(el.classes()).toEqual(expect.arrayContaining(["spinner", "spinner--current", "spinner--sm"]));
    expect(el.attributes("role")).toBe("status");
    expect(el.attributes("aria-label")).toBe("Loading");
    expect(wrapper.get('[data-slot="spinner-icon"]').attributes("aria-hidden")).toBe("true");
    expect(wrapper.find("linearGradient").exists()).toBe(true);
  });
});
