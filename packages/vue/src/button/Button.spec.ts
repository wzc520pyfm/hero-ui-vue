import { mount } from "@vue/test-utils";
import { defineComponent, h, markRaw, nextTick, ref } from "vue";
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

  it("renders a custom `as` host (official `render` mapping)", async () => {
    // Mirrors the official render-function demo: a custom host element that
    // keeps Button styles, state and press behavior.
    const wrapper = mount(Button, {
      props: { as: "a", href: "https://heroui.com" },
      slots: { default: "Press me" },
    });
    const el = wrapper.get("a");
    expect(el.classes()).toContain("button");
    expect(el.attributes("href")).toBe("https://heroui.com");
    // Anchor hosts must not receive an invalid `type` attribute.
    expect(el.attributes("type")).toBeUndefined();
    pointerDown(el.element);
    await nextTick();
    expect(el.attributes("data-pressed")).toBe("true");
    pointerUp(el.element);
    await nextTick();
    expect(el.attributes("data-pressed")).toBeUndefined();
  });

  it("renders a custom `as` component host with attrs and scoped state", async () => {
    const RouterLink = defineComponent({
      name: "RouterLink",
      props: { to: { type: String, default: undefined } },
      inheritAttrs: false,
      setup(props, { slots, attrs }) {
        return () =>
          h("a", { href: props.to, "data-testid": "router-link", ...attrs }, slots.default?.());
      },
    });
    const Host = defineComponent({
      setup() {
        return () =>
          h(
            Button,
            { as: RouterLink as unknown as object, to: "/privacy-policy" },
            {
              default: ({ isPressed }: { isPressed: boolean }) =>
                `{{ isPressed }: ${isPressed ? "pressed" : "idle"}}`,
            },
          );
      },
    });
    const wrapper = mount(Host);
    const el = wrapper.get('[data-testid="router-link"]');
    expect(el.element.tagName).toBe("A");
    expect(el.attributes("href")).toBe("/privacy-policy");
    expect(el.classes()).toContain("button");
    expect(el.text()).toBe("{{ isPressed }: idle}");
    pointerDown(el.element);
    await nextTick();
    expect(el.text()).toBe("{{ isPressed }: pressed}");
  });

  it("forwards type and disabled to a component host that renders a button", async () => {
    const NativeButton = defineComponent({
      name: "NativeButton",
      inheritAttrs: false,
      setup(_, { attrs, slots }) {
        return () => h("button", { ...attrs, "data-testid": "inner" }, slots.default?.());
      },
    });
    const wrapper = mount(Button, {
      props: { as: markRaw(NativeButton), isDisabled: true },
      slots: { default: "Save" },
    });
    const el = wrapper.get('[data-testid="inner"]');
    expect(el.element.tagName).toBe("BUTTON");
    expect(el.attributes("type")).toBe("button");
    expect(el.attributes("disabled")).toBeDefined();
    expect(el.attributes("aria-disabled")).toBe("true");
  });

  it("does not submit a form from a component host unless type is submit", async () => {
    const NativeButton = defineComponent({
      name: "NativeButton",
      inheritAttrs: false,
      setup(_, { attrs, slots }) {
        return () => h("button", { ...attrs }, slots.default?.());
      },
    });
    const submitted = { count: 0 };
    const wrapper = mount(defineComponent({
      setup() {
        return () => h("form", {
          onSubmit: (event: Event) => {
            event.preventDefault();
            submitted.count += 1;
          },
        }, [
          h("input", { name: "title", value: "initial" }),
          h(Button, { as: markRaw(NativeButton) }, () => "Save"),
        ]);
      },
    }));
    const button = wrapper.get("button").element as HTMLButtonElement;
    expect(button.type).toBe("button");
    button.click();
    await nextTick();
    expect(submitted.count).toBe(0);

    await wrapper.get("button").trigger("click");
    expect(submitted.count).toBe(0);
  });

  it("forwards submit and reset to a component host inside a form", async () => {
    const NativeButton = markRaw(defineComponent({
      name: "NativeButton",
      inheritAttrs: false,
      setup(_, { attrs, slots }) {
        return () => h("button", { ...attrs }, slots.default?.());
      },
    }));
    const submitHost = mount(defineComponent({
      setup() {
        return () => h("form", {}, [
          h(Button, { as: NativeButton, type: "submit" }, () => "Send"),
        ]);
      },
    }));
    const submitButton = submitHost.get("button").element as HTMLButtonElement;
    expect(submitButton.getAttribute("type")).toBe("submit");
    expect(submitButton.form).toBe(submitHost.get("form").element);

    const resetHost = mount(defineComponent({
      setup() {
        return () => h("form", {}, [
          h("input", { value: "initial" }),
          h(Button, { as: NativeButton, type: "reset" }, () => "Reset"),
        ]);
      },
    }));
    const input = resetHost.get("input").element as HTMLInputElement;
    const resetButton = resetHost.get("button").element as HTMLButtonElement;
    expect(resetButton.getAttribute("type")).toBe("reset");
    expect(resetButton.form).toBe(resetHost.get("form").element);
    input.value = "changed";
    resetButton.click();
    expect(input.form).toBe(resetButton.form);
  });
});
