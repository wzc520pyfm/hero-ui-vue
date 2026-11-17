import { nextTick, ref } from "vue";
import { mount } from "@vue/test-utils";
import { defineComponent, h } from "vue";
import { describe, expect, it } from "vitest";
import { placeAnchoredOverlay, useAnchorPosition, type OverlayPlacement } from "./use-anchor-position";

interface Box {
  top: number;
  left: number;
  width: number;
  height: number;
  bottom: number;
  right: number;
}

function box(left: number, top: number, width: number, height: number): Box {
  return { left, top, width, height, right: left + width, bottom: top + height };
}

function asRect(value: Box): DOMRect {
  return { ...value, x: value.left, y: value.top, toJSON: () => value } as DOMRect;
}

describe("placeAnchoredOverlay", () => {
  it("measures the popover only after it is position:fixed, then aligns to the trigger", () => {
    const trigger = document.createElement("div");
    const floating = document.createElement("div");
    let measuredMinWidth = "";
    let measuredFixed = false;
    trigger.getBoundingClientRect = () => asRect(box(480, 334, 256, 36));
    floating.getBoundingClientRect = () => asRect(box(6, 0, 243, 236));
    Object.defineProperty(floating, "offsetWidth", {
      get() {
        measuredFixed = floating.style.position === "fixed";
        measuredMinWidth = floating.style.minWidth;
        const natural = floating.style.position === "fixed" ? 243 : 1280;
        return Math.max(natural, Number.parseFloat(floating.style.minWidth) || 0);
      },
    });
    Object.defineProperty(floating, "offsetHeight", { get: () => 248 });

    const placement = placeAnchoredOverlay({
      trigger,
      floating,
      placement: "bottom" as OverlayPlacement,
      offset: 8,
      shouldFlip: true,
    });

    expect(measuredFixed).toBe(true);
    expect(measuredMinWidth).toBe("256px");
    expect(placement).toBe("bottom");
    expect(floating.style.position).toBe("fixed");
    expect(Number.parseFloat(floating.style.left)).toBe(480);
    expect(Number.parseFloat(floating.style.top)).toBe(378);
    expect(floating.style.getPropertyValue("--trigger-width")).toBe("256px");
  });

  it("follows the trigger when its viewport rect moves, as on scroll", () => {
    const trigger = document.createElement("div");
    const floating = document.createElement("div");
    let top = 334;
    trigger.getBoundingClientRect = () => asRect(box(480, top, 256, 36));
    floating.getBoundingClientRect = () => asRect(box(6, 0, 243, 114));
    Object.defineProperty(floating, "offsetWidth", { get: () => 256 });
    Object.defineProperty(floating, "offsetHeight", { get: () => 120 });

    const place = () =>
      placeAnchoredOverlay({
        trigger,
        floating,
        placement: "bottom",
        offset: 8,
        shouldFlip: false,
      });

    place();
    expect(Number.parseFloat(floating.style.top)).toBe(378);
    top = 154;
    place();
    expect(Number.parseFloat(floating.style.top)).toBe(198);
    expect(Number.parseFloat(floating.style.left)).toBe(480);
  });
});

describe("useAnchorPosition scroll", () => {
  it("updates fixed coordinates when the page scrolls", async () => {
    const trigger = document.createElement("div");
    const floating = document.createElement("div");
    document.body.append(trigger, floating);
    let top = 300;
    trigger.getBoundingClientRect = () => asRect(box(120, top, 200, 36));
    floating.getBoundingClientRect = () => asRect(box(0, 0, 1280, 80));
    Object.defineProperty(floating, "offsetWidth", {
      get: () => Math.max(200, Number.parseFloat(floating.style.minWidth) || 0),
    });
    Object.defineProperty(floating, "offsetHeight", { get: () => 80 });

    const Host = defineComponent({
      setup() {
        useAnchorPosition({
          trigger: ref(trigger),
          floating: ref(floating),
          placement: ref("bottom"),
          offset: ref(8),
          shouldFlip: ref(false),
          active: ref(true),
        });
        return () => h("div");
      },
    });
    const wrapper = mount(Host);
    await nextTick();
    await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));

    expect(floating.style.position).toBe("fixed");
    expect(Number.parseFloat(floating.style.left)).toBe(120);
    expect(Number.parseFloat(floating.style.top)).toBe(344);

    top = 80;
    window.dispatchEvent(new Event("scroll"));
    expect(Number.parseFloat(floating.style.top)).toBe(124);
    expect(Number.parseFloat(floating.style.left)).toBe(120);
    wrapper.unmount();
    trigger.remove();
    floating.remove();
  });
});
