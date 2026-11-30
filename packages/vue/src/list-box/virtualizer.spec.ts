import { mount } from "@vue/test-utils";
import {
  computed,
  createCommentVNode,
  createTextVNode,
  defineComponent,
  h,
  nextTick,
  provide,
  ref,
} from "vue";
import { describe, expect, it, vi } from "vitest";
import { Header } from "../header";
import { listBoxHostContextKey, listFilterContextKey } from "../selection/host";
import type { Key } from "../selection/keys";
import { ListLayout, Virtualizer } from "../table";
import { ListBox } from "./index";
import { listBoxItemDomId } from "./item-id";

const users = Array.from({ length: 200 }, (_, index) => ({
  id: index + 1,
  name: `User ${index + 1}`,
  email: `user${index + 1}@acme.com`,
}));

function collectionList() {
  return defineComponent({
    setup() {
      return () =>
        h(
          Virtualizer,
          { layout: ListLayout, layoutOptions: { rowHeight: 50 } },
          () =>
            h(
              ListBox,
              {
                "aria-label": "Users",
                style: { height: "200px", overflow: "auto" },
              },
              () =>
                h(ListBox.Collection, { items: users }, {
                  default: ({ item }: { item: (typeof users)[number] }) =>
                    h(ListBox.Item, { id: item.id, textValue: item.name }, () => item.name),
                }),
            ),
        );
    },
  });
}

