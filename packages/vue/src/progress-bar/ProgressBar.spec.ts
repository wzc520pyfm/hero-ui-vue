import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, h } from "vue";
import { Label } from "../label";
import { ProgressBar } from "./ProgressBar";

function Anatomy(props: Record<string, unknown> = {}) {
  return defineComponent({
    name: "ProgressBarAnatomy",
    setup() {
      return () =>
        h(ProgressBar, props, {
          default: () => [
            h(Label, null, () => "Loading"),
            h(ProgressBar.Output),
            h(ProgressBar.Track, null, () => h(ProgressBar.Fill)),
          ],
        });
    },
  });
}

describe("ProgressBar", () => {
  it("renders official slots, classes, and progressbar ARIA", () => {
    const wrapper = mount(Anatomy({ value: 60 }));
    const root = wrapper.get('[data-slot="progress-bar"]');
    expect(root.classes()).toEqual(
      expect.arrayContaining(["progress-bar", "progress-bar--accent", "progress-bar--md"]),
    );
    expect(root.attributes("role")).toBe("progressbar");
    expect(root.attributes("aria-valuenow")).toBe("60");
    expect(root.attributes("aria-valuetext")).toBe("60%");
    expect(wrapper.get('[data-slot="progress-bar-output"]').text()).toBe("60%");
    expect(wrapper.get('[data-slot="progress-bar-track"]').classes()).toContain("progress-bar__track");
    expect((wrapper.get('[data-slot="progress-bar-fill"]').element as HTMLElement).style.width).toBe(
      "60%",
    );
  });

  it("omits aria-valuenow and fill width when indeterminate", () => {
    const wrapper = mount(Anatomy({ isIndeterminate: true }));
    const root = wrapper.get('[data-slot="progress-bar"]');
    expect(root.attributes("aria-valuenow")).toBeUndefined();
    expect(root.attributes("aria-valuetext")).toBeUndefined();
    expect((wrapper.get('[data-slot="progress-bar-fill"]').element as HTMLElement).style.width).toBe(
      "",
    );
  });

  it("formats a custom value scale", () => {
    const wrapper = mount(
      Anatomy({
        value: 750,
        minValue: 0,
        maxValue: 1000,
        formatOptions: { style: "currency", currency: "USD" },
      }),
    );
    expect(wrapper.get('[data-slot="progress-bar-output"]').text()).toMatch(/\$\s?750/);
    expect((wrapper.get('[data-slot="progress-bar-fill"]').element as HTMLElement).style.width).toBe(
      "75%",
    );
  });
});
