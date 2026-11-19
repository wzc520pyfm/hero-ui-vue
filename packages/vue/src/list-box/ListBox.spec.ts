import { mount, flushPromises } from "@vue/test-utils";
import { defineComponent, h, markRaw, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";
import { EmptyState } from "../empty-state";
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
    expect(root.attributes("aria-label")).toBe("Users");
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

  it("preserves aria-label written in a template", () => {
    const wrapper = mount({
      components: { ListBox },
      template: `<ListBox aria-label="From template" aria-labelledby="users-label" />`,
    });
    const root = wrapper.get("[data-slot='list-box']");
    expect(root.attributes("aria-label")).toBe("From template");
    expect(root.attributes("aria-labelledby")).toBe("users-label");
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

  it("renders collection items and an empty state when the collection is empty", () => {
    const filled = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "Fruit" }, () =>
              h(
                ListBox.Collection,
                { items: [{ id: "apple", name: "Apple" }] },
                ({ item }: { item: { id: string; name: string } }) =>
                  h(ListBox.Item, { id: item.id, textValue: item.name }, () => item.name),
              ),
            );
        },
      }),
    );
    expect(filled.text()).toContain("Apple");
    filled.unmount();

    const empty = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              ListBox,
              {
                "aria-label": "Fruit",
                items: [],
                renderEmptyState: () => h(EmptyState, () => "No results found"),
              },
              () => null,
            );
        },
      }),
    );
    expect(empty.get("[data-slot='empty-state']").text()).toBe("No results found");
    expect(empty.find("[data-slot='list-box-item']").exists()).toBe(false);
    empty.unmount();
  });

  it("calls onLoadMore when the load-more sentinel intersects", async () => {
    let ioCallback: ((entries: Array<{ isIntersecting: boolean }>) => void) | undefined;
    const Original = globalThis.IntersectionObserver;
    globalThis.IntersectionObserver = class {
      constructor(cb: (entries: Array<{ isIntersecting: boolean }>) => void) {
        ioCallback = cb;
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof IntersectionObserver;
    const loads = ref(0);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "Pages" }, () =>
              h(
                ListBox.LoadMoreItem,
                {
                  isLoading: false,
                  onLoadMore: () => {
                    loads.value += 1;
                  },
                },
                () => "Loading more...",
              ),
            );
        },
      }),
    );
    expect(wrapper.get("[data-slot='list-box-load-more']").text()).toContain("Loading more...");
    ioCallback?.([{ isIntersecting: true }]);
    await nextTick();
    expect(loads.value).toBe(1);
    globalThis.IntersectionObserver = Original;
    wrapper.unmount();
  });

  it("maps the official render function to as and fallthrough data-custom", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              ListBox,
              {
                "aria-label": "Users",
                as: "div",
                "data-custom": "true",
                selectionMode: "single",
                class: "w-[220px]",
              },
              () => [
                h(
                  ListBox.Item,
                  { id: "1", as: "span", "data-custom": "foo", textValue: "Bob" },
                  () => "Bob",
                ),
                h(
                  ListBox.Item,
                  { id: "2", as: "span", "data-custom": "bar", textValue: "Fred" },
                  () => "Fred",
                ),
                h(
                  ListBox.Item,
                  { id: "3", as: "span", "data-custom": "baz", textValue: "Martha" },
                  () => "Martha",
                ),
              ],
            );
        },
      }),
      { attachTo: document.body },
    );
    const root = wrapper.get("[data-slot='list-box']");
    expect(root.element.tagName).toBe("DIV");
    expect(root.attributes("data-custom")).toBe("true");
    expect(root.attributes("as")).toBeUndefined();
    expect(root.attributes("role")).toBe("listbox");
    expect(root.attributes("aria-label")).toBe("Users");
    expect(root.classes()).toContain("list-box");
    expect(root.classes()).toContain("w-[220px]");
    const items = wrapper.findAll("[data-slot='list-box-item']");
    expect(items.map((item) => item.element.tagName)).toEqual(["SPAN", "SPAN", "SPAN"]);
    expect(items.map((item) => item.attributes("data-custom"))).toEqual(["foo", "bar", "baz"]);
    expect(items[0].attributes("role")).toBe("option");
    expect(items[0].attributes("as")).toBeUndefined();
    expect(items[0].attributes("data-selected")).toBeUndefined();
    pointerClick(items[1].element);
    await nextTick();
    expect(items[1].attributes("data-selected")).toBe("true");
    expect(items[1].attributes("aria-selected")).toBe("true");
    expect(items[0].attributes("data-selected")).toBeUndefined();
    expect(items[2].attributes("data-selected")).toBeUndefined();
    wrapper.unmount();
  });

  it("renders a component host for ListBox and ListBox.Item", () => {
    const Host = markRaw(
      defineComponent({
        name: "CustomListHost",
        inheritAttrs: false,
        setup(_, { attrs, slots }) {
          return () => h("section", { ...attrs, "data-testid": "list-host" }, slots.default?.());
        },
      }),
    );
    const ItemHost = markRaw(
      defineComponent({
        name: "CustomItemHost",
        inheritAttrs: false,
        setup(_, { attrs, slots }) {
          return () => h("a", { ...attrs, "data-testid": "item-host" }, slots.default?.());
        },
      }),
    );
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "Users", as: Host }, () =>
              h(ListBox.Item, { id: "1", as: ItemHost, textValue: "Bob" }, () => "Bob"),
            );
        },
      }),
    );
    const root = wrapper.get("[data-testid='list-host']");
    expect(root.element.tagName).toBe("SECTION");
    expect(root.attributes("data-slot")).toBe("list-box");
    expect(root.attributes("role")).toBe("listbox");
    expect(root.attributes("aria-label")).toBe("Users");
    const item = wrapper.get("[data-testid='item-host']");
    expect(item.element.tagName).toBe("A");
    expect(item.attributes("data-slot")).toBe("list-box-item");
    expect(item.attributes("role")).toBe("option");
    expect(item.text()).toBe("Bob");
    wrapper.unmount();
  });
});
