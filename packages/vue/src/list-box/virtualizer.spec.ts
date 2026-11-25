import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick } from "vue";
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
    expect((items[0].element as HTMLElement).style.height).toBe("50px");
    expect((items[0].element as HTMLElement).style.position).toBe("absolute");
    const content = wrapper.get("[data-slot='list-box']").element.firstElementChild as HTMLElement;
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
    expect((wrapper.get("[data-slot='header']").element as HTMLElement).style.height).toBe("28px");
    expect((wrapper.get("[data-slot='list-box-load-more']").element as HTMLElement).style.height).toBe("36px");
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
    expect((wrapper.get("[data-slot='header']").element as HTMLElement).style.height).toBe("48px");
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
    // Header A is 30px, so the first row does not start at 0.
    expect((rowA?.element as HTMLElement).style.top).toBe("30px");

    list.scrollTop = 400;
    list.dispatchEvent(new Event("scroll"));
    await nextTick();
    expect(itemNames(wrapper)).toContain("B0");
    expect(itemNames(wrapper)).not.toContain("A0");
    expect(wrapper.findAll("[data-slot='header']").map((header) => header.text())).toEqual(["B"]);
    const sectionB = wrapper
      .findAll("[role='group']")
      .find((section) => section.text().includes("B0"));
    expect((sectionB?.element as HTMLElement).style.position).toBe("absolute");
    expect((sectionB?.element as HTMLElement).style.top).toBe("530px");
    const rowB = wrapper
      .findAll("[data-slot='list-box-item']")
      .find((item) => item.text() === "B0");
    expect((rowB?.element as HTMLElement).style.top).toBe("30px");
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
});
