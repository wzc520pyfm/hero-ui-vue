import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, h, nextTick } from "vue";
import { Button } from "../button";
import { Separator } from "../separator";
import { ToggleButton } from "../toggle-button";
import { ToggleButtonGroup } from "../toggle-button-group";
import { Toolbar } from "./Toolbar";

describe("Toolbar", () => {
  it("applies official classes, role, and default orientation", () => {
    const wrapper = mount(Toolbar, {
      attrs: { "aria-label": "Text formatting" },
      slots: {
        default: () => h(Button, { variant: "secondary" }, () => "Copy"),
      },
    });
    const root = wrapper.get('[data-slot="toolbar"]');
    expect(root.classes()).toEqual(expect.arrayContaining(["toolbar", "toolbar--horizontal"]));
    expect(root.classes()).not.toContain("toolbar--attached");
    expect(root.attributes("role")).toBe("toolbar");
    expect(root.attributes("aria-orientation")).toBe("horizontal");
    expect(root.attributes("aria-label")).toBe("Text formatting");
  });

  it("supports vertical and attached variants, and inverts Separator orientation", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Toolbar, { orientation: "vertical", isAttached: true, "aria-label": "Tools" }, () => [
              h(Button, { variant: "secondary" }, () => "Undo"),
              h(Separator),
              h(Button, { variant: "secondary" }, () => "Redo"),
            ]);
        },
      }),
    );
    const root = wrapper.get('[data-slot="toolbar"]');
    expect(root.classes()).toEqual(
      expect.arrayContaining(["toolbar", "toolbar--vertical", "toolbar--attached"]),
    );
    expect(root.attributes("aria-orientation")).toBe("vertical");
    const separator = wrapper.get('[data-slot="separator"]');
    expect(separator.classes()).toContain("separator--horizontal");
    expect(separator.attributes("aria-orientation")).toBe("horizontal");
  });

  it("moves focus with arrow keys and inherits orientation on ToggleButtonGroup", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Toolbar, { "aria-label": "Editor toolbar" }, () => [
              h(Button, { variant: "secondary" }, () => "Undo"),
              h(Button, { variant: "secondary" }, () => "Redo"),
              h(
                ToggleButtonGroup,
                { "aria-label": "Text style" },
                {
                  default: () => [
                    h(ToggleButton, { id: "bold", isIconOnly: true, "aria-label": "Bold" }, () => "B"),
                    h(ToggleButton, { id: "italic", isIconOnly: true, "aria-label": "Italic" }, () => "I"),
                  ],
                },
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    const group = wrapper.get('[data-slot="toggle-button-group"]');
    expect(group.classes()).toContain("toggle-button-group--horizontal");
    const buttons = wrapper.findAll("button");
    expect(buttons.length).toBeGreaterThanOrEqual(2);
    (buttons[0]!.element as HTMLButtonElement).focus();
    await wrapper.get('[data-slot="toolbar"]').trigger("keydown", { key: "ArrowRight" });
    expect(document.activeElement).toBe(buttons[1]!.element);
    wrapper.unmount();
  });


  it("flips horizontal arrow keys under RTL", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Toolbar, { "aria-label": "RTL toolbar", dir: "rtl" }, () => [
              h(Button, { variant: "secondary" }, () => "Undo"),
              h(Button, { variant: "secondary" }, () => "Redo"),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    const root = wrapper.get('[data-slot="toolbar"]').element as HTMLElement;
    const original = window.getComputedStyle;
    window.getComputedStyle = ((el: Element, pseudo?: string) => {
      const style = original.call(window, el, pseudo);
      if (el === root) {
        return new Proxy(style, {
          get(target, prop) {
            if (prop === "direction") return "rtl";
            const value = Reflect.get(target, prop);
            return typeof value === "function" ? value.bind(target) : value;
          },
        });
      }
      return style;
    }) as typeof window.getComputedStyle;
    const buttons = wrapper.findAll("button");
    (buttons[0]!.element as HTMLButtonElement).focus();
    await wrapper.get('[data-slot="toolbar"]').trigger("keydown", { key: "ArrowLeft" });
    expect(document.activeElement).toBe(buttons[1]!.element);
    window.getComputedStyle = original;
    wrapper.unmount();
  });
});
