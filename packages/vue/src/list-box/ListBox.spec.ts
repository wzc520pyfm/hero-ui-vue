import { mount, flushPromises } from "@vue/test-utils";
import {
  Fragment,
  computed,
  createCommentVNode,
  createTextVNode,
  defineComponent,
  h,
  markRaw,
  nextTick,
  provide,
  ref,
  type Ref,
} from "vue";
import { describe, expect, it, vi } from "vitest";
import { EmptyState } from "../empty-state";
import { Header } from "../header";
import { I18nProvider } from "../i18n";
import type { Key } from "../selection/keys";
import { listBoxHostContextKey, listFilterContextKey } from "../selection/host";
import { ListBox } from "./index";
import { listBoxItemDomId } from "./item-id";

function optionIds(root: Element) {
  return [...root.querySelectorAll("[data-slot='list-box-item']")].map((el) => el.id);
}

function listDomId(wrapper: { get: (selector: string) => { attributes: (name: string) => string | undefined } }) {
  const id = wrapper.get("[data-slot='list-box']").attributes("id");
  if (!id) throw new Error("ListBox is missing an id");
  return id;
}

function componentVNodeKey(c: { vm: unknown }): string | number | undefined {
  const internal = (c.vm as { $?: { vnode?: { key?: unknown } } } | null | undefined)?.$;
  const key = internal?.vnode?.key;
  if (typeof key === "string" || typeof key === "number") return key;
  return undefined;
}

function listOptionQuery(listId: string, key: string) {
  return `#${CSS.escape(listBoxItemDomId(listId, key))}`;
}

function optionQuery(
  wrapper: { get: (selector: string) => { attributes: (name: string) => string | undefined } },
  key: string,
) {
  return listOptionQuery(listDomId(wrapper), key);
}

