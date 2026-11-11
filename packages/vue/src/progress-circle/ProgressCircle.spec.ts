import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, h } from "vue";
import {
  PROGRESS_CIRCLE_CENTER,
  PROGRESS_CIRCLE_CIRCUMFERENCE,
  PROGRESS_CIRCLE_RADIUS,
} from "./context";
import { ProgressCircle } from "./ProgressCircle";

function Anatomy(props: Record<string, unknown> = {}) {
  return defineComponent({
    name: "ProgressCircleAnatomy",
    setup() {
      return () =>
        h(ProgressCircle, { "aria-label": "Loading", ...props }, {
          default: () =>
            h(ProgressCircle.Track, null, () => [
              h(ProgressCircle.TrackCircle),
              h(ProgressCircle.FillCircle),
            ]),
        });
    },
  });
}

describe("ProgressCircle", () => {
  it("renders official slots, classes, and a determinate arc", () => {
    const wrapper = mount(Anatomy({ value: 60 }));
    const root = wrapper.get('[data-slot="progress-circle"]');
    expect(root.classes()).toEqual(
      expect.arrayContaining(["progress-circle", "progress-circle--accent", "progress-circle--md"]),
    );
    expect(root.attributes("role")).toBe("progressbar");
    expect(root.attributes("aria-valuenow")).toBe("60");
    expect(root.attributes("aria-label")).toBe("Loading");
    const track = wrapper.get('[data-slot="progress-circle-track"]');
    expect(track.classes()).toContain("progress-circle__track");
    expect(track.attributes("viewBox")).toBe(
      `0 0 ${PROGRESS_CIRCLE_CENTER * 2} ${PROGRESS_CIRCLE_CENTER * 2}`,
    );
    const fill = wrapper.get('[data-slot="progress-circle-fill-circle"]');
    expect(fill.classes()).toContain("progress-circle__fill-circle");
    expect(fill.attributes("cx")).toBe(String(PROGRESS_CIRCLE_CENTER));
    expect(fill.attributes("r")).toBe(String(PROGRESS_CIRCLE_RADIUS));
    const expectedOffset =
      PROGRESS_CIRCLE_CIRCUMFERENCE - 0.6 * PROGRESS_CIRCLE_CIRCUMFERENCE;
    expect(Number(fill.attributes("stroke-dashoffset"))).toBeCloseTo(expectedOffset, 5);
    expect(wrapper.get('[data-slot="progress-circle-track-circle"]').classes()).toContain(
      "progress-circle__track-circle",
    );
  });

  it("omits aria-valuenow and uses the official indeterminate dash offset", () => {
    const wrapper = mount(Anatomy({ isIndeterminate: true }));
    expect(wrapper.get('[data-slot="progress-circle"]').attributes("aria-valuenow")).toBeUndefined();
    const fill = wrapper.get('[data-slot="progress-circle-fill-circle"]');
    expect(Number(fill.attributes("stroke-dashoffset"))).toBeCloseTo(
      PROGRESS_CIRCLE_CIRCUMFERENCE * 0.75,
      5,
    );
  });

  it("applies color and size variants", () => {
    const wrapper = mount(Anatomy({ color: "danger", size: "sm", value: 20 }));
    expect(wrapper.get('[data-slot="progress-circle"]').classes()).toEqual(
      expect.arrayContaining(["progress-circle--danger", "progress-circle--sm"]),
    );
  });
});
