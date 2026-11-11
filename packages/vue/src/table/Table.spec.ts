import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, h, ref, nextTick } from "vue";
import { Checkbox } from "../checkbox";

function SelectionCheckbox() {
  return h(Checkbox, { slot: "selection" }, () =>
    h(Checkbox.Content, null, () =>
      h(Checkbox.Control, null, () => h(Checkbox.Indicator)),
    ),
  );
}
import { Table, type SortDescriptor } from "./Table";
import type { Selection } from "../selection/keys";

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

const people = [
  { id: "1", name: "Kate Moore", role: "CEO" },
  { id: "2", name: "John Doe", role: "Engineer" },
  { id: "3", name: "Jane Smith", role: "Designer" },
];

const columns = [
  { id: "name", name: "Name" },
  { id: "role", name: "Role" },
];

function BasicTable(props: Record<string, unknown> = {}, contentProps: Record<string, unknown> = {}) {
  return defineComponent({
    name: "BasicTable",
    setup() {
      return () =>
        h(Table, props, {
          default: () => [
            h(Table.ScrollContainer, null, () =>
              h(Table.Content, { "aria-label": "People", ...contentProps }, () => [
                h(Table.Header, null, () => [
                  h(Table.Column, { id: "name" }, () => "Name"),
                  h(Table.Column, { id: "role" }, () => "Role"),
                ]),
                h(Table.Body, null, () =>
                  people.map((person) =>
                    h(Table.Row, { id: person.id, textValue: person.name }, () => [
                      h(Table.Cell, null, () => person.name),
                      h(Table.Cell, null, () => person.role),
                    ]),
                  ),
                ),
              ]),
            ),
            h(Table.Footer, null, () => "Footer"),
          ],
        });
    },
  });
}

