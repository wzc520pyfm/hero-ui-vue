import { mount, flushPromises } from "@vue/test-utils";
import { nextTick } from "vue";
import { describe, expect, it } from "vitest";
import SelectCustomIndicator from "./select/CustomIndicator.vue";
import SelectRenderFunction from "./select/RenderFunction.vue";
import SelectOnSurface from "./select/OnSurface.vue";
import AutocompleteOnSurface from "./autocomplete/OnSurface.vue";
import DropdownKeyboard from "./dropdown/WithKeyboardShortcuts.vue";
import DropdownCustomTrigger from "./dropdown/CustomTrigger.vue";
import DropdownSection from "./dropdown/WithSectionLevelSelection.vue";

function pointerClick(el: Element) {
  el.dispatchEvent(
    new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 1, pointerType: "mouse" }),
  );
  el.dispatchEvent(
    new PointerEvent("pointerup", { bubbles: true, button: 0, pointerId: 1, pointerType: "mouse" }),
  );
}

describe("wave 18 docs demos", () => {
  it("renders the select custom indicator, render-function root, and surface form", () => {
    const indicator = mount(SelectCustomIndicator);
    expect(indicator.get("[data-slot='select-indicator'] svg").exists()).toBe(true);
    indicator.unmount();

    const rendered = mount(SelectRenderFunction);
    expect(rendered.get("[data-slot='select']").attributes("data-custom")).toBe("foo");
    rendered.unmount();

    const surface = mount(SelectOnSurface);
    expect(surface.get("[data-slot='surface']").exists()).toBe(true);
    expect(surface.get("[data-slot='select']").classes()).toContain("select--secondary");
  });

  it("renders autocomplete on a surface", () => {
    const wrapper = mount(AutocompleteOnSurface);
    expect(wrapper.get("[data-slot='surface']").text()).toContain("State");
    expect(wrapper.get("[data-slot='autocomplete']").classes()).toContain("autocomplete--secondary");
  });

  it("renders keyboard shortcuts as item children and a custom avatar trigger", async () => {
    const keys = mount(DropdownKeyboard, { attachTo: document.body });
    pointerClick(keys.get("button").element);
    await nextTick();
    await flushPromises();
    const item = [...document.querySelectorAll("[data-slot='menu-item']")].find((node) =>
      node.textContent?.includes("New"),
    );
    expect(item?.querySelector("[data-slot='kbd']")).not.toBeNull();
    expect(item?.querySelector("[data-slot='kbd']")?.textContent).toContain("N");
    keys.unmount();

    const trigger = mount(DropdownCustomTrigger);
    expect(trigger.get("[data-slot='dropdown-trigger']").attributes("role")).toBe("button");
    expect(trigger.get("[data-slot='avatar']").exists()).toBe(true);
  });

  it("opens section-level selection with independent checked rows", async () => {
    const wrapper = mount(DropdownSection, { attachTo: document.body });
    pointerClick(wrapper.get("button").element);
    await nextTick();
    await flushPromises();
    const row = (label: string) =>
      [...document.querySelectorAll("[data-slot='menu-item']")].find((node) =>
        node.textContent?.includes(label),
      );
    expect(row("Bold")?.getAttribute("data-selected")).toBe("true");
    expect(row("Left")?.getAttribute("data-selected")).toBe("true");
    expect(row("Cut")?.querySelector("[data-slot='kbd']")).not.toBeNull();
    wrapper.unmount();
  });
});
