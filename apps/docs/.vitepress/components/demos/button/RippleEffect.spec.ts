import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import RippleEffect from "./RippleEffect.vue";

function mockRect(el: HTMLElement) {
  el.getBoundingClientRect = () => ({
    x: 100,
    y: 80,
    left: 100,
    top: 80,
    right: 140,
    bottom: 100,
    width: 40,
    height: 20,
    toJSON() {
      return {};
    },
  });
}

function pressPointer(el: Element, pointerType: "mouse" | "touch", clientX: number, clientY: number) {
  el.dispatchEvent(new PointerEvent("pointerdown", {
    bubbles: true,
    button: 0,
    pointerId: 1,
    pointerType,
    clientX,
    clientY,
  }));
  el.dispatchEvent(new PointerEvent("pointerup", {
    bubbles: true,
    button: 0,
    pointerId: 1,
    pointerType,
    clientX,
    clientY,
  }));
}

function pressKey(el: Element, key: string) {
  el.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
  el.dispatchEvent(new KeyboardEvent("keyup", { key, bubbles: true, cancelable: true }));
}

/** diameter is max(width, height) * 2.2; left/top are origin minus half of that. */
function origin(style: CSSStyleDeclaration) {
  const diameter = Number.parseFloat(style.width);
  return {
    x: Number.parseFloat(style.left) + diameter / 2,
    y: Number.parseFloat(style.top) + diameter / 2,
  };
}

describe("RippleEffect", () => {
  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = "";
  });

  it("places keyboard ripples at the center for Enter and Space", async () => {
    const wrapper = mount(RippleEffect, { attachTo: document.body });
    const button = wrapper.get("button");
    mockRect(button.element);
    button.element.focus();
    pressKey(button.element, "Enter");
    await wrapper.vm.$nextTick();
    let ripple = wrapper.get(".hero-ripple");
    expect(origin(ripple.element.style)).toEqual({ x: 20, y: 10 });

    pressKey(button.element, " ");
    await wrapper.vm.$nextTick();
    ripple = wrapper.findAll(".hero-ripple").at(-1)!;
    expect(origin(ripple.element.style)).toEqual({ x: 20, y: 10 });
    wrapper.unmount();
  });

  it("places mouse and touch ripples at the pointer", async () => {
    const wrapper = mount(RippleEffect, { attachTo: document.body });
    const button = wrapper.get("button");
    mockRect(button.element);

    pressPointer(button.element, "mouse", 110, 90);
    await wrapper.vm.$nextTick();
    expect(origin(wrapper.get(".hero-ripple").element.style)).toEqual({ x: 10, y: 10 });

    pressPointer(button.element, "touch", 130, 96);
    await wrapper.vm.$nextTick();
    const touch = wrapper.findAll(".hero-ripple").at(-1)!;
    expect(origin(touch.element.style)).toEqual({ x: 30, y: 16 });
    wrapper.unmount();
  });

  it("clears ripple timers on unmount", async () => {
    vi.useFakeTimers();
    const clear = vi.spyOn(window, "clearTimeout");
    const wrapper = mount(RippleEffect, { attachTo: document.body });
    const button = wrapper.get("button");
    mockRect(button.element);
    pressPointer(button.element, "mouse", 110, 90);
    await wrapper.vm.$nextTick();
    expect(wrapper.find(".hero-ripple").exists()).toBe(true);
    const before = clear.mock.calls.length;
    wrapper.unmount();
    expect(clear.mock.calls.length).toBeGreaterThan(before);
    vi.runAllTimers();
    clear.mockRestore();
  });
});
