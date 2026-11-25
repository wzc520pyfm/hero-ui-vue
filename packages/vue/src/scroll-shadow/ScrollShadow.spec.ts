import { flushPromises, mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { ScrollShadow } from "./ScrollShadow";

/** happy-dom reports zero layout boxes, so scroll metrics are stubbed. */
function stubScrollMetrics(
  element: HTMLElement,
  metrics: Partial<{
    clientHeight: number;
    clientWidth: number;
    scrollHeight: number;
    scrollLeft: number;
    scrollTop: number;
    scrollWidth: number;
  }>,
) {
  for (const [property, value] of Object.entries(metrics)) {
    Object.defineProperty(element, property, { configurable: true, value });
  }
}

/**
 * Visibility flags are written from a rAF. happy-dom delivers MutationObserver
 * records on a timeout, so wait for that macrotask before the frame.
 */
async function flushFrames() {
  await flushPromises();
  await new Promise((resolve) => setTimeout(resolve, 0));
  await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
  await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
}

describe("ScrollShadow", () => {
  it("sets official classes, CSS variables and auto mode attributes", () => {
    const wrapper = mount(ScrollShadow, {
      props: { orientation: "horizontal", size: 80, offset: 12, hideScrollBar: true },
      slots: { default: "<p>content</p>" },
    });
    const el = wrapper.get('[data-slot="scroll-shadow"]');
    expect(el.classes()).toEqual(
      expect.arrayContaining([
        "scroll-shadow",
        "scroll-shadow--horizontal",
        "scroll-shadow--fade",
        "scroll-shadow--hide-scrollbar",
      ]),
    );
    expect(el.attributes("data-orientation")).toBe("horizontal");
    expect(el.attributes("data-scroll-shadow-mode")).toBe("auto");
    expect(el.attributes("data-scroll-shadow-size")).toBe("80");
    const style = el.attributes("style") ?? "";
    expect(style).toContain("--scroll-shadow-size: 80px");
    expect(style).toContain("--scroll-shadow-offset: 12px");
  });

  it("applies controlled visibility data attributes and omits false flags", async () => {
    const wrapper = mount(ScrollShadow, {
      props: { visibility: "both", orientation: "vertical" },
    });
    const el = wrapper.get('[data-slot="scroll-shadow"]');
    expect(el.attributes("data-scroll-shadow-mode")).toBe("manual");
    expect(el.attributes("data-top-bottom-scroll")).toBe("true");
    expect(el.attributes("data-top-scroll")).toBeUndefined();

    await wrapper.setProps({ visibility: "top" });
    expect(wrapper.get('[data-slot="scroll-shadow"]').attributes("data-top-scroll")).toBe("true");
    expect(wrapper.get('[data-slot="scroll-shadow"]').attributes("data-top-bottom-scroll")).toBeUndefined();
  });

  it("writes false edge flags when auto content does not overflow", async () => {
    const wrapper = mount(ScrollShadow, {
      slots: { default: "<p>short</p>" },
    });
    await flushFrames();
    const el = wrapper.get('[data-slot="scroll-shadow"]');
    expect(el.attributes("data-scroll-shadow-mode")).toBe("auto");
    expect(el.attributes("data-top-scroll")).toBe("false");
    expect(el.attributes("data-bottom-scroll")).toBe("false");
    expect(el.attributes("data-top-bottom-scroll")).toBeUndefined();
    expect(wrapper.emitted("visibility-change")?.at(-1)).toEqual(["none"]);
  });

  it("writes false on the inactive edge while the other edge can scroll", async () => {
    const wrapper = mount(ScrollShadow, {
      slots: { default: "<p>tall</p>" },
    });
    await flushFrames();
    const el = wrapper.get('[data-slot="scroll-shadow"]').element as HTMLElement;
    stubScrollMetrics(el, { clientHeight: 100, scrollHeight: 300, scrollTop: 0 });
    el.dispatchEvent(new Event("scroll"));
    await flushFrames();
    expect(el.getAttribute("data-top-scroll")).toBe("false");
    expect(el.getAttribute("data-bottom-scroll")).toBe("true");
    expect(el.hasAttribute("data-top-bottom-scroll")).toBe(false);
    expect(wrapper.emitted("visibility-change")?.at(-1)).toEqual(["bottom"]);
  });

  it("replaces single-edge flags with the combined flag when both directions overflow", async () => {
    const wrapper = mount(ScrollShadow, {
      slots: { default: "<p>tall</p>" },
    });
    await flushFrames();
    const el = wrapper.get('[data-slot="scroll-shadow"]').element as HTMLElement;
    stubScrollMetrics(el, { clientHeight: 100, scrollHeight: 300, scrollTop: 40 });
    el.dispatchEvent(new Event("scroll"));
    await flushFrames();
    expect(el.getAttribute("data-top-bottom-scroll")).toBe("true");
    expect(el.hasAttribute("data-top-scroll")).toBe(false);
    expect(el.hasAttribute("data-bottom-scroll")).toBe(false);
    expect(wrapper.emitted("visibility-change")?.at(-1)).toEqual(["both"]);
  });

  it("sets both edge flags back to false when scrolled content shrinks to fit", async () => {
    const wrapper = mount(ScrollShadow, {
      slots: { default: "<div style='height: 1200px'>tall</div>" },
    });
    await flushFrames();
    const el = wrapper.get('[data-slot="scroll-shadow"]').element as HTMLElement;
    stubScrollMetrics(el, { clientHeight: 100, scrollHeight: 300, scrollTop: 200 });
    el.dispatchEvent(new Event("scroll"));
    await flushFrames();
    expect(el.getAttribute("data-top-scroll")).toBe("true");
    expect(el.getAttribute("data-bottom-scroll")).toBe("false");

    stubScrollMetrics(el, { clientHeight: 100, scrollHeight: 80, scrollTop: 0 });
    (el.firstElementChild as HTMLElement).style.height = "20px";
    await flushFrames();
    expect(el.getAttribute("data-top-scroll")).toBe("false");
    expect(el.getAttribute("data-bottom-scroll")).toBe("false");
    expect(el.hasAttribute("data-top-bottom-scroll")).toBe(false);
    expect(el.getAttribute("data-scroll-shadow-mode")).toBe("auto");
    expect(wrapper.emitted("visibility-change")?.at(-1)).toEqual(["none"]);
  });

  it("keeps the false edge flags across a later render", async () => {
    const wrapper = mount(ScrollShadow, {
      props: { size: 40 },
      slots: { default: "<p>short</p>" },
    });
    await flushFrames();
    await wrapper.setProps({ size: 64 });
    await flushFrames();
    const el = wrapper.get('[data-slot="scroll-shadow"]');
    expect(el.attributes("data-top-scroll")).toBe("false");
    expect(el.attributes("data-bottom-scroll")).toBe("false");
    expect(el.attributes("data-scroll-shadow-size")).toBe("64");
  });

  it("writes false left and right flags, then restores them after a horizontal shrink", async () => {
    const wrapper = mount(ScrollShadow, {
      props: { orientation: "horizontal" },
      slots: { default: "<div style='width: 1200px'>wide</div>" },
    });
    await flushFrames();
    const el = wrapper.get('[data-slot="scroll-shadow"]').element as HTMLElement;
    expect(el.getAttribute("data-left-scroll")).toBe("false");
    expect(el.getAttribute("data-right-scroll")).toBe("false");

    stubScrollMetrics(el, { clientWidth: 100, scrollWidth: 300, scrollLeft: 200 });
    el.dispatchEvent(new Event("scroll"));
    await flushFrames();
    expect(el.getAttribute("data-left-scroll")).toBe("true");
    expect(el.getAttribute("data-right-scroll")).toBe("false");

    stubScrollMetrics(el, { clientWidth: 100, scrollWidth: 80, scrollLeft: 0 });
    (el.firstElementChild as HTMLElement).style.width = "20px";
    await flushFrames();
    expect(el.getAttribute("data-left-scroll")).toBe("false");
    expect(el.getAttribute("data-right-scroll")).toBe("false");
    expect(el.hasAttribute("data-left-right-scroll")).toBe(false);
  });

  it("clears auto edge flags when detection is disabled", async () => {
    const wrapper = mount(ScrollShadow, {
      slots: { default: "<p>tall</p>" },
    });
    await flushFrames();
    const el = wrapper.get('[data-slot="scroll-shadow"]').element as HTMLElement;
    stubScrollMetrics(el, { clientHeight: 100, scrollHeight: 300, scrollTop: 0 });
    el.dispatchEvent(new Event("scroll"));
    await flushFrames();
    expect(el.getAttribute("data-bottom-scroll")).toBe("true");

    await wrapper.setProps({ isEnabled: false });
    await flushFrames();
    expect(el.getAttribute("data-scroll-shadow-mode")).toBe("manual");
    expect(el.hasAttribute("data-top-scroll")).toBe(false);
    expect(el.hasAttribute("data-bottom-scroll")).toBe(false);

    await wrapper.setProps({ isEnabled: true });
    await flushFrames();
    expect(el.getAttribute("data-scroll-shadow-mode")).toBe("auto");
    expect(el.getAttribute("data-top-scroll")).toBe("false");
    expect(el.getAttribute("data-bottom-scroll")).toBe("true");
  });
});
