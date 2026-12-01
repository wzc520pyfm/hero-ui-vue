import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";
import { ToggleButton } from "./ToggleButton";
import { ToggleButtonGroup } from "../toggle-button-group";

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

describe("ToggleButton", () => {
  it("applies official variant classes and toggles data-selected", async () => {
    const wrapper = mount(ToggleButton, {
      props: { variant: "ghost", size: "sm", isIconOnly: true },
      attrs: { "aria-label": "Like" },
      slots: { default: "♥" },
    });
    const el = wrapper.get("button");
    expect(el.classes()).toEqual(
      expect.arrayContaining([
        "toggle-button",
        "toggle-button--ghost",
        "toggle-button--sm",
        "toggle-button--icon-only",
      ]),
    );
    expect(el.attributes("aria-pressed")).toBe("false");
    expect(el.attributes("data-selected")).toBeUndefined();

    pointerClick(el.element);
    await nextTick();
    expect(el.attributes("data-selected")).toBe("true");
    expect(el.attributes("aria-pressed")).toBe("true");
    expect(wrapper.emitted("change")?.[0]).toEqual([true]);
  });

  it("maps fullWidth to the official toggle-button--full-width class", () => {
    const full = mount(ToggleButton, {
      props: { fullWidth: true, size: "sm", defaultSelected: true },
      slots: { default: "Like" },
    });
    expect(full.get("button").classes()).toEqual(
      expect.arrayContaining([
        "toggle-button",
        "toggle-button--sm",
        "toggle-button--full-width",
      ]),
    );
    expect(full.get("button").attributes("data-selected")).toBe("true");

    const compact = mount(ToggleButton, {
      props: { fullWidth: false, variant: "ghost", size: "lg", isIconOnly: true },
      attrs: { "aria-label": "Like" },
      slots: { default: "♥" },
    });
    expect(compact.get("button").classes()).not.toContain("toggle-button--full-width");
    expect(compact.get("button").classes()).toEqual(
      expect.arrayContaining([
        "toggle-button",
        "toggle-button--ghost",
        "toggle-button--lg",
        "toggle-button--icon-only",
      ]),
    );
  });

  it("exposes data-slot, default BEM classes, and attribute passthrough", () => {
    const wrapper = mount(ToggleButton, {
      attrs: { "data-testid": "toggle", class: "rounded-full bg-surface" },
      slots: { default: "Bold" },
    });
    const button = wrapper.get("button");
    expect(button.attributes("data-slot")).toBe("toggle-button");
    expect(button.attributes("data-testid")).toBe("toggle");
    expect(button.attributes("type")).toBe("button");
    expect(button.attributes("aria-pressed")).toBe("false");
    expect(button.classes()).toEqual(
      expect.arrayContaining([
        "toggle-button",
        "toggle-button--default",
        "toggle-button--md",
        "rounded-full",
        "bg-surface",
      ]),
    );
    expect(button.classes()).not.toContain("toggle-button--full-width");
    expect(button.classes()).not.toContain("toggle-button--icon-only");
  });

  it("exposes hover and press state, and blocks both when disabled", async () => {
    const wrapper = mount(ToggleButton, { slots: { default: "Bold" } });
    const el = wrapper.get("button");

    el.element.dispatchEvent(new PointerEvent("pointerenter", { bubbles: true, pointerType: "mouse" }));
    await nextTick();
    expect(el.attributes("data-hovered")).toBe("true");
    el.element.dispatchEvent(new PointerEvent("pointerleave", { bubbles: true, pointerType: "mouse" }));
    await nextTick();
    expect(el.attributes("data-hovered")).toBeUndefined();

    el.element.dispatchEvent(
      new PointerEvent("pointerdown", {
        bubbles: true,
        button: 0,
        pointerId: 1,
        pointerType: "mouse",
        clientX: 8,
        clientY: 8,
      }),
    );
    await nextTick();
    expect(el.attributes("data-pressed")).toBe("true");
    el.element.dispatchEvent(
      new PointerEvent("pointerup", {
        bubbles: true,
        button: 0,
        pointerId: 1,
        pointerType: "mouse",
        clientX: 8,
        clientY: 8,
      }),
    );
    await nextTick();
    expect(el.attributes("data-pressed")).toBeUndefined();

    const disabled = mount(ToggleButton, {
      props: { isDisabled: true },
      slots: { default: "Bold" },
    });
    const disabledButton = disabled.get("button");
    expect(disabledButton.attributes("disabled")).toBeDefined();
    expect(disabledButton.attributes("data-disabled")).toBe("true");
    expect(disabledButton.attributes("aria-disabled")).toBe("true");
    disabledButton.element.dispatchEvent(
      new PointerEvent("pointerenter", { bubbles: true, pointerType: "mouse" }),
    );
    await nextTick();
    expect(disabledButton.attributes("data-hovered")).toBeUndefined();
    pointerClick(disabledButton.element);
    await nextTick();
    expect(disabled.emitted("change")).toBeUndefined();
    expect(disabledButton.attributes("aria-pressed")).toBe("false");
  });

  it("toggles from Enter and Space once each", async () => {
    const wrapper = mount(ToggleButton, {
      slots: { default: "Bold" },
      attachTo: document.body,
    });
    const el = wrapper.get("button").element;

    el.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    el.dispatchEvent(new KeyboardEvent("keyup", { key: "Enter", bubbles: true }));
    await nextTick();
    expect(wrapper.get("button").attributes("aria-pressed")).toBe("true");
    expect(wrapper.emitted("change")).toEqual([[true]]);

    el.dispatchEvent(new KeyboardEvent("keydown", { key: " ", bubbles: true }));
    el.dispatchEvent(new KeyboardEvent("keyup", { key: " ", bubbles: true }));
    await nextTick();
    expect(wrapper.get("button").attributes("aria-pressed")).toBe("false");
    expect(wrapper.emitted("change")).toEqual([[true], [false]]);
    wrapper.unmount();
  });

  it("keeps a controlled selection until the parent updates", async () => {
    const wrapper = mount(ToggleButton, {
      props: { isSelected: false },
      slots: { default: "Bold" },
    });
    pointerClick(wrapper.get("button").element);
    await nextTick();
    expect(wrapper.emitted("change")?.[0]).toEqual([true]);
    expect(wrapper.emitted("update:isSelected")?.[0]).toEqual([true]);
    expect(wrapper.get("button").attributes("aria-pressed")).toBe("false");
    expect(wrapper.get("button").attributes("data-selected")).toBeUndefined();

    await wrapper.setProps({ isSelected: true });
    expect(wrapper.get("button").attributes("aria-pressed")).toBe("true");
    expect(wrapper.get("button").attributes("data-selected")).toBe("true");
  });

  it("updates scoped-slot content from the selected state", async () => {
    const wrapper = mount(ToggleButton, {
      slots: {
        default: (state: { isSelected: boolean }) => (state.isSelected ? "Bold on" : "Bold off"),
      },
    });
    expect(wrapper.get("button").text()).toBe("Bold off");
    pointerClick(wrapper.get("button").element);
    await nextTick();
    expect(wrapper.get("button").text()).toBe("Bold on");
  });

  it("sets data-focus-visible after a keyboard focus", async () => {
    const wrapper = mount(ToggleButton, { slots: { default: "Bold" }, attachTo: document.body });
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", bubbles: true }));
    wrapper.get("button").element.dispatchEvent(new FocusEvent("focus", { bubbles: true }));
    await nextTick();
    expect(wrapper.get("button").attributes("data-focused")).toBe("true");
    expect(wrapper.get("button").attributes("data-focus-visible")).toBe("true");
    wrapper.unmount();
  });

  it("supports controlled isSelected / defaultSelected and disabled", async () => {
    const Host = defineComponent({
      components: { ToggleButton },
      setup() {
        const selected = ref(false);
        return { selected };
      },
      template:
        '<ToggleButton :is-selected="selected" :default-selected="true" @update:is-selected="selected = $event">Like</ToggleButton>',
    });
    const wrapper = mount(Host);
    expect(wrapper.get("button").attributes("data-selected")).toBeUndefined();
    pointerClick(wrapper.get("button").element);
    await nextTick();
    expect(wrapper.get("button").attributes("data-selected")).toBe("true");

    const disabled = mount(ToggleButton, {
      props: { defaultSelected: true, isDisabled: true },
      slots: { default: "Like" },
    });
    expect(disabled.get("button").attributes("data-selected")).toBe("true");
    pointerClick(disabled.get("button").element);
    await nextTick();
    expect(disabled.emitted("change")).toBeUndefined();
  });
});

