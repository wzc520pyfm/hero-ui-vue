import { mount } from "@vue/test-utils";
import { defineComponent, h } from "vue";
import { describe, expect, it } from "vitest";
import { Badge } from "./index";

describe("Badge", () => {
  it("applies official color, variant, size and placement classes", () => {
    const Host = defineComponent({
      setup() {
        return () =>
          h(Badge.Anchor, () => [
            h("span", { "data-test": "avatar" }, "A"),
            h(Badge, { color: "danger", size: "sm", variant: "soft", placement: "bottom-left" }, () => "5"),
          ]);
      },
    });
    const wrapper = mount(Host);
    expect(wrapper.get('[data-slot="badge-anchor"]').classes()).toContain("badge-anchor");
    const badge = wrapper.get('[data-slot="badge"]');
    expect(badge.classes()).toEqual(
      expect.arrayContaining([
        "badge",
        "badge--danger",
        "badge--soft",
        "badge--sm",
        "badge--bottom-left",
      ]),
    );
    expect(wrapper.get('[data-slot="badge-label"]').text()).toBe("5");
  });

  it("renders a dot when there is no content and does not double-wrap Badge.Label", () => {
    const empty = mount(Badge, { props: { color: "success", placement: "bottom-right" } });
    expect(empty.get('[data-slot="badge"]').classes()).toContain("badge--success");
    expect(empty.find('[data-slot="badge-label"]').exists()).toBe(false);

    const wrapper = mount(Badge, {
      slots: { default: "<BadgeLabel>New</BadgeLabel>" },
      global: { components: { BadgeLabel: Badge.Label } },
    });
    expect(wrapper.findAll('[data-slot="badge-label"]')).toHaveLength(1);
    expect(wrapper.get('[data-slot="badge-label"]').text()).toBe("New");
  });
});
