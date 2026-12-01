import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, h, nextTick } from "vue";
import { Button } from "../button";
import { ButtonGroup } from "../button-group";
import { CheckboxGroup } from "../checkbox-group";
import { Link } from "../link";
import { RadioGroup } from "../radio-group";
import { Slider } from "../slider";
import { ToggleButton } from "../toggle-button";
import { ToggleButtonGroup } from "../toggle-button-group";
import { FieldGroup, Fieldset } from "./index";

function pointerClick(el: Element) {
  el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 1 }));
  el.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, button: 0, pointerId: 1 }));
}

describe("Fieldset", () => {
  it("renders official slots and classes", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Fieldset, () => [
              h(Fieldset.Legend, () => "Account"),
              h(Fieldset.Group, () => "fields"),
              h(Fieldset.Actions, () => "save"),
            ]);
        },
      }),
    );
    const root = wrapper.get("[data-slot='fieldset']");
    expect(root.element.tagName.toLowerCase()).toBe("fieldset");
    expect(root.classes()).toContain("fieldset");
    expect(wrapper.get("[data-slot='fieldset-legend']").classes()).toContain("fieldset__legend");
    expect(wrapper.get("[data-slot='fieldset-field-group']").classes()).toContain(
      "fieldset__field-group",
    );
    expect(wrapper.get("[data-slot='fieldset-actions']").classes()).toContain("fieldset__actions");
    expect(root.attributes("data-disabled")).toBeUndefined();
  });

  it("exports FieldGroup as the official name of Fieldset.Group", () => {
    expect(FieldGroup).toBe(Fieldset.Group);
  });

  it("passes data attributes through", () => {
    const wrapper = mount(Fieldset, {
      attrs: { "data-foo": "bar" },
      slots: { default: "Content" },
    });
    expect(wrapper.get("[data-slot='fieldset']").attributes("data-foo")).toBe("bar");
  });

  it("emits data-disabled only when disabled is true", async () => {
    const wrapper = mount(Fieldset, {
      props: { disabled: true },
      slots: { default: "content" },
    });
    const root = wrapper.get("fieldset");
    expect(root.attributes("data-disabled")).toBe("true");
    expect(root.attributes("disabled")).toBeDefined();
    await wrapper.setProps({ disabled: false });
    expect(wrapper.get("fieldset").attributes("data-disabled")).toBeUndefined();
    expect(wrapper.get("fieldset").attributes("disabled")).toBeUndefined();
  });

  it("sets data-disabled on a custom host without a native disabled attribute", () => {
    const wrapper = mount(Fieldset, {
      props: { as: "div", disabled: true },
      slots: { default: "content" },
    });
    const root = wrapper.get("[data-slot='fieldset']");
    expect(root.element.tagName.toLowerCase()).toBe("div");
    expect(root.attributes("data-disabled")).toBe("true");
    expect(root.attributes("disabled")).toBeUndefined();
  });

  it("applies part classes only inside a fieldset", () => {
    const wrapper = mount(Fieldset.Legend, {
      attrs: { class: "custom" },
      slots: { default: "Profile" },
    });
    const legend = wrapper.get("legend");
    expect(legend.classes()).toContain("custom");
    expect(legend.classes()).not.toContain("fieldset__legend");
  });

  it("disables button, link, toggle, and div-backed groups", async () => {
    const presses: string[] = [];
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Fieldset, { disabled: true }, () => [
              h(Button, { onPress: () => presses.push("button") }, () => "Save"),
              h(Link, { href: "/docs", onPress: () => presses.push("link") }, () => "Docs"),
              h(ToggleButton, { id: "bold", onPress: () => presses.push("toggle") }, () => "Bold"),
              h(ToggleButtonGroup, { selectionMode: "multiple" }, () =>
                h(ToggleButton, { id: "italic" }, () => "Italic"),
              ),
              h(ButtonGroup, () => h(Button, { onPress: () => presses.push("grouped") }, () => "More")),
              h(RadioGroup, () => "radios"),
              h(CheckboxGroup, () => "checks"),
              h(Slider, { defaultValue: 20 }, () => "slider"),
            ]);
        },
      }),
    );

    const button = wrapper.get("[data-slot='button']");
    expect(button.attributes("data-disabled")).toBe("true");
    expect(button.attributes("aria-disabled")).toBe("true");
    expect(button.attributes("disabled")).toBeDefined();
    pointerClick(button.element);
    await nextTick();
    expect(presses).toEqual([]);

    const link = wrapper.get("[data-slot='link']");
    expect(link.attributes("data-disabled")).toBe("true");
    expect(link.attributes("aria-disabled")).toBe("true");
    expect(link.attributes("href")).toBeUndefined();
    pointerClick(link.element);
    await nextTick();
    expect(presses).toEqual([]);

    const toggles = wrapper.findAll("[data-slot='toggle-button']");
    expect(toggles[0].attributes("data-disabled")).toBe("true");
    expect(toggles[0].attributes("disabled")).toBeDefined();
    pointerClick(toggles[0].element);
    await nextTick();
    expect(toggles[0].attributes("data-selected")).toBeUndefined();
    expect(presses).toEqual([]);

    expect(wrapper.get("[data-slot='toggle-button-group']").attributes("data-disabled")).toBe("true");
    expect(toggles[1].attributes("data-disabled")).toBe("true");

    const grouped = wrapper.findAll("[data-slot='button']")[1];
    expect(grouped.attributes("data-disabled")).toBe("true");

    expect(wrapper.get("[data-slot='radio-group']").attributes("data-disabled")).toBe("true");
    expect(wrapper.get("[data-slot='checkbox-group']").attributes("data-disabled")).toBe("true");
    expect(wrapper.get("[data-slot='slider']").attributes("data-disabled")).toBe("true");
  });

  it("lets an explicit isDisabled false override the fieldset on that control", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Fieldset, { disabled: true }, () => [
              h(Button, { isDisabled: false }, () => "Keep"),
              h(Link, { href: "/docs", isDisabled: false }, () => "Docs"),
              h(ToggleButton, { id: "bold", isDisabled: false }, () => "Bold"),
            ]);
        },
      }),
    );
    const button = wrapper.get("[data-slot='button']");
    expect(button.attributes("data-disabled")).toBeUndefined();
    expect(button.attributes("disabled")).toBeUndefined();
    expect(wrapper.get("[data-slot='link']").attributes("href")).toBe("/docs");
    expect(wrapper.get("[data-slot='toggle-button']").attributes("data-disabled")).toBeUndefined();
  });

  it("keeps descendants disabled through a nested fieldset that is not itself disabled", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Fieldset, { disabled: true }, () =>
              h(Fieldset, () => h(Button, () => "Nested")),
            );
        },
      }),
    );
    const fieldsets = wrapper.findAll("[data-slot='fieldset']");
    expect(fieldsets[0].attributes("data-disabled")).toBe("true");
    expect(fieldsets[1].attributes("data-disabled")).toBeUndefined();
    expect(fieldsets[1].attributes("disabled")).toBeUndefined();
    expect(wrapper.get("[data-slot='button']").attributes("data-disabled")).toBe("true");
  });
});