function itemNames(wrapper: { findAll: (selector: string) => { text: () => string }[] }) {
  return wrapper.findAll("[data-slot='list-box-item']").map((item) => item.text());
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

function headerNames(wrapper: { findAll: (selector: string) => { text: () => string }[] }) {
  return wrapper.findAll("[data-slot='header']").map((header) => header.text());
}

function groupedList(prefixes: string[]) {
  const group = (prefix: string) =>
    Array.from({ length: 10 }, (_, index) => ({ id: `${prefix}${index}`, name: `${prefix}${index}` }));
  return defineComponent({
    setup() {
      return () =>
        h(
          Virtualizer,
          { layout: ListLayout, layoutOptions: { rowHeight: 50, headingHeight: 30 } },
          () =>
            h(
              ListBox,
              { "aria-label": "Grouped", style: { height: "200px", overflow: "auto" } },
              () =>
                prefixes.map((prefix) =>
                  h(ListBox.Section, () => [
                    h(Header, () => prefix),
                    h(ListBox.Collection, { items: group(prefix) }, {
                      default: ({ item }: { item: { id: string; name: string } }) =>
                        h(ListBox.Item, { id: item.id, textValue: item.name }, () => item.name),
                    }),
                  ]),
                ),
            ),
        );
    },
  });
}

function groupedListWithSectionLoader(prefixes: string[]) {
  const group = (prefix: string) =>
    Array.from({ length: 10 }, (_, index) => ({ id: `${prefix}${index}`, name: `${prefix}${index}` }));
  return defineComponent({
    setup() {
      return () =>
        h(
          Virtualizer,
          { layout: ListLayout, layoutOptions: { rowHeight: 50, headingHeight: 30 } },
          () =>
            h(
              ListBox,
              { "aria-label": "Grouped", style: { height: "200px", overflow: "auto" } },
              () =>
                prefixes.map((prefix) =>
                  h(ListBox.Section, () => [
                    h(Header, () => prefix),
                    h(ListBox.Collection, { items: group(prefix) }, {
                      default: ({ item }: { item: { id: string; name: string } }) =>
                        h(ListBox.Item, { id: item.id, textValue: item.name }, () => item.name),
                    }),
                    ...(prefix === "A" ? [h(ListBox.LoadMoreItem, { isLoading: true })] : []),
                  ]),
                ),
            ),
        );
    },
  });
}

describe("ListLayout virtualization", () => {
  it("mounts only a window of Collection items", async () => {
    const wrapper = mount(collectionList());
    await nextTick();
    const items = wrapper.findAll("[data-slot='list-box-item']");
    const names = itemNames(wrapper);
    expect(items.length).toBeGreaterThan(0);
    expect(items.length).toBeLessThan(80);
    expect(names).toContain("User 1");
    expect(names).not.toContain("User 200");
    const item = items[0].element as HTMLElement;
    const slot = item.parentElement as HTMLElement;
    // Layout rect lives on the VirtualizerItem wrapper. The option keeps its CSS box.
    expect(item.style.height).toBe("");
    expect(item.style.position).toBe("");
    expect(item.hasAttribute("data-layout-y")).toBe(false);
    expect(slot.getAttribute("role")).toBe("presentation");
    expect(slot.style.position).toBe("absolute");
    expect(slot.style.height).toBe("50px");
    expect(slot.style.overflow).toBe("visible");
    expect(slot.style.contain).toBe("size layout style");
    expect(slot.dataset.layoutY).toBe("0");
    expect(slot.dataset.layoutHeight).toBe("50");
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    expect(list.style.padding).toBe("0px");
    expect(list.style.overflowX).toBe("hidden");
    expect(list.style.overflowY).toBe("auto");
    const content = list.firstElementChild as HTMLElement;
    expect(content.getAttribute("role")).toBe("presentation");
    expect(content.style.position).toBe("relative");
    expect(content.style.height).toBe("10000px");
    wrapper.unmount();
  });

  it("windows the ListBox items prop the same way", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Virtualizer,
              { layout: ListLayout, layoutOptions: { rowHeight: 40 } },
              () =>
                h(
                  ListBox,
                  { "aria-label": "Items", items: users, style: { height: "160px", overflow: "auto" } },
                  {
                    default: ({ item }: { item: (typeof users)[number] }) =>
                      h(ListBox.Item, { id: item.id, textValue: item.name }, () => item.name),
                  },
                ),
            );
        },
      }),
    );
    await nextTick();
    const names = itemNames(wrapper);
    expect(wrapper.findAll("[data-slot='list-box-item']").length).toBeLessThan(80);
    expect(names).toContain("User 1");
    expect(names).not.toContain("User 200");
    wrapper.unmount();
  });

  it("reveals later collection rows after the list scrolls", async () => {
    const wrapper = mount(collectionList(), { attachTo: document.body });
    await nextTick();
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.scrollTop = 50 * 190;
    list.dispatchEvent(new Event("scroll"));
    await nextTick();
    const names = itemNames(wrapper);
    expect(names).toContain("User 200");
    expect(names).not.toContain("User 1");
    wrapper.unmount();
  });

  it("scrolls the window when ArrowDown is pressed on the last mounted row", async () => {
    const wrapper = mount(collectionList(), { attachTo: document.body });
    await nextTick();
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.focus();
    for (let i = 0; i < 40; i += 1) {
      list.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
      await nextTick();
    }
    expect(itemNames(wrapper)).not.toContain("User 1");
    wrapper.unmount();
  });

  it("sends an unfocused arrow to the first or last catalog row", async () => {
    const down = mount(collectionList(), { attachTo: document.body });
    await nextTick();
    const downList = down.get("[data-slot='list-box']").element as HTMLElement;
    expect(focusedRow(down)).toBeUndefined();
    downList.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
    await nextTick();
    expect(focusedRow(down)?.text()).toBe("User 1");
    down.unmount();

    const up = mount(collectionList(), { attachTo: document.body });
    await nextTick();
    const upList = up.get("[data-slot='list-box']").element as HTMLElement;
    expect(itemNames(up)).not.toContain("User 200");
    upList.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true }));
    await nextTick();
    expect(focusedRow(up)?.text()).toBe("User 200");
    up.unmount();
  });

  it("numbers a keyless Section, Header, Items, and LoadMoreItem with official shared nodeId order", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Virtualizer,
              { layout: ListLayout, layoutOptions: { rowHeight: 50, headingHeight: 48, loaderHeight: 50 } },
              () =>
                h(
                  ListBox,
                  { "aria-label": "Fruit", style: { height: "400px", overflow: "auto" } },
                  () => [
                    h(ListBox.Section, () => [
                      h(Header, () => "Citrus"),
                      h(ListBox.Item, { textValue: "Orange" }, () => "Orange"),
                      h(ListBox.Item, { textValue: "Lemon" }, () => "Lemon"),
                    ]),
                    h(ListBox.LoadMoreItem, { isLoading: true }, () => "Loading"),
                  ],
                ),
            );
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
    expect(
      wrapper.findAllComponents({ name: "HeroListBoxSection" }).map((c) => componentVNodeKey(c)),
    ).toContain("react-aria-4");
    expect(
      wrapper.findAllComponents({ name: "HeroListBoxLoadMoreItem" }).map((c) => componentVNodeKey(c)),
    ).toContain("react-aria-5");
    // Official strips the generated collection key from the Section DOM id.
    expect(wrapper.get(".list-box-section").attributes("id")).toBeUndefined();
    wrapper.unmount();
  });

  it("numbers a keyless item before its wrapping section like the official CollectionBuilder", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Virtualizer,
              { layout: ListLayout, layoutOptions: { rowHeight: 50 } },
              () =>
                h(
                  ListBox,
                  { "aria-label": "One", style: { height: "200px", overflow: "auto" } },
                  () =>
                    h(ListBox.Section, () => [
                      h(
                        ListBox.Collection,
                        { items: [{ name: "Only" }] },
                        {
                          default: ({ item }: { item: { name: string } }) =>
                            h(ListBox.Item, { textValue: item.name }, () => item.name),
                        },
                      ),
                    ]),
                ),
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
    expect(
      wrapper.findAllComponents({ name: "HeroListBoxSection" }).map((c) => componentVNodeKey(c)),
    ).toContain("react-aria-2");
    wrapper.unmount();
  });

  it("gives unique official ids to keyless Collection items after a Header and before the section and loader", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Virtualizer,
              { layout: ListLayout, layoutOptions: { rowHeight: 50, headingHeight: 48, loaderHeight: 50 } },
              () =>
                h(
                  ListBox,
                  { "aria-label": "Fruit", style: { height: "400px", overflow: "auto" } },
                  () => [
                    h(ListBox.Section, () => [
                      h(Header, () => "Citrus"),
                      h(
                        ListBox.Collection,
                        { items: [{ name: "Orange" }, { name: "Lemon" }] },
                        {
                          default: ({ item }: { item: { name: string } }) =>
                            h(ListBox.Item, { textValue: item.name }, () => item.name),
                        },
                      ),
                    ]),
                    h(ListBox.LoadMoreItem, { isLoading: true }, () => "Loading"),
                  ],
                ),
            );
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
    expect(
      wrapper.findAllComponents({ name: "HeroListBoxSection" }).map((c) => componentVNodeKey(c)),
    ).toContain("react-aria-4");
    expect(
      wrapper.findAllComponents({ name: "HeroListBoxLoadMoreItem" }).map((c) => componentVNodeKey(c)),
    ).toContain("react-aria-5");
    expect(wrapper.get(".list-box-section").attributes("id")).toBeUndefined();
    wrapper.unmount();
  });

  it("sizes section headers and load-more rows from ListLayout options", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Virtualizer,
              {
                layout: ListLayout,
                layoutOptions: { rowHeight: 40, headingHeight: 28, loaderHeight: 36 },
              },
              () =>
                h(ListBox, { "aria-label": "Users", style: { height: "200px", overflow: "auto" } }, () => [
                  h(ListBox.Section, () => [h(Header, () => "People"), h(ListBox.Item, { id: "a" }, () => "Ada")]),
                  h(ListBox.LoadMoreItem, { isLoading: true }),
                ]),
            );
        },
      }),
    );
    await nextTick();
    const header = wrapper.get("[data-slot='header']").element as HTMLElement;
    const loader = wrapper.get("[data-slot='list-box-load-more']").element as HTMLElement;
    expect(header.style.height).toBe("");
    expect((header.parentElement as HTMLElement).style.height).toBe("28px");
    expect(loader.style.height).toBe("");
    expect((loader.parentElement as HTMLElement).style.height).toBe("36px");
    wrapper.unmount();
  });

  it("gives a section header the ListLayout default of 48 when rowHeight differs", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Virtualizer,
              { layout: ListLayout, layoutOptions: { rowHeight: 50 } },
              () =>
                h(ListBox, { "aria-label": "Users", style: { height: "200px", overflow: "auto" } }, () =>
                  h(ListBox.Section, () => [h(Header, () => "People"), h(ListBox.Item, { id: "a" }, () => "Ada")]),
                ),
            );
        },
      }),
    );
    await nextTick();
    const header = wrapper.get("[data-slot='header']").element as HTMLElement;
    expect(header.style.height).toBe("");
    expect((header.parentElement as HTMLElement).style.height).toBe("48px");
    const content = wrapper.get("[data-slot='list-box']").element.firstElementChild as HTMLElement;
    expect(content.style.height).toBe("98px");
    wrapper.unmount();
  });

  it("interleaves section headers into the virtual stride", async () => {
    const group = (title: string, prefix: string) =>
      Array.from({ length: 10 }, (_, index) => ({ id: `${prefix}${index}`, name: `${prefix}${index}` }));
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Virtualizer,
              {
                layout: ListLayout,
                layoutOptions: { rowHeight: 50, headingHeight: 30, dropIndicatorThickness: 20 },
              },
              () =>
                h(ListBox, { "aria-label": "Grouped", style: { height: "200px", overflow: "auto" } }, () => [
                  h(ListBox.Section, () => [
                    h(Header, () => "A"),
                    h(ListBox.Collection, { items: group("A", "A") }, {
                      default: ({ item }: { item: { id: string; name: string } }) =>
                        h(ListBox.Item, { id: item.id, textValue: item.name }, () => item.name),
                    }),
                  ]),
                  h(ListBox.Section, () => [
                    h(Header, () => "B"),
                    h(ListBox.Collection, { items: group("B", "B") }, {
                      default: ({ item }: { item: { id: string; name: string } }) =>
                        h(ListBox.Item, { id: item.id, textValue: item.name }, () => item.name),
                    }),
                  ]),
                ]),
            );
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    const content = list.firstElementChild as HTMLElement;
    // 2 headers * 30 + 20 rows * 50. dropIndicatorThickness does not change the height.
    expect(content.style.height).toBe("1060px");
    expect(itemNames(wrapper)).toContain("A0");
    const rowA = wrapper
      .findAll("[data-slot='list-box-item']")
      .find((item) => item.text() === "A0");
    // Header A is 30px, so the first row slot does not start at 0.
    expect((rowA?.element.parentElement as HTMLElement).style.top).toBe("30px");

    list.scrollTop = 400;
    list.dispatchEvent(new Event("scroll"));
    await nextTick();
    expect(itemNames(wrapper)).toContain("B0");
    expect(itemNames(wrapper)).not.toContain("A0");
    // Header A is above the window, but section A still overlaps it.
    expect(headerNames(wrapper)).toEqual(["A", "B"]);
    const headerA = wrapper.findAll("[data-slot='header']").find((header) => header.text() === "A");
    expect((headerA?.element.parentElement as HTMLElement).dataset.layoutY).toBe("0");
    const sectionB = wrapper
      .findAll("[role='group']")
      .find((section) => section.text().includes("B0"));
    const sectionSlot = sectionB?.element.parentElement as HTMLElement;
    expect(sectionSlot.getAttribute("role")).toBe("presentation");
    expect(sectionSlot.style.position).toBe("absolute");
    expect(sectionSlot.style.top).toBe("530px");
    expect(sectionSlot.style.overflow).toBe("visible");
    const rowB = wrapper
      .findAll("[data-slot='list-box-item']")
      .find((item) => item.text() === "B0");
    expect((rowB?.element.parentElement as HTMLElement).style.top).toBe("30px");
    wrapper.unmount();
  });

  it("drops a section header only after the whole section leaves the window", async () => {
    const wrapper = mount(groupedList(["A", "B", "C"]), { attachTo: document.body });
    await nextTick();
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;

    list.scrollTop = 400;
    list.dispatchEvent(new Event("scroll"));
    await nextTick();
    // A is above the overscan, B still overlaps, C is still below it.
    expect(headerNames(wrapper)).toEqual(["A", "B"]);
    expect(itemNames(wrapper)).not.toContain("A0");
    expect(itemNames(wrapper)).toContain("B0");
    expect(itemNames(wrapper)).not.toContain("C0");

    list.scrollTop = 800;
    list.dispatchEvent(new Event("scroll"));
    await nextTick();
    expect(headerNames(wrapper)).not.toContain("A");
    expect(headerNames(wrapper)).toContain("B");
    expect(itemNames(wrapper)).not.toContain("A0");
    expect(itemNames(wrapper)).not.toContain("A9");
    wrapper.unmount();
  });

  it("unmounts a section loader after its section leaves the window", async () => {
    const wrapper = mount(groupedListWithSectionLoader(["A", "B", "C"]), { attachTo: document.body });
    await nextTick();
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    expect(headerNames(wrapper)).toContain("A");
    expect(document.querySelectorAll("[data-slot='list-box-load-more']").length).toBe(1);

    // Section A (header + 10 rows + loader) ends above the overscanned window.
    list.scrollTop = 900;
    list.dispatchEvent(new Event("scroll"));
    await nextTick();

    expect(headerNames(wrapper)).not.toContain("A");
    expect(headerNames(wrapper)).toContain("B");
    expect(itemNames(wrapper)).not.toContain("A0");
    expect(document.querySelectorAll("[data-slot='list-box-load-more']").length).toBe(0);
    wrapper.unmount();
  });

  it("keeps a section loader while a row in that section is persisted", async () => {
    const wrapper = mount(groupedListWithSectionLoader(["A", "B"]), { attachTo: document.body });
    await nextTick();
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    const first = wrapper
      .findAll("[data-slot='list-box-item']")
      .find((item) => item.text() === "A0");
    (first?.element as HTMLElement).focus();
    await nextTick();

    list.scrollTop = 900;
    list.dispatchEvent(new Event("scroll"));
    await nextTick();

    expect(headerNames(wrapper)).toContain("A");
    expect(itemNames(wrapper)).toContain("A0");
    expect(document.querySelectorAll("[data-slot='list-box-load-more']").length).toBe(1);
    wrapper.unmount();
  });

  it("keeps the header of a persisted section that has left the window", async () => {
    const wrapper = mount(groupedList(["A", "B"]), { attachTo: document.body });
    await nextTick();
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    const first = wrapper
      .findAll("[data-slot='list-box-item']")
      .find((item) => item.text() === "A0");
    (first?.element as HTMLElement).focus();
    await nextTick();

    list.scrollTop = 800;
    list.dispatchEvent(new Event("scroll"));
    await nextTick();

    expect(headerNames(wrapper)).toContain("A");
    expect(headerNames(wrapper)).toContain("B");
    const kept = wrapper
      .findAll("[data-slot='list-box-item']")
      .find((item) => item.text() === "A0");
    expect(kept?.attributes("data-focused")).toBe("true");
    expect(document.activeElement).toBe(kept?.element);
    expect((kept?.element.parentElement as HTMLElement).dataset.layoutY).toBe("30");
    const headerA = wrapper.findAll("[data-slot='header']").find((header) => header.text() === "A");
    expect((headerA?.element.parentElement as HTMLElement).dataset.layoutY).toBe("0");
    wrapper.unmount();
  });

  it("skips virtual rows disabled only with isDisabled", async () => {
    const rows = [
      { id: "first", name: "First", disabled: true },
      { id: "alpha", name: "Alpha" },
      { id: "beta", name: "Beta", disabled: true },
      { id: "gamma", name: "Gamma" },
      ...Array.from({ length: 36 }, (_, index) => ({ id: `n${index}`, name: `Name ${index}` })),
      { id: "omega", name: "Omega" },
      { id: "zebra", name: "Zebra", disabled: true },
    ];
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Virtualizer,
              { layout: ListLayout, layoutOptions: { rowHeight: 50 } },
              () =>
                h(
                  ListBox,
                  {
                    "aria-label": "Rows",
                    style: { height: "200px", overflow: "auto" },
                  },
                  () =>
                    h(ListBox.Collection, { items: rows }, {
                      default: ({ item }: { item: (typeof rows)[number] }) =>
                        h(
                          ListBox.Item,
                          { id: item.id, textValue: item.name, isDisabled: Boolean(item.disabled) },
                          () => item.name,
                        ),
                    }),
                ),
            );
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.focus();
    await nextTick();
    expect(focusedRow(wrapper)?.attributes("id")).toBe(listBoxItemDomId(listDomId(wrapper), "alpha"));

    list.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
    await nextTick();
    expect(focusedRow(wrapper)?.attributes("id")).toBe(listBoxItemDomId(listDomId(wrapper), "gamma"));

    list.dispatchEvent(new KeyboardEvent("keydown", { key: "End", bubbles: true }));
    await nextTick();
    await nextTick();
    expect(focusedRow(wrapper)?.attributes("id")).toBe(listBoxItemDomId(listDomId(wrapper), "omega"));
    expect(wrapper.get(optionQuery(wrapper, "zebra")).attributes("aria-disabled")).toBe("true");

    list.dispatchEvent(new KeyboardEvent("keydown", { key: "Home", bubbles: true }));
    await nextTick();
    await nextTick();
    expect(focusedRow(wrapper)?.attributes("id")).toBe(listBoxItemDomId(listDomId(wrapper), "alpha"));

    list.dispatchEvent(new KeyboardEvent("keydown", { key: "z", bubbles: true }));
    await nextTick();
    await nextTick();
    expect(focusedRow(wrapper)?.attributes("id")).toBe(listBoxItemDomId(listDomId(wrapper), "alpha"));
    wrapper.unmount();
  });

  it("steps a virtual list from a focused row that is no longer enabled", async () => {
    const blocked = ref<string[]>([]);
    const rows = [
      { id: "apple", name: "Apple" },
      { id: "berry", name: "Berry" },
      { id: "banana", name: "Banana" },
      { id: "pear", name: "Pear" },
      { id: "plum", name: "Plum" },
      { id: "quince", name: "Quince" },
      ...Array.from({ length: 30 }, (_, index) => ({ id: `n${index}`, name: `Name ${index}` })),
    ];
    const mountList = () =>
      mount(
        defineComponent({
          setup() {
            return () =>
              h(
                Virtualizer,
                { layout: ListLayout, layoutOptions: { rowHeight: 50 } },
                () =>
                  h(
                    ListBox,
                    {
                      "aria-label": "Rows",
                      disabledKeys: blocked.value,
                      style: { height: "200px", overflow: "auto" },
                    },
                    () =>
                      h(ListBox.Collection, { items: rows }, {
                        default: ({ item }: { item: (typeof rows)[number] }) =>
                          h(ListBox.Item, { id: item.id, textValue: item.name }, () => item.name),
                      }),
                  ),
              );
          },
        }),
        { attachTo: document.body },
      );

    const down = mountList();
    await nextTick();
    const downList = down.get("[data-slot='list-box']").element as HTMLElement;
    downList.focus();
    await nextTick();
    for (let step = 0; step < 3; step += 1) {
      downList.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
      await nextTick();
    }
    expect(focusedRow(down)?.attributes("id")).toBe(listBoxItemDomId(listDomId(down), "pear"));
    blocked.value = ["banana", "pear", "plum"];
    await nextTick();
    downList.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
    await nextTick();
    await nextTick();
    expect(focusedRow(down)?.attributes("id")).toBe(listBoxItemDomId(listDomId(down), "quince"));
    down.unmount();

    blocked.value = [];
    const up = mountList();
    await nextTick();
    const upList = up.get("[data-slot='list-box']").element as HTMLElement;
    upList.focus();
    await nextTick();
    for (let step = 0; step < 3; step += 1) {
      upList.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
      await nextTick();
    }
    expect(focusedRow(up)?.attributes("id")).toBe(listBoxItemDomId(listDomId(up), "pear"));
    blocked.value = ["banana", "pear", "plum"];
    await nextTick();
    upList.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true }));
    await nextTick();
    await nextTick();
    expect(focusedRow(up)?.attributes("id")).toBe(listBoxItemDomId(listDomId(up), "berry"));
    up.unmount();
  });

  it("does not produce Invalid prop warnings for non-object ListBoxItem value props", async () => {
    const { spyOn } = vi;
    const originalWarn = console.warn;
    const warnings: string[] = [];

    console.warn = ((...args: unknown[]) => {
      warnings.push(String(args[0]));
      if (originalWarn) originalWarn.apply(console, args);
    }) as typeof console.warn;

    try {
      // Test with string values
      const stringRows = ["apple", "banana", "cherry"];
      const stringWrapper = mount(
        defineComponent({
          setup() {
            return () =>
              h(
                ListBox,
                {
                  "aria-label": "String Values",
                  items: stringRows,
                  style: { height: "100px", overflow: "auto" },
                },
                {
                  default: ({ item }: { item: string }) =>
                    h(ListBox.Item, { textValue: item }, () => item),
                },
              );
          },
        }),
        { attachTo: document.body },
      );
      await nextTick();

      // Test with number values
      const numberRows = [1, 2, 3, 4, 5];
      const numberWrapper = mount(
        defineComponent({
          setup() {
            return () =>
              h(
                ListBox,
                {
                  "aria-label": "Number Values",
                  items: numberRows,
                  style: { height: "100px", overflow: "auto" },
                },
                {
                  default: ({ item }: { item: number }) =>
                    h(ListBox.Item, { textValue: String(item) }, () => String(item)),
                },
              );
          },
        }),
        { attachTo: document.body },
      );
      await nextTick();

      // Test with Symbol values
      const symbolRows = [Symbol("a"), Symbol("b")];
      const symbolWrapper = mount(
        defineComponent({
          setup() {
            return () =>
              h(
                ListBox,
                {
                  "aria-label": "Symbol Values",
                  items: symbolRows,
                  style: { height: "100px", overflow: "auto" },
                },
                {
                  default: ({ item }: { item: symbol }) =>
                    h(ListBox.Item, { textValue: String(item) }, () => String(item)),
                },
              );
          },
        }),
        { attachTo: document.body },
      );
      await nextTick();

      // Check that no Invalid prop warnings for "value" prop appeared
      const valueWarnings = warnings.filter(
        (w) => w.includes('Invalid prop: type check failed for prop "value"'),
      );

      expect(valueWarnings).toHaveLength(0);
      // Also confirm that no "Expected Object" type check failure occurred
      const expectedObjectWarnings = warnings.filter(
        (w) => w.includes("Expected Object"),
      );
      expect(expectedObjectWarnings).toHaveLength(0);
    } finally {
      console.warn = originalWarn;
    }
  });

  it("resets a virtual list onto the next enabled catalog row when the focused key is removed", async () => {
    const showFirst = ref(true);
    const rows = Array.from({ length: 21 }, (_, index) => ({ id: `a${index}`, name: `A${index}` }));
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Virtualizer,
              { layout: ListLayout, layoutOptions: { rowHeight: 50 } },
              () =>
                h(
                  ListBox,
                  { "aria-label": "Rows", style: { height: "200px", overflow: "auto" } },
                  () =>
                    h(ListBox.Collection, { items: showFirst.value ? rows : rows.slice(1) }, {
                      default: ({ item }: { item: (typeof rows)[number] }) =>
                        h(
                          ListBox.Item,
                          {
                            id: item.id,
                            textValue: item.name,
                            isDisabled: item.id !== "a0" && item.id !== "a16",
                          },
                          () => item.name,
                        ),
                    }),
                ),
            );
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.focus();
    await nextTick();
    expect(focusedRow(wrapper)?.attributes("id")).toBe(listBoxItemDomId(listDomId(wrapper), "a0"));
    expect(wrapper.find(optionQuery(wrapper, "a16")).exists()).toBe(false);
    showFirst.value = false;
    await nextTick();
    await nextTick();
    expect(focusedRow(wrapper)?.attributes("id")).toBe(listBoxItemDomId(listDomId(wrapper), "a16"));
    wrapper.unmount();
  });

  it("does not select an unmounted isDisabled row from the list keyboard", async () => {
    const actions: string[] = [];
    const rows = [
      { id: "alpha", name: "Alpha" },
      ...Array.from({ length: 40 }, (_, index) => ({ id: `n${index}`, name: `Name ${index}` })),
      { id: "blocked", name: "Blocked", disabled: true },
    ];
    const keys = ref<Set<string>>(new Set(["blocked"]));
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Virtualizer,
              { layout: ListLayout, layoutOptions: { rowHeight: 50 } },
              () =>
                h(
                  ListBox,
                  {
                    "aria-label": "Rows",
                    selectionMode: "multiple",
                    selectedKeys: keys.value,
                    style: { height: "200px", overflow: "auto" },
                    onAction: (key: string) => {
                      actions.push(key);
                    },
                    "onUpdate:selectedKeys": (value: "all" | Set<string>) => {
                      if (value !== "all") keys.value = value;
                    },
                  },
                  () =>
                    h(ListBox.Collection, { items: rows }, {
                      default: ({ item }: { item: (typeof rows)[number] }) =>
                        h(
                          ListBox.Item,
                          {
                            id: item.id,
                            textValue: item.name,
                            isDisabled: "disabled" in item && item.disabled,
                          },
                          () => item.name,
                        ),
                    }),
                ),
            );
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    expect(wrapper.find(optionQuery(wrapper, "blocked")).exists()).toBe(false);
    list.focus();
    list.dispatchEvent(new KeyboardEvent("keydown", { key: " ", bubbles: true }));
    list.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    await nextTick();
    await nextTick();
    expect(actions).toEqual([]);
    expect(keys.value.has("blocked")).toBe(true);
    expect(keys.value.size).toBe(1);
    wrapper.unmount();
  });

  it("materializes select-all from the full collection, not the mounted window", async () => {
    const middle = Array.from({ length: 30 }, (_, index) => ({
      id: `n${index}`,
      name: `Name ${index}`,
    }));
    const rows = [
      { id: "alpha", name: "Alpha" },
      ...middle,
      { id: "tail", name: "Tail" },
      { id: "blocked", name: "Blocked", disabled: true },
      { id: "keyed", name: "Keyed" },
    ];
    const keys = ref<"all" | Set<string>>("all");
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Virtualizer,
              { layout: ListLayout, layoutOptions: { rowHeight: 50 } },
              () =>
                h(
                  ListBox,
                  {
                    "aria-label": "Rows",
                    selectionMode: "multiple",
                    disabledKeys: ["keyed"],
                    selectedKeys: keys.value,
                    style: { height: "200px", overflow: "auto" },
                    "onUpdate:selectedKeys": (value: "all" | Set<string>) => {
                      keys.value = value;
                    },
                  },
                  () =>
                    h(ListBox.Collection, { items: rows }, {
                      default: ({ item }: { item: (typeof rows)[number] }) =>
                        h(
                          ListBox.Item,
                          {
                            id: item.id,
                            textValue: item.name,
                            isDisabled: "disabled" in item && item.disabled,
                          },
                          () => item.name,
                        ),
                    }),
                ),
            );
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    expect(wrapper.find(optionQuery(wrapper, "tail")).exists()).toBe(false);
    expect(wrapper.find(optionQuery(wrapper, "blocked")).exists()).toBe(false);
    expect(wrapper.find(optionQuery(wrapper, "keyed")).exists()).toBe(false);
    expect(wrapper.get(optionQuery(wrapper, "alpha")).attributes("aria-selected")).toBe("true");

    pointerClick(wrapper.get(optionQuery(wrapper, "alpha")).element);
    await nextTick();
    const expected = new Set(
      rows.map((row) => row.id).filter((id) => id !== "alpha" && id !== "blocked" && id !== "keyed"),
    );
    expect(keys.value).toEqual(expected);

    // happy-dom has no overflow, so a scroll event only moves the window forward.
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.scrollTop = 50 * (rows.length - 1);
    list.dispatchEvent(new Event("scroll"));
    await nextTick();
    // The pressed row stays mounted as the focused key. It is no longer selected.
    expect(wrapper.get(optionQuery(wrapper, "alpha")).attributes("aria-selected")).toBe("false");
    expect(wrapper.get(optionQuery(wrapper, "tail")).attributes("aria-selected")).toBe("true");
    expect(wrapper.get(optionQuery(wrapper, "blocked")).attributes("aria-selected")).toBe("false");
    expect(wrapper.get(optionQuery(wrapper, "keyed")).attributes("aria-selected")).toBe("false");
    wrapper.unmount();
  });

  it("materializes select-all for a virtualized items prop", async () => {
    const rows = [
      { id: "alpha", name: "Alpha" },
      ...Array.from({ length: 30 }, (_, index) => ({ id: `n${index}`, name: `Name ${index}` })),
      { id: "tail", name: "Tail" },
    ];
    const keys = ref<"all" | Set<string>>("all");
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Virtualizer,
              { layout: ListLayout, layoutOptions: { rowHeight: 50 } },
              () =>
                h(
                  ListBox,
                  {
                    "aria-label": "Rows",
                    items: rows,
                    selectionMode: "multiple",
                    selectedKeys: keys.value,
                    style: { height: "200px", overflow: "auto" },
                    "onUpdate:selectedKeys": (value: "all" | Set<string>) => {
                      keys.value = value;
                    },
                  },
                  {
                    default: ({ item }: { item: (typeof rows)[number] }) =>
                      h(ListBox.Item, { id: item.id, textValue: item.name }, () => item.name),
                  },
                ),
            );
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    expect(wrapper.find(optionQuery(wrapper, "tail")).exists()).toBe(false);
    pointerClick(wrapper.get(optionQuery(wrapper, "alpha")).element);
    await nextTick();
    expect(keys.value).toEqual(new Set(rows.map((row) => row.id).filter((id) => id !== "alpha")));
    wrapper.unmount();
  });

  it("scrolls a virtualized list to the first and last row with Home and End", async () => {
    const wrapper = mount(collectionList(), { attachTo: document.body });
    await nextTick();
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.focus();
    list.dispatchEvent(new KeyboardEvent("keydown", { key: "End", bubbles: true }));
    await nextTick();
    expect(itemNames(wrapper)).toContain("User 200");
    expect(itemNames(wrapper)).not.toContain("User 1");
    list.dispatchEvent(new KeyboardEvent("keydown", { key: "Home", bubbles: true }));
    await nextTick();
    expect(itemNames(wrapper)).toContain("User 1");
    expect(itemNames(wrapper)).not.toContain("User 200");
    wrapper.unmount();
  });

  it("scrolls the focused row into view before arrowing through overscan", async () => {
    const wrapper = mount(collectionList(), { attachTo: document.body });
    await nextTick();
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    const viewport = list.clientHeight || 320;
    list.focus();
    let scrolledAt = -1;
    for (let i = 0; i < 20; i += 1) {
      list.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
      await nextTick();
      if (list.scrollTop > 0) {
        scrolledAt = i;
        break;
      }
    }
    // Overscan is 5 rows. Scrolling only at the last mounted row would wait past this.
    expect(scrolledAt).toBeGreaterThanOrEqual(0);
    expect(scrolledAt).toBeLessThan(10);
    const focused = wrapper
      .findAll("[data-slot='list-box-item']")
      .find((item) => item.attributes("data-focused") === "true");
    const box = focused?.element.parentElement as HTMLElement;
    const y = Number(box.dataset.layoutY);
    const height = Number(box.dataset.layoutHeight);
    expect(y).toBeGreaterThanOrEqual(list.scrollTop);
    expect(y + height).toBeLessThanOrEqual(list.scrollTop + viewport + 0.5);
    expect(box.style.overflow).toBe("visible");
    wrapper.unmount();
  });

  it("keeps the focused collection row mounted when the window scrolls past it", async () => {
    const wrapper = mount(collectionList(), { attachTo: document.body });
    await nextTick();
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    const first = wrapper.get("[data-slot='list-box-item']").element as HTMLElement;
    first.focus();
    await nextTick();
    expect(document.activeElement).toBe(first);
    expect(first.getAttribute("data-focused")).toBe("true");

    list.scrollTop = 50 * 190;
    list.dispatchEvent(new Event("scroll"));
    await nextTick();

    expect(itemNames(wrapper)).toContain("User 1");
    expect(itemNames(wrapper)).toContain("User 200");
    const kept = wrapper
      .findAll("[data-slot='list-box-item']")
      .find((item) => item.text() === "User 1");
    expect(kept?.element).toBe(first);
    expect(document.activeElement).toBe(first);
    expect(kept?.attributes("data-focused")).toBe("true");
    expect((first.parentElement as HTMLElement).dataset.layoutY).toBe("0");

    list.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
    await nextTick();
    const next = wrapper
      .findAll("[data-slot='list-box-item']")
      .find((item) => item.attributes("data-focused") === "true");
    expect(next?.text()).toBe("User 2");
    expect(document.activeElement).toBe(next?.element);
    const nextBox = next?.element.parentElement as HTMLElement;
    const y = Number(nextBox.dataset.layoutY);
    const height = Number(nextBox.dataset.layoutHeight);
    const viewport = list.clientHeight || 320;
    expect(y).toBeGreaterThanOrEqual(list.scrollTop);
    expect(y + height).toBeLessThanOrEqual(list.scrollTop + viewport + 0.5);
    wrapper.unmount();
  });

  it("keeps a focused items-prop row mounted after the array is replaced", async () => {
    const source = ref(users.map((user) => ({ ...user })));
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Virtualizer,
              { layout: ListLayout, layoutOptions: { rowHeight: 50 } },
              () =>
                h(
                  ListBox,
                  {
                    "aria-label": "Users",
                    items: source.value,
                    style: { height: "200px", overflow: "auto" },
                  },
                  {
                    default: ({ item }: { item: (typeof users)[number] }) =>
                      h(ListBox.Item, { id: item.id, textValue: item.name }, () => item.name),
                  },
                ),
            );
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    const first = wrapper.get("[data-slot='list-box-item']").element as HTMLElement;
    first.focus();
    await nextTick();
    list.scrollTop = 50 * 190;
    list.dispatchEvent(new Event("scroll"));
    await nextTick();
    source.value = users.map((user) => ({ ...user }));
    await nextTick();
    expect(itemNames(wrapper)).toContain("User 1");
    expect(itemNames(wrapper)).toContain("User 200");
    const kept = wrapper
      .findAll("[data-slot='list-box-item']")
      .find((item) => item.text() === "User 1");
    expect(kept?.attributes("data-focused")).toBe("true");
    expect(kept?.attributes("id")).toBe(listBoxItemDomId(listDomId(wrapper), 1));
    expect(document.activeElement).toBe(kept?.element);
    wrapper.unmount();
  });

  it("keeps a focused row inside a scrolled-away section", async () => {
    const group = (prefix: string) =>
      Array.from({ length: 10 }, (_, index) => ({ id: `${prefix}${index}`, name: `${prefix}${index}` }));
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Virtualizer,
              { layout: ListLayout, layoutOptions: { rowHeight: 50, headingHeight: 30 } },
              () =>
                h(ListBox, { "aria-label": "Grouped", style: { height: "200px", overflow: "auto" } }, () => [
                  h(ListBox.Section, () => [
                    h(Header, () => "A"),
                    h(ListBox.Collection, { items: group("A") }, {
                      default: ({ item }: { item: { id: string; name: string } }) =>
                        h(ListBox.Item, { id: item.id, textValue: item.name }, () => item.name),
                    }),
                  ]),
                  h(ListBox.Section, () => [
                    h(Header, () => "B"),
                    h(ListBox.Collection, { items: group("B") }, {
                      default: ({ item }: { item: { id: string; name: string } }) =>
                        h(ListBox.Item, { id: item.id, textValue: item.name }, () => item.name),
                    }),
                  ]),
                ]),
            );
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    const first = wrapper
      .findAll("[data-slot='list-box-item']")
      .find((item) => item.text() === "A0");
    (first?.element as HTMLElement).focus();
    await nextTick();
    list.scrollTop = 400;
    list.dispatchEvent(new Event("scroll"));
    await nextTick();
    expect(itemNames(wrapper)).toContain("A0");
    expect(itemNames(wrapper)).toContain("B0");
    const kept = wrapper
      .findAll("[data-slot='list-box-item']")
      .find((item) => item.text() === "A0");
    expect(kept?.attributes("data-focused")).toBe("true");
    expect(document.activeElement).toBe(kept?.element);
    wrapper.unmount();
  });

  it("typeahead finds a collection row outside the mounted window", async () => {
    const wrapper = mount(typeaheadCollection(), { attachTo: document.body });
    await nextTick();
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    expect(itemNames(wrapper)).not.toContain("Zebra");
    list.focus();
    await nextTick();
    list.dispatchEvent(new KeyboardEvent("keydown", { key: "z", bubbles: true }));
    await nextTick();
    await nextTick();
    const focused = focusedRow(wrapper);
    expect(focused?.text()).toBe("Zebra");
    expect(focused?.attributes("id")).toBe(listBoxItemDomId(listDomId(wrapper), "zebra"));
    expect(focusedInView(list, focused?.element as HTMLElement)).toBe(true);
    expect(itemNames(wrapper)).not.toContain("Apple");
    wrapper.unmount();
  });

  it("typeahead finds an items-prop row outside the mounted window", async () => {
    const wrapper = mount(typeaheadItems(), { attachTo: document.body });
    await nextTick();
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    expect(itemNames(wrapper)).not.toContain("Yak");
    list.focus();
    await nextTick();
    list.dispatchEvent(new KeyboardEvent("keydown", { key: "y", bubbles: true }));
    await nextTick();
    await nextTick();
    const focused = focusedRow(wrapper);
    expect(focused?.text()).toBe("Yak");
    expect(focused?.attributes("id")).toBe(listBoxItemDomId(listDomId(wrapper), "yak"));
    expect(focusedInView(list, focused?.element as HTMLElement)).toBe(true);
    wrapper.unmount();
  });

  it("typeahead ignores element text outside the window and uses aria-label", async () => {
    const rows = [
      ...Array.from({ length: 36 }, (_, index) => ({
        id: `n${index}`,
        name: `Name ${index}`,
        mode: "value" as const,
      })),
      { id: "nested", name: "Quokka", mode: "element" as const },
      { id: "labeled", name: "Yak", mode: "label" as const },
      { id: "plain", name: "Apple", mode: "plain" as const },
    ];
    function searchList() {
      return defineComponent({
        setup() {
          return () =>
            h(
              Virtualizer,
              { layout: ListLayout, layoutOptions: { rowHeight: 50 } },
              () =>
                h(
                  ListBox,
                  { "aria-label": "Rows", style: { height: "200px", overflow: "auto" } },
                  () =>
                    h(ListBox.Collection, { items: rows }, {
                      default: ({ item }: { item: (typeof rows)[number] }) => {
                        if (item.mode === "element") {
                          return h(ListBox.Item, { id: item.id }, () => h("span", item.name));
                        }
                        if (item.mode === "label") {
                          return h(
                            ListBox.Item,
                            { id: item.id, "aria-label": item.name },
                            () => h("span", "hidden"),
                          );
                        }
                        if (item.mode === "plain") {
                          return h(ListBox.Item, { id: item.id }, () => item.name);
                        }
                        return h(ListBox.Item, { id: item.id, textValue: item.name }, () => item.name);
                      },
                    }),
                ),
            );
        },
      });
    }

    const nested = mount(searchList(), { attachTo: document.body });
    await nextTick();
    const nestedList = nested.get("[data-slot='list-box']").element as HTMLElement;
    expect(nested.find(optionQuery(nested, "nested")).exists()).toBe(false);
    nestedList.focus();
    await nextTick();
    nestedList.dispatchEvent(new KeyboardEvent("keydown", { key: "q", bubbles: true }));
    await nextTick();
    expect(focusedRow(nested)?.attributes("id")).toBe(listBoxItemDomId(listDomId(nested), "n0"));
    nested.unmount();

    const labeled = mount(searchList(), { attachTo: document.body });
    await nextTick();
    const labeledList = labeled.get("[data-slot='list-box']").element as HTMLElement;
    expect(labeled.find(optionQuery(labeled, "labeled")).exists()).toBe(false);
    labeledList.focus();
    await nextTick();
    labeledList.dispatchEvent(new KeyboardEvent("keydown", { key: "y", bubbles: true }));
    await nextTick();
    await nextTick();
    expect(focusedRow(labeled)?.attributes("id")).toBe(listBoxItemDomId(listDomId(labeled), "labeled"));
    labeled.unmount();

    const plain = mount(searchList(), { attachTo: document.body });
    await nextTick();
    const plainList = plain.get("[data-slot='list-box']").element as HTMLElement;
    expect(plain.find(optionQuery(plain, "plain")).exists()).toBe(false);
    plainList.focus();
    await nextTick();
    plainList.dispatchEvent(new KeyboardEvent("keydown", { key: "a", bubbles: true }));
    await nextTick();
    await nextTick();
    expect(focusedRow(plain)?.text()).toBe("Apple");
    expect(focusedRow(plain)?.attributes("id")).toBe(listBoxItemDomId(listDomId(plain), "plain"));
    plain.unmount();
  });

  it("typeahead treats null and boolean holes as non-plain catalog text", async () => {
    async function search(key: string) {
      const seen = new Map<string, string>();
      const wrapper = mount(holeCatalog(), {
        attachTo: document.body,
        global: {
          provide: {
            [listFilterContextKey as symbol]: {
              isVisible: (text: string, itemKey: Key) => {
                seen.set(String(itemKey), text);
                return true;
              },
            },
          },
        },
      });
      await nextTick();
      const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
      expect(wrapper.find(optionQuery(wrapper, "null-hole")).exists()).toBe(false);
      expect(wrapper.find(optionQuery(wrapper, "lone")).exists()).toBe(false);
      expect(wrapper.find(optionQuery(wrapper, "number")).exists()).toBe(false);
      list.focus();
      await nextTick();
      list.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));
      await nextTick();
      await nextTick();
      const id = focusedRow(wrapper)?.attributes("id");
      const listId = list.id;
      wrapper.unmount();
      return { id, listId, seen };
    }

    const apple = await search("a");
    expect(apple.seen.get("null-hole")).toBe("");
    expect(apple.seen.get("false-hole")).toBe("");
    expect(apple.seen.get("true-hole")).toBe("");
    expect(apple.seen.get("null-label")).toBe("Yak");
    expect(apple.seen.get("false-label")).toBe("Pear");
    expect(apple.seen.get("true-label")).toBe("Quince");
    expect(apple.seen.get("number")).toBe("");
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

  it("tabs to the first enabled catalog row and shift-tabs to the last", async () => {
    const forward = mount(edgeCatalog(), { attachTo: document.body });
    await nextTick();
    expect(forward.find(optionQuery(forward, "alpha")).exists()).toBe(false);
    expect(forward.find(optionQuery(forward, "omega")).exists()).toBe(false);
    const forwardList = forward.get("[data-slot='list-box']").element as HTMLElement;
    (forward.get("#before").element as HTMLElement).focus();
    forwardList.focus();
    await nextTick();
    await nextTick();
    const alpha = focusedRow(forward);
    expect(alpha?.attributes("id")).toBe(listBoxItemDomId(listDomId(forward), "alpha"));
    expect(document.activeElement).toBe(alpha?.element);
    expect(focusedInView(forwardList, alpha?.element as HTMLElement)).toBe(true);
    forward.unmount();

    const backward = mount(edgeCatalog(), { attachTo: document.body });
    await nextTick();
    const backwardList = backward.get("[data-slot='list-box']").element as HTMLElement;
    (backward.get("#after").element as HTMLElement).focus();
    backwardList.focus();
    await nextTick();
    await nextTick();
    const omega = focusedRow(backward);
    expect(omega?.attributes("id")).toBe(listBoxItemDomId(listDomId(backward), "omega"));
    expect(document.activeElement).toBe(omega?.element);
    expect(focusedInView(backwardList, omega?.element as HTMLElement)).toBe(true);
    const tail = backward.find(optionQuery(backward, "tail"));
    if (tail.exists()) expect(tail.attributes("aria-disabled")).toBe("true");
    backward.unmount();
  });

  it("tabs a virtual list to a selected row outside the window", async () => {
    const wrapper = mount(edgeCatalog({ defaultSelectedKeys: ["omega"] }), {
      attachTo: document.body,
    });
    await nextTick();
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    expect(wrapper.find(optionQuery(wrapper, "omega")).exists()).toBe(false);
    (wrapper.get("#before").element as HTMLElement).focus();
    list.focus();
    await nextTick();
    await nextTick();
    const omega = focusedRow(wrapper);
    expect(omega?.attributes("id")).toBe(listBoxItemDomId(listDomId(wrapper), "omega"));
    expect(omega?.attributes("aria-selected")).toBe("true");
    expect(document.activeElement).toBe(omega?.element);
    expect(focusedInView(list, omega?.element as HTMLElement)).toBe(true);
    expect(wrapper.find(optionQuery(wrapper, "alpha")).exists()).toBe(false);
    wrapper.unmount();
  });

  it("typeahead skips disabled virtual rows and stays when the focused row matches", async () => {
    const stayed = mount(typeaheadCollection(), { attachTo: document.body });
    await nextTick();
    const list = stayed.get("[data-slot='list-box']").element as HTMLElement;
    list.focus();
    await nextTick();
    list.dispatchEvent(new KeyboardEvent("keydown", { key: "a", bubbles: true }));
    await nextTick();
    expect(focusedRow(stayed)?.attributes("id")).toBe(listBoxItemDomId(listDomId(stayed), "apple"));
    stayed.unmount();

    const queen = mount(typeaheadCollection(), { attachTo: document.body });
    await nextTick();
    const queenList = queen.get("[data-slot='list-box']").element as HTMLElement;
    queenList.focus();
    await nextTick();
    queenList.dispatchEvent(new KeyboardEvent("keydown", { key: "q", bubbles: true }));
    await nextTick();
    expect(focusedRow(queen)?.attributes("id")).toBe(listBoxItemDomId(listDomId(queen), "queen"));
    queen.unmount();

    const skipped = mount(typeaheadCollection({ disabledKeys: ["xenon"] }), {
      attachTo: document.body,
    });
    await nextTick();
    const other = skipped.get("[data-slot='list-box']").element as HTMLElement;
    other.focus();
    await nextTick();
    other.dispatchEvent(new KeyboardEvent("keydown", { key: "x", bubbles: true }));
    await nextTick();
    expect(focusedRow(skipped)?.attributes("id")).toBe(listBoxItemDomId(listDomId(skipped), "xray"));
    skipped.unmount();
  });

  it("uses the element id, then the data key, then the data id", async () => {
    const rows: InferredRow[] = [
      { key: "from-key", id: "from-id", name: "Alpha", elementId: "explicit", vueKey: "vue-alpha" },
      { id: 0, name: "Nil" },
      ...Array.from({ length: 30 }, (_, index) => ({ key: `n${index}`, name: `Name ${index}` })),
      { key: "keyed", id: "not-keyed", name: "Keyed" },
      { id: "zebra", name: "Zebra", vueKey: "vue-zebra" },
    ];
    const keyed = mount(inferredItems(rows), { attachTo: document.body });
    await nextTick();
    const alpha = keyed.get("[data-slot='list-box-item']");
    expect(alpha.text()).toBe("Alpha");
    expect(alpha.attributes("id")).toBe(listBoxItemDomId(listDomId(keyed), "explicit"));
    const zero = keyed.findAll("[data-slot='list-box-item']").find((item) => item.text() === "Nil");
    expect(zero?.attributes("id")).toBe(listBoxItemDomId(listDomId(keyed), 0));
    const keyedList = keyed.get("[data-slot='list-box']").element as HTMLElement;
    keyedList.focus();
    await nextTick();
    keyedList.dispatchEvent(new KeyboardEvent("keydown", { key: "k", bubbles: true }));
    await nextTick();
    await nextTick();
    expect(focusedRow(keyed)?.text()).toBe("Keyed");
    expect(focusedRow(keyed)?.attributes("id")).toBe(listBoxItemDomId(listDomId(keyed), "keyed"));
    keyed.unmount();

    const zebra = mount(inferredItems(rows), { attachTo: document.body });
    await nextTick();
    const zebraList = zebra.get("[data-slot='list-box']").element as HTMLElement;
    expect(zebra.find(optionQuery(zebra, "zebra")).exists()).toBe(false);
    zebraList.focus();
    await nextTick();
    zebraList.dispatchEvent(new KeyboardEvent("keydown", { key: "z", bubbles: true }));
    await nextTick();
    await nextTick();
    expect(focusedRow(zebra)?.text()).toBe("Zebra");
    expect(focusedRow(zebra)?.attributes("id")).toBe(listBoxItemDomId(listDomId(zebra), "zebra"));
    zebra.unmount();
  });

  it("keeps a keyless item in the catalog and ignores the vnode key", async () => {
    const rows = [
      ...Array.from({ length: 36 }, (_, index) => ({ name: `Name ${index}` })),
      { name: "Omega", vueKey: "vue-omega" },
    ];
    const wrapper = mount(inferredCollection(rows), { attachTo: document.body });
    await nextTick();
    const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
    list.focus();
    await nextTick();
    expect(focusedRow(wrapper)?.attributes("id")).toBe(listBoxItemDomId(listDomId(wrapper), "react-aria-1"));
    list.scrollTop = 50 * 30;
    list.dispatchEvent(new Event("scroll"));
    await nextTick();
    const kept = wrapper
      .findAll("[data-slot='list-box-item']")
      .find((item) => item.attributes("id") === listBoxItemDomId(list.id, "react-aria-1"));
    expect(kept?.attributes("data-focused")).toBe("true");
    expect(itemNames(wrapper)).toContain("Name 0");

    list.dispatchEvent(new KeyboardEvent("keydown", { key: "o", bubbles: true }));
    await nextTick();
    await nextTick();
    const omega = focusedRow(wrapper);
    expect(omega?.text()).toBe("Omega");
    expect(omega?.attributes("id")).toBe(listBoxItemDomId(list.id, `react-aria-${rows.length}`));
    wrapper.unmount();
  });

  it("gives a static item a generated id and keeps an explicit id", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Virtualizer,
              { layout: ListLayout, layoutOptions: { rowHeight: 50 } },
              () =>
                h(
                  ListBox,
                  { "aria-label": "Static", style: { height: "200px", overflow: "auto" } },
                  () => [
                    h(ListBox.Item, { key: "vue-only", textValue: "Ada" }, () => "Ada"),
                    h(ListBox.Item, { id: "grace", textValue: "Grace" }, () => "Grace"),
                  ],
                ),
            );
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    const rows = wrapper.findAll("[data-slot='list-box-item']");
    const ada = rows.find((item) => item.text() === "Ada");
    const grace = rows.find((item) => item.text() === "Grace");
    expect(ada?.attributes("id")).toBe(listBoxItemDomId(listDomId(wrapper), "react-aria-1"));
    expect(grace?.attributes("id")).toBe(listBoxItemDomId(listDomId(wrapper), "grace"));
    wrapper.unmount();
  });

  it("updates virtual metas when the same items array gains a new object", async () => {
    const rows = virtualRows();
    const tick = ref(0);
    const wrapper = mount(virtualItemsList(rows, tick), { attachTo: document.body });
    await nextTick();
    rows[rows.length - 1] = { id: "quokka", name: "Quokka" };
    tick.value += 1;
    await nextTick();
    await typeahead(wrapper, "q");
    expect(focusedRow(wrapper)?.text()).toBe("Quokka");
    expect(focusedRow(wrapper)?.attributes("id")).toBe(listBoxItemDomId(listDomId(wrapper), "quokka"));
    wrapper.unmount();

    const collectionRows = virtualRows();
    const collectionTick = ref(0);
    const collection = mount(virtualCollectionList(collectionRows, collectionTick), {
      attachTo: document.body,
    });
    await nextTick();
    collectionRows[collectionRows.length - 1] = { id: "quokka", name: "Quokka" };
    collectionTick.value += 1;
    await nextTick();
    await typeahead(collection, "q");
    expect(focusedRow(collection)?.text()).toBe("Quokka");
    expect(focusedRow(collection)?.attributes("id")).toBe(listBoxItemDomId(listDomId(collection), "quokka"));
    collection.unmount();
  });

  it("keeps a cached item until dependencies change", async () => {
    const rows = virtualRows();
    const tick = ref(0);
    const dependencies = ref<unknown[]>([0]);
    const wrapper = mount(virtualItemsList(rows, tick, dependencies), { attachTo: document.body });
    await nextTick();
    rows[rows.length - 1].name = "Quokka";
    tick.value += 1;
    await nextTick();
    await typeahead(wrapper, "q");
    expect(focusedRow(wrapper)?.text()).not.toBe("Quokka");
    dependencies.value = [1];
    await nextTick();
    await typeahead(wrapper, "q");
    expect(focusedRow(wrapper)?.text()).toBe("Quokka");
    expect(focusedRow(wrapper)?.attributes("id")).toBe(listBoxItemDomId(listDomId(wrapper), "zebra"));
    wrapper.unmount();
  });

  it("keeps the cache when a new array holds the same item objects", async () => {
    const rows = virtualRows();
    const items = ref(rows);
    const tick = ref(0);
    const wrapper = mount(metaCacheList({ mode: "items", items, tick }), { attachTo: document.body });
    await nextTick();
    rows[rows.length - 1].name = "Quokka";
    items.value = rows.slice();
    tick.value += 1;
    await nextTick();
    await typeahead(wrapper, "q");
    expect(focusedRow(wrapper)?.text()).not.toBe("Quokka");
    wrapper.unmount();

    const collectionRows = virtualRows();
    const collectionItems = ref(collectionRows);
    const collectionTick = ref(0);
    const collection = mount(
      metaCacheList({ mode: "collection", items: collectionItems, tick: collectionTick }),
      { attachTo: document.body },
    );
    await nextTick();
    collectionRows[collectionRows.length - 1].name = "Quokka";
    collectionItems.value = collectionRows.slice();
    collectionTick.value += 1;
    await nextTick();
    await typeahead(collection, "q");
    expect(focusedRow(collection)?.text()).not.toBe("Quokka");
    collection.unmount();
  });

  it("does not cache string or number items", async () => {
    const stringItems = ref<readonly unknown[]>(primitiveRows("zebra"));
    const stringLabels = ref(primitiveLabels(stringItems.value, { zebra: "Zebra" }));
    const stringTick = ref(0);
    const strings = mount(
      metaCacheList({
        mode: "items",
        items: stringItems,
        tick: stringTick,
        text: (item) => stringLabels.value[String(item)] ?? "",
        id: (item) => String(item),
      }),
      { attachTo: document.body },
    );
    await nextTick();
    stringLabels.value = { ...stringLabels.value, zebra: "Quokka" };
    stringTick.value += 1;
    await nextTick();
    await typeahead(strings, "q");
    expect(focusedRow(strings)?.text()).toBe("Quokka");
    expect(focusedRow(strings)?.attributes("id")).toBe(listBoxItemDomId(listDomId(strings), "zebra"));
    strings.unmount();

    const numberItems = ref<readonly unknown[]>(primitiveRows(404));
    const numberLabels = ref(primitiveLabels(numberItems.value, { 404: "Zebra" }));
    const numberTick = ref(0);
    const numbers = mount(
      metaCacheList({
        mode: "collection",
        items: numberItems,
        tick: numberTick,
        text: (item) => numberLabels.value[String(item)] ?? "",
        id: (item) => (typeof item === "number" ? item : String(item)),
      }),
      { attachTo: document.body },
    );
    await nextTick();
    numberLabels.value = { ...numberLabels.value, 404: "Quokka" };
    numberTick.value += 1;
    await nextTick();
    await typeahead(numbers, "q");
    expect(focusedRow(numbers)?.text()).toBe("Quokka");
    expect(focusedRow(numbers)?.attributes("id")).toBe(listBoxItemDomId(listDomId(numbers), "404"));
    numbers.unmount();
  });

  it("caches symbol items until dependencies change", async () => {
    const zebra = Symbol("zebra");
    const rows = virtualRows() as unknown[];
    rows[rows.length - 1] = zebra;
    const items = ref(rows);
    const label = ref("Zebra");
    const tick = ref(0);
    const dependencies = ref<unknown[]>([0]);
    const text = (item: unknown) =>
      typeof item === "symbol" ? label.value : (item as VirtualRow).name;
    const id = (item: unknown) => (typeof item === "symbol" ? "zebra" : (item as VirtualRow).id);
    const wrapper = mount(
      metaCacheList({ mode: "items", items, tick, dependencies, text, id }),
      { attachTo: document.body },
    );
    await nextTick();
    label.value = "Quokka";
    tick.value += 1;
    await nextTick();
    await typeahead(wrapper, "q");
    expect(focusedRow(wrapper)?.text()).not.toBe("Quokka");
    dependencies.value = [1];
    await nextTick();
    await typeahead(wrapper, "q");
    expect(focusedRow(wrapper)?.text()).toBe("Quokka");
    expect(focusedRow(wrapper)?.attributes("id")).toBe(listBoxItemDomId(listDomId(wrapper), "zebra"));
    wrapper.unmount();

    const collectionZebra = Symbol("zebra");
    const collectionRows = virtualRows() as unknown[];
    collectionRows[collectionRows.length - 1] = collectionZebra;
    const collectionItems = ref(collectionRows);
    const collectionLabel = ref("Zebra");
    const collectionTick = ref(0);
    const collectionDependencies = ref<unknown[]>([0]);
    const collectionText = (item: unknown) =>
      typeof item === "symbol" ? collectionLabel.value : (item as VirtualRow).name;
    const collection = mount(
      metaCacheList({
        mode: "collection",
        items: collectionItems,
        tick: collectionTick,
        collectionDependencies,
        text: collectionText,
        id,
      }),
      { attachTo: document.body },
    );
    await nextTick();
    collectionLabel.value = "Quokka";
    collectionTick.value += 1;
    await nextTick();
    await typeahead(collection, "q");
    expect(focusedRow(collection)?.text()).not.toBe("Quokka");
    collectionDependencies.value = [1];
    await nextTick();
    await typeahead(collection, "q");
    expect(focusedRow(collection)?.text()).toBe("Quokka");
    expect(focusedRow(collection)?.attributes("id")).toBe(listBoxItemDomId(listDomId(collection), "zebra"));
    collection.unmount();
  });

  it("drops a collection cache when its dependencies change", async () => {
    const rows = virtualRows();
    const items = ref(rows);
    const tick = ref(0);
    const collectionDependencies = ref<unknown[]>([0]);
    const wrapper = mount(
      metaCacheList({ mode: "collection", items, tick, collectionDependencies }),
      { attachTo: document.body },
    );
    await nextTick();
    rows[rows.length - 1].name = "Quokka";
    tick.value += 1;
    await nextTick();
    await typeahead(wrapper, "q");
    expect(focusedRow(wrapper)?.text()).not.toBe("Quokka");
    collectionDependencies.value = [1];
    await nextTick();
    await typeahead(wrapper, "q");
    expect(focusedRow(wrapper)?.text()).toBe("Quokka");
    expect(focusedRow(wrapper)?.attributes("id")).toBe(listBoxItemDomId(listDomId(wrapper), "zebra"));
    wrapper.unmount();
  });

  it("drops a collection cache when parent dependencies go from omitted to empty", async () => {
    const rows = virtualRows();
    const items = ref(rows);
    const tick = ref(0);
    const dependencies = ref<unknown[] | undefined>(undefined);
    const wrapper = mount(metaCacheList({ mode: "collection", items, tick, dependencies }), {
      attachTo: document.body,
    });
    await nextTick();
    rows[rows.length - 1].name = "Quokka";
    tick.value += 1;
    await nextTick();
    await typeahead(wrapper, "q");
    expect(focusedRow(wrapper)?.text()).not.toBe("Quokka");
    dependencies.value = [];
    await nextTick();
    await typeahead(wrapper, "q");
    expect(focusedRow(wrapper)?.text()).toBe("Quokka");
    expect(focusedRow(wrapper)?.attributes("id")).toBe(listBoxItemDomId(listDomId(wrapper), "zebra"));
    wrapper.unmount();
  });

  it("drops a nested collection cache when the parent collection dependencies change", async () => {
    const rows = virtualRows();
    const tick = ref(0);
    const group = { id: "group" };
    const dependencies = ref<unknown[]>([0]);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () => {
            void tick.value;
            return h(
              Virtualizer,
              { layout: ListLayout, layoutOptions: { rowHeight: 50 } },
              () =>
                h(
                  ListBox,
                  { "aria-label": "Rows", style: { height: "200px", overflow: "auto" } },
                  () =>
                    h(
                      ListBox.Collection,
                      { items: [group], dependencies: dependencies.value },
                      {
                        default: () =>
                          h(ListBox.Collection, { items: rows }, {
                            default: ({ item }: { item: VirtualRow }) =>
                              h(ListBox.Item, { id: item.id, textValue: item.name }, () => item.name),
                          }),
                      },
                    ),
                ),
            );
          };
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    rows[rows.length - 1].name = "Quokka";
    tick.value += 1;
    await nextTick();
    await typeahead(wrapper, "q");
    expect(focusedRow(wrapper)?.text()).not.toBe("Quokka");
    dependencies.value = [1];
    await nextTick();
    await typeahead(wrapper, "q");
    expect(focusedRow(wrapper)?.text()).toBe("Quokka");
    expect(focusedRow(wrapper)?.attributes("id")).toBe(listBoxItemDomId(listDomId(wrapper), "zebra"));
    wrapper.unmount();
  });

  it("throws when the same virtual item instance changes its collection id", async () => {
    const id = ref("a");
    const rows = [{ name: "Alpha" }];
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Virtualizer, { layout: ListLayout, layoutOptions: { rowHeight: 50 } }, () =>
              h(
                ListBox,
                { "aria-label": "Rows", style: { height: "200px", overflow: "auto" } },
                () =>
                  h(ListBox.Collection, { items: rows }, ({ item }: { item: { name: string } }) =>
                    h(ListBox.Item, { id: id.value, textValue: item.name }, () => item.name),
                  ),
              ),
            );
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    const before = wrapper.findComponent({ name: "HeroListBoxItem" });
    expect(before.exists()).toBe(true);
    expect(wrapper.get(optionQuery(wrapper, "a")).attributes("id")).toBe(
      listBoxItemDomId(listDomId(wrapper), "a"),
    );

    id.value = "b";
    await expect(nextTick()).rejects.toThrow("Cannot change the id of an item");
    expect(wrapper.findComponent({ name: "HeroListBoxItem" }).vm).toBe(before.vm);
    wrapper.unmount();
  });

  it("allows a new virtual item to reuse a collection key after its owner is removed", async () => {
    type Row = { key: number; id: string };
    const rows = ref<Row[]>([
      { key: 1, id: "a" },
      { key: 2, id: "b" },
    ]);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Virtualizer, { layout: ListLayout, layoutOptions: { rowHeight: 50 } }, () =>
              h(
                ListBox,
                { "aria-label": "Rows", style: { height: "200px", overflow: "auto" } },
                () =>
                  h(ListBox.Collection, { items: rows.value }, ({ item }: { item: Row }) =>
                    h(ListBox.Item, { key: item.key, id: item.id, textValue: item.id }, () => item.id),
                  ),
              ),
            );
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    expect(itemNames(wrapper)).toEqual(["a", "b"]);

    rows.value = [
      { key: 1, id: "a" },
      { key: 3, id: "c" },
      { key: 4, id: "b" },
    ];
    await nextTick();
    expect(itemNames(wrapper)).toEqual(["a", "c", "b"]);

    rows.value = [{ key: 5, id: "a" }];
    await nextTick();
    expect(itemNames(wrapper)).toEqual(["a"]);
    expect(wrapper.get(optionQuery(wrapper, "a")).attributes("id")).toBe(
      listBoxItemDomId(listDomId(wrapper), "a"),
    );
    wrapper.unmount();
  });

  it("throws when an unkeyed shorter virtual replacement changes the item id", async () => {
    // Official `Document.setProps` assigns a collection key once. An unkeyed
    // collection that shrinks lets Vue position-reuse the surviving
    // ListBoxItem instance, and that instance must still throw on the new id.
    type Row = { id: string; name: string };
    const rows = ref<Row[]>([
      { id: "a", name: "Apple" },
      { id: "b", name: "Pear" },
    ]);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Virtualizer, { layout: ListLayout, layoutOptions: { rowHeight: 50 } }, () =>
              h(
                ListBox,
                { "aria-label": "Rows", style: { height: "200px", overflow: "auto" } },
                () =>
                  h(ListBox.Collection, { items: rows.value }, ({ item }: { item: Row }) =>
                    h(ListBox.Item, { id: item.id, textValue: item.name }, () => item.name),
                  ),
              ),
            );
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    const before = wrapper.findComponent({ name: "HeroListBoxItem" });
    expect(before.exists()).toBe(true);

    rows.value = [{ id: "c", name: "Plum" }];
    await expect(nextTick()).rejects.toThrow("Cannot change the id of an item");
    expect(wrapper.findComponent({ name: "HeroListBoxItem" }).vm).toBe(before.vm);
    wrapper.unmount();
  });

  it("throws on a different id for the same virtual Section, Header, and LoadMoreItem instance", async () => {
    const names = ["HeroListBoxSection", "HeroHeader", "HeroListBoxLoadMoreItem"];
    for (const name of names) {
      const id = ref("initial");
      const node = () => {
        if (name === "HeroListBoxSection") {
          return h(ListBox.Section, { id: id.value }, () => [
            h(ListBox.Item, { id: "kid", textValue: "Kid" }, () => "Kid"),
          ]);
        }
        if (name === "HeroHeader") return h(Header, { id: id.value }, () => "Citrus");
        return h(ListBox.LoadMoreItem, { id: id.value, isLoading: true }, () => "Loading");
      };
      const wrapper = mount(
        defineComponent({
          setup() {
            return () =>
              h(
                Virtualizer,
                {
                  layout: ListLayout,
                  layoutOptions: { rowHeight: 50, headingHeight: 48, loaderHeight: 50 },
                },
                () =>
                  h(
                    ListBox,
                    { "aria-label": "Rows", style: { height: "400px", overflow: "auto" } },
                    () => [node()],
                  ),
              );
          },
        }),
        { attachTo: document.body },
      );
      await nextTick();
      const before = wrapper.findComponent({ name });
      expect(componentVNodeKey(before)).toBe("initial");

      id.value = "changed";
      await expect(nextTick()).rejects.toThrow("Cannot change the id of an item");
      expect(wrapper.findComponent({ name }).vm).toBe(before.vm);
      expect(componentVNodeKey(wrapper.findComponent({ name }))).toBe("initial");
      wrapper.unmount();
    }
  });

  function rememberHost() {
    const remembered = new Map<Key, unknown>();
    const host = {
      selectionMode: computed(() => "single" as const),
      selectedKeys: computed(() => new Set<Key>()),
      disabledKeys: computed(() => new Set<Key>()),
      setSelectedKeys: () => {},
      onItemChosen: () => {},
      rememberItem: (item: { key: Key; textValue: string; value?: unknown }) => {
        remembered.set(item.key, item.value);
      },
      listId: "host-list",
    };
    return { host, remembered };
  }

  it("stamps the source item as value on virtual Collection materialize paths", async () => {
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
            h(
              Virtualizer,
              { layout: ListLayout, layoutOptions: { rowHeight: 40 } },
              () =>
                h(
                  ListBox,
                  {
                    "aria-label": "Virtual",
                    style: { height: "160px", overflow: "auto" },
                  },
                  () =>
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
                ),
            );
        },
      }),
    );
    await nextTick();
    expect(remembered.get("from-key")).toBe(rows[0]);
    expect(remembered.get("explicit-id")).toBe(rows[1]);
    expect(remembered.get("react-aria-1")).toBe(rows[2]);
    wrapper.unmount();
  });

  it("stamps the source item as value on virtual root items materialize paths", async () => {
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
              Virtualizer,
              { layout: ListLayout, layoutOptions: { rowHeight: 40 } },
              () =>
                h(
                  ListBox,
                  {
                    "aria-label": "Virtual",
                    items: rows,
                    style: { height: "160px", overflow: "auto" },
                  },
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
    await nextTick();
    expect(remembered.get("root-key")).toBe(rows[0]);
    expect(remembered.get("root-id")).toBe(rows[1]);
    expect(remembered.get("react-aria-1")).toBe(rows[2]);
    wrapper.unmount();
  });

});

