import { mount } from "@vue/test-utils";
import { defineComponent, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";
import { Button } from "./Button";

function pointerDown(el: Element) {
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
}

function pointerUp(el: Element) {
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

describe("Button", () => {
  it("applies official variant classes and data-slot", () => {
    const wrapper = mount(Button, {
      props: { variant: "danger", size: "sm", isIconOnly: true, fullWidth: true },
      slots: { default: "Delete" },
    });
    const el = wrapper.get("button");
    expect(el.attributes("data-slot")).toBe("button");
    expect(el.classes()).toEqual(
      expect.arrayContaining([
        "button",
        "button--danger",
        "button--sm",
        "button--icon-only",
        "button--full-width",
      ]),
    );
    expect(el.attributes("type")).toBe("button");
  });

  it("sets pressed / hovered / disabled / pending data attributes", async () => {
    const wrapper = mount(Button, { slots: { default: "Save" } });
    const el = wrapper.get("button");

    expect(el.attributes("data-pressed")).toBeUndefined();
    pointerDown(el.element);
    await nextTick();
    expect(el.attributes("data-pressed")).toBe("true");
    pointerUp(el.element);
    await nextTick();
    expect(el.attributes("data-pressed")).toBeUndefined();

    el.element.dispatchEvent(
      new PointerEvent("pointerenter", { bubbles: true, pointerType: "mouse" }),
    );
    await nextTick();
    expect(el.attributes("data-hovered")).toBe("true");

    await wrapper.setProps({ isDisabled: true });
    expect(el.attributes("data-disabled")).toBe("true");
    expect(el.attributes("disabled")).toBeDefined();
    expect(el.attributes("aria-disabled")).toBe("true");

    await wrapper.setProps({ isDisabled: false, isPending: true });
    expect(el.attributes("data-pending")).toBe("true");
    expect(el.attributes("aria-busy")).toBe("true");
    expect(el.attributes("disabled")).toBeUndefined();
  });

  it("emits press from pointer and keyboard, but not when disabled or pending", async () => {
    const presses: string[] = [];
    const Host = defineComponent({
      components: { Button },
      setup() {
        const pending = ref(false);
        const disabled = ref(false);
        return { pending, disabled, onPress: () => presses.push("press") };
      },
      template:
        '<Button :is-pending="pending" :is-disabled="disabled" @press="onPress">Go</Button>',
    });
    const wrapper = mount(Host);
    const el = wrapper.get("button");

    pointerDown(el.element);
    pointerUp(el.element);
    await nextTick();
    expect(presses).toEqual(["press"]);

    el.element.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
    );
    el.element.dispatchEvent(
      new KeyboardEvent("keyup", { key: "Enter", bubbles: true }),
    );
    await nextTick();
    expect(presses).toHaveLength(2);

    wrapper.vm.disabled = true;
    await nextTick();
    pointerDown(el.element);
    pointerUp(el.element);
    await nextTick();
    expect(presses).toHaveLength(2);

    wrapper.vm.disabled = false;
    wrapper.vm.pending = true;
    await nextTick();
    pointerDown(el.element);
    pointerUp(el.element);
    await nextTick();
    expect(presses).toHaveLength(2);
  });

  it("sets data-focus-visible after a keyboard focus", async () => {
    const wrapper = mount(Button, { slots: { default: "Focus" }, attachTo: document.body });
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", bubbles: true }));
    wrapper.get("button").element.dispatchEvent(new FocusEvent("focus", { bubbles: true }));
    await nextTick();
    expect(wrapper.get("button").attributes("data-focused")).toBe("true");
    expect(wrapper.get("button").attributes("data-focus-visible")).toBe("true");
    wrapper.unmount();
  });
});
