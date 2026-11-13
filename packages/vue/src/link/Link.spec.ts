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

  it("renders a custom `as` host while keeping classes and state", async () => {
    // Official React `render` maps to the Vue `as` prop.
    const wrapper = mount(Link, {
      props: { href: "#", as: "span" },
      attrs: { "data-custom": "foo" },
      slots: { default: "Call to action" },
    });
    const el = wrapper.get('[data-slot="link"]');
    expect(el.element.tagName).toBe("SPAN");
    expect(el.classes()).toContain("link");
    expect(el.attributes("data-custom")).toBe("foo");
    expect(el.attributes("href")).toBe("#");
  });

  it("emits press from a custom `as` host", async () => {
    const presses: string[] = [];
    const wrapper = mount(Link, {
      props: { href: "#", as: "span", onPress: () => presses.push("press") },
      slots: { default: "Click" },
    });
    const el = wrapper.get('[data-slot="link"]');
    el.element.dispatchEvent(
      new PointerEvent("pointerdown", { bubbles: true, pointerType: "mouse" }),
    );
    el.element.dispatchEvent(
      new PointerEvent("pointerup", { bubbles: true, pointerType: "mouse" }),
    );
    await nextTick();
    expect(presses).toEqual(["press"]);
    expect(el.attributes("data-pressed")).toBeUndefined();
  });
});
