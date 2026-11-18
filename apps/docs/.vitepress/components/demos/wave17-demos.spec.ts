import { mount, flushPromises } from "@vue/test-utils";
import { nextTick } from "vue";
import { describe, expect, it } from "vitest";
import AutocompleteAllowsEmpty from "./autocomplete/AllowsEmpty.vue";
import AutocompleteRequired from "./autocomplete/Required.vue";
import AutocompleteVariants from "./autocomplete/Variants.vue";
import DropdownLongPress from "./dropdown/LongPress.vue";
import DropdownWithIcons from "./dropdown/WithIcons.vue";
import SelectControlled from "./select/Controlled.vue";
import SelectRequired from "./select/Required.vue";
import SelectSections from "./select/Sections.vue";
import TextFieldBasic from "./textfield/Basic.vue";

function pointerClick(el: Element) {
  el.dispatchEvent(
    new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 1, pointerType: "mouse" }),
  );
  el.dispatchEvent(
    new PointerEvent("pointerup", { bubbles: true, button: 0, pointerId: 1, pointerType: "mouse" }),
  );
}

describe("wave 17 docs demos", () => {
  it("renders the updated TextField usage example with type on the field", () => {
    const wrapper = mount(TextFieldBasic);
    expect(wrapper.get("input").attributes("type")).toBe("email");
    expect(wrapper.text()).toContain("Email");
  });

  it("renders Select sections, controlled state, and required labels", async () => {
    const sections = mount(SelectSections, { attachTo: document.body });
    pointerClick(sections.get("[data-slot='select-trigger']").element);
    await nextTick();
    await flushPromises();
    expect(document.body.textContent).toContain("North America");
    sections.unmount();

    const controlled = mount(SelectControlled);
    expect(controlled.text()).toContain("Selected: California");
    const required = mount(SelectRequired);
    expect(required.get("label").classes()).toContain("label--required");
  });

  it("renders Autocomplete variants, an empty collection, and required fields", async () => {
    expect(mount(AutocompleteVariants).text()).toContain("Single Select Variants");
    const empty = mount(AutocompleteAllowsEmpty, { attachTo: document.body });
    pointerClick(empty.get("[data-slot='autocomplete-trigger']").element);
    await nextTick();
    await flushPromises();
    expect(document.body.textContent).toContain("No results found");
    empty.unmount();
    expect(mount(AutocompleteRequired).text()).toContain("Submit");
  });

  it("renders dropdown icons and the long-press trigger", async () => {
    const icons = mount(DropdownWithIcons, { attachTo: document.body });
    pointerClick(icons.get("button").element);
    await nextTick();
    await flushPromises();
    expect(document.body.textContent).toContain("New file");
    expect(document.body.querySelector("[data-slot='dropdown-popover'] svg")).not.toBeNull();
    icons.unmount();
    const press = mount(DropdownLongPress);
    expect(press.text()).toContain("Long Press");
    expect(press.get("[data-slot='dropdown-trigger']").attributes("style")).toContain("contents");
  });
});
