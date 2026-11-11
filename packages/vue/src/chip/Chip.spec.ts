import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { Chip } from "./index";

describe("Chip", () => {
  it("applies official color / variant / size classes and slots", () => {
    const wrapper = mount(Chip, {
      props: { color: "success", variant: "soft", size: "sm" },
      slots: {
        default: () => "Ready",
      },
    });
    const root = wrapper.get('[data-slot="chip"]');
    expect(root.classes()).toEqual(
      expect.arrayContaining(["chip", "chip--success", "chip--soft", "chip--sm"]),
    );
    const label = wrapper.get('[data-slot="chip-label"]');
    expect(label.classes()).toContain("chip__label");
    expect(label.text()).toBe("Ready");
  });

  it("does not double-wrap an explicit Chip.Label", () => {
    const wrapper = mount(Chip, {
      slots: {
        default: "<ChipLabel>Manual</ChipLabel>",
      },
      global: {
        components: { ChipLabel: Chip.Label },
      },
    });
    const labels = wrapper.findAll('[data-slot="chip-label"]');
    expect(labels).toHaveLength(1);
    expect(labels[0].text()).toBe("Manual");
  });
});