describe("Table", () => {
  it("renders official anatomy, data-slots, and variant classes", () => {
    const wrapper = mount(BasicTable());
    const root = wrapper.get('[data-slot="table"]');
    expect(root.classes()).toEqual(expect.arrayContaining(["table-root", "table-root--primary"]));
    expect(wrapper.get('[data-slot="table-scroll-container"]').classes()).toContain(
      "table__scroll-container",
    );
    const content = wrapper.get('[data-slot="table-content"]');
    expect(content.classes()).toContain("table__content");
    expect(content.attributes("aria-label")).toBe("People");
    expect(wrapper.get('[data-slot="table-header"]').classes()).toContain("table__header");
    expect(wrapper.get('[data-slot="table-body"]').classes()).toContain("table__body");
    expect(wrapper.findAll('[data-slot="table-column"]')).toHaveLength(2);
    expect(wrapper.findAll('[data-slot="table-row"]').length).toBeGreaterThanOrEqual(3);
    expect(wrapper.findAll('[data-slot="table-cell"]').length).toBeGreaterThanOrEqual(6);
    expect(wrapper.get('[data-slot="table-footer"]').text()).toBe("Footer");
    expect(wrapper.get('[data-slot="table-footer"]').classes()).toContain("table__footer");
    expect(wrapper.text()).toContain("Kate Moore");
  });

  it("applies the secondary variant on the root", () => {
    const wrapper = mount(BasicTable({ variant: "secondary" }));
    expect(wrapper.get('[data-slot="table"]').classes()).toContain("table-root--secondary");
  });

  it("renders dynamic Header columns and Body items through scoped slots", () => {
    const Comp = defineComponent({
      setup() {
        return () =>
          h(Table, null, () =>
            h(Table.Content, { "aria-label": "Dynamic" }, () => [
              h(Table.Header, { columns }, { default: (col: { id: string; name: string }) =>
                h(Table.Column, { id: col.id }, () => col.name),
              }),
              h(Table.Body, { items: people }, { default: (item: { id: string; name: string; role: string }) =>
                h(Table.Row, { id: item.id }, () => [
                  h(Table.Cell, null, () => item.name),
                  h(Table.Cell, null, () => item.role),
                ]),
              }),
            ]),
          );
      },
    });
    const wrapper = mount(Comp);
    expect(wrapper.text()).toContain("Name");
    expect(wrapper.text()).toContain("Designer");
    expect(wrapper.findAll('[data-slot="table-column"]')).toHaveLength(2);
    expect(wrapper.findAll("tbody [data-slot='table-row']")).toHaveLength(3);
  });

  it("renders Collection items", () => {
    const Comp = defineComponent({
      setup() {
        return () =>
          h(Table, null, () =>
            h(Table.Content, { "aria-label": "Collection" }, () => [
              h(Table.Header, null, () => h(Table.Column, { id: "name" }, () => "Name")),
              h(Table.Body, null, () =>
                h(Table.Collection, { items: people }, { default: (item: { id: string; name: string }) =>
                  h(Table.Row, { id: item.id }, () => h(Table.Cell, null, () => item.name)),
                }),
              ),
            ]),
          );
      },
    });
    const wrapper = mount(Comp);
    expect(wrapper.text()).toContain("John Doe");
    expect(wrapper.findAll("tbody [data-slot='table-row']")).toHaveLength(3);
  });

  it("shows renderEmptyState when Body items are empty", () => {
    const Comp = defineComponent({
      setup() {
        return () =>
          h(Table, null, () =>
            h(Table.Content, { "aria-label": "Empty" }, () => [
              h(Table.Header, null, () => h(Table.Column, { id: "name" }, () => "Name")),
              h(Table.Body, {
                items: [],
                renderEmptyState: () => "No rows found",
              }),
            ]),
          );
      },
    });
    const wrapper = mount(Comp);
    expect(wrapper.text()).toContain("No rows found");
  });

  it("sorts when a sortable column is pressed and exposes sortDirection", async () => {
    const descriptor = ref<SortDescriptor | undefined>();
    const Comp = defineComponent({
      setup() {
        return () =>
          h(Table, null, () =>
            h(
              Table.Content,
              {
                "aria-label": "Sortable",
                sortDescriptor: descriptor.value,
                "onUpdate:sortDescriptor": (value: SortDescriptor) => {
                  descriptor.value = value;
                },
                "onSortChange": (value: SortDescriptor) => {
                  descriptor.value = value;
                },
              },
              () => [
                h(Table.Header, null, () =>
                  h(
                    Table.Column,
                    { id: "name", allowsSorting: true },
                    {
                      default: (slot: { sortDirection?: string }) =>
                        h(Table.SortableColumnHeader, { sortDirection: slot.sortDirection as "ascending" | "descending" | undefined }, () => "Name"),
                    },
                  ),
                ),
                h(Table.Body, { items: people }, { default: (item: { id: string; name: string }) =>
                  h(Table.Row, { id: item.id }, () => h(Table.Cell, null, () => item.name)),
                }),
              ],
            ),
          );
      },
    });
    const wrapper = mount(Comp);
    const column = wrapper.get('[data-slot="table-column"]');
    expect(column.attributes("data-allows-sorting")).toBe("true");
    pointerClick(column.element);
    await nextTick();
    expect(descriptor.value).toEqual({ column: "name", direction: "ascending" });
    expect(wrapper.get('[data-slot="table-sortable-column-header"]').exists()).toBe(true);
    expect(wrapper.get('[data-slot="table-sortable-column-indicator"]').exists()).toBe(true);
    pointerClick(column.element);
    await nextTick();
    expect(descriptor.value).toEqual({ column: "name", direction: "descending" });
    expect(
      wrapper.get('[data-slot="table-sortable-column-indicator"]').attributes("data-direction"),
    ).toBe("descending");
  });

  it("selects rows with selectionMode, row click, and Checkbox slot=selection", async () => {
    const selected = ref<Selection>(new Set());
    const Comp = defineComponent({
      setup() {
        return () =>
          h(Table, null, () =>
            h(
              Table.Content,
              {
                "aria-label": "Selectable",
                selectionMode: "multiple",
                selectedKeys: selected.value,
                "onUpdate:selectedKeys": (value: Selection) => {
                  selected.value = value;
                },
                "onSelectionChange": (value: Selection) => {
                  selected.value = value;
                },
              },
              () => [
                h(Table.Header, null, () => [
                  h(Table.Column, { id: "select" }, () => SelectionCheckbox()),
                  h(Table.Column, { id: "name" }, () => "Name"),
                ]),
                h(Table.Body, { items: people }, { default: (item: { id: string; name: string }) =>
                  h(Table.Row, { id: item.id }, () => [
                    h(Table.Cell, null, () => SelectionCheckbox()),
                    h(Table.Cell, null, () => item.name),
                  ]),
                }),
              ],
            ),
          );
      },
    });
    const wrapper = mount(Comp);
    expect(wrapper.get('[data-slot="table-content"]').attributes("aria-multiselectable")).toBe("true");
    const rows = wrapper.findAll("tbody [data-slot='table-row']");
    expect(rows).toHaveLength(3);
    await rows[1]!.trigger("click");
    await nextTick();
    expect(selected.value).toEqual(new Set(["2"]));
    expect(rows[1]!.attributes("data-selected")).toBe("true");
    expect(rows[1]!.attributes("aria-selected")).toBe("true");

    // Select all via header checkbox
    const headerCheckbox = wrapper.get("thead [data-slot='checkbox']");
    pointerClick(headerCheckbox.get("[data-slot='checkbox-content']").element);
    await nextTick();
    expect(selected.value).toBe("all");
    expect(wrapper.findAll("tbody [data-slot='table-row'][data-selected='true']")).toHaveLength(3);

    // Unselect all
    pointerClick(headerCheckbox.get("[data-slot='checkbox-content']").element);
    await nextTick();
    expect(selected.value).toEqual(new Set());
  });

  it("uses single selection to replace the previous row", async () => {
    const selected = ref<Selection>(new Set());
    const Comp = defineComponent({
      setup() {
        return () =>
          h(Table, null, () =>
            h(
              Table.Content,
              {
                "aria-label": "Single",
                selectionMode: "single",
                selectedKeys: selected.value,
                "onUpdate:selectedKeys": (value: Selection) => {
                  selected.value = value;
                },
              },
              () => [
                h(Table.Header, null, () => h(Table.Column, { id: "name" }, () => "Name")),
                h(Table.Body, { items: people }, { default: (item: { id: string; name: string }) =>
                  h(Table.Row, { id: item.id }, () => h(Table.Cell, null, () => item.name)),
                }),
              ],
            ),
          );
      },
    });
    const wrapper = mount(Comp);
    const rows = wrapper.findAll("tbody [data-slot='table-row']");
    await rows[0]!.trigger("click");
    await nextTick();
    expect(selected.value).toEqual(new Set(["1"]));
    await rows[2]!.trigger("click");
    await nextTick();
    expect(selected.value).toEqual(new Set(["3"]));
  });
});