function optionDomIds(root: Element, keys: readonly string[]) {
  return keys.map((key) => listBoxItemDomId(root.id, key));
}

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

  it("numbers a keyless Section, Header, Items, and LoadMoreItem with official shared nodeId order", async () => {
    const tick = ref(0);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () => {
            tick.value;
            return h(ListBox, { "aria-label": "Fruit" }, () => [
              h(ListBox.Section, () => [
                h(Header, () => "Citrus"),
                h(ListBox.Item, { textValue: "Orange" }, () => "Orange"),
                h(ListBox.Item, { textValue: "Lemon" }, () => "Lemon"),
              ]),
              h(ListBox.LoadMoreItem, { isLoading: true }, () => "Loading"),
            ]);
          };
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    const listId = listDomId(wrapper);
    // Official: Header react-aria-1, Orange react-aria-2, Lemon react-aria-3, Section react-aria-4, loader react-aria-5.
    expect(wrapper.get(optionQuery(wrapper, "react-aria-2")).attributes("id")).toBe(
      listBoxItemDomId(listId, "react-aria-2"),
    );
    expect(wrapper.get(optionQuery(wrapper, "react-aria-3")).attributes("id")).toBe(
      listBoxItemDomId(listId, "react-aria-3"),
    );
    expect(wrapper.findAllComponents({ name: "HeroHeader" }).map((c) => componentVNodeKey(c))).toContain(
      "react-aria-1",
    );
    expect(wrapper.findAllComponents({ name: "HeroListBoxSection" }).map((c) => componentVNodeKey(c))).toContain(
      "react-aria-4",
    );
    expect(
      wrapper.findAllComponents({ name: "HeroListBoxLoadMoreItem" }).map((c) => componentVNodeKey(c)),
    ).toContain("react-aria-5");
    // Official strips the generated collection key from the Section DOM id.
    expect(wrapper.get(".list-box-section").attributes("id")).toBeUndefined();

    // Generated item keys survive a parent re-render.
    pointerClick(wrapper.findAll("[data-slot='list-box-item']")[0].element);
    await nextTick();
    tick.value += 1;
    await nextTick();
    expect(wrapper.get(optionQuery(wrapper, "react-aria-2")).attributes("id")).toBe(
      listBoxItemDomId(listId, "react-aria-2"),
    );
    wrapper.unmount();
  });

  it("numbers a keyless item before its wrapping section like the official CollectionBuilder", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "One" }, () =>
              h(ListBox.Section, () => [h(ListBox.Item, { textValue: "Only" }, () => "Only")]),
            );
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    const listId = listDomId(wrapper);
    expect(wrapper.get(optionQuery(wrapper, "react-aria-1")).attributes("id")).toBe(
      listBoxItemDomId(listId, "react-aria-1"),
    );
    expect(wrapper.findAllComponents({ name: "HeroListBoxSection" }).map((c) => componentVNodeKey(c))).toContain(
      "react-aria-2",
    );
    wrapper.unmount();
  });

  it("numbers a keyless Collection item before its wrapping section like the official CollectionBuilder", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "One" }, () =>
              h(ListBox.Section, () => [
                h(
                  ListBox.Collection,
                  { items: [{ name: "Only" }] },
                  ({ item }: { item: { name: string } }) =>
                    h(ListBox.Item, { textValue: item.name }, () => item.name),
                ),
              ]),
            );
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    const listId = listDomId(wrapper);
    expect(wrapper.get(optionQuery(wrapper, "react-aria-1")).attributes("id")).toBe(
      listBoxItemDomId(listId, "react-aria-1"),
    );
    expect(wrapper.findAllComponents({ name: "HeroListBoxSection" }).map((c) => componentVNodeKey(c))).toContain(
      "react-aria-2",
    );
    expect(wrapper.get(".list-box-section").attributes("id")).toBeUndefined();
    wrapper.unmount();
  });

  it("gives unique official ids to keyless Collection items after a Header and before the section and loader", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "Fruit" }, () => [
              h(ListBox.Section, () => [
                h(Header, () => "Citrus"),
                h(
                  ListBox.Collection,
                  { items: [{ name: "Orange" }, { name: "Lemon" }] },
                  ({ item }: { item: { name: string } }) =>
                    h(ListBox.Item, { textValue: item.name }, () => item.name),
                ),
              ]),
              h(ListBox.LoadMoreItem, { isLoading: true }, () => "Loading"),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    const listId = listDomId(wrapper);
    // Official: Header 1, Orange 2, Lemon 3, Section 4, loader 5. Each instance is unique.
    expect(wrapper.get(optionQuery(wrapper, "react-aria-2")).text()).toBe("Orange");
    expect(wrapper.get(optionQuery(wrapper, "react-aria-3")).text()).toBe("Lemon");
    const optionIds = wrapper.findAll("[data-slot='list-box-item']").map((item) => item.attributes("id"));
    expect(optionIds).toEqual([
      listBoxItemDomId(listId, "react-aria-2"),
      listBoxItemDomId(listId, "react-aria-3"),
    ]);
    expect(new Set(optionIds).size).toBe(2);
    expect(wrapper.findAllComponents({ name: "HeroHeader" }).map((c) => componentVNodeKey(c))).toContain(
      "react-aria-1",
    );
    expect(wrapper.findAllComponents({ name: "HeroListBoxSection" }).map((c) => componentVNodeKey(c))).toContain(
      "react-aria-4",
    );
    expect(
      wrapper.findAllComponents({ name: "HeroListBoxLoadMoreItem" }).map((c) => componentVNodeKey(c)),
    ).toContain("react-aria-5");
    expect(wrapper.get(".list-box-section").attributes("id")).toBeUndefined();
    wrapper.unmount();
  });

  it("keeps explicit item and section ids off the shared nodeId counter", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h("div", [
              h(ListBox, { "aria-label": "Fruits" }, () =>
                h(ListBox.Section, { id: "fruits" }, () => [
                  h(ListBox.Item, { textValue: "Only" }, () => "Only"),
                ]),
              ),
              h(ListBox, { "aria-label": "Pages" }, () => [
                h(ListBox.Item, { textValue: "One" }, () => "One"),
                h(ListBox.Item, { id: "zebra", textValue: "Zebra" }, () => "Zebra"),
                h(ListBox.Item, { textValue: "Two" }, () => "Two"),
              ]),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    const pages = wrapper.findAll("[data-slot='list-box']")[1];
    const pagesId = pages.attributes("id");
    expect(wrapper.get(listOptionQuery(pagesId, "react-aria-1")).attributes("id")).toBe(
      listBoxItemDomId(pagesId, "react-aria-1"),
    );
    expect(wrapper.get(listOptionQuery(pagesId, "zebra")).attributes("id")).toBe(
      listBoxItemDomId(pagesId, "zebra"),
    );
    // The explicit `zebra` id did not consume the counter; the next keyless item is react-aria-2.
    expect(wrapper.get(listOptionQuery(pagesId, "react-aria-2")).attributes("id")).toBe(
      listBoxItemDomId(pagesId, "react-aria-2"),
    );

    const fruits = wrapper.findAll("[data-slot='list-box']")[0];
    const fruitsId = fruits.attributes("id");
    expect(wrapper.get(listOptionQuery(fruitsId, "react-aria-1")).attributes("id")).toBe(
      listBoxItemDomId(fruitsId, "react-aria-1"),
    );
    expect(
      wrapper.findAllComponents({ name: "HeroListBoxSection" }).map((c) => componentVNodeKey(c)),
    ).toContain("fruits");
    wrapper.unmount();
  });

  it("assigns an item collection key once and throws when the same instance gets a different id", async () => {
    const id = ref<string | undefined>("a");
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "Fruit" }, () => [
              h(ListBox.Item, { id: id.value, textValue: "Apple" }, () => "Apple"),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    const listId = listDomId(wrapper);
    const before = wrapper.findComponent({ name: "HeroListBoxItem" });
    expect(before.exists()).toBe(true);
    expect(wrapper.get(optionQuery(wrapper, "a")).attributes("id")).toBe(
      listBoxItemDomId(listId, "a"),
    );

    // An unchanged id never throws and keeps the same Vue instance.
    id.value = "a";
    await nextTick();
    expect(wrapper.findComponent({ name: "HeroListBoxItem" }).vm).toBe(before.vm);

    // Omitting the id keeps the original collection key on this instance.
    id.value = undefined;
    await nextTick();
    expect(wrapper.findComponent({ name: "HeroListBoxItem" }).vm).toBe(before.vm);
    expect(wrapper.get(optionQuery(wrapper, "a")).attributes("id")).toBe(
      listBoxItemDomId(listId, "a"),
    );

    // A different non-null id on the same instance mirrors Document.setProps.
    id.value = "b";
    await expect(nextTick()).rejects.toThrow("Cannot change the id of an item");
    expect(wrapper.findComponent({ name: "HeroListBoxItem" }).vm).toBe(before.vm);
    wrapper.unmount();
  });

  it("throws on a different id for the same static Section, Header, and LoadMoreItem instance", async () => {
    const cases = [
      {
        name: "HeroListBoxSection",
        node: (id: Ref<string>) =>
          h(ListBox.Section, { id: id.value }, () => [
            h(ListBox.Item, { id: "kid", textValue: "Kid" }, () => "Kid"),
          ]),
      },
      {
        name: "HeroHeader",
        node: (id: Ref<string>) => h(Header, { id: id.value }, () => "Citrus"),
      },
      {
        name: "HeroListBoxLoadMoreItem",
        node: (id: Ref<string>) =>
          h(ListBox.LoadMoreItem, { id: id.value, isLoading: true }, () => "Loading"),
      },
    ];
    for (const entry of cases) {
      const id = ref("initial");
      const wrapper = mount(
        defineComponent({
          setup() {
            return () => h(ListBox, { "aria-label": "Fruit" }, () => [entry.node(id)]);
          },
        }),
      );
      await nextTick();
      const before = wrapper.findComponent({ name: entry.name });
      expect(componentVNodeKey(before)).toBe("initial");

      id.value = "changed";
      await expect(nextTick()).rejects.toThrow("Cannot change the id of an item");
      // The old collection node is still mounted: no remount to escape the throw.
      expect(wrapper.findComponent({ name: entry.name }).vm).toBe(before.vm);
      expect(componentVNodeKey(wrapper.findComponent({ name: entry.name }))).toBe("initial");
      wrapper.unmount();
    }
  });

  it("keeps a static Section, Header, and LoadMoreItem key when its id is omitted", async () => {
    const cases = [
      {
        name: "HeroListBoxSection",
        node: (id: Ref<string | undefined>) =>
          h(ListBox.Section, { id: id.value }, () => [
            h(ListBox.Item, { id: "kid", textValue: "Kid" }, () => "Kid"),
          ]),
      },
      {
        name: "HeroHeader",
        node: (id: Ref<string | undefined>) => h(Header, { id: id.value }, () => "Citrus"),
      },
      {
        name: "HeroListBoxLoadMoreItem",
        node: (id: Ref<string | undefined>) =>
          h(ListBox.LoadMoreItem, { id: id.value, isLoading: true }, () => "Loading"),
      },
    ];
    for (const entry of cases) {
      const id = ref<string | undefined>("initial");
      const wrapper = mount(
        defineComponent({
          setup() {
            return () => h(ListBox, { "aria-label": "Fruit" }, () => [entry.node(id)]);
          },
        }),
      );
      await nextTick();
      const before = wrapper.findComponent({ name: entry.name });
      id.value = undefined;
      await nextTick();
      const after = wrapper.findComponent({ name: entry.name });
      expect(after.vm).toBe(before.vm);
      expect(componentVNodeKey(after)).toBe("initial");
      wrapper.unmount();
    }
  });

  it("lets a new item reuse the collection key of an item removed in the same render", async () => {
    type Row = { key: number; id: string };
    const rows = ref<Row[]>([
      { key: 1, id: "a" },
      { key: 2, id: "b" },
    ]);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "Rows" }, () =>
              h(ListBox.Collection, { items: rows.value }, ({ item }: { item: Row }) =>
                h(ListBox.Item, { key: item.key, id: item.id, textValue: item.id }, () => item.id),
              ),
            );
        },
      }),
    );
    await nextTick();
    const root = () => wrapper.get("[data-slot='list-box']").element as HTMLElement;
    expect(optionIds(root())).toEqual(optionDomIds(root(), ["a", "b"]));

    rows.value = [
      { key: 1, id: "a" },
      { key: 3, id: "c" },
      { key: 4, id: "b" },
    ];
    await nextTick();
    expect(optionIds(root())).toEqual(optionDomIds(root(), ["a", "c", "b"]));

    rows.value = [{ key: 5, id: "a" }];
    await nextTick();
    expect(optionIds(root())).toEqual(optionDomIds(root(), ["a"]));
    wrapper.unmount();
  });

  it("throws when an unkeyed shorter replacement changes the item id", async () => {
    // Official `Document.setProps` assigns a collection key once. An unkeyed
    // list that shrinks lets Vue position-reuse the surviving ListBoxItem
    // instance, and that instance must still throw on the new id.
    const items = ref<any[]>([
      h(ListBox.Item, { id: "a", textValue: "Apple" }, () => "Apple"),
      h(ListBox.Item, { id: "b", textValue: "Pear" }, () => "Pear"),
    ]);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () => h(ListBox, { "aria-label": "Fruit" }, () => items.value);
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    const before = wrapper.findComponent({ name: "HeroListBoxItem" });
    expect(before.exists()).toBe(true);

    items.value = [h(ListBox.Item, { id: "c", textValue: "Plum" }, () => "Plum")];
    await expect(nextTick()).rejects.toThrow("Cannot change the id of an item");
    // The original instance stays mounted; the throw is not hidden by a remount.
    expect(wrapper.findComponent({ name: "HeroListBoxItem" }).vm).toBe(before.vm);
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

  it("keeps typeahead on the focused row when its text already matches", async () => {
    const wrapper = mount(fruitList(), { attachTo: document.body });
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.focus();
    await nextTick();
    press(list, "a");
    await nextTick();
    expect(focusedText(wrapper)).toBe("Apple");
    press(list, "p");
    await nextTick();
    expect(focusedText(wrapper)).toBe("Apple");
    press(list, "r");
    await nextTick();
    expect(focusedText(wrapper)).toBe("Apricot");
    wrapper.unmount();
  });

  it("wraps typeahead to an earlier row", async () => {
    const wrapper = mount(fruitList(), { attachTo: document.body });
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.focus();
    await nextTick();
    press(list, "End");
    await nextTick();
    expect(focusedText(wrapper)).toBe("Cafe Latte");
    press(list, "b");
    await nextTick();
    expect(focusedText(wrapper)).toBe("Banana");
    wrapper.unmount();
  });

  it("skips disabled keys while searching", async () => {
    const wrapper = mount(fruitList({ disabledKeys: ["apricot"] }), { attachTo: document.body });
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.focus();
    await nextTick();
    for (const key of ["a", "p", "r"]) press(list, key);
    await nextTick();
    expect(focusedText(wrapper)).toBe("Apple");
    wrapper.unmount();
  });

  it("skips rows disabled only with isDisabled while moving and searching", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "Fruit", disabledKeys: ["papaya"] }, () => [
              h(ListBox.Item, { id: "apple", textValue: "Apple", isDisabled: true }, () => "Apple"),
              h(ListBox.Item, { id: "pear", textValue: "Pear" }, () => "Pear"),
              h(ListBox.Item, { id: "peach", textValue: "Peach", isDisabled: true }, () => "Peach"),
              h(ListBox.Item, { id: "papaya", textValue: "Papaya" }, () => "Papaya"),
              h(ListBox.Item, { id: "plum", textValue: "Plum" }, () => "Plum"),
              h(ListBox.Item, { id: "quince", textValue: "Quince", isDisabled: true }, () => "Quince"),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    expect(wrapper.get(optionQuery(wrapper, "peach")).attributes("aria-disabled")).toBe("true");
    expect(wrapper.get(optionQuery(wrapper, "papaya")).attributes("aria-disabled")).toBe("true");
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.focus();
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "pear"));

    press(list, "ArrowDown");
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "plum"));

    press(list, "ArrowUp");
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "pear"));

    press(list, "End");
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "plum"));

    press(list, "Home");
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "pear"));

    for (const key of ["p", "e", "a"]) press(list, key);
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "pear"));
    wrapper.unmount();
  });

  it("moves between rows and does not wrap arrows on a non-virtual list", async () => {
    const wrapper = mount(fruitList(), { attachTo: document.body });
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.focus();
    await nextTick();
    expect(focusedText(wrapper)).toBe("Apple");

    press(list, "ArrowUp");
    await nextTick();
    expect(focusedText(wrapper)).toBe("Apple");

    press(list, "ArrowDown");
    await nextTick();
    expect(focusedText(wrapper)).toBe("Apricot");

    press(list, "End");
    await nextTick();
    expect(focusedText(wrapper)).toBe("Cafe Latte");

    press(list, "ArrowDown");
    await nextTick();
    expect(focusedText(wrapper)).toBe("Cafe Latte");

    press(list, "ArrowUp");
    await nextTick();
    expect(focusedText(wrapper)).toBe("Café");
    wrapper.unmount();
  });

  it("moves an unfocused list to the first enabled row on ArrowDown and the last on ArrowUp", async () => {
    const endsDisabled = () =>
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "Fruit" }, () => [
              h(ListBox.Item, { id: "apple", textValue: "Apple", isDisabled: true }, () => "Apple"),
              h(ListBox.Item, { id: "pear", textValue: "Pear" }, () => "Pear"),
              h(ListBox.Item, { id: "plum", textValue: "Plum" }, () => "Plum"),
              h(ListBox.Item, { id: "quince", textValue: "Quince", isDisabled: true }, () => "Quince"),
            ]);
        },
      });

    const down = mount(endsDisabled(), { attachTo: document.body });
    const downList = down.get("[data-slot='list-box']").element as HTMLElement;
    expect(focusedId(down)).toBeUndefined();
    press(downList, "ArrowDown");
    await nextTick();
    expect(focusedId(down)).toBe(listBoxItemDomId(listDomId(down), "pear"));
    down.unmount();

    const up = mount(endsDisabled(), { attachTo: document.body });
    const upList = up.get("[data-slot='list-box']").element as HTMLElement;
    expect(focusedId(up)).toBeUndefined();
    press(upList, "ArrowUp");
    await nextTick();
    expect(focusedId(up)).toBe(listBoxItemDomId(listDomId(up), "plum"));
    up.unmount();
  });

  it("does not wrap arrows past leading or trailing disabled rows", async () => {
    const disabledProps = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "Fruit" }, () => [
              h(ListBox.Item, { id: "apple", textValue: "Apple", isDisabled: true }, () => "Apple"),
              h(ListBox.Item, { id: "pear", textValue: "Pear" }, () => "Pear"),
              h(ListBox.Item, { id: "plum", textValue: "Plum" }, () => "Plum"),
              h(ListBox.Item, { id: "quince", textValue: "Quince", isDisabled: true }, () => "Quince"),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    const propsList = disabledProps.get("[data-slot='list-box']").element as HTMLElement;
    propsList.focus();
    await nextTick();
    expect(focusedId(disabledProps)).toBe(listBoxItemDomId(listDomId(disabledProps), "pear"));
    press(propsList, "ArrowUp");
    await nextTick();
    expect(focusedId(disabledProps)).toBe(listBoxItemDomId(listDomId(disabledProps), "pear"));
    press(propsList, "End");
    await nextTick();
    expect(focusedId(disabledProps)).toBe(listBoxItemDomId(listDomId(disabledProps), "plum"));
    press(propsList, "ArrowDown");
    await nextTick();
    expect(focusedId(disabledProps)).toBe(listBoxItemDomId(listDomId(disabledProps), "plum"));
    press(propsList, "ArrowUp");
    await nextTick();
    expect(focusedId(disabledProps)).toBe(listBoxItemDomId(listDomId(disabledProps), "pear"));
    disabledProps.unmount();

    const disabledKeys = mount(fruitList({ disabledKeys: ["apple", "latte"] }), {
      attachTo: document.body,
    });
    const keysList = disabledKeys.get("[data-slot='list-box']").element as HTMLElement;
    keysList.focus();
    await nextTick();
    expect(focusedText(disabledKeys)).toBe("Apricot");
    press(keysList, "ArrowUp");
    await nextTick();
    expect(focusedText(disabledKeys)).toBe("Apricot");
    press(keysList, "End");
    await nextTick();
    expect(focusedText(disabledKeys)).toBe("Café");
    press(keysList, "ArrowDown");
    await nextTick();
    expect(focusedText(disabledKeys)).toBe("Café");
    press(keysList, "Home");
    await nextTick();
    expect(focusedText(disabledKeys)).toBe("Apricot");
    disabledKeys.unmount();
  });

  it("steps from a focused row that is no longer enabled instead of jumping to the first", async () => {
    const blocked = ref<string[]>([]);
    const rows = () =>
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "Fruit", disabledKeys: blocked.value }, () => [
              h(ListBox.Item, { id: "apple", textValue: "Apple" }, () => "Apple"),
              h(ListBox.Item, { id: "berry", textValue: "Berry" }, () => "Berry"),
              h(ListBox.Item, { id: "banana", textValue: "Banana" }, () => "Banana"),
              h(ListBox.Item, { id: "pear", textValue: "Pear" }, () => "Pear"),
              h(ListBox.Item, { id: "plum", textValue: "Plum" }, () => "Plum"),
              h(ListBox.Item, { id: "quince", textValue: "Quince" }, () => "Quince"),
            ]);
        },
      });

    const down = mount(rows(), { attachTo: document.body });
    const downList = down.get("[data-slot='list-box']").element as HTMLElement;
    downList.focus();
    await nextTick();
    press(downList, "ArrowDown");
    press(downList, "ArrowDown");
    press(downList, "ArrowDown");
    await nextTick();
    expect(focusedId(down)).toBe(listBoxItemDomId(listDomId(down), "pear"));
    blocked.value = ["banana", "pear", "plum"];
    await nextTick();
    expect(down.get(optionQuery(down, "pear")).attributes("aria-disabled")).toBe("true");
    expect(focusedId(down)).toBe(listBoxItemDomId(listDomId(down), "pear"));
    press(downList, "ArrowDown");
    await nextTick();
    expect(focusedId(down)).toBe(listBoxItemDomId(listDomId(down), "quince"));
    down.unmount();

    blocked.value = [];
    const up = mount(rows(), { attachTo: document.body });
    const upList = up.get("[data-slot='list-box']").element as HTMLElement;
    upList.focus();
    await nextTick();
    press(upList, "ArrowDown");
    press(upList, "ArrowDown");
    press(upList, "ArrowDown");
    await nextTick();
    expect(focusedId(up)).toBe(listBoxItemDomId(listDomId(up), "pear"));
    blocked.value = ["banana", "pear", "plum"];
    await nextTick();
    press(upList, "ArrowUp");
    await nextTick();
    expect(focusedId(up)).toBe(listBoxItemDomId(listDomId(up), "berry"));
    up.unmount();

    blocked.value = [];
    const ends = mount(rows(), { attachTo: document.body });
    const endsList = ends.get("[data-slot='list-box']").element as HTMLElement;
    endsList.focus();
    await nextTick();
    expect(focusedId(ends)).toBe(listBoxItemDomId(listDomId(ends), "apple"));
    blocked.value = ["apple"];
    await nextTick();
    press(endsList, "ArrowUp");
    await nextTick();
    expect(focusedId(ends)).toBe(listBoxItemDomId(listDomId(ends), "apple"));
    blocked.value = [];
    await nextTick();
    press(endsList, "End");
    await nextTick();
    expect(focusedId(ends)).toBe(listBoxItemDomId(listDomId(ends), "quince"));
    blocked.value = ["quince"];
    await nextTick();
    press(endsList, "ArrowDown");
    await nextTick();
    expect(focusedId(ends)).toBe(listBoxItemDomId(listDomId(ends), "quince"));
    ends.unmount();
  });

  it("steps from a row whose isDisabled prop turns on after it is focused", async () => {
    const pearDisabled = ref(false);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "Fruit" }, () => [
              h(ListBox.Item, { id: "apple", textValue: "Apple" }, () => "Apple"),
              h(ListBox.Item, { id: "pear", textValue: "Pear", isDisabled: pearDisabled.value }, () => "Pear"),
              h(ListBox.Item, { id: "plum", textValue: "Plum" }, () => "Plum"),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.focus();
    await nextTick();
    press(list, "ArrowDown");
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "pear"));
    pearDisabled.value = true;
    await nextTick();
    expect(wrapper.get(optionQuery(wrapper, "pear")).attributes("aria-disabled")).toBe("true");
    press(list, "ArrowDown");
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "plum"));
    wrapper.unmount();
  });

  it("moves focus to the next enabled item when the focused key leaves the collection", async () => {
    const showPear = ref(true);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "Fruit" }, () => [
              h(ListBox.Item, { id: "apple", textValue: "Apple" }, () => "Apple"),
              showPear.value
                ? h(ListBox.Item, { id: "pear", textValue: "Pear" }, () => "Pear")
                : null,
              h(ListBox.Item, { id: "plum", textValue: "Plum" }, () => "Plum"),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.focus();
    await nextTick();
    press(list, "ArrowDown");
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "pear"));
    showPear.value = false;
    await nextTick();
    // useFocusedKeyReset walks the previous collection forward.
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "plum"));
    expect(document.activeElement).toBe(wrapper.get(optionQuery(wrapper, "plum")).element);
    press(list, "ArrowDown");
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "plum"));
    press(list, "ArrowUp");
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "apple"));
    wrapper.unmount();
  });

  it("moves focus to the previous enabled item when nothing after the removed key remains", async () => {
    const showQuince = ref(true);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "Fruit" }, () => [
              h(ListBox.Item, { id: "apple", textValue: "Apple" }, () => "Apple"),
              h(ListBox.Item, { id: "pear", textValue: "Pear" }, () => "Pear"),
              showQuince.value
                ? h(ListBox.Item, { id: "quince", textValue: "Quince" }, () => "Quince")
                : null,
            ]);
        },
      }),
      { attachTo: document.body },
    );
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.focus();
    await nextTick();
    press(list, "End");
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "quince"));
    showQuince.value = false;
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "pear"));
    wrapper.unmount();
  });

  it("skips disabled items while resetting focus after the focused key is removed", async () => {
    const showPear = ref(true);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "Fruit" }, () => [
              h(ListBox.Item, { id: "apple", textValue: "Apple" }, () => "Apple"),
              showPear.value
                ? h(ListBox.Item, { id: "pear", textValue: "Pear" }, () => "Pear")
                : null,
              h(ListBox.Item, { id: "plum", textValue: "Plum", isDisabled: true }, () => "Plum"),
              h(ListBox.Item, { id: "quince", textValue: "Quince" }, () => "Quince"),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.focus();
    await nextTick();
    press(list, "ArrowDown");
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "pear"));
    showPear.value = false;
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "quince"));
    wrapper.unmount();

    const showLast = ref(true);
    const cleared = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "Fruit", disabledKeys: ["apple"] }, () => [
              h(ListBox.Item, { id: "apple", textValue: "Apple" }, () => "Apple"),
              showLast.value
                ? h(ListBox.Item, { id: "pear", textValue: "Pear" }, () => "Pear")
                : null,
            ]);
        },
      }),
      { attachTo: document.body },
    );
    const clearedList = cleared.get("[data-slot='list-box']").element as HTMLElement;
    clearedList.focus();
    await nextTick();
    expect(focusedId(cleared)).toBe(listBoxItemDomId(listDomId(cleared), "pear"));
    showLast.value = false;
    await nextTick();
    expect(focusedId(cleared)).toBeUndefined();
    press(clearedList, "ArrowDown");
    await nextTick();
    expect(focusedId(cleared)).toBeUndefined();
    cleared.unmount();
  });

  it("resets focus across a section boundary when the focused item is removed", async () => {
    const showPear = ref(true);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "Fruit" }, () => [
              h(ListBox.Section, () => [
                h(Header, () => "A"),
                h(ListBox.Item, { id: "apple", textValue: "Apple" }, () => "Apple"),
                showPear.value
                  ? h(ListBox.Item, { id: "pear", textValue: "Pear" }, () => "Pear")
                  : null,
              ]),
              h(ListBox.Section, () => [
                h(Header, () => "B"),
                h(ListBox.Item, { id: "plum", textValue: "Plum" }, () => "Plum"),
              ]),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.focus();
    await nextTick();
    press(list, "ArrowDown");
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "pear"));
    showPear.value = false;
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "plum"));
    wrapper.unmount();
  });

  it("does not steal DOM focus when the list is not focused and the focused key is removed", async () => {
    const showPear = ref(true);
    const outside = document.createElement("button");
    document.body.appendChild(outside);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "Fruit" }, () => [
              h(ListBox.Item, { id: "apple", textValue: "Apple" }, () => "Apple"),
              showPear.value
                ? h(ListBox.Item, { id: "pear", textValue: "Pear" }, () => "Pear")
                : null,
              h(ListBox.Item, { id: "plum", textValue: "Plum" }, () => "Plum"),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.focus();
    await nextTick();
    press(list, "ArrowDown");
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "pear"));
    outside.focus();
    showPear.value = false;
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "plum"));
    expect(document.activeElement).toBe(outside);
    outside.remove();
    wrapper.unmount();
  });

  it("returns DOM focus to the list when the focused key is removed and nothing enabled remains", async () => {
    const showPear = ref(true);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "Fruit", disabledKeys: ["apple"] }, () => [
              h(ListBox.Item, { id: "apple", textValue: "Apple" }, () => "Apple"),
              showPear.value
                ? h(ListBox.Item, { id: "pear", textValue: "Pear" }, () => "Pear")
                : null,
            ]);
        },
      }),
      { attachTo: document.body },
    );
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.focus();
    await nextTick();
    expect(document.activeElement).toBe(wrapper.get(optionQuery(wrapper, "pear")).element);
    showPear.value = false;
    await nextTick();
    expect(focusedId(wrapper)).toBeUndefined();
    expect(document.activeElement).toBe(list);
    expect(list.tabIndex).toBe(0);
    pressActive("ArrowDown");
    await nextTick();
    expect(focusedId(wrapper)).toBeUndefined();
    expect(document.activeElement).toBe(list);
    wrapper.unmount();
  });

  it("returns DOM focus to the list when the last item is removed", async () => {
    const showPear = ref(true);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "Fruit" }, () => [
              showPear.value
                ? h(ListBox.Item, { id: "pear", textValue: "Pear" }, () => "Pear")
                : null,
            ]);
        },
      }),
      { attachTo: document.body },
    );
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.focus();
    await nextTick();
    expect(document.activeElement).toBe(wrapper.get(optionQuery(wrapper, "pear")).element);
    showPear.value = false;
    await nextTick();
    expect(wrapper.find("[data-slot='list-box-item']").exists()).toBe(false);
    expect(document.activeElement).toBe(list);
    expect(list.tabIndex).toBe(0);
    wrapper.unmount();
  });

  it("focuses the list root instead of an item that was not in the previous collection", async () => {
    const generation = ref<"before" | "after">("before");
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "Fruit" }, () =>
              generation.value === "before"
                ? [
                    h(ListBox.Item, { key: "apple", id: "apple", textValue: "Apple" }, () => "Apple"),
                    h(ListBox.Item, { key: "pear", id: "pear", textValue: "Pear" }, () => "Pear"),
                  ]
                : [
                    h(ListBox.Item, { key: "plum", id: "plum", textValue: "Plum" }, () => "Plum"),
                  ],
            );
        },
      }),
      { attachTo: document.body },
    );
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.focus();
    await nextTick();
    press(list, "ArrowDown");
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "pear"));
    generation.value = "after";
    await nextTick();
    expect(wrapper.find(optionQuery(wrapper, "pear")).exists()).toBe(false);
    expect(wrapper.find(optionQuery(wrapper, "plum")).exists()).toBe(true);
    expect(focusedId(wrapper)).toBeUndefined();
    expect(document.activeElement).toBe(list);
    pressActive("ArrowDown");
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "plum"));
    expect(document.activeElement).toBe(wrapper.get(optionQuery(wrapper, "plum")).element);
    wrapper.unmount();
  });

  it("does not move DOM focus to the list when it is blurred and no enabled key remains", async () => {
    const showPear = ref(true);
    const outside = document.createElement("button");
    document.body.appendChild(outside);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "Fruit", disabledKeys: ["apple"] }, () => [
              h(ListBox.Item, { id: "apple", textValue: "Apple" }, () => "Apple"),
              showPear.value
                ? h(ListBox.Item, { id: "pear", textValue: "Pear" }, () => "Pear")
                : null,
            ]);
        },
      }),
      { attachTo: document.body },
    );
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.focus();
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "pear"));
    outside.focus();
    showPear.value = false;
    await nextTick();
    expect(focusedId(wrapper)).toBeUndefined();
    expect(document.activeElement).toBe(outside);
    expect(list.tabIndex).toBe(0);
    outside.remove();
    wrapper.unmount();
  });

  it("resets focus inside the previous filtered collection when the focused key is filtered out", async () => {
    const allowed = ref(new Set(["apple", "pear", "quince"]));
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "Fruit" }, () => [
              h(ListBox.Item, { id: "apple", textValue: "Apple" }, () => "Apple"),
              h(ListBox.Item, { id: "pear", textValue: "Pear" }, () => "Pear"),
              h(ListBox.Item, { id: "plum", textValue: "Plum" }, () => "Plum"),
              h(ListBox.Item, { id: "quince", textValue: "Quince" }, () => "Quince"),
            ]);
        },
      }),
      {
        attachTo: document.body,
        global: {
          provide: {
            [listFilterContextKey as symbol]: {
              isVisible: (_text: string, key: string) => allowed.value.has(String(key)),
            },
          },
        },
      },
    );
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.focus();
    await nextTick();
    press(list, "ArrowDown");
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "pear"));
    expect(wrapper.get(optionQuery(wrapper, "plum")).attributes("hidden")).toBe("");
    // Plum is newly visible, but the previous filtered collection is apple, pear, quince.
    // Walking forward from pear lands on quince.
    allowed.value = new Set(["plum", "quince"]);
    await nextTick();
    expect(wrapper.get(optionQuery(wrapper, "pear")).attributes("hidden")).toBe("");
    expect(wrapper.get(optionQuery(wrapper, "plum")).attributes("hidden")).toBeUndefined();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "quince"));
    wrapper.unmount();
  });

  it("matches typeahead with base search sensitivity", async () => {
    const wrapper = mount(fruitList(), { attachTo: document.body });
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.focus();
    await nextTick();
    for (const key of ["c", "a", "f", "e"]) {
      press(list, key);
      await nextTick();
    }
    expect(focusedText(wrapper)).toBe("Café");
    wrapper.unmount();
  });

  it("clears a missed typeahead immediately and keeps a hit for one second", async () => {
    vi.useFakeTimers();
    try {
      const wrapper = mount(fruitList(), { attachTo: document.body });
      const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
      list.focus();
      await nextTick();
      press(list, "x");
      press(list, "b");
      await nextTick();
      expect(focusedText(wrapper)).toBe("Banana");
      vi.advanceTimersByTime(1000);
      press(list, "a");
      await nextTick();
      expect(focusedText(wrapper)).toBe("Apple");
      vi.advanceTimersByTime(600);
      press(list, "b");
      await nextTick();
      expect(focusedText(wrapper)).toBe("Apple");
      press(list, "b");
      await nextTick();
      expect(focusedText(wrapper)).toBe("Banana");
      wrapper.unmount();
    } finally {
      vi.useRealTimers();
    }
  });

  it("uses space to select, and to continue an active typeahead", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "Places" }, () => [
              h(ListBox.Item, { id: "york", textValue: "New York" }, () => "New York"),
              h(ListBox.Item, { id: "newark", textValue: "Newark" }, () => "Newark"),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.focus();
    await nextTick();
    for (const key of ["n", "e", "w", " "]) press(list, key);
    await nextTick();
    const york = wrapper.get(optionQuery(wrapper, "york"));
    expect(york.attributes("data-focused")).toBe("true");
    expect(york.attributes("aria-selected")).toBe("false");
    wrapper.unmount();

    const selecting = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "Places" }, () => [
              h(ListBox.Item, { id: "york", textValue: "New York" }, () => "New York"),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    const other = selecting.get("[data-slot='list-box']").element as HTMLElement;
    other.focus();
    await nextTick();
    press(other, " ");
    await nextTick();
    expect(selecting.get(optionQuery(selecting, "york")).attributes("aria-selected")).toBe("true");
    selecting.unmount();
  });

  it("keeps a missed space in the typeahead buffer and does not select the row", async () => {
    vi.useFakeTimers();
    try {
      const seen: string[] = [];
      const wrapper = mount(placeList(seen), { attachTo: document.body });
      const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
      list.focus();
      await nextTick();
      expect(document.activeElement).toBe(wrapper.get(optionQuery(wrapper, "newyork")).element);
      for (const key of ["n", "e", "w"]) press(list, key);
      await nextTick();
      expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "newyork"));

      const option = wrapper.get(optionQuery(wrapper, "newyork")).element as HTMLElement;
      const optionKeys: string[] = [];
      option.addEventListener("keydown", (event) => {
        optionKeys.push((event as KeyboardEvent).key);
      });
      const space = new KeyboardEvent("keydown", { key: " ", bubbles: true, cancelable: true });
      option.dispatchEvent(space);
      option.dispatchEvent(new KeyboardEvent("keyup", { key: " ", bubbles: true, cancelable: true }));
      await nextTick();
      expect(space.defaultPrevented).toBe(true);
      expect(optionKeys).not.toContain(" ");
      expect(seen).not.toContain(" ");
      expect(wrapper.get(optionQuery(wrapper, "newyork")).attributes("aria-selected")).toBe("false");
      expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "newyork"));
      press(list, "y");
      await nextTick();
      expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "newyork"));
      wrapper.unmount();

      const later = mount(placeList(), { attachTo: document.body });
      const laterList = later.get("[data-slot='list-box']").element as HTMLElement;
      laterList.focus();
      await nextTick();
      for (const key of ["n", "e", "w", " "]) press(laterList, key);
      await nextTick();
      expect(focusedId(later)).toBe(listBoxItemDomId(listDomId(later), "newyork"));
      expect(later.get(optionQuery(later, "newyork")).attributes("aria-selected")).toBe("false");
      vi.advanceTimersByTime(1000);
      press(laterList, "y");
      await nextTick();
      expect(focusedId(later)).toBe(listBoxItemDomId(listDomId(later), "york"));
      later.unmount();
    } finally {
      vi.useRealTimers();
    }
  });

  it("stops a typeahead hit, and lets a miss reach the parent", async () => {
    const seen: string[] = [];
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              "div",
              {
                onKeydown: (event: KeyboardEvent) => {
                  seen.push(event.key);
                },
              },
              [
                h(ListBox, { "aria-label": "Places" }, () => [
                  h(ListBox.Item, { id: "york", textValue: "New York" }, () => "New York"),
                  h(ListBox.Item, { id: "newark", textValue: "Newark" }, () => "Newark"),
                ]),
              ],
            );
        },
      }),
      { attachTo: document.body },
    );
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.focus();
    await nextTick();
    const hit = pressActive("n");
    await nextTick();
    expect(hit.defaultPrevented).toBe(true);
    expect(seen).toEqual([]);
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "york"));
    expect(wrapper.get(optionQuery(wrapper, "york")).attributes("aria-selected")).toBe("false");
    const space = pressActive(" ");
    await nextTick();
    expect(space.defaultPrevented).toBe(true);
    expect(wrapper.get(optionQuery(wrapper, "york")).attributes("aria-selected")).toBe("false");
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "york"));
    const miss = pressActive("z");
    await nextTick();
    expect(miss.defaultPrevented).toBe(false);
    expect(seen).toEqual(["z"]);
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "york"));
    wrapper.unmount();
  });

  it("matches typeahead with the I18nProvider locale", async () => {
    const swedish = mount(
      defineComponent({
        setup() {
          return () =>
            h(I18nProvider, { locale: "sv" }, () =>
              h(ListBox, { "aria-label": "Words" }, () => [
                h(ListBox.Item, { id: "ae", textValue: "äpple" }, () => "äpple"),
                h(ListBox.Item, { id: "apple", textValue: "apple" }, () => "apple"),
              ]),
            );
        },
      }),
      { attachTo: document.body },
    );
    const swedishList = swedish.get("[data-slot='list-box']").element as HTMLElement;
    swedishList.focus();
    await nextTick();
    press(swedishList, "a");
    await nextTick();
    expect(focusedId(swedish)).toBe(listBoxItemDomId(listDomId(swedish), "apple"));
    swedish.unmount();

    const english = mount(
      defineComponent({
        setup() {
          return () =>
            h(I18nProvider, { locale: "en" }, () =>
              h(ListBox, { "aria-label": "Words" }, () => [
                h(ListBox.Item, { id: "ae", textValue: "äpple" }, () => "äpple"),
                h(ListBox.Item, { id: "apple", textValue: "apple" }, () => "apple"),
              ]),
            );
        },
      }),
      { attachTo: document.body },
    );
    const englishList = english.get("[data-slot='list-box']").element as HTMLElement;
    englishList.focus();
    await nextTick();
    press(englishList, "a");
    await nextTick();
    expect(focusedId(english)).toBe(listBoxItemDomId(listDomId(english), "ae"));
    english.unmount();
  });

  it("reuses one cached search collator across typeahead keys, lists, and locales", async () => {
    const RealCollator = Intl.Collator;
    const created: { locales: unknown; options?: Intl.CollatorOptions }[] = [];
    const spy = vi.spyOn(Intl, "Collator").mockImplementation(((
      locales?: Intl.LocalesArgument,
      options?: Intl.CollatorOptions,
    ) => {
      created.push({ locales, options });
      return new RealCollator(locales, options);
    }) as unknown as typeof Intl.Collator);

    const firstLocale = "en-US-x-ta-a";
    const nextLocale = "en-US-x-ta-b";
    function forLocale(locale: string) {
      return created.filter(
        (entry) =>
          entry.locales === locale &&
          entry.options?.usage === "search" &&
          entry.options?.sensitivity === "base",
      );
    }
    function words(locale: () => string) {
      return defineComponent({
        setup() {
          return () =>
            h(I18nProvider, { locale: locale() }, () =>
              h(ListBox, { "aria-label": "Words" }, () => [
                h(ListBox.Item, { id: "apple", textValue: "Apple" }, () => "Apple"),
                h(ListBox.Item, { id: "cafe", textValue: "Café" }, () => "Café"),
              ]),
            );
        },
      });
    }

    try {
      const first = mount(words(() => firstLocale), { attachTo: document.body });
      const list = first.get("[data-slot='list-box']").element as HTMLElement;
      list.focus();
      await nextTick();
      expect(forLocale(firstLocale)).toHaveLength(1);
      expect(forLocale(firstLocale)[0]?.options).toEqual({
        usage: "search",
        sensitivity: "base",
      });
      for (const key of ["c", "a", "f", "e"]) press(list, key);
      await nextTick();
      expect(focusedId(first)).toBe(listBoxItemDomId(listDomId(first), "cafe"));
      expect(forLocale(firstLocale)).toHaveLength(1);

      const second = mount(words(() => firstLocale), { attachTo: document.body });
      const secondList = second.get("[data-slot='list-box']").element as HTMLElement;
      secondList.focus();
      await nextTick();
      press(secondList, "a");
      await nextTick();
      expect(focusedId(second)).toBe(listBoxItemDomId(listDomId(second), "apple"));
      expect(forLocale(firstLocale)).toHaveLength(1);
      first.unmount();
      second.unmount();

      const locale = ref(firstLocale);
      const switched = mount(words(() => locale.value), { attachTo: document.body });
      const switchedList = switched.get("[data-slot='list-box']").element as HTMLElement;
      switchedList.focus();
      await nextTick();
      expect(forLocale(firstLocale)).toHaveLength(1);
      locale.value = nextLocale;
      await nextTick();
      for (const key of ["c", "a"]) press(switchedList, key);
      await nextTick();
      expect(focusedId(switched)).toBe(listBoxItemDomId(listDomId(switched), "cafe"));
      expect(forLocale(nextLocale)).toHaveLength(1);
      expect(forLocale(nextLocale)[0]?.options).toEqual({
        usage: "search",
        sensitivity: "base",
      });
      expect(forLocale(firstLocale)).toHaveLength(1);
      switched.unmount();
    } finally {
      spy.mockRestore();
    }
  });

  it("searches string children and aria-label, not text inside elements", async () => {
    const wrapper = mount(searchTextList(), { attachTo: document.body });
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.focus();
    await nextTick();
    press(list, "z");
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "apple"));
    press(list, "y");
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "labeled"));
    wrapper.unmount();

    const plain = mount(searchTextList(), { attachTo: document.body });
    const plainList = plain.get("[data-slot='list-box']").element as HTMLElement;
    plainList.focus();
    await nextTick();
    press(plainList, "p");
    await nextTick();
    expect(focusedId(plain)).toBe(listBoxItemDomId(listDomId(plain), "blank"));
    plain.unmount();

    const named = mount(searchTextList(), { attachTo: document.body });
    const namedList = named.get("[data-slot='list-box']").element as HTMLElement;
    namedList.focus();
    await nextTick();
    press(namedList, "m");
    await nextTick();
    expect(focusedId(named)).toBe(listBoxItemDomId(listDomId(named), "named"));
    press(namedList, "z");
    await nextTick();
    expect(focusedId(named)).toBe(listBoxItemDomId(listDomId(named), "named"));
    named.unmount();

    const vnode = mount(searchTextList(), { attachTo: document.body });
    const vnodeList = vnode.get("[data-slot='list-box']").element as HTMLElement;
    vnodeList.focus();
    await nextTick();
    for (const key of ["a", "p", "r"]) press(vnodeList, key);
    await nextTick();
    expect(focusedId(vnode)).toBe(listBoxItemDomId(listDomId(vnode), "vnode"));
    vnode.unmount();
  });

  it("typeahead accepts only a single string child", async () => {
    async function search(key: string) {
      const wrapper = mount(singleStringSearchList(), { attachTo: document.body });
      const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
      list.focus();
      await nextTick();
      press(list, key);
      await nextTick();
      const id = focusedId(wrapper);
      const listId = list.id;
      wrapper.unmount();
      return { id, listId };
    }

    for (const [key, itemKey] of [
      ["a", "apple"],
      ["b", "berry"],
      ["z", "comment"],
      ["y", "other"],
      ["m", "other"],
      ["h", "pear"],
      ["q", "quince"],
      ["u", "umbrella"],
    ] as const) {
      const found = await search(key);
      expect(found.id).toBe(listBoxItemDomId(found.listId, itemKey));
    }
  });

  it("does not use null or boolean holes as collection search text", async () => {
    async function search(key: string) {
      const seen = new Map<string, string>();
      const wrapper = mount(holeSearchList(), {
        attachTo: document.body,
        global: {
          provide: {
            [listFilterContextKey as symbol]: {
              isVisible: (text: string, itemKey: string) => {
                seen.set(String(itemKey), text);
                return true;
              },
            },
          },
        },
      });
      const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
      list.focus();
      await nextTick();
      press(list, key);
      await nextTick();
      const id = focusedId(wrapper);
      const listId = list.id;
      const rendered = wrapper.get(optionQuery(wrapper, "null-hole")).text();
      const numberText = wrapper.get(optionQuery(wrapper, "number")).text();
      wrapper.unmount();
      return { id, listId, seen, rendered, numberText };
    }

    const apple = await search("a");
    expect(apple.rendered).toBe("Apple");
    expect(apple.seen.get("null-hole")).toBe("");
    expect(apple.seen.get("false-hole")).toBe("");
    expect(apple.seen.get("true-hole")).toBe("");
    expect(apple.seen.get("null-label")).toBe("Yak");
    expect(apple.seen.get("false-label")).toBe("Pear");
    expect(apple.seen.get("true-label")).toBe("Quince");
    expect(apple.seen.get("number")).toBe("");
    expect(apple.numberText).toBe("123");
    expect(apple.seen.get("number-label")).toBe("Umbrella");
    expect(apple.seen.get("lone")).toBe("Apple");
    expect(apple.seen.get("text")).toBe("Berry");
    expect(apple.seen.get("comment")).toBe("Zebra");
    expect(apple.seen.get("digits")).toBe("123");
    expect(apple.id).toBe(listBoxItemDomId(apple.listId, "lone"));

    for (const [key, itemKey] of [
      ["y", "null-label"],
      ["p", "false-label"],
      ["q", "true-label"],
      ["u", "number-label"],
      ["b", "text"],
      ["z", "comment"],
      ["1", "digits"],
    ] as const) {
      const found = await search(key);
      expect(found.id).toBe(listBoxItemDomId(found.listId, itemKey));
    }
  });

  it("tabs to the first enabled row and shift-tabs to the last", async () => {
    const forward = mount(boundsList(), { attachTo: document.body });
    const forwardList = forward.get("[data-slot='list-box']").element as HTMLElement;
    (forward.get("#before").element as HTMLElement).focus();
    forwardList.focus();
    await nextTick();
    expect(focusedId(forward)).toBe(listBoxItemDomId(listDomId(forward), "pear"));
    expect(document.activeElement).toBe(forward.get(optionQuery(forward, "pear")).element);
    expect(forward.get(optionQuery(forward, "pear")).attributes("aria-selected")).toBe("false");
    forward.unmount();

    const backward = mount(boundsList(), { attachTo: document.body });
    const backwardList = backward.get("[data-slot='list-box']").element as HTMLElement;
    (backward.get("#after").element as HTMLElement).focus();
    backwardList.focus();
    await nextTick();
    expect(focusedId(backward)).toBe(listBoxItemDomId(listDomId(backward), "plum"));
    expect(document.activeElement).toBe(backward.get(optionQuery(backward, "plum")).element);
    expect(backward.get(optionQuery(backward, "quince")).attributes("aria-disabled")).toBe("true");
    expect(backward.get(optionQuery(backward, "papaya")).attributes("aria-disabled")).toBe("true");
    backward.unmount();
  });

  it("tabs to the selected key and shift-tabs to the last selected key", async () => {
    const single = mount(boundsList({ defaultSelectedKeys: ["plum"] }), { attachTo: document.body });
    const singleList = single.get("[data-slot='list-box']").element as HTMLElement;
    (single.get("#before").element as HTMLElement).focus();
    singleList.focus();
    await nextTick();
    expect(focusedId(single)).toBe(listBoxItemDomId(listDomId(single), "plum"));
    expect(document.activeElement).toBe(single.get(optionQuery(single, "plum")).element);
    expect(single.get(optionQuery(single, "pear")).attributes("aria-selected")).toBe("false");
    expect(single.get(optionQuery(single, "plum")).attributes("aria-selected")).toBe("true");
    single.unmount();

    const multi = mount(boundsList({ defaultSelectedKeys: ["plum", "pear"] }), {
      attachTo: document.body,
    });
    const multiList = multi.get("[data-slot='list-box']").element as HTMLElement;
    (multi.get("#after").element as HTMLElement).focus();
    multiList.focus();
    await nextTick();
    expect(focusedId(multi)).toBe(listBoxItemDomId(listDomId(multi), "plum"));
    expect(document.activeElement).toBe(multi.get(optionQuery(multi, "plum")).element);
    multi.unmount();

    const all = mount(
      defineComponent({
        setup() {
          return () =>
            h("div", [
              h("button", { id: "before", type: "button" }, () => "Before"),
              h(
                ListBox,
                { "aria-label": "Letters", selectionMode: "multiple", selectedKeys: "all" },
                () => [
                  h(ListBox.Item, { id: "b", textValue: "B" }, () => "B"),
                  h(ListBox.Item, { id: "a", textValue: "A" }, () => "A"),
                ],
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    const allList = all.get("[data-slot='list-box']").element as HTMLElement;
    (all.get("#before").element as HTMLElement).focus();
    allList.focus();
    await nextTick();
    expect(focusedId(all)).toBe(listBoxItemDomId(listDomId(all), "b"));
    all.unmount();
  });

  it("selects the pressed row when the list takes focus during the press", async () => {
    const wrapper = mount(boundsList({ selectionMode: "multiple" }), { attachTo: document.body });
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    const plum = wrapper.get(optionQuery(wrapper, "plum")).element as HTMLElement;
    plum.dispatchEvent(pointerDown());
    list.focus();
    plum.dispatchEvent(pointerUp());
    await nextTick();
    expect(plum.getAttribute("aria-selected")).toBe("true");
    expect(wrapper.get(optionQuery(wrapper, "pear")).attributes("aria-selected")).toBe("false");
    expect(document.activeElement).toBe(plum);
    wrapper.unmount();
  });

  it("selects a tabbed-in option once from Space on that option", async () => {
    const wrapper = mount(boundsList({ selectionMode: "multiple" }), { attachTo: document.body });
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    (wrapper.get("#before").element as HTMLElement).focus();
    list.focus();
    await nextTick();
    const pear = wrapper.get(optionQuery(wrapper, "pear")).element as HTMLElement;
    expect(document.activeElement).toBe(pear);
    pear.dispatchEvent(new KeyboardEvent("keydown", { key: " ", bubbles: true }));
    pear.dispatchEvent(new KeyboardEvent("keyup", { key: " ", bubbles: true }));
    await nextTick();
    expect(pear.getAttribute("aria-selected")).toBe("true");
    pear.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "plum"));
    expect(document.activeElement).toBe(wrapper.get(optionQuery(wrapper, "plum")).element);
    wrapper.unmount();
  });

  it("does not select or act on an isDisabled row from the list keyboard", async () => {
    const actions: string[] = [];
    const selections: Array<"all" | string[]> = [];
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              ListBox,
              {
                "aria-label": "Fruit",
                selectionMode: "multiple",
                defaultSelectedKeys: ["apple"],
                onAction: (key: string) => {
                  actions.push(key);
                },
                "onUpdate:selectedKeys": (value: "all" | Set<string>) => {
                  selections.push(value === "all" ? "all" : [...value]);
                },
              },
              () => [
                h(ListBox.Item, { id: "apple", textValue: "Apple", isDisabled: true }, () => "Apple"),
                h(ListBox.Item, { id: "pear", textValue: "Pear" }, () => "Pear"),
              ],
            );
        },
      }),
      { attachTo: document.body },
    );
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    const apple = wrapper.get(optionQuery(wrapper, "apple"));
    list.focus();
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "apple"));
    expect(apple.attributes("aria-selected")).toBe("true");

    press(list, " ");
    press(list, "Enter");
    await nextTick();
    expect(actions).toEqual([]);
    expect(selections).toEqual([]);
    expect(apple.attributes("aria-selected")).toBe("true");

    apple.element.dispatchEvent(new KeyboardEvent("keydown", { key: " ", bubbles: true }));
    apple.element.dispatchEvent(new KeyboardEvent("keyup", { key: " ", bubbles: true }));
    apple.element.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    apple.element.dispatchEvent(new KeyboardEvent("keyup", { key: "Enter", bubbles: true }));
    pointerClick(apple.element);
    await nextTick();
    expect(actions).toEqual([]);
    expect(selections).toEqual([]);
    expect(apple.attributes("aria-selected")).toBe("true");

    press(list, "ArrowDown");
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "pear"));
    press(list, " ");
    await nextTick();
    expect(actions).toEqual(["pear"]);
    expect(selections).toEqual([["apple", "pear"]]);
    expect(wrapper.get(optionQuery(wrapper, "pear")).attributes("aria-selected")).toBe("true");
    wrapper.unmount();
  });

  it("keeps an explicit isDisabled selection and blocks a new one", async () => {
    const actions: string[] = [];
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              ListBox,
              {
                "aria-label": "Fruit",
                onAction: (key: string) => {
                  actions.push(key);
                },
              },
              () => [
                h(ListBox.Item, { id: "apple", textValue: "Apple", isDisabled: true }, () => "Apple"),
                h(ListBox.Item, { id: "pear", textValue: "Pear" }, () => "Pear"),
              ],
            );
        },
      }),
      { attachTo: document.body },
    );
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    const apple = wrapper.get(optionQuery(wrapper, "apple")).element as HTMLElement;
    apple.dispatchEvent(new FocusEvent("focus", { bubbles: false }));
    await nextTick();
    expect(focusedId(wrapper)).toBe(listBoxItemDomId(listDomId(wrapper), "apple"));
    press(list, " ");
    press(list, "Enter");
    pointerClick(apple);
    await nextTick();
    expect(actions).toEqual([]);
    expect(wrapper.get(optionQuery(wrapper, "apple")).attributes("aria-selected")).toBe("false");
    expect(wrapper.get(optionQuery(wrapper, "pear")).attributes("aria-selected")).toBe("false");
    wrapper.unmount();

    const kept = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { "aria-label": "Fruit", selectedKeys: new Set(["apple"]) }, () => [
              h(ListBox.Item, { id: "apple", textValue: "Apple", isDisabled: true }, () => "Apple"),
              h(ListBox.Item, { id: "pear", textValue: "Pear" }, () => "Pear"),
            ]);
        },
      }),
    );
    expect(kept.get(optionQuery(kept, "apple")).attributes("aria-selected")).toBe("true");
    expect(kept.get(optionQuery(kept, "apple")).attributes("data-selected")).toBe("true");
    kept.unmount();
  });

  it("leaves disabled rows out of select-all", async () => {
    const keys = ref<"all" | Set<string>>("all");
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              ListBox,
              {
                "aria-label": "Fruit",
                selectionMode: "multiple",
                disabledKeys: ["papaya"],
                selectedKeys: keys.value,
                "onUpdate:selectedKeys": (value: "all" | Set<string>) => {
                  keys.value = value;
                },
              },
              () => [
                h(ListBox.Item, { id: "apple", textValue: "Apple", isDisabled: true }, () => "Apple"),
                h(ListBox.Item, { id: "pear", textValue: "Pear" }, () => "Pear"),
                h(ListBox.Item, { id: "plum", textValue: "Plum" }, () => "Plum"),
                h(ListBox.Item, { id: "papaya", textValue: "Papaya" }, () => "Papaya"),
              ],
            );
        },
      }),
      { attachTo: document.body },
    );
    expect(wrapper.get(optionQuery(wrapper, "apple")).attributes("aria-selected")).toBe("false");
    expect(wrapper.get(optionQuery(wrapper, "apple")).attributes("data-selected")).toBeUndefined();
    expect(wrapper.get(optionQuery(wrapper, "papaya")).attributes("aria-selected")).toBe("false");
    expect(wrapper.get(optionQuery(wrapper, "pear")).attributes("aria-selected")).toBe("true");
    expect(wrapper.get(optionQuery(wrapper, "plum")).attributes("data-selected")).toBe("true");

    pointerClick(wrapper.get(optionQuery(wrapper, "plum")).element);
    await nextTick();
    expect(keys.value).toEqual(new Set(["pear"]));
    expect(wrapper.get(optionQuery(wrapper, "apple")).attributes("aria-selected")).toBe("false");
    expect(wrapper.get(optionQuery(wrapper, "papaya")).attributes("aria-selected")).toBe("false");
    expect(wrapper.get(optionQuery(wrapper, "pear")).attributes("aria-selected")).toBe("true");
    expect(wrapper.get(optionQuery(wrapper, "plum")).attributes("aria-selected")).toBe("false");

    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.dispatchEvent(new KeyboardEvent("keydown", { key: "a", ctrlKey: true, bubbles: true }));
    await nextTick();
    expect(keys.value).toBe("all");
    expect(wrapper.get(optionQuery(wrapper, "apple")).attributes("aria-selected")).toBe("false");
    expect(wrapper.get(optionQuery(wrapper, "papaya")).attributes("aria-selected")).toBe("false");
    expect(wrapper.get(optionQuery(wrapper, "pear")).attributes("aria-selected")).toBe("true");
    expect(wrapper.get(optionQuery(wrapper, "plum")).attributes("aria-selected")).toBe("true");
    wrapper.unmount();
  });

  it("gives static items per-list react-aria ids that survive a parent re-render", async () => {
    const tick = ref(0);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () => {
            tick.value;
            return h("div", [
              h(ListBox, { "aria-label": "First" }, () => [
                h(ListBox.Item, { textValue: "One" }, () => "One"),
                h(ListBox.Item, { id: "kept", textValue: "Two" }, () => "Two"),
                h(ListBox.Item, { key: "vue-only", textValue: "Three" }, () => "Three"),
              ]),
              h(ListBox, { "aria-label": "Second" }, () => [
                h(ListBox.Item, { textValue: "Other" }, () => "Other"),
              ]),
            ]);
          };
        },
      }),
      { attachTo: document.body },
    );
    const lists = wrapper.findAll("[data-slot='list-box']");
    const first = optionIds(lists[0].element);
    const second = optionIds(lists[1].element);
    expect(first).toEqual(optionDomIds(lists[0].element, ["react-aria-1", "kept", "react-aria-2"]));
    expect(second).toEqual(optionDomIds(lists[1].element, ["react-aria-1"]));

    pointerClick(lists[0].element.querySelectorAll("[data-slot='list-box-item']")[0]);
    await nextTick();
    tick.value += 1;
    await nextTick();
    const again = wrapper.findAll("[data-slot='list-box']");
    expect(optionIds(again[0].element)).toEqual(optionDomIds(again[0].element, ["react-aria-1", "kept", "react-aria-2"]));
    expect(optionIds(again[1].element)).toEqual(optionDomIds(again[1].element, ["react-aria-1"]));
    expect(again[0].element.querySelector("[data-slot='list-box-item']")?.getAttribute("aria-selected")).toBe(
      "true",
    );
    wrapper.unmount();
  });

  it("stamps collection ids from the item key, then the item id, then react-aria-N", async () => {
    const tick = ref(0);
    const rows = [
      { key: "from-key", id: "from-id", name: "Alpha" },
      { id: "only-id", name: "Beta" },
      { key: 0, id: "not-zero", name: "ZeroKey" },
      { id: 0, name: "Zero" },
      { name: "Gamma" },
      { key: "ignored", id: "also-ignored", name: "Kept" },
    ];
    const wrapper = mount(
      defineComponent({
        setup() {
          return () => {
            tick.value;
            return h("div", [
              h(ListBox, { "aria-label": "Collection" }, () =>
                h(ListBox.Collection, { items: rows }, ({ item }: { item: (typeof rows)[number] }) =>
                  h(
                    ListBox.Item,
                    item.name === "Kept" ? { id: "kept", textValue: item.name } : { textValue: item.name },
                    () => item.name,
                  ),
                ),
              ),
              h(
                ListBox,
                {
                  "aria-label": "Items",
                  items: [
                    { key: "root-key", id: "root-id", name: "Root" },
                    { id: "root-only", name: "Only" },
                    { name: "Plain" },
                  ],
                },
                ({ item }: { item: { key?: string; id?: string; name: string } }) =>
                  h(ListBox.Item, { textValue: item.name }, () => item.name),
              ),
            ]);
          };
        },
      }),
      { attachTo: document.body },
    );
    const lists = wrapper.findAll("[data-slot='list-box']");
    expect(optionIds(lists[0].element)).toEqual(optionDomIds(lists[0].element, ["from-key", "only-id", "0", "0", "react-aria-1", "kept"]));
    expect(optionIds(lists[1].element)).toEqual(optionDomIds(lists[1].element, ["root-key", "root-only", "react-aria-1"]));

    tick.value += 1;
    await nextTick();
    const again = wrapper.findAll("[data-slot='list-box']");
    expect(optionIds(again[0].element)).toEqual(optionDomIds(again[0].element, ["from-key", "only-id", "0", "0", "react-aria-1", "kept"]));
    expect(optionIds(again[1].element)).toEqual(optionDomIds(again[1].element, ["root-key", "root-only", "react-aria-1"]));
    wrapper.unmount();
  });

  it("builds option ids from the list id and strips whitespace in the key", () => {
    const hosted = mount(
      defineComponent({
        setup() {
          provide(listBoxHostContextKey, {
            selectionMode: computed(() => "single" as const),
            selectedKeys: computed(() => new Set<Key>()),
            disabledKeys: computed(() => new Set<Key>()),
            setSelectedKeys: () => {},
            onItemChosen: () => {},
            rememberItem: () => {},
            listId: "host-list",
          });
          return () =>
            h(ListBox, { id: "ignored", "aria-label": "Hosted" }, () => [
              h(ListBox.Item, { id: "new york" }, () => "New York"),
              h(ListBox.Item, { id: 12 }, () => "Twelve"),
            ]);
        },
      }),
    );
    expect(hosted.get("[data-slot='list-box']").attributes("id")).toBe("host-list");
    expect(hosted.get(optionQuery(hosted, "new york")).attributes("id")).toBe("host-list-option-newyork");
    expect(hosted.get(optionQuery(hosted, "12")).attributes("id")).toBe("host-list-option-12");
    hosted.unmount();

    const explicit = mount(
      defineComponent({
        setup() {
          return () =>
            h(ListBox, { id: "fruits", "aria-label": "Fruit" }, () => [
              h(ListBox.Item, { id: "pear" }, () => "Pear"),
            ]);
        },
      }),
    );
    expect(explicit.get("[data-slot='list-box']").attributes("id")).toBe("fruits");
    expect(explicit.get("[data-slot='list-box-item']").attributes("id")).toBe("fruits-option-pear");
    explicit.unmount();

    const generated = mount(
      defineComponent({
        setup() {
          return () =>
            h("div", [
              h(ListBox, { "aria-label": "One" }, () => [
                h(ListBox.Item, { id: "pear" }, () => "Pear"),
              ]),
              h(ListBox, { "aria-label": "Two" }, () => [
                h(ListBox.Item, { id: "pear" }, () => "Pear"),
              ]),
            ]);
        },
      }),
    );
    const lists = generated.findAll("[data-slot='list-box']");
    const firstId = lists[0].attributes("id");
    const secondId = lists[1].attributes("id");
    expect(firstId).toBeTruthy();
    expect(secondId).toBeTruthy();
    expect(firstId).not.toBe(secondId);
    expect(lists[0].find("[role='option']").attributes("id")).toBe(`${firstId}-option-pear`);
    expect(lists[1].find("[role='option']").attributes("id")).toBe(`${secondId}-option-pear`);
    generated.unmount();
  });

  type RememberedItem = { key: Key; textValue: string; value?: unknown };

  function rememberHost() {
    const remembered = new Map<Key, RememberedItem>();
    const host = {
      selectionMode: computed(() => "single" as const),
      selectedKeys: computed(() => new Set<Key>()),
      disabledKeys: computed(() => new Set<Key>()),
      setSelectedKeys: () => {},
      onItemChosen: () => {},
      rememberItem: (item: RememberedItem) => {
        remembered.set(item.key, item);
      },
      listId: "host-list",
    };
    return { host, remembered };
  }

  it("lifts an item value prop onto the collection record without a DOM attribute", () => {
    const { host, remembered } = rememberHost();
    const pear = { name: "Pear", kind: "fruit" };
    const wrapper = mount(
      defineComponent({
        setup() {
          provide(listBoxHostContextKey, host);
          return () =>
            h(ListBox, { "aria-label": "Fruit" }, () =>
              h(ListBox.Item, { id: "pear", value: pear }, () => "Pear"),
            );
        },
      }),
    );
    expect(remembered.get("pear")?.value).toBe(pear);
    expect(remembered.get("pear")?.textValue).toBe("Pear");
    const option = wrapper.get("[data-slot='list-box-item']");
    expect(option.attributes("value")).toBeUndefined();
    wrapper.unmount();
  });

  it("stamps the source item as value on dynamic Collection rows with and without an id", () => {
    const { host, remembered } = rememberHost();
    const rows = [
      { key: "from-key", name: "From key" },
      { id: "explicit-id", name: "Explicit id" },
      { name: "No id" },
    ];
    const wrapper = mount(
      defineComponent({
        setup() {
          provide(listBoxHostContextKey, host);
          return () =>
            h(ListBox, { "aria-label": "Fruit" }, () =>
              h(
                ListBox.Collection,
                { items: rows },
                ({ item }: { item: (typeof rows)[number] }) =>
                  h(
                    ListBox.Item,
                    {
                      ...("id" in item ? { id: item.id } : {}),
                      textValue: item.name,
                    },
                    () => item.name,
                  ),
              ),
            );
        },
      }),
    );
    expect(remembered.get("from-key")?.value).toBe(rows[0]);
    expect(remembered.get("explicit-id")?.value).toBe(rows[1]);
    expect(remembered.get("react-aria-1")?.value).toBe(rows[2]);
    for (const option of wrapper.findAll("[data-slot='list-box-item']")) {
      expect(option.attributes("value")).toBeUndefined();
    }
    wrapper.unmount();
  });

  it("stamps the source item as value on root items rows with and without an id", () => {
    const { host, remembered } = rememberHost();
    const rows = [
      { key: "root-key", name: "Root key" },
      { id: "root-id", name: "Root id" },
      { name: "Root plain" },
    ];
    const wrapper = mount(
      defineComponent({
        setup() {
          provide(listBoxHostContextKey, host);
          return () =>
            h(
              ListBox,
              { "aria-label": "Fruit", items: rows },
              ({ item }: { item: (typeof rows)[number] }) =>
                h(
                  ListBox.Item,
                  {
                    ...("id" in item ? { id: item.id } : {}),
                    textValue: item.name,
                  },
                  () => item.name,
                ),
            );
        },
      }),
    );
    expect(remembered.get("root-key")?.value).toBe(rows[0]);
    expect(remembered.get("root-id")?.value).toBe(rows[1]);
    expect(remembered.get("react-aria-1")?.value).toBe(rows[2]);
    wrapper.unmount();
  });
});

