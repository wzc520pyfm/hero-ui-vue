import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";
import { Header } from "../header";
import { ListLayout, Virtualizer } from "../table";
import { ListBox } from "./index";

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
    expect(wrapper.findAll("[data-slot='header']").map((header) => header.text())).toEqual(["B"]);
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
    expect(kept?.attributes("id")).toBe("1");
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
});
