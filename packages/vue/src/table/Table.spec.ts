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
import { Button } from "../button";
import { Table, type SortDescriptor } from "./Table";
import { ListLayout, TableLayout, Virtualizer, findTableScrollElement } from "./Virtualizer";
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

  it("renders isRowHeader cells as td with role=rowheader (RAC parity)", () => {
    const Comp = defineComponent({
      setup() {
        return () =>
          h(Table, null, () =>
            h(Table.Content, { "aria-label": "Row headers" }, () => [
              h(Table.Header, null, () => [
                h(Table.Column, { id: "name", isRowHeader: true }, () => "Name"),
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
          );
      },
    });
    const wrapper = mount(Comp);
    const rows = wrapper.findAll("tbody [data-slot='table-row']");
    expect(rows).toHaveLength(3);
    for (const row of rows) {
      const cells = row.findAll('[data-slot="table-cell"]');
      expect(cells).toHaveLength(2);
      const header = cells[0]!;
      const plain = cells[1]!;
      expect(header.element.tagName).toBe("TD");
      expect(header.attributes("role")).toBe("rowheader");
      expect(header.attributes("scope")).toBeUndefined();
      expect(plain.element.tagName).toBe("TD");
      expect(plain.attributes("role")).toBeUndefined();
    }
    expect(wrapper.findAll("tbody th")).toHaveLength(0);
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
    expect(wrapper.get('[data-slot="table-sortable-column-header"]').exists()).toBe(true);
    expect(wrapper.find('[data-slot="table-sortable-column-indicator"]').exists()).toBe(false);
    pointerClick(column.element);
    await nextTick();
    expect(descriptor.value).toEqual({ column: "name", direction: "ascending" });
    expect(wrapper.get('[data-slot="table-sortable-column-indicator"]').exists()).toBe(true);
    pointerClick(column.element);
    await nextTick();
    expect(descriptor.value).toEqual({ column: "name", direction: "descending" });
    expect(
      wrapper.get('[data-slot="table-sortable-column-indicator"]').attributes("data-direction"),
    ).toBe("descending");
  });

  it("hides the default sort indicator when showIndicator is false, even when sorted", async () => {
    const Comp = defineComponent({
      setup() {
        return () =>
          h(Table, null, () =>
            h(Table.Content, { "aria-label": "Hidden indicator", sortDescriptor: { column: "name", direction: "ascending" } }, () => [
              h(Table.Header, null, () =>
                h(Table.Column, { id: "name", allowsSorting: true }, {
                  default: () =>
                    h(Table.SortableColumnHeader, { sortDirection: "ascending", showIndicator: false }, () => "Name"),
                }),
              ),
              h(Table.Body, { items: people }, { default: (item: { id: string; name: string }) =>
                h(Table.Row, { id: item.id }, () => h(Table.Cell, null, () => item.name)),
              }),
            ]),
          );
      },
    });
    const wrapper = mount(Comp);
    expect(wrapper.find('[data-slot="table-sortable-column-indicator"]').exists()).toBe(false);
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


const files = [
  {
    id: "1",
    title: "Documents",
    type: "Directory",
    children: [
      {
        id: "2",
        title: "Project",
        type: "Directory",
        children: [
          { id: "3", title: "Weekly Report", type: "File", children: [] },
          { id: "4", title: "Budget", type: "File", children: [] },
        ],
      },
    ],
  },
  {
    id: "5",
    title: "Photos",
    type: "Directory",
    children: [
      { id: "6", title: "Image 1", type: "File", children: [] },
    ],
  },
];

type FileRow = (typeof files)[number];

describe("Table advanced", () => {
  it("resizes a column when ColumnResizer is dragged", async () => {
    const Comp = defineComponent({
      setup() {
        return () =>
          h(Table, null, () =>
            h(Table.ResizableContainer, null, () =>
              h(Table.Content, { "aria-label": "Resize" }, () => [
                h(Table.Header, null, () => [
                  h(Table.Column, { id: "name", defaultWidth: 200, minWidth: 80 }, () => [
                    "Name",
                    h(Table.ColumnResizer),
                  ]),
                  h(Table.Column, { id: "role", defaultWidth: 200 }, () => "Role"),
                ]),
                h(Table.Body, null, () =>
                  h(Table.Row, { id: "1" }, () => [
                    h(Table.Cell, null, () => "Kate"),
                    h(Table.Cell, null, () => "CEO"),
                  ]),
                ),
              ]),
            ),
          );
      },
    });
    const wrapper = mount(Comp);
    expect(wrapper.get('[data-slot="table-resizable-container"]').classes()).toContain(
      "table__resizable-container",
    );
    const column = wrapper.get('[data-slot="table-column"]');
    const original = column.element.getBoundingClientRect.bind(column.element);
    column.element.getBoundingClientRect = () =>
      ({ width: 200, height: 32, top: 0, left: 0, right: 200, bottom: 32, x: 0, y: 0, toJSON() {} }) as DOMRect;
    const resizer = wrapper.get('[data-slot="table-column-resizer"]');
    resizer.element.dispatchEvent(
      new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 1, clientX: 200, clientY: 10 }),
    );
    window.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, pointerId: 1, clientX: 260, clientY: 10 }));
    window.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, pointerId: 1, clientX: 260, clientY: 10 }));
    await nextTick();
    expect((column.element as HTMLElement).style.width).toBe("260px");
    expect(resizer.classes()).toContain("table__column-resizer");
    column.element.getBoundingClientRect = original;
  });

  it("expands nested rows via Button slot=chevron and expanded-keys", async () => {
    const expanded = ref<Selection>(new Set());
    const Comp = defineComponent({
      setup() {
        const renderRow = (item: FileRow) =>
          h(Table.Row, { id: item.id, textValue: item.title }, () => [
            h(Table.Cell, null, {
              default: (slot: {
                hasChildItems: boolean;
                isExpanded: boolean;
                isTreeColumn: boolean;
              }) =>
                h("span", [
                  slot.hasChildItems && slot.isTreeColumn
                    ? h(Button, { slot: "chevron", "aria-label": "Toggle row" }, () => ">")
                    : null,
                  item.title,
                ]),
            }),
            h(Table.Cell, null, () => item.type),
            h(Table.Collection, { items: item.children }, { default: (child: FileRow) => renderRow(child) }),
          ]);
        return () =>
          h(Table, null, () =>
            h(
              Table.Content,
              {
                "aria-label": "Files",
                treeColumn: "name",
                expandedKeys: expanded.value,
                "onUpdate:expandedKeys": (value: Selection) => {
                  expanded.value = value;
                },
                "onExpandedChange": (value: Selection) => {
                  expanded.value = value;
                },
              },
              () => [
                h(Table.Header, null, () => [
                  h(Table.Column, { id: "name", isRowHeader: true }, () => "Name"),
                  h(Table.Column, { id: "type" }, () => "Type"),
                ]),
                h(Table.Body, { items: files }, { default: (item: FileRow) => renderRow(item) }),
              ],
            ),
          );
      },
    });
    const wrapper = mount(Comp);
    await nextTick();
    expect(wrapper.text()).toContain("Documents");
    expect(wrapper.text()).not.toContain("Project");
    const docsRow = wrapper.findAll("tbody [data-slot='table-row']")[0]!;
    expect((docsRow.element as HTMLElement).style.getPropertyValue("--table-row-level")).toBe("1");
    const chevron = wrapper.get('[aria-label="Toggle row"]');
    pointerClick(chevron.element);
    await nextTick();
    expect(expanded.value).toEqual(new Set(["1"]));
    expect(wrapper.text()).toContain("Project");
    const project = wrapper.findAll("tbody [data-slot='table-row']").find((row) => row.text().includes("Project"))!;
    expect((project.element as HTMLElement).style.getPropertyValue("--table-row-level")).toBe("2");
    // Project has real children, so it must be expandable.
    expect(project.attributes("aria-expanded")).toBe("false");

    // Expand Project to reveal leaf rows.
    const projectChevron = project.get('[aria-label="Toggle row"]');
    pointerClick(projectChevron.element);
    await nextTick();
    expect(expanded.value).toEqual(new Set(["1", "2"]));

    const weekly = wrapper.findAll("tbody [data-slot='table-row']").find((row) => row.text().includes("Weekly Report"))!;
    const budget = wrapper.findAll("tbody [data-slot='table-row']").find((row) => row.text().includes("Budget"))!;
    // Leaf rows (empty children collection) must not be expandable.
    expect(weekly.attributes("aria-expanded")).toBeUndefined();
    expect(budget.attributes("aria-expanded")).toBeUndefined();
    expect(weekly.find('[aria-label="Toggle row"]').exists()).toBe(false);
    expect(budget.find('[aria-label="Toggle row"]').exists()).toBe(false);

    const treeCell = docsRow.findAll('[data-slot="table-cell"]')[0]!;
    // first column is tree column
    expect(treeCell.attributes("data-tree-column")).toBe("true");
  });

  it("keeps tree-column cell stable after focusing the cell (expandable)", async () => {
    const expanded = ref<Selection>(new Set());
    const Comp = defineComponent({
      setup() {
        const renderRow = (item: FileRow) =>
          h(Table.Row, { id: item.id, textValue: item.title }, () => [
            h(Table.Cell, null, {
              default: (slot: {
                hasChildItems: boolean;
                isExpanded: boolean;
                isTreeColumn: boolean;
              }) =>
                h("span", [
                  slot.hasChildItems && slot.isTreeColumn
                    ? h(Button, { slot: "chevron", "aria-label": "Toggle row" }, () => ">")
                    : null,
                  item.title,
                ]),
            }),
            h(Table.Cell, null, () => item.type),
            h(Table.Collection, { items: item.children }, { default: (child: FileRow) => renderRow(child) }),
          ]);
        return () =>
          h(Table, null, () =>
            h(
              Table.Content,
              {
                "aria-label": "Files",
                treeColumn: "name",
                expandedKeys: expanded.value,
                "onUpdate:expandedKeys": (value: Selection) => {
                  expanded.value = value;
                },
                "onExpandedChange": (value: Selection) => {
                  expanded.value = value;
                },
              },
              () => [
                h(Table.Header, null, () => [
                  h(Table.Column, { id: "name", isRowHeader: true }, () => "Name"),
                  h(Table.Column, { id: "type" }, () => "Type"),
                ]),
                h(Table.Body, { items: files }, { default: (item: FileRow) => renderRow(item) }),
              ],
            ),
          );
      },
    });
    const wrapper = mount(Comp, { attachTo: document.body });
    await nextTick();
    const docsRow = wrapper.findAll("tbody [data-slot='table-row']")[0]!;
    const treeCell = docsRow.findAll('[data-slot="table-cell"]')[0]!;
    const secondCell = docsRow.findAll('[data-slot="table-cell"]')[1]!;
    (treeCell.element as HTMLElement).focus();
    await nextTick();
    expect(treeCell.attributes("data-tree-column")).toBe("true");
    expect(treeCell.find('[aria-label="Toggle row"]').exists()).toBe(true);
    (secondCell.element as HTMLElement).focus();
    await nextTick();
    (treeCell.element as HTMLElement).focus();
    await nextTick();
    expect(treeCell.attributes("data-tree-column")).toBe("true");
    expect(treeCell.find('[aria-label="Toggle row"]').exists()).toBe(true);
    wrapper.unmount();
  });

  it("calls onLoadMore when the LoadMore sentinel intersects", async () => {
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
    const loaded = ref(0);
    const Comp = defineComponent({
      setup() {
        return () =>
          h(Table, null, () =>
            h(Table.Content, { "aria-label": "Load" }, () => [
              h(Table.Header, null, () => h(Table.Column, { id: "name" }, () => "Name")),
              h(Table.Body, null, () => [
                h(Table.Row, { id: "1" }, () => h(Table.Cell, null, () => "Kate")),
                h(Table.LoadMore, {
                  isLoading: false,
                  onLoadMore: () => {
                    loaded.value += 1;
                  },
                }, () => h(Table.LoadMoreContent, null, () => "Loading")),
              ]),
            ]),
          );
      },
    });
    const wrapper = mount(Comp);
    expect(wrapper.get('[data-slot="table-load-more"]').exists()).toBe(true);
    expect(wrapper.get('[data-slot="table-load-more-content"]').text()).toBe("Loading");
    expect(ioCallback).toBeTruthy();
    ioCallback?.([{ isIntersecting: true }]);
    await nextTick();
    expect(loaded.value).toBe(1);
    globalThis.IntersectionObserver = Original;
  });

  it("virtualizes a large Body so only a window of rows is in the DOM", async () => {
    const items = Array.from({ length: 200 }, (_, i) => ({ id: i + 1, name: `Row ${i + 1}` }));
    const Comp = defineComponent({
      setup() {
        return () =>
          h(
            Virtualizer,
            { layout: TableLayout, layoutOptions: { rowHeight: 40, headingHeight: 40 } },
            () =>
              h(Table, null, () =>
                h(Table.ScrollContainer, null, () =>
                  h(
                    Table.Content,
                    { "aria-label": "Virtual", class: "h-[200px] overflow-auto" },
                    () => [
                      h(Table.Header, null, () => h(Table.Column, { id: "name" }, () => "Name")),
                      h(Table.Body, { items }, { default: (item: { id: number; name: string }) =>
                        h(Table.Row, { id: item.id }, () => h(Table.Cell, null, () => item.name)),
                      }),
                    ],
                  ),
                ),
              ),
          );
      },
    });
    const wrapper = mount(Comp);
    await nextTick();
    const rows = wrapper.findAll('[data-slot="table-row"]');
    expect(rows.length).toBeGreaterThan(0);
    expect(rows.length).toBeLessThan(80);
    expect(wrapper.text()).toContain("Row 1");
    expect(wrapper.text()).not.toContain("Row 200");
  });

  it("lays out virtualized columns/cells with absolute positions and content height", async () => {
    const items = Array.from({ length: 100 }, (_, i) => ({
      id: i + 1,
      name: `Row ${i + 1}`,
      type: `Type ${i + 1}`,
    }));
    const Comp = defineComponent({
      setup() {
        return () =>
          h(
            Virtualizer,
            { layout: TableLayout, layoutOptions: { rowHeight: 40, headingHeight: 36 } },
            () =>
              h(Table, null, () =>
                h(Table.ScrollContainer, null, () =>
                  h(Table.Content, { "aria-label": "Virtual layout", class: "h-[300px] overflow-auto" }, () => [
                    h(Table.Header, null, () => [
                      h(Table.Column, { id: "name", minWidth: 160 }, () => "Name"),
                      h(Table.Column, { id: "type", minWidth: 220 }, () => "Type"),
                    ]),
                    h(Table.Body, { items }, {
                      default: (item: { id: number; name: string; type: string }) =>
                        h(Table.Row, { id: item.id }, () => [
                          h(Table.Cell, null, () => item.name),
                          h(Table.Cell, null, () => item.type),
                        ]),
                    }),
                  ]),
                ),
              ),
          );
      },
    });
    const wrapper = mount(Comp, { attachTo: document.body });
    await nextTick();
    const scrollContainer = wrapper.get('[data-slot="table-scroll-container"]');
    const scrollRef = scrollContainer.element as HTMLElement;
    Object.defineProperty(scrollRef, "clientHeight", { value: 300, configurable: true });
    Object.defineProperty(scrollRef, "clientWidth", { value: 740, configurable: true });
    scrollRef.dispatchEvent(new Event("scroll"));
    const contentEl = wrapper.get('[data-slot="table-content"]').element as HTMLElement;
    Object.defineProperty(contentEl, "clientHeight", { value: 300, configurable: true });
    Object.defineProperty(contentEl, "clientWidth", { value: 740, configurable: true });
    contentEl.dispatchEvent(new Event("scroll"));
    await nextTick();
    await nextTick();

    const virtualContent = wrapper.get('[data-slot="table-virtual-content"]');
    expect((virtualContent.element as HTMLElement).style.position).toBe("relative");
    expect((virtualContent.element as HTMLElement).style.height).toBe(`${36 + 100 * 40}px`);

    const header = wrapper.get('[data-slot="table-header"]');
    const colPresentationWrappers = Array.from(
      header.element.querySelectorAll('div[role="presentation"]'),
    ).filter((el) => el.querySelector('[data-slot="table-column"]')) as HTMLElement[];
    expect(colPresentationWrappers.length).toBe(2);
    expect(colPresentationWrappers[0]!.style.position).toBe("absolute");
    expect(colPresentationWrappers[1]!.style.position).toBe("absolute");
    expect(colPresentationWrappers[0]!.style.top).toBe("0px");
    expect(colPresentationWrappers[1]!.style.top).toBe("0px");
    expect(colPresentationWrappers[0]!.style.left).toBe("0px");
    expect(colPresentationWrappers[1]!.style.left).not.toBe("0px");
    expect(colPresentationWrappers[0]!.style.left).not.toBe(colPresentationWrappers[1]!.style.left);

    const firstRow = wrapper.get('[data-slot="table-body"] [data-slot="table-row"]');
    const cellWrappers = Array.from(firstRow.element.children).filter(
      (el) => (el as HTMLElement).getAttribute("role") === "presentation",
    ) as HTMLElement[];
    expect(cellWrappers.length).toBe(2);
    expect(cellWrappers[0]!.style.position).toBe("absolute");
    expect(cellWrappers[1]!.style.position).toBe("absolute");
    expect(cellWrappers[0]!.style.top).toBe("0px");
    expect(cellWrappers[1]!.style.top).toBe("0px");
    expect(cellWrappers[0]!.style.left).toBe("0px");
    expect(cellWrappers[1]!.style.left).not.toBe("0px");

    wrapper.unmount();
  });

  it("keeps virtualization layout stable when a cell is focused (3 columns)", async () => {
    const items = Array.from({ length: 100 }, (_, i) => ({
      id: i + 1,
      name: `Row ${i + 1}`,
      type: `Type ${i + 1}`,
      date: `2026-01-${String((i % 28) + 1).padStart(2, "0")}`,
    }));
    const Comp = defineComponent({
      setup() {
        return () =>
          h(
            Virtualizer,
            { layout: TableLayout, layoutOptions: { rowHeight: 40, headingHeight: 36 } },
            () =>
              h(Table, null, () =>
                h(Table.ScrollContainer, null, () =>
                  h(Table.Content, { "aria-label": "Virtual layout focus", class: "h-[300px] overflow-auto" }, () => [
                    h(Table.Header, null, () => [
                      h(Table.Column, { id: "name", isRowHeader: true, minWidth: 160 }, () => "Name"),
                      h(Table.Column, { id: "type", minWidth: 220 }, () => "Type"),
                      h(Table.Column, { id: "date", minWidth: 240 }, () => "Date"),
                    ]),
                    h(Table.Body, { items }, {
                      default: (item: { id: number; name: string; type: string; date: string }) =>
                        h(Table.Row, { id: item.id }, () => [
                          h(Table.Cell, null, () => item.name),
                          h(Table.Cell, null, () => item.type),
                          h(Table.Cell, null, () => item.date),
                        ]),
                    }),
                  ]),
                ),
              ),
          );
      },
    });
    const wrapper = mount(Comp, { attachTo: document.body });
    await nextTick();
    const scrollContainer = wrapper.get('[data-slot="table-scroll-container"]');
    const scrollRef = scrollContainer.element as HTMLElement;
    Object.defineProperty(scrollRef, "clientHeight", { value: 300, configurable: true });
    Object.defineProperty(scrollRef, "clientWidth", { value: 740, configurable: true });
    scrollRef.dispatchEvent(new Event("scroll"));
    const contentEl = wrapper.get('[data-slot="table-content"]').element as HTMLElement;
    Object.defineProperty(contentEl, "clientHeight", { value: 300, configurable: true });
    Object.defineProperty(contentEl, "clientWidth", { value: 740, configurable: true });
    contentEl.dispatchEvent(new Event("scroll"));
    await nextTick();
    await nextTick();

    const firstRow = wrapper.get('[data-slot="table-body"] [data-slot="table-row"]');
    const cellWrappers = Array.from(firstRow.element.children).filter(
      (el) => (el as HTMLElement).getAttribute("role") === "presentation",
    ) as HTMLElement[];
    expect(cellWrappers.length).toBe(3);
    const before = cellWrappers.map((el) => ({ left: el.style.left, width: el.style.width }));

    const cells = firstRow.findAll('[data-slot="table-cell"]');
    expect(cells.length).toBe(3);
    // Focus 2nd cell, then 1st cell
    (cells[1]!.element as HTMLElement).focus();
    await nextTick();
    (cells[0]!.element as HTMLElement).focus();
    await nextTick();

    const cellWrappersAfter = Array.from(firstRow.element.children).filter(
      (el) => (el as HTMLElement).getAttribute("role") === "presentation",
    ) as HTMLElement[];
    expect(cellWrappersAfter.length).toBe(3);
    cellWrappersAfter.forEach((el, i) => {
      expect(el.style.left).toBe(before[i]!.left);
      expect(el.style.width).toBe(before[i]!.width);
    });
    // first cell keeps role="rowheader"
    expect(cells[0]!.attributes("role")).toBe("rowheader");

    wrapper.unmount();
  });

  it("applies inline width 100% to the table-layout Virtualizer root but not to the list-layout root", async () => {
    function mountVirtual(layout: unknown, style?: Record<string, string>) {
      return mount(
        defineComponent({
          setup() {
            return () => h(Virtualizer, { layout, style }, () => h("div", null, "content"));
          },
        }),
      );
    }
    const tableWrapper = mountVirtual(TableLayout, { color: "red" });
    await nextTick();
    const tableRoot = tableWrapper.get('[data-slot="virtualizer"]').element as HTMLElement;
    expect(tableRoot.style.width).toBe("100%");
    expect(tableRoot.style.color).toBe("red");
    tableWrapper.unmount();

    const listWrapper = mountVirtual(ListLayout, { color: "red" });
    await nextTick();
    const listRoot = listWrapper.get('[data-slot="virtualizer"]').element as HTMLElement;
    expect(listRoot.style.width).toBe("");
    expect(listRoot.style.color).toBe("red");
    expect(listRoot.getAttribute("style")).not.toContain("width:100%");
    listWrapper.unmount();
  });

  it("distributes flex column widths with min constraints (clientWidth 700, mins 160/220/240)", async () => {
    const items = Array.from({ length: 100 }, (_, i) => ({ id: i + 1, name: `Row ${i + 1}`, type: `Type ${i + 1}` }));
    const Comp = defineComponent({
      setup() {
        return () =>
          h(
            Virtualizer,
            { layout: TableLayout, layoutOptions: { rowHeight: 40, headingHeight: 36 } },
            () =>
              h(Table, null, () =>
                h(Table.ScrollContainer, null, () =>
                  h(Table.Content, { "aria-label": "Virtual widths", class: "h-[300px] overflow-auto" }, () => [
                    h(Table.Header, null, () => [
                      h(Table.Column, { id: "name", minWidth: 160 }, () => "Name"),
                      h(Table.Column, { id: "type", minWidth: 220 }, () => "Type"),
                      h(Table.Column, { id: "extra", minWidth: 240 }, () => "Extra"),
                    ]),
                    h(Table.Body, { items }, {
                      default: (item: { id: number; name: string; type: string }) =>
                        h(Table.Row, { id: item.id }, () => [
                          h(Table.Cell, null, () => item.name),
                          h(Table.Cell, null, () => item.type),
                          h(Table.Cell, null, () => "Extra"),
                        ]),
                    }),
                  ]),
                ),
              ),
          );
      },
    });
    const wrapper = mount(Comp, { attachTo: document.body });
    await nextTick();
    const scrollContainer = wrapper.get('[data-slot="table-scroll-container"]');
    const scrollRef = scrollContainer.element as HTMLElement;
    Object.defineProperty(scrollRef, "clientHeight", { value: 300, configurable: true });
    Object.defineProperty(scrollRef, "clientWidth", { value: 700, configurable: true });
    scrollRef.dispatchEvent(new Event("scroll"));
    const contentEl = wrapper.get('[data-slot="table-content"]').element as HTMLElement;
    Object.defineProperty(contentEl, "clientHeight", { value: 300, configurable: true });
    Object.defineProperty(contentEl, "clientWidth", { value: 700, configurable: true });
    contentEl.dispatchEvent(new Event("scroll"));
    await nextTick();
    await nextTick();

    const header = wrapper.get('[data-slot="table-header"]');
    const colWrappers = Array.from(header.element.querySelectorAll('div[role="presentation"]')).filter(
      (el) => el.querySelector('[data-slot="table-column"]'),
    ) as HTMLElement[];
    expect(colWrappers).toHaveLength(3);
    expect(colWrappers.map((el) => el.style.width)).toEqual(["230px", "230px", "240px"]);
    expect(colWrappers.map((el) => el.style.left)).toEqual(["0px", "230px", "460px"]);
    wrapper.unmount();
  });

  it("applies official fixed-row-height layoutOptions to header, rows, and the visible window", async () => {
    const items = Array.from({ length: 200 }, (_, i) => ({ id: i + 1, name: `Row ${i + 1}` }));
    function mountWith(options: { rowHeight: number; headingHeight: number }) {
      return mount(
        defineComponent({
          setup() {
            return () =>
              h(
                Virtualizer,
                { layout: TableLayout, layoutOptions: options },
                () =>
                  h(Table, null, () =>
                    h(Table.ScrollContainer, null, () =>
                      h(Table.Content, { "aria-label": "Layout", class: "h-[200px] overflow-auto" }, () => [
                        h(Table.Header, null, () => h(Table.Column, { id: "name" }, () => "Name")),
                        h(Table.Body, { items }, { default: (item: { id: number; name: string }) =>
                          h(Table.Row, { id: item.id }, () => h(Table.Cell, null, () => item.name)),
                        }),
                      ]),
                    ),
                  ),
              );
          },
        }),
      );
    }
    const short = mountWith({ rowHeight: 20, headingHeight: 30 });
    const tall = mountWith({ rowHeight: 80, headingHeight: 60 });
    await nextTick();
    expect((short.get('[data-slot="table-header"]').element as HTMLElement).style.height).toBe("30px");
    expect((tall.get('[data-slot="table-header"]').element as HTMLElement).style.height).toBe("60px");
    const shortRow = short.get(" [data-slot='table-body'] [data-slot='table-row']");
    const tallRow = tall.get(" [data-slot='table-body'] [data-slot='table-row']");
    expect((shortRow.element as HTMLElement).style.height).toBe("20px");
    expect((tallRow.element as HTMLElement).style.height).toBe("80px");
    const shortCount = short.findAll("[data-slot='table-body'] [data-slot='table-row']").length;
    const tallCount = tall.findAll("[data-slot='table-body'] [data-slot='table-row']").length;
    expect(shortCount).toBeGreaterThan(tallCount);
    expect(tallCount).toBeGreaterThan(0);
    expect(short.text()).not.toContain("Row 200");
    short.unmount();
    tall.unmount();
  });


  it("follows the inner table-content scroll when the outer scroll container only looks scrollable", async () => {
    const items = Array.from({ length: 1000 }, (_, i) => ({ id: i + 1, name: `User ${i + 1}` }));
    const Comp = defineComponent({
      setup() {
        return () =>
          h(
            Virtualizer,
            { layout: TableLayout, layoutOptions: { headingHeight: 42, rowHeight: 42 } },
            () =>
              h(Table, null, () =>
                h(Table.ScrollContainer, null, () =>
                  h(Table.Content, { "aria-label": "Virtual scroll", class: "h-[300px] overflow-auto" }, () => [
                    h(Table.Header, null, () => h(Table.Column, { id: "name" }, () => "Name")),
                    h(Table.Body, { items }, { default: (item: { id: number; name: string }) =>
                      h(Table.Row, { id: item.id }, () => h(Table.Cell, null, () => item.name)),
                    }),
                  ]),
                ),
              ),
          );
      },
    });

    // Chrome computes overflow-y to `auto` on `.table__scroll-container` because
    // `overflow-x: auto` is set, yet the wrapper has no vertical overflow
    // (scrollHeight === clientHeight). Only the inner `table-content` scrolls
    // (scrollHeight 42042, clientHeight 285). happy-dom has no layout, so fake it
    // per data-slot before mounting, so the Virtualizer binds on mount.
    const fakeSizes: Record<string, Record<string, number>> = {
      "table-scroll-container": { clientHeight: 300, scrollHeight: 300, clientWidth: 952, offsetWidth: 952 },
      "table-content": { clientHeight: 285, scrollHeight: 42042, clientWidth: 937, offsetWidth: 952 },
    };
    const restorers: Array<() => void> = [];
    for (const prop of ["clientHeight", "scrollHeight", "clientWidth", "offsetWidth"]) {
      let owner: object | null = HTMLElement.prototype;
      while (owner && !Object.getOwnPropertyDescriptor(owner, prop)) owner = Object.getPrototypeOf(owner);
      const descriptor = Object.getOwnPropertyDescriptor(owner!, prop)!;
      Object.defineProperty(owner!, prop, {
        configurable: true,
        get(this: HTMLElement) {
          const fake = fakeSizes[this.dataset?.slot ?? ""]?.[prop];
          return fake ?? descriptor.get!.call(this);
        },
      });
      restorers.push(() => Object.defineProperty(owner!, prop, descriptor));
    }
    const originalGetComputedStyle = window.getComputedStyle;
    window.getComputedStyle = ((el: Element, pseudo?: string) => {
      const style = originalGetComputedStyle.call(window, el, pseudo);
      const slot = (el as HTMLElement).dataset?.slot;
      if (slot !== "table-scroll-container" && slot !== "table-content") return style;
      return new Proxy(style, {
        get(target, key) {
          if (key === "overflowX" || key === "overflowY") return "auto";
          if (key === "overflow") return "";
          const value = Reflect.get(target, key);
          return typeof value === "function" ? value.bind(target) : value;
        },
      });
    }) as typeof window.getComputedStyle;

    try {
      const wrapper = mount(Comp, { attachTo: document.body });
      await nextTick();
      const virtualizerRoot = wrapper.get('[data-slot="virtualizer"]').element as HTMLElement;
      const content = wrapper.get('[data-slot="table-content"]').element as HTMLElement;
      expect(findTableScrollElement(virtualizerRoot)).toBe(content);

      const rowNames = () =>
        wrapper
          .findAll('[data-slot="table-body"] [data-slot="table-row"]')
          .map((row) => row.text().trim());
      expect(rowNames()).toContain("User 1");

      content.scrollTop = 20000;
      content.dispatchEvent(new Event("scroll"));
      await nextTick();
      await nextTick();

      const rows = wrapper.findAll('[data-slot="table-body"] [data-slot="table-row"]');
      expect(rows.length).toBeGreaterThan(0);
      expect(rows.length).toBeLessThan(40);
      const tops = rows.map((row) => Number.parseFloat((row.element as HTMLElement).style.top));
      // scrollTop 20000 with a 42px heading and 42px rows lands around row index 475.
      expect(Math.min(...tops)).toBeGreaterThan(15000);
      expect(rowNames()).not.toContain("User 1");
      expect(rowNames().some((name) => /^User 4\d\d$/.test(name))).toBe(true);
      wrapper.unmount();
    } finally {
      window.getComputedStyle = originalGetComputedStyle;
      for (const restore of restorers) restore();
    }
  });

  it("flips cell arrow keys under RTL when keyboardNavigationBehavior is arrow", async () => {
    const wrapper = mount(BasicTable({}, { keyboardNavigationBehavior: "arrow" }), {
      attachTo: document.body,
    });
    await nextTick();
    const root = wrapper.get('[data-slot="table-content"]').element as HTMLElement;
    const original = window.getComputedStyle;
    window.getComputedStyle = ((el: Element, pseudo?: string) => {
      const style = original.call(window, el, pseudo);
      if (el === root) {
        return new Proxy(style, {
          get(target, prop) {
            if (prop === "direction") return "rtl";
            const value = Reflect.get(target, prop);
            return typeof value === "function" ? value.bind(target) : value;
          },
        });
      }
      return style;
    }) as typeof window.getComputedStyle;
    const firstRow = wrapper.findAll("[data-slot='table-row']").find((row) =>
      row.findAll("[data-slot='table-cell']").length > 0,
    )!;
    const cells = firstRow.findAll("[data-slot='table-cell']");
    (cells[0]!.element as HTMLElement).focus();
    cells[0]!.element.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true }));
    await nextTick();
    expect(document.activeElement).toBe(cells[1]!.element);
    window.getComputedStyle = original;
    wrapper.unmount();
  });
});