function pointerDown() {
  return new PointerEvent("pointerdown", {
    bubbles: true,
    button: 0,
    pointerId: 1,
    pointerType: "mouse",
    clientX: 8,
    clientY: 8,
  });
}

function pointerUp() {
  return new PointerEvent("pointerup", {
    bubbles: true,
    button: 0,
    pointerId: 1,
    pointerType: "mouse",
    clientX: 8,
    clientY: 8,
  });
}

function boundsList(extra: Record<string, unknown> = {}) {
  return defineComponent({
    setup() {
      return () =>
        h("div", [
          h("button", { id: "before", type: "button" }, () => "Before"),
          h(ListBox, { "aria-label": "Fruit", disabledKeys: ["papaya"], ...extra }, () => [
            h(ListBox.Item, { id: "apple", textValue: "Apple", isDisabled: true }, () => "Apple"),
            h(ListBox.Item, { id: "pear", textValue: "Pear" }, () => "Pear"),
            h(ListBox.Item, { id: "plum", textValue: "Plum" }, () => "Plum"),
            h(ListBox.Item, { id: "papaya", textValue: "Papaya" }, () => "Papaya"),
            h(ListBox.Item, { id: "quince", textValue: "Quince", isDisabled: true }, () => "Quince"),
          ]),
          h("button", { id: "after", type: "button" }, () => "After"),
        ]);
    },
  });
}