type TypeaheadRow = { id: string; name: string; disabled?: boolean; plain?: boolean };

const typeaheadRows: TypeaheadRow[] = [
  { id: "apple", name: "Apple" },
  { id: "avocado", name: "Avocado" },
  ...Array.from({ length: 28 }, (_, index) => ({ id: `n${index}`, name: `Name ${index}` })),
  { id: "quartz", name: "Quartz", disabled: true },
  { id: "queen", name: "Queen" },
  { id: "xenon", name: "Xenon" },
  { id: "xray", name: "X-ray" },
  { id: "yak", name: "Yak", plain: true },
  { id: "zebra", name: "Zebra" },
];

function typeaheadItem(item: TypeaheadRow) {
  const props = item.plain
    ? { id: item.id, isDisabled: Boolean(item.disabled) }
    : { id: item.id, textValue: item.name, isDisabled: Boolean(item.disabled) };
  return h(ListBox.Item, props, () => item.name);
}

type EdgeRow = { id: string; name: string; disabled?: boolean };

function edgeRows(): EdgeRow[] {
  return [
    ...Array.from({ length: 30 }, (_, index) => ({
      id: `off${index}`,
      name: `Off ${index}`,
      disabled: true,
    })),
    { id: "blocked", name: "Blocked" },
    { id: "alpha", name: "Alpha" },
    ...Array.from({ length: 20 }, (_, index) => ({ id: `mid${index}`, name: `Mid ${index}` })),
    { id: "omega", name: "Omega" },
    { id: "tail", name: "Tail", disabled: true },
    { id: "sealed", name: "Sealed" },
  ];
}

