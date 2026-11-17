import { mount, flushPromises } from "@vue/test-utils";
import { defineComponent, h, nextTick } from "vue";
import { afterEach, describe, expect, it } from "vitest";
import { Button } from "../button";
import { ComboBox } from "../combo-box";
import { Dropdown } from "../dropdown";
import { Input } from "../input";
import { ListBox } from "../list-box";
import { Popover } from "../popover";
import { Select } from "../select";
import { Tooltip } from "../tooltip";

function pointerClick(el: Element) {
  el.dispatchEvent(
    new PointerEvent("pointerdown", {
      bubbles: true,
      button: 0,
      pointerId: 1,
      pointerType: "mouse",
      clientX: 12,
      clientY: 12,
    }),
  );
  el.dispatchEvent(
    new PointerEvent("pointerup", {
      bubbles: true,
      button: 0,
      pointerId: 1,
      pointerType: "mouse",
      clientX: 12,
      clientY: 12,
    }),
  );
}

async function placed(slot: string): Promise<HTMLElement> {
  await nextTick();
  await flushPromises();
  await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
  const floating = document.querySelector<HTMLElement>(`[data-slot='${slot}']`);
  expect(floating).toBeTruthy();
  expect(floating!.style.position).toBe("fixed");
  return floating!;
}

describe("anchored overlay widths", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("leaves tooltip, popover, and dropdown min-width to their own classes", async () => {
    const tooltip = mount(
      defineComponent({
        setup() {
          return () =>
            h(Tooltip, { delay: 0 }, () => [
              h(Button, () => "Tip"),
              h(Tooltip.Content, () => "Short"),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    tooltip.get("button").element.dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
    const tip = await placed("tooltip");
    expect(tip.classList.contains("tooltip")).toBe(true);
    expect(tip.style.minWidth).toBe("");

    const popover = mount(
      defineComponent({
        setup() {
          return () =>
            h(Popover, () => [
              h(Button, () => "Open"),
              h(Popover.Content, { class: "max-w-64" }, () => h(Popover.Dialog, () => "Body")),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    pointerClick(popover.get("button").element);
    const pop = await placed("popover");
    expect(pop.classList.contains("popover")).toBe(true);
    expect(pop.classList.contains("max-w-64")).toBe(true);
    expect(pop.style.minWidth).toBe("");
    expect(pop.style.maxWidth).toBe("");

    const dropdown = mount(
      defineComponent({
        setup() {
          return () =>
            h(Dropdown, () => [
              h(Dropdown.Trigger, () => h(Button, () => "Menu")),
              h(Dropdown.Popover, () =>
                h(Dropdown.Menu, () => h(Dropdown.Item, { id: "one" }, () => "One")),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    pointerClick(dropdown.get("button").element);
    const menu = await placed("dropdown-popover");
    expect(menu.classList.contains("dropdown__popover")).toBe(true);
    expect(menu.style.minWidth).toBe("");

    tooltip.unmount();
    popover.unmount();
    dropdown.unmount();
  });

  it("aligns ComboBox and Select with --trigger-width and no inline min-width", async () => {
    const combo = mount(
      defineComponent({
        setup() {
          return () =>
            h(ComboBox, () => [
              h(ComboBox.InputGroup, () => [h(Input, { "aria-label": "Animal" }), h(ComboBox.Trigger)]),
              h(ComboBox.Popover, () =>
                h(ListBox, { "aria-label": "Animals" }, () => h(ListBox.Item, { id: "cat" }, () => "Cat")),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    pointerClick(combo.get("[data-slot='combo-box-trigger']").element);
    const comboPop = await placed("combo-box-popover");
    const comboTrigger = combo.get("[data-slot='combo-box-input-group']").element as HTMLElement;
    expect(comboPop.classList.contains("combo-box__popover")).toBe(true);
    expect(comboPop.style.minWidth).toBe("");
    expect(comboPop.style.getPropertyValue("--trigger-width")).toBe(
      `${comboTrigger.getBoundingClientRect().width}px`,
    );

    const select = mount(
      defineComponent({
        setup() {
          return () =>
            h(Select, () => [
              h(Select.Trigger, () => [h(Select.Value), h(Select.Indicator)]),
              h(Select.Popover, () =>
                h(ListBox, { "aria-label": "Animals" }, () => h(ListBox.Item, { id: "cat" }, () => "Cat")),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    pointerClick(select.get("[data-slot='select-trigger']").element);
    const selectPop = await placed("select-popover");
    const selectTrigger = select.get("[data-slot='select-trigger']").element as HTMLElement;
    expect(selectPop.classList.contains("select__popover")).toBe(true);
    expect(selectPop.style.minWidth).toBe("");
    expect(selectPop.style.getPropertyValue("--trigger-width")).toBe(
      `${selectTrigger.getBoundingClientRect().width}px`,
    );

    combo.unmount();
    select.unmount();
  });
});