describe("ToggleButtonGroup", () => {
  it("selects a single key by default and supports multiple + separators", async () => {
    const Host = defineComponent({
      components: { ToggleButton, ToggleButtonGroup },
      setup() {
        return () =>
          h(ToggleButtonGroup, { selectionMode: "multiple", defaultSelectedKeys: ["bold"] }, () => [
            h(ToggleButton, { id: "bold", isIconOnly: true, "aria-label": "Bold" }, () => "B"),
            h(ToggleButton, { id: "italic", isIconOnly: true, "aria-label": "Italic" }, () => [
              h(ToggleButtonGroup.Separator),
              "I",
            ]),
          ]);
      },
    });
    const wrapper = mount(Host);
    const root = wrapper.get('[data-slot="toggle-button-group"]');
    expect(root.classes()).toEqual(
      expect.arrayContaining(["toggle-button-group", "toggle-button-group--horizontal"]),
    );
    expect(wrapper.get('[data-slot="toggle-button-group-separator"]').exists()).toBe(true);

    const buttons = wrapper.findAll("button");
    expect(buttons[0].attributes("data-selected")).toBe("true");
    expect(buttons[1].attributes("data-selected")).toBeUndefined();

    pointerClick(buttons[1].element);
    await nextTick();
    expect(buttons[0].attributes("data-selected")).toBe("true");
    expect(buttons[1].attributes("data-selected")).toBe("true");
  });

  it("single selection replaces the previous key and honor disallowEmptySelection", async () => {
    const Host = defineComponent({
      components: { ToggleButton, ToggleButtonGroup },
      setup() {
        return () =>
          h(
            ToggleButtonGroup,
            {
              selectionMode: "single",
              defaultSelectedKeys: ["left"],
              disallowEmptySelection: true,
            },
            () => [
              h(ToggleButton, { id: "left" }, () => "Left"),
              h(ToggleButton, { id: "right" }, () => "Right"),
            ],
          );
      },
    });
    const wrapper = mount(Host);
    const [left, right] = wrapper.findAll("button");
    expect(left.attributes("data-selected")).toBe("true");

    pointerClick(right.element);
    await nextTick();
    expect(left.attributes("data-selected")).toBeUndefined();
    expect(right.attributes("data-selected")).toBe("true");

    pointerClick(right.element);
    await nextTick();
    expect(right.attributes("data-selected")).toBe("true");
  });
});