function edgeCatalog(extra: Record<string, unknown> = {}) {
  const rows = edgeRows();
  return defineComponent({
    setup() {
      return () =>
        h("div", [
          h("button", { id: "before", type: "button" }, () => "Before"),
          h(
            Virtualizer,
            { layout: ListLayout, layoutOptions: { rowHeight: 50 } },
            () =>
              h(
                ListBox,
                {
                  "aria-label": "Rows",
                  disabledKeys: ["blocked", "sealed"],
                  style: { height: "200px", overflow: "auto" },
                  ...extra,
                },
                () =>
                  h(ListBox.Collection, { items: rows }, {
                    default: ({ item }: { item: EdgeRow }) =>
                      h(
                        ListBox.Item,
                        { id: item.id, textValue: item.name, isDisabled: Boolean(item.disabled) },
                        () => item.name,
                      ),
                  }),
              ),
          ),
          h("button", { id: "after", type: "button" }, () => "After"),
        ]);
    },
  });
}

type HoleMode =
  | "value"
  | "null"
  | "false"
  | "true"
  | "label"
  | "false-label"
  | "true-label"
  | "plain"
  | "text"
  | "comment"
  | "number"
  | "number-label"
  | "digits";

type HoleRow = { id: string; name: string; mode: HoleMode };

