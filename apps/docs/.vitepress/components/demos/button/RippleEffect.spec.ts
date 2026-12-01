import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import RippleEffect from "./RippleEffect.vue";

const rect = {
  x: 100,
  y: 80,
  left: 100,
  top: 80,
  right: 240,
  bottom: 116,
  width: 140,
  height: 36,
  toJSON() {
    return {};
  },
};

function mockRect(el: HTMLElement) {
  el.getBoundingClientRect = () => rect;
}

function pointer(
  type: string,
  init: PointerEventInit & { pageX?: number; pageY?: number },
) {
  const event = new PointerEvent(type, { bubbles: true, ...init });
  if (init.pageX !== undefined) Object.defineProperty(event, "pageX", { value: init.pageX });
  if (init.pageY !== undefined) Object.defineProperty(event, "pageY", { value: init.pageY });
  return event;
}

describe("RippleEffect", () => {
  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = "";
    vi.restoreAllMocks();
  });

  it("shows the Material hover wash while the pointer is over the button", async () => {
    const wrapper = mount(RippleEffect, { attachTo: document.body });
    const button = wrapper.get("button");
    mockRect(button.element);
    mockRect(wrapper.get(".salty-ripple").element);

    button.element.dispatchEvent(pointer("pointerenter", {
      pointerId: 1,
      pointerType: "mouse",
      isPrimary: true,
    }));
    await wrapper.vm.$nextTick();
    expect(wrapper.get(".salty-ripple-surface").classes()).toContain("--hover");

    button.element.dispatchEvent(pointer("pointerleave", {
      pointerId: 1,
      pointerType: "mouse",
      isPrimary: true,
    }));
    await wrapper.vm.$nextTick();
    expect(wrapper.get(".salty-ripple-surface").classes()).not.toContain("--hover");
    wrapper.unmount();
  });

  it("grows the press ripple from the pointer", async () => {
    const animate = vi.fn(() => ({ cancel() {}, currentTime: 0 }) as unknown as Animation);
    HTMLElement.prototype.animate = animate;
    const wrapper = mount(RippleEffect, { attachTo: document.body });
    const button = wrapper.get("button");
    mockRect(button.element);
    mockRect(wrapper.get(".salty-ripple").element);

    button.element.dispatchEvent(pointer("pointerdown", {
      bubbles: true,
      button: 0,
      buttons: 1,
      pointerId: 1,
      pointerType: "mouse",
      isPrimary: true,
      clientX: 110,
      clientY: 90,
      pageX: 110,
      pageY: 90,
    }));
    await wrapper.vm.$nextTick();

    expect(wrapper.get(".salty-ripple-surface").classes()).toContain("--press");
    expect(animate).toHaveBeenCalled();
    const keyframes = animate.mock.calls[0][0] as { transform: string[] };
    expect(keyframes.transform[0]).toBe("translate(10px, 10px) scale(1)");
    const options = animate.mock.calls[0][1] as KeyframeAnimationOptions;
    expect(options.pseudoElement).toBe("::after");
    expect(options.duration).toBe(150);
    wrapper.unmount();
  });

  it("clears pending touch timers on unmount", async () => {
    vi.useFakeTimers();
    const clear = vi.spyOn(window, "clearTimeout");
    const wrapper = mount(RippleEffect, { attachTo: document.body });
    const button = wrapper.get("button");
    mockRect(button.element);
    mockRect(wrapper.get(".salty-ripple").element);
    button.element.dispatchEvent(pointer("pointerdown", {
      button: 0,
      buttons: 1,
      pointerId: 1,
      pointerType: "touch",
      isPrimary: true,
      clientX: 110,
      clientY: 90,
      pageX: 110,
      pageY: 90,
    }));
    await wrapper.vm.$nextTick();
    const before = clear.mock.calls.length;
    wrapper.unmount();
    expect(clear.mock.calls.length).toBeGreaterThan(before);
    vi.runAllTimers();
  });
});
