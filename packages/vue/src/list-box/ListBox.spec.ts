import { mount, flushPromises } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";
import { Header } from "../header";
import { ListBox } from "./index";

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

describe("ListBox", () => {
  it("renders official classes and selects a single item", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "Users", selectionMode: "single" }, () => [
              h(ListBox.Item, { id: "bob", textValue: "Bob" }, () => [
                "Bob",
                h(ListBox.ItemIndicator),
              ]),
              h(ListBox.Item, { id: "fred", textValue: "Fred" }, () => [
                "Fred",
                h(ListBox.ItemIndicator),
              ]),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    const root = wrapper.get("[data-slot='list-box']");
    expect(root.classes()).toContain("list-box");
    expect(root.classes()).toContain("list-box--default");
    expect(root.attributes("role")).toBe("listbox");
    const items = wrapper.findAll("[data-slot='list-box-item']");
    expect(items[0].classes()).toContain("list-box-item");
    pointerClick(items[0].element);
    await nextTick();
    expect(items[0].attributes("aria-selected")).toBe("true");
    expect(items[0].attributes("data-selected")).toBe("true");
    expect(wrapper.get("[data-slot='list-box-item-indicator']").attributes("data-visible")).toBe(
      "true",
    );
    wrapper.unmount();
  });

  it("supports multiple selection and selection-change", async () => {
    const keys = ref(new Set<string>());
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              ListBox,
              {
                "aria-label": "Options",
                selectionMode: "multiple",
                selectedKeys: keys.value,
                "onUpdate:selectedKeys": (value: Set<string>) => {
                  keys.value = value as Set<string>;
                },
              },
              () => [
                h(ListBox.Item, { id: "one" }, () => "One"),
                h(ListBox.Item, { id: "two" }, () => "Two"),
              ],
            );
        },
      }),
      { attachTo: document.body },
    );
    const items = wrapper.findAll("[data-slot='list-box-item']");
    pointerClick(items[0].element);
    await nextTick();
    await flushPromises();
    pointerClick(items[1].element);
    await nextTick();
    expect(keys.value.has("one")).toBe(true);
    expect(keys.value.has("two")).toBe(true);
    expect(wrapper.get("[data-slot='list-box']").attributes("aria-multiselectable")).toBe("true");
    wrapper.unmount();
  });

  it("does not select disabled items and renders sections with Header", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "Fruits", disabledKeys: ["b"] }, () => [
              h(ListBox.Section, () => [
                h(Header, () => "Citrus"),
                h(ListBox.Item, { id: "a" }, () => "Orange"),
                h(ListBox.Item, { id: "b" }, () => "Lemon"),
              ]),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    expect(wrapper.get("header").classes()).toContain("header");
    expect(wrapper.get("header").attributes("data-slot")).toBe("header");
    expect(wrapper.get(".list-box-section").attributes("role")).toBe("group");
    const lemon = wrapper.findAll("[data-slot='list-box-item']")[1];
    expect(lemon.attributes("aria-disabled")).toBe("true");
    pointerClick(lemon.element);
    await nextTick();
    expect(lemon.attributes("aria-selected")).toBe("false");
    wrapper.unmount();
  });
});