function holeRows(): HoleRow[] {
  return [
    ...Array.from({ length: 36 }, (_, index) => ({
      id: `n${index}`,
      name: `Name ${index}`,
      mode: "value" as const,
    })),
    { id: "null-hole", name: "Apple", mode: "null" },
    { id: "false-hole", name: "Apple", mode: "false" },
    { id: "true-hole", name: "Apple", mode: "true" },
    { id: "null-label", name: "Yak", mode: "label" },
    { id: "false-label", name: "Pear", mode: "false-label" },
    { id: "true-label", name: "Quince", mode: "true-label" },
    { id: "number", name: "123", mode: "number" },
    { id: "number-label", name: "Umbrella", mode: "number-label" },
    { id: "lone", name: "Apple", mode: "plain" },
    { id: "text", name: "Berry", mode: "text" },
    { id: "comment", name: "Zebra", mode: "comment" },
    { id: "digits", name: "123", mode: "digits" },
  ];
}

function holeItem(item: HoleRow) {
  if (item.mode === "value" || item.mode === "plain") {
    const props = item.mode === "value" ? { id: item.id, textValue: item.name } : { id: item.id };
    return h(ListBox.Item, props, () => item.name);
  }
  if (item.mode === "null") return h(ListBox.Item, { id: item.id }, () => [null, item.name]);
  if (item.mode === "false") return h(ListBox.Item, { id: item.id }, () => [false, item.name]);
  if (item.mode === "true") return h(ListBox.Item, { id: item.id }, () => [true, item.name]);
  if (item.mode === "label" || item.mode === "false-label" || item.mode === "true-label") {
    const hole = item.mode === "label" ? null : item.mode === "false-label" ? false : true;
    return h(ListBox.Item, { id: item.id, "aria-label": item.name }, () => [hole, "Apple"]);
  }
  if (item.mode === "number") return h(ListBox.Item, { id: item.id }, () => 123);
  if (item.mode === "number-label") {
    return h(ListBox.Item, { id: item.id, "aria-label": item.name }, () => 123);
  }
  if (item.mode === "text") {
    return h(ListBox.Item, { id: item.id }, () => [createTextVNode(item.name)]);
  }
  if (item.mode === "comment") {
    return h(ListBox.Item, { id: item.id }, () => [
      createCommentVNode("note"),
      createTextVNode(item.name),
    ]);
  }
  return h(ListBox.Item, { id: item.id }, () => [createTextVNode(item.name)]);
}

