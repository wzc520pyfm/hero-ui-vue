import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, h, nextTick } from "vue";
import { Label } from "../label";
import { Meter } from "./Meter";

function Anatomy(props: Record<string, unknown> = {}) {
  return defineComponent({
    name: "MeterAnatomy",
    setup() {
      return () =>
        h(Meter, props, {
          default: () => [
            h(Label, null, () => "Storage"),
            h(Meter.Output),
            h(Meter.Track, null, () => h(Meter.Fill)),
          ],
        });
    },
  });
}

describe("Meter", () => {
  it("renders official slots, classes, and meter ARIA", () => {
    const wrapper = mount(Anatomy({ value: 60 }));
    const root = wrapper.get('[data-slot="meter"]');
    expect(root.classes()).toEqual(expect.arrayContaining(["meter", "meter--accent", "meter--md"]));
    expect(root.attributes("role")).toBe("meter");
    expect(root.attributes("aria-valuenow")).toBe("60");
    expect(root.attributes("aria-valuemin")).toBe("0");
    expect(root.attributes("aria-valuemax")).toBe("100");
    expect(root.attributes("aria-valuetext")).toBe("60%");
    expect(wrapper.get('[data-slot="meter-output"]').text()).toBe("60%");
    expect(wrapper.get('[data-slot="meter-track"]').classes()).toContain("meter__track");
    const fill = wrapper.get('[data-slot="meter-fill"]');
    expect(fill.classes()).toContain("meter__fill");
    expect((fill.element as HTMLElement).style.width).toBe("60%");
  });

  it("formats a custom value scale and color/size variants", () => {
    const wrapper = mount(
      Anatomy({
        value: 750,
        minValue: 0,
        maxValue: 1000,
        color: "success",
        size: "lg",
        formatOptions: { style: "currency", currency: "USD" },
      }),
    );
    const root = wrapper.get('[data-slot="meter"]');
    expect(root.classes()).toEqual(expect.arrayContaining(["meter--success", "meter--lg"]));
    expect(root.attributes("aria-valuemax")).toBe("1000");
    expect(wrapper.get('[data-slot="meter-output"]').text()).toMatch(/\$\s?750/);
    expect((wrapper.get('[data-slot="meter-fill"]').element as HTMLElement).style.width).toBe("75%");
  });

  it("uses valueLabel and associates a visible Label", async () => {
    const wrapper = mount(Anatomy({ value: 40, valueLabel: "2 of 5" }));
    await nextTick();
    expect(wrapper.get('[data-slot="meter-output"]').text()).toBe("2 of 5");
    expect(wrapper.get('[data-slot="meter"]').attributes("aria-valuetext")).toBe("2 of 5");
    expect(wrapper.get('[data-slot="label"]').text()).toBe("Storage");
    const labelledBy = wrapper.get('[data-slot="meter"]').attributes("aria-labelledby");
    expect(labelledBy).toBeTruthy();
    expect(wrapper.get(`#${labelledBy}`).text()).toBe("Storage");
  });
});
