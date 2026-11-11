import { mount, flushPromises } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";
import { Input } from "../input";
import { ListBox } from "../list-box";
import { ComboBox } from "./index";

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

function DefaultCombo(extra: Record<string, unknown> = {}) {
  return h(ComboBox, extra, () => [
    h(ComboBox.InputGroup, () => [h(Input, { "aria-label": "Animal" }), h(ComboBox.Trigger)]),
    h(ComboBox.Popover, () =>
      h(ListBox, { "aria-label": "Animals" }, () => [
        h(ListBox.Item, { id: "cat" }, () => "Cat"),
        h(ListBox.Item, { id: "dog" }, () => "Dog"),
        h(ListBox.Item, { id: "kangaroo" }, () => "Kangaroo"),
      ]),
    ),
  ]);
}

describe("ComboBox", () => {
  it("renders official classes and selects a value into the input", async () => {
    const value = ref<string | null>(null);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            DefaultCombo({
              modelValue: value.value,
              "onUpdate:modelValue": (next: string | null) => {
                value.value = next;
              },
            });
        },
      }),
      { attachTo: document.body },
    );
    expect(wrapper.get("[data-slot='combo-box']").classes()).toContain("combo-box");
    expect(wrapper.get("[data-slot='combo-box-input-group']").classes()).toContain(
      "combo-box__input-group",
    );
    expect(wrapper.get("[data-slot='combo-box-trigger']").classes()).toContain("combo-box__trigger");
    pointerClick(wrapper.get("[data-slot='combo-box-trigger']").element);
    await nextTick();
    await flushPromises();
    const popover = document.querySelector("[data-slot='combo-box-popover']");
    expect(popover).not.toBeNull();
    expect(popover!.className).toContain("combo-box__popover");
    const items = document.querySelectorAll("[data-slot='list-box-item']");
    pointerClick(items[0]);
    await nextTick();
    await flushPromises();
    expect(value.value).toBe("cat");
    expect((wrapper.get("input").element as HTMLInputElement).value).toBe("Cat");
    wrapper.unmount();
  });

  it("filters list items as the input value changes", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () => DefaultCombo({ defaultOpen: true });
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    await flushPromises();
    const input = wrapper.get("input");
    await input.setValue("kan");
    await nextTick();
    const visible = [...document.querySelectorAll("[data-slot='list-box-item']")].filter(
      (el) => (el as HTMLElement).style.display !== "none" && !el.hasAttribute("hidden"),
    );
    expect(visible).toHaveLength(1);
    expect(visible[0].textContent).toContain("Kangaroo");
    wrapper.unmount();
  });
});