function holeCatalog() {
  const rows = holeRows();
  return defineComponent({
    setup() {
      return () =>
        h(
          Virtualizer,
          { layout: ListLayout, layoutOptions: { rowHeight: 50 } },
          () =>
            h(
              ListBox,
              { "aria-label": "Rows", style: { height: "200px", overflow: "auto" } },
              () =>
                h(ListBox.Collection, { items: rows }, {
                  default: ({ item }: { item: HoleRow }) => holeItem(item),
                }),
            ),
        );
    },
  });
}

function typeaheadCollection(extra: { disabledKeys?: string[] } = {}) {
  return defineComponent({
    setup() {
      return () =>
        h(
          Virtualizer,
          { layout: ListLayout, layoutOptions: { rowHeight: 50 } },
          () =>
            h(
              ListBox,
              {
                "aria-label": "Rows",
                disabledKeys: extra.disabledKeys,
                style: { height: "200px", overflow: "auto" },
              },
              () =>
                h(ListBox.Collection, { items: typeaheadRows }, {
                  default: ({ item }: { item: TypeaheadRow }) => typeaheadItem(item),
                }),
            ),
        );
    },
  });
}

function typeaheadItems() {
  return defineComponent({
    setup() {
      return () =>
        h(
          Virtualizer,
          { layout: ListLayout, layoutOptions: { rowHeight: 50 } },
          () =>
            h(
              ListBox,
              {
                "aria-label": "Rows",
                items: typeaheadRows,
                style: { height: "200px", overflow: "auto" },
              },
              {
                default: ({ item }: { item: TypeaheadRow }) => typeaheadItem(item),
              },
            ),
        );
    },
  });
}

