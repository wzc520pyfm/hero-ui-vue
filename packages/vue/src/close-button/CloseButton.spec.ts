import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { describe, expect, it } from "vitest";
import { CloseButton } from "./CloseButton";

function pointerClick(el: Element) {
  el.dispatchEvent(
    new PointerEvent("pointerdown", {
      bubbles: true,
      button: 0,
      pointerId: 1,
      pointerType: "mouse",
      clientX: 8,
      clientY: 8,
    }),
  );
  el.dispatchEvent(
    new PointerEvent("pointerup", {
      bubbles: true,
      button: 0,
      pointerId: 1,
      pointerType: "mouse",
      clientX: 8,
      clientY: 8,
    }),
  );
}

describe("CloseButton", () => {
  it("renders the official close icon and default aria-label", () => {
    const wrapper = mount(CloseButton);
    const el = wrapper.get("button");
    expect(el.attributes("data-slot")).toBe("close-button");
    expect(el.attributes("aria-label")).toBe("Close");
    expect(el.classes()).toEqual(expect.arrayContaining(["close-button", "close-button--default"]));
    expect(el.find("svg").exists()).toBe(true);
  });

  it("uses a custom icon and does not override an explicit aria-label", () => {
    const wrapper = mount(CloseButton, {
      attrs: { "aria-label": "Dismiss banner" },
      slots: { default: "<span data-test='custom'>x</span>" },
    });
    expect(wrapper.get("button").attributes("aria-label")).toBe("Dismiss banner");
    expect(wrapper.get("[data-test='custom']").text()).toBe("x");
    expect(wrapper.find("svg").exists()).toBe(false);
  });

  it("emits press and respects isDisabled", async () => {
    const wrapper = mount(CloseButton);
    pointerClick(wrapper.get("button").element);
    await nextTick();
    expect(wrapper.emitted("press")).toHaveLength(1);

    await wrapper.setProps({ isDisabled: true });
    pointerClick(wrapper.get("button").element);
    await nextTick();
    expect(wrapper.emitted("press")).toHaveLength(1);
    expect(wrapper.get("button").attributes("data-disabled")).toBe("true");
  });
});
