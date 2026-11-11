import { mount } from "@vue/test-utils";
import { defineComponent, h } from "vue";
import { describe, expect, it } from "vitest";
import { Breadcrumbs } from "./index";

describe("Breadcrumbs", () => {
  it("renders official slots and marks the last item as the current page", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Breadcrumbs, () => [
              h(Breadcrumbs.Item, { href: "#" }, () => "Home"),
              h(Breadcrumbs.Item, { href: "#" }, () => "Products"),
              h(Breadcrumbs.Item, () => "Laptop"),
            ]);
        },
      }),
    );
    expect(wrapper.get("[data-slot='breadcrumbs']").classes()).toContain("breadcrumbs");
    const items = wrapper.findAll("[data-slot='breadcrumbs-item']");
    expect(items).toHaveLength(3);
    expect(items[0].classes()).toContain("breadcrumbs__item");
    const current = items[2].get("a");
    expect(current.attributes("data-current")).toBe("true");
    expect(current.attributes("aria-current")).toBe("page");
    expect(current.attributes("href")).toBeUndefined();
    expect(wrapper.findAll("[data-slot='breadcrumbs-separator']")).toHaveLength(2);
    expect(items[0].get("a").attributes("href")).toBe("#");
  });

  it("disables all links and accepts a custom separator", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Breadcrumbs,
              { isDisabled: true, separator: "/" },
              () => [
                h(Breadcrumbs.Item, { href: "#" }, () => "Home"),
                h(Breadcrumbs.Item, () => "Here"),
              ],
            );
        },
      }),
    );
    const links = wrapper.findAll("a");
    expect(links[0].attributes("aria-disabled")).toBe("true");
    expect(wrapper.get("[data-slot='breadcrumbs-separator']").text()).toBe("/");
  });
});