type InferredRow = {
  key?: string;
  id?: string | number;
  name: string;
  elementId?: string;
  vueKey?: string;
};

function inferredItem(item: InferredRow) {
  const props: Record<string, unknown> = { textValue: item.name };
  if (item.elementId != null) props.id = item.elementId;
  if (item.vueKey != null) props.key = item.vueKey;
  return h(ListBox.Item, props, () => item.name);
}

function inferredItems(rows: readonly InferredRow[]) {
  return defineComponent({
    setup() {
      return () =>
        h(
          Virtualizer,
          { layout: ListLayout, layoutOptions: { rowHeight: 50 } },
          () =>
            h(
              ListBox,
              {
                "aria-label": "Rows",
                items: rows,
                style: { height: "200px", overflow: "auto" },
              },
              {
                default: ({ item }: { item: InferredRow }) => inferredItem(item),
              },
            ),
        );
    },
  });
}

function inferredCollection(rows: readonly InferredRow[]) {
  return defineComponent({
    setup() {
      return () =>
        h(
          Virtualizer,
          { layout: ListLayout, layoutOptions: { rowHeight: 50 } },
          () =>
            h(
              ListBox,
              {
                "aria-label": "Rows",
                style: { height: "200px", overflow: "auto" },
              },
              () =>
                h(ListBox.Collection, { items: rows }, {
                  default: ({ item }: { item: InferredRow }) => inferredItem(item),
                }),
            ),
        );
    },
  });
}