function fruitList(extra: Record<string, unknown> = {}) {
  return defineComponent({
    setup() {
      return () =>
        h(ListBox, { "aria-label": "Fruit", ...extra }, () => [
          h(ListBox.Item, { id: "apple", textValue: "Apple" }, () => "Apple"),
          h(ListBox.Item, { id: "apricot", textValue: "Apricot" }, () => "Apricot"),
          h(ListBox.Item, { id: "banana", textValue: "Banana" }, () => "Banana"),
          h(ListBox.Item, { id: "cafe", textValue: "Café" }, () => "Café"),
          h(ListBox.Item, { id: "latte", textValue: "Cafe Latte" }, () => "Cafe Latte"),
        ]);
    },
  });
}

function press(list: HTMLElement, key: string) {
  list.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
}

function pressActive(key: string) {
  const target = document.activeElement;
  if (!(target instanceof HTMLElement)) throw new Error("expected an active element");
  const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true });
  target.dispatchEvent(event);
  if (key === " " || key === "Enter") {
    target.dispatchEvent(new KeyboardEvent("keyup", { key, bubbles: true, cancelable: true }));
  }
  return event;
}

function holeSearchList() {
  return defineComponent({
    setup() {
      return () =>
        h(ListBox, { "aria-label": "Words" }, () => [
          h(ListBox.Item, { id: "other" }, () => "Other"),
          h(ListBox.Item, { id: "null-hole" }, () => [null, "Apple"]),
          h(ListBox.Item, { id: "false-hole" }, () => [false, "Apple"]),
          h(ListBox.Item, { id: "true-hole" }, () => [true, "Apple"]),
          h(ListBox.Item, { id: "null-label", "aria-label": "Yak" }, () => [null, "Apple"]),
          h(ListBox.Item, { id: "false-label", "aria-label": "Pear" }, () => [false, "Apple"]),
          h(ListBox.Item, { id: "true-label", "aria-label": "Quince" }, () => [true, "Apple"]),
          h(ListBox.Item, { id: "number" }, () => 123),
          h(ListBox.Item, { id: "number-label", "aria-label": "Umbrella" }, () => 123),
          h(ListBox.Item, { id: "lone" }, () => "Apple"),
          h(ListBox.Item, { id: "text" }, () => [createTextVNode("Berry")]),
          h(ListBox.Item, { id: "comment" }, () => [
            createCommentVNode("note"),
            createTextVNode("Zebra"),
          ]),
          h(ListBox.Item, { id: "digits" }, () => [createTextVNode("123")]),
        ]);
    },
  });
}

