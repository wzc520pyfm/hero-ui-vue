import { mount, flushPromises } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";
import { ListBox } from "../list-box";
import { Select } from "./index";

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

function DefaultSelect(extra: Record<string, unknown> = {}) {
  return h(Select, extra, () => [
    h(Select.Trigger, () => [h(Select.Value), h(Select.Indicator)]),
    h(Select.Popover, () =>
      h(ListBox, { "aria-label": "Animals" }, () => [
        h(ListBox.Item, { id: "cat" }, () => "Cat"),
        h(ListBox.Item, { id: "dog" }, () => "Dog"),
        h(ListBox.Item, { id: "kangaroo" }, () => "Kangaroo"),
      ]),
    ),
  ]);
}

describe("Select", () => {
  it("renders official classes and selects a single value", async () => {
    const value = ref<string | null>(null);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            DefaultSelect({
              modelValue: value.value,
              "onUpdate:modelValue": (next: string | null) => {
                value.value = next;
              },
            });
        },
      }),
      { attachTo: document.body },
    );
    const root = wrapper.get("[data-slot='select']");
    expect(root.classes()).toContain("select");
    expect(root.classes()).toContain("select--primary");
    const trigger = wrapper.get("[data-slot='select-trigger']");
    expect(trigger.classes()).toContain("select__trigger");
    expect(wrapper.get("[data-slot='select-value']").attributes("data-placeholder")).toBe("true");
    expect(wrapper.get("[data-slot='select-value']").text()).toBe("Select an item");
    expect(wrapper.get("[data-slot='select-default-indicator']").exists()).toBe(true);

    pointerClick(trigger.element);
    await nextTick();
    await flushPromises();
    const popover = document.querySelector("[data-slot='select-popover']");
    expect(popover).not.toBeNull();
    expect(popover!.className).toContain("select__popover");
    const items = document.querySelectorAll("[data-slot='list-box-item']");
    pointerClick(items[0]);
    await nextTick();
    await flushPromises();
    await nextTick();
    expect(value.value).toBe("cat");
    expect(wrapper.get("[data-slot='select-value']").text()).toBe("Cat");
    expect(wrapper.get("[data-slot='select-value']").attributes("data-placeholder")).toBeUndefined();
    wrapper.unmount();
  });

  it("supports multiple selection without closing", async () => {
    const value = ref<string[]>([]);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            DefaultSelect({
              selectionMode: "multiple",
              modelValue: value.value,
              "onUpdate:modelValue": (next: string[]) => {
                value.value = next;
              },
            });
        },
      }),
      { attachTo: document.body },
    );
    pointerClick(wrapper.get("[data-slot='select-trigger']").element);
    await nextTick();
    await flushPromises();
    const items = document.querySelectorAll("[data-slot='list-box-item']");
    pointerClick(items[0]);
    await nextTick();
    pointerClick(items[1]);
    await nextTick();
    await flushPromises();
    expect(value.value).toEqual(["cat", "dog"]);
    expect(document.querySelector("[data-slot='select-popover']")).not.toBeNull();
    expect(wrapper.get("[data-slot='select-value']").text()).toBe("Cat, Dog");
    wrapper.unmount();
  });

  it("clears the value when ClearButton is pressed", async () => {
    const cleared: string[] = [];
    const value = ref<string | null>("dog");
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Select, {
              modelValue: value.value,
              "onUpdate:modelValue": (next: string | null) => {
                value.value = next;
              },
              onClear: () => cleared.push("cleared"),
            }, () => [
              h(Select.Trigger, () => [
                h(Select.Value),
                h(Select.ClearButton),
                h(Select.Indicator),
              ]),
              h(Select.Popover, () =>
                h(ListBox, { "aria-label": "Animals" }, () => [
                  h(ListBox.Item, { id: "dog" }, () => "Dog"),
                ]),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    expect(wrapper.get("[data-slot='select-clear-button']").exists()).toBe(true);
    const button = wrapper.get("[data-slot='select-clear-button']").element;
    pointerClick(button);
    button.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    await nextTick();
    await flushPromises();
    expect(value.value).toBe(null);
    expect(cleared).toEqual(["cleared"]);
    wrapper.unmount();
  });
});
