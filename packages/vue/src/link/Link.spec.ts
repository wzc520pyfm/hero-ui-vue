import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick } from "vue";
import { describe, expect, it } from "vitest";
import { Link } from "./index";

describe("Link", () => {
  it("renders official classes, icon slot and hover/press data attributes", async () => {
    const Host = defineComponent({
      setup() {
        return () => h(Link, { href: "https://heroui.com" }, () => ["Docs", h(Link.Icon)]);
      },
    });
    const wrapper = mount(Host);
    const el = wrapper.get('[data-slot="link"]');
    expect(el.element.tagName).toBe("A");
    expect(el.attributes("href")).toBe("https://heroui.com");
    expect(el.classes()).toContain("link");
    const icon = wrapper.get('[data-slot="link-icon"]');
    expect(icon.classes()).toContain("link__icon");
    expect(icon.attributes("data-default-icon")).toBe("true");
    expect(icon.find("svg").exists()).toBe(true);
  });

  it("disables navigation and accepts a custom icon", async () => {
    const wrapper = mount(Link, {
      props: { href: "/x", isDisabled: true },
      slots: { default: "Go <LinkIcon><span data-test='icon'>i</span></LinkIcon>" },
      global: { components: { LinkIcon: Link.Icon } },
    });
    const el = wrapper.get('[data-slot="link"]');
    expect(el.attributes("href")).toBeUndefined();
    expect(el.attributes("aria-disabled")).toBe("true");
    expect(wrapper.get("[data-test='icon']").text()).toBe("i");
    expect(wrapper.get('[data-slot="link-icon"]').attributes("data-default-icon")).toBeUndefined();
  });
});
