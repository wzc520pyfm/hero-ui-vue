import { mount } from "@vue/test-utils";
import { defineComponent, h, markRaw, nextTick } from "vue";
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

  function pressKey(el: Element, key: string) {
    el.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
    el.dispatchEvent(new KeyboardEvent("keyup", { key, bubbles: true, cancelable: true }));
  }

  it("gives non-anchor hosts link role and keyboard activation", async () => {
    const presses: string[] = [];
    const wrapper = mount(Link, {
      props: { as: "span", onPress: () => presses.push("press") },
      attrs: { id: "cta", title: "Read more" },
      slots: { default: () => h("span", { "data-test": "child" }, "Read") },
      attachTo: document.body,
    });
    const el = wrapper.get('[data-slot="link"]');
    expect(el.attributes("role")).toBe("link");
    expect(el.attributes("tabindex")).toBe("0");
    expect(el.attributes("id")).toBe("cta");
    expect(el.attributes("title")).toBe("Read more");
    expect(wrapper.get("[data-test='child']").text()).toBe("Read");
    el.element.focus();
    pressKey(el.element, "Enter");
    pressKey(el.element, " ");
    await nextTick();
    expect(presses).toEqual(["press", "press"]);
    wrapper.unmount();
  });

  it("keeps an explicit tabindex on a non-anchor host", () => {
    const wrapper = mount(Link, {
      props: { as: "span", href: "/docs" },
      attrs: { tabindex: 3, role: "link" },
      slots: { default: "Docs" },
    });
    const el = wrapper.get("span");
    expect(el.attributes("tabindex")).toBe("3");
    expect(el.attributes("role")).toBe("link");
    expect(el.attributes("href")).toBe("/docs");
  });

  it("does not force role or tabindex on a native anchor", () => {
    const wrapper = mount(Link, {
      props: { href: "/docs" },
      slots: { default: "Docs" },
    });
    const el = wrapper.get("a");
    expect(el.attributes("role")).toBeUndefined();
    expect(el.attributes("tabindex")).toBeUndefined();
    expect(el.attributes("href")).toBe("/docs");
  });

  it("does not activate or navigate when disabled", async () => {
    const presses: string[] = [];
    const clicks: string[] = [];
    const wrapper = mount(Link, {
      props: { as: "span", href: "/secret", isDisabled: true, onPress: () => presses.push("press") },
      attrs: {
        href: "/also-secret",
        to: "/router",
        tabindex: 4,
        onClick: () => clicks.push("click"),
      },
      slots: { default: "Disabled" },
      attachTo: document.body,
    });
    const el = wrapper.get('[data-slot="link"]');
    expect(el.attributes("href")).toBeUndefined();
    expect(el.attributes("to")).toBeUndefined();
    expect(el.attributes("aria-disabled")).toBe("true");
    expect(el.attributes("tabindex")).toBe("-1");
    pressKey(el.element, "Enter");
    pressKey(el.element, " ");
    el.element.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    await nextTick();
    expect(presses).toEqual([]);
    expect(clicks).toEqual([]);
    wrapper.unmount();
  });

  it("does not navigate a disabled router component host", async () => {
    const visits: string[] = [];
    const RouterLink = defineComponent({
      name: "RouterLink",
      props: { to: { type: String, default: "" } },
      inheritAttrs: false,
      setup(props, { attrs, slots }) {
        return () => h("a", {
          ...attrs,
          "data-testid": "router-host",
          href: props.to || undefined,
          onClick: (event: MouseEvent) => {
            const passed = attrs.onClick as ((event: MouseEvent) => void) | undefined;
            passed?.(event);
            if (event.defaultPrevented) return;
            if (props.to) visits.push(props.to);
          },
        }, slots.default?.());
      },
    });

    const enabled = mount(Link, {
      props: { as: markRaw(RouterLink), to: "/docs", onPress: () => visits.push("press") },
      slots: { default: () => h("em", { "data-test": "label" }, "Docs") },
    });
    const enabledEl = enabled.get('[data-testid="router-host"]');
    expect(enabledEl.attributes("role")).toBe("link");
    expect(enabledEl.attributes("tabindex")).toBe("0");
    expect(enabledEl.attributes("href")).toBe("/docs");
    expect(enabled.get("[data-test='label']").text()).toBe("Docs");
    enabledEl.element.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    pressKey(enabledEl.element, "Enter");
    await nextTick();
    expect(visits).toEqual(["/docs", "press"]);
    enabled.unmount();

    visits.length = 0;
    const disabled = mount(Link, {
      props: { as: markRaw(RouterLink), to: "/docs", isDisabled: true, onPress: () => visits.push("press") },
      attrs: { onClick: () => visits.push("click") },
      slots: { default: "Docs" },
    });
    const disabledEl = disabled.get('[data-testid="router-host"]');
    expect(disabledEl.attributes("href")).toBeUndefined();
    expect(disabledEl.attributes("aria-disabled")).toBe("true");
    expect(disabledEl.attributes("tabindex")).toBe("-1");
    disabledEl.element.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    pressKey(disabledEl.element, "Enter");
    pressKey(disabledEl.element, " ");
    await nextTick();
    expect(visits).toEqual([]);
  });
});
