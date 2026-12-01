import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick } from "vue";
import { describe, expect, it } from "vitest";
import { Button } from "../button";
import { ButtonGroup } from "./index";

describe("ButtonGroup", () => {
  it("applies official group classes and data-slot", () => {
    const Host = defineComponent({
      setup() {
        return () =>
          h(ButtonGroup, { orientation: "vertical", fullWidth: true }, () => [
            h(Button, () => "First"),
            h(Button, () => [h(ButtonGroup.Separator), "Second"]),
          ]);
      },
    });
    const wrapper = mount(Host);
    const root = wrapper.get('[data-slot="button-group"]');
    expect(root.classes()).toEqual(
      expect.arrayContaining([
        "button-group",
        "button-group--vertical",
        "button-group--full-width",
      ]),
    );
    expect(root.attributes("role")).toBe("group");
    expect(wrapper.get('[data-slot="button-group-separator"]').classes()).toContain(
      "button-group__separator",
    );
    expect(wrapper.get('[data-slot="button-group-separator"]').attributes("aria-hidden")).toBe(
      "true",
    );
  });

  it("passes variant, size and isDisabled to direct Button children only", async () => {
    const Host = defineComponent({
      setup() {
        return () =>
          h(ButtonGroup, { variant: "tertiary", size: "sm", isDisabled: true }, () => [
            h(Button, () => "First"),
            h(Button, { isDisabled: false }, () => "Enabled"),
            h("div", [h(Button, () => "Nested")]),
          ]);
      },
    });
    const wrapper = mount(Host);
    const buttons = wrapper.findAll("button");
    expect(buttons).toHaveLength(3);
    expect(buttons[0].classes()).toEqual(
      expect.arrayContaining(["button", "button--tertiary", "button--sm"]),
    );
    expect(buttons[0].attributes("data-disabled")).toBe("true");
    expect(buttons[1].attributes("data-disabled")).toBeUndefined();
    expect(buttons[1].classes()).toContain("button--tertiary");
    // Nested button is not a direct child, so it keeps Button defaults.
    expect(buttons[2].classes()).toContain("button--primary");
    expect(buttons[2].attributes("data-disabled")).toBeUndefined();
  });

  it("uses the official horizontal modifier unless orientation is set", () => {
    const wrapper = mount(ButtonGroup, { slots: { default: () => [h(Button, () => "One")] } });
    expect(wrapper.get('[data-slot="button-group"]').classes()).toContain("button-group--horizontal");
  });

  it("lets a direct Button override the group's size and variant", () => {
    const Host = defineComponent({
      setup() {
        return () =>
          h(ButtonGroup, { size: "sm", variant: "secondary" }, () => [
            h(Button, { size: "lg", variant: "primary" }, () => "Override"),
          ]);
      },
    });
    const button = mount(Host).get("button");
    expect(button.classes()).toContain("button--lg");
    expect(button.classes()).toContain("button--primary");
    expect(button.classes()).not.toContain("button--sm");
    expect(button.classes()).not.toContain("button--secondary");
  });

  it("emits press from a grouped button", async () => {
    const presses: string[] = [];
    const Host = defineComponent({
      setup() {
        return () =>
          h(ButtonGroup, () => [
            h(Button, { onPress: () => presses.push("save") }, () => "Save"),
            h(Button, () => "Cancel"),
          ]);
      },
    });
    const button = mount(Host).get("button");
    button.element.dispatchEvent(
      new PointerEvent("pointerdown", {
        bubbles: true,
        button: 0,
        pointerId: 1,
        pointerType: "mouse",
      }),
    );
    button.element.dispatchEvent(
      new PointerEvent("pointerup", {
        bubbles: true,
        button: 0,
        pointerId: 1,
        pointerType: "mouse",
      }),
    );
    await nextTick();
    expect(presses).toEqual(["save"]);
  });
});