function focusedRow(wrapper: {
  findAll: (selector: string) => {
    text: () => string;
    attributes: (name: string) => string | undefined;
    element: Element;
  }[];
}) {
  return wrapper
    .findAll("[data-slot='list-box-item']")
    .find((item) => item.attributes("data-focused") === "true");
}

function focusedInView(list: HTMLElement, item: HTMLElement | undefined) {
  const box = item?.parentElement as HTMLElement | null;
  if (!box) return false;
  const y = Number(box.dataset.layoutY);
  const height = Number(box.dataset.layoutHeight);
  const viewport = list.clientHeight || 320;
  return y >= list.scrollTop && y + height <= list.scrollTop + viewport + 0.5;
}

type VirtualRow = { id: string; name: string };

function virtualRows(): VirtualRow[] {
  return [
    { id: "apple", name: "Apple" },
    ...Array.from({ length: 40 }, (_, index) => ({ id: `n${index}`, name: `Name ${index}` })),
    { id: "zebra", name: "Zebra" },
  ];
}

function virtualItemsList(
  rows: VirtualRow[],
  tick: { value: number },
  dependencies?: { value: unknown[] },
) {
  return defineComponent({
    setup() {
      return () => {
        void tick.value;
        return h(
          Virtualizer,
          { layout: ListLayout, layoutOptions: { rowHeight: 50 } },
          () =>
            h(
              ListBox,
              {
                "aria-label": "Rows",
                items: rows,
                dependencies: dependencies?.value,
                style: { height: "200px", overflow: "auto" },
              },
              {
                default: ({ item }: { item: VirtualRow }) =>
                  h(ListBox.Item, { id: item.id, textValue: item.name }, () => item.name),
              },
            ),
        );
      };
    },
  });
}

function primitiveRows(last: unknown): readonly unknown[] {
  return ["apple", ...Array.from({ length: 40 }, (_, index) => `n${index}`), last];
}

function primitiveLabels(
  items: readonly unknown[],
  overrides: Record<string, string>,
): Record<string, string> {
  const labels: Record<string, string> = {};
  for (const item of items) {
    const id = String(item);
    labels[id] = id === "apple" ? "Apple" : `Name ${id}`;
  }
  return { ...labels, ...overrides };
}

function metaCacheList(options: {
  mode: "items" | "collection";
  items: { value: readonly unknown[] };
  tick: { value: number };
  dependencies?: { value: unknown[] | undefined };
  collectionDependencies?: { value: unknown[] | undefined };
  text?: (item: unknown) => string;
  id?: (item: unknown) => string | number;
}) {
  const text = options.text ?? ((item: unknown) => (item as VirtualRow).name);
  const id = options.id ?? ((item: unknown) => (item as VirtualRow).id);
  return defineComponent({
    setup() {
      return () => {
        void options.tick.value;
        const renderItem = (item: unknown) =>
          h(ListBox.Item, { id: id(item), textValue: text(item) }, () => text(item));
        const listProps: Record<string, unknown> = {
          "aria-label": "Rows",
          style: { height: "200px", overflow: "auto" },
        };
        if (options.dependencies) listProps.dependencies = options.dependencies.value;
        if (options.mode === "items") {
          listProps.items = options.items.value;
          return h(
            Virtualizer,
            { layout: ListLayout, layoutOptions: { rowHeight: 50 } },
            () =>
              h(ListBox, listProps, {
                default: ({ item }: { item: unknown }) => renderItem(item),
              }),
          );
        }
        const collectionProps: Record<string, unknown> = { items: options.items.value };
        if (options.collectionDependencies) {
          collectionProps.dependencies = options.collectionDependencies.value;
        }
        return h(
          Virtualizer,
          { layout: ListLayout, layoutOptions: { rowHeight: 50 } },
          () =>
            h(ListBox, listProps, () =>
              h(ListBox.Collection, collectionProps, {
                default: ({ item }: { item: unknown }) => renderItem(item),
              }),
            ),
        );
      };
    },
  });
}

function virtualCollectionList(rows: VirtualRow[], tick: { value: number }) {
  return defineComponent({
    setup() {
      return () => {
        void tick.value;
        return h(
          Virtualizer,
          { layout: ListLayout, layoutOptions: { rowHeight: 50 } },
          () =>
            h(
              ListBox,
              { "aria-label": "Rows", style: { height: "200px", overflow: "auto" } },
              () =>
                h(ListBox.Collection, { items: rows }, {
                  default: ({ item }: { item: VirtualRow }) =>
                    h(ListBox.Item, { id: item.id, textValue: item.name }, () => item.name),
                }),
            ),
        );
      };
    },
  });
}

async function typeahead(
  wrapper: { get: (selector: string) => { element: Element } },
  letter: string,
) {
  const list = wrapper.get("[data-slot='list-box']").element as HTMLElement;
  list.focus();
  await nextTick();
  list.dispatchEvent(new KeyboardEvent("keydown", { key: letter, bubbles: true }));
  await nextTick();
  await nextTick();
}