function singleStringSearchList() {
  return defineComponent({
    setup() {
      return () =>
        h(ListBox, { "aria-label": "Words" }, () => [
          h(ListBox.Item, { id: "other" }, () => "Other"),
          h(ListBox.Item, { id: "apple" }, () => "Apple"),
          h(ListBox.Item, { id: "berry" }, () => [createTextVNode("Berry")]),
          h(ListBox.Item, { id: "comment" }, () => [
            createCommentVNode("note"),
            createTextVNode("Zebra"),
          ]),
          h(ListBox.Item, { id: "fragment" }, () => h(Fragment, [createTextVNode("Yak")])),
          h(ListBox.Item, { id: "multi" }, () => [createTextVNode("Man"), createTextVNode("go")]),
          h(
            ListBox.Item,
            { id: "pear", "aria-label": "Pear" },
            () => [createCommentVNode("note"), createTextVNode("hidden")],
          ),
          h(ListBox.Item, { id: "quince", "aria-label": "Quince" }, () =>
            h(Fragment, [createTextVNode("hidden")]),
          ),
          h(ListBox.Item, { id: "umbrella", "aria-label": "Umbrella" }, () => [
            createTextVNode("hid"),
            createTextVNode("den"),
          ]),
        ]);
    },
  });
}

function searchTextList() {
  return defineComponent({
    setup() {
      return () =>
        h(ListBox, { "aria-label": "Words" }, () => [
          h(ListBox.Item, { id: "apple" }, () => "Apple"),
          h(ListBox.Item, { id: "nested" }, () => h("span", "Zebra")),
          h(ListBox.Item, { id: "labeled", "aria-label": "Yak" }, () => h("em", "hidden")),
          h(ListBox.Item, { id: "blank", textValue: "" }, () => "Pear"),
          h(ListBox.Item, { id: "named", textValue: "Mango" }, () => "Zucchini"),
          h(ListBox.Item, { id: "vnode" }, () => [createTextVNode("Apricot")]),
        ]);
    },
  });
}

function placeList(seen?: string[]) {
  return defineComponent({
    setup() {
      return () =>
          h(
          "div",
          {
            onKeydown: (event: KeyboardEvent) => {
              seen?.push(event.key);
            },
          },
          [
            h(ListBox, { "aria-label": "Places" }, () => [
              h(ListBox.Item, { id: "newyork", textValue: "NewYork" }, () => "NewYork"),
              h(ListBox.Item, { id: "york", textValue: "York" }, () => "York"),
            ]),
          ],
        );
    },
  });
}

function focusedText(wrapper: { findAll: (selector: string) => { text: () => string; attributes: (name: string) => string | undefined }[] }) {
  return wrapper
    .findAll("[data-slot='list-box-item']")
    .find((item) => item.attributes("data-focused") === "true")
    ?.text();
}

function focusedId(wrapper: { findAll: (selector: string) => { attributes: (name: string) => string | undefined }[] }) {
  return wrapper
    .findAll("[data-slot='list-box-item']")
    .find((item) => item.attributes("data-focused") === "true")
    ?.attributes("id");
}
