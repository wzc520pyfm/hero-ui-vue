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
