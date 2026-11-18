import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";
import { Button } from "../button";
import type { Key, Selection } from "../selection/keys";
import { Table } from "./Table";
import { TableLayout, Virtualizer } from "./Virtualizer";
import {
  dropPositionForPointer,
  useDragAndDrop,
  type DragAndDropOptions,
  type TableItemDropEvent,
  type TableReorderEvent,
} from "./drag-and-drop";

const files = [
  { id: 1, name: "Games", type: "File folder", date: "6/7/2020" },
  { id: 2, name: "Program Files", type: "File folder", date: "4/7/2021" },
  { id: 3, name: "bootmgr", type: "System file", date: "11/20/2010" },
];

function rect(top: number, height: number): DOMRect {
  return {
    top,
    bottom: top + height,
    left: 0,
    right: 120,
    width: 120,
    height,
    x: 0,
    y: top,
    toJSON() {
      return {};
    },
  } as DOMRect;
}

function mockRowRects(root: ParentNode) {
  const rows = root.querySelectorAll<HTMLElement>("[data-slot='table-row']");
  rows.forEach((row, index) => {
    const top = index * 40;
    row.getBoundingClientRect = () => rect(top, 40);
  });
}

function pointer(target: Element, type: string, clientY: number, pointerId = 1) {
  target.dispatchEvent(
    new PointerEvent(type, {
      bubbles: true,
      cancelable: true,
      button: 0,
      pointerId,
      pointerType: "mouse",
      clientX: 8,
      clientY,
    }),
  );
}

function ReorderTable(options: {
  hooks?: DragAndDropOptions | null;
  selectedKeys?: Selection;
  disabledId?: number;
  virtualThickness?: number;
} = {}) {
  const reorderEvents: TableReorderEvent[] = [];
  const itemDropEvents: TableItemDropEvent[] = [];
  const getItemCalls: Set<Key>[] = [];
  const provided = options.hooks === undefined ? {} : options.hooks;
  const hooks =
    provided === null
      ? undefined
      : useDragAndDrop({
          getItems(keys) {
            getItemCalls.push(keys);
            return provided.getItems
              ? provided.getItems(keys)
              : [...keys].map((key) => ({ "text/plain": String(key) }));
          },
          onReorder(event) {
            reorderEvents.push(event);
            provided.onReorder?.(event);
          },
          ...(provided.onItemDrop
            ? {
                onItemDrop(event: TableItemDropEvent) {
                  itemDropEvents.push(event);
                  provided.onItemDrop?.(event);
                },
              }
            : {}),
        }).dragAndDropHooks.value;

  const Comp = defineComponent({
    setup() {
      const selected = ref<Selection>(options.selectedKeys ?? new Set());
      return () => {
        const table = h(Table, null, () =>
          h(Table.ScrollContainer, null, () =>
            h(
              Table.Content,
              {
                "aria-label": "Files",
                selectionMode: "multiple",
                selectedKeys: selected.value,
                "onUpdate:selectedKeys": (value: Selection) => {
                  selected.value = value;
                },
                dragAndDropHooks: hooks,
              },
              () => [
                h(Table.Header, null, () => [
                  h(Table.Column, { id: "drag" }, () => ""),
                  h(Table.Column, { id: "name", isRowHeader: true }, () => "Name"),
                ]),
                h(Table.Body, { items: files }, {
                  default: (item: (typeof files)[number]) =>
                    h(
                      Table.Row,
                      { id: item.id, textValue: item.name, isDisabled: item.id === options.disabledId },
                      () => [
                        h(Table.Cell, null, () =>
                          h(Button, { slot: "drag", "aria-label": `Reorder ${item.name}` }, () => "≡"),
                        ),
                        h(Table.Cell, null, () => item.name),
                      ],
                    ),
                }),
              ],
            ),
          ),
        );
        if (options.virtualThickness == null) return table;
        return h(
          Virtualizer,
          { layout: TableLayout, layoutOptions: { dropIndicatorThickness: options.virtualThickness, rowHeight: 40, headingHeight: 0 } },
          () => table,
        );
      };
    },
  });

  return { Comp, reorderEvents, itemDropEvents, getItemCalls };
}

describe("dropPositionForPointer", () => {
  it("splits a row into before and after when item drops are off", () => {
    expect(dropPositionForPointer({ clientY: 10, top: 0, height: 40, allowsOnItemDrop: false })).toBe("before");
    expect(dropPositionForPointer({ clientY: 30, top: 0, height: 40, allowsOnItemDrop: false })).toBe("after");
  });

  it("uses the middle band as an on-item target when onItemDrop is enabled", () => {
    expect(dropPositionForPointer({ clientY: 20, top: 0, height: 40, allowsOnItemDrop: true })).toBe("on");
    expect(dropPositionForPointer({ clientY: 4, top: 0, height: 40, allowsOnItemDrop: true })).toBe("before");
    expect(dropPositionForPointer({ clientY: 36, top: 0, height: 40, allowsOnItemDrop: true })).toBe("after");
  });
});

describe("Table drag and drop", () => {
  it("reorders on pointer drop and shows dragging plus a drop indicator", async () => {
    const { Comp, reorderEvents, getItemCalls } = ReorderTable({});
    const wrapper = mount(Comp);
    mockRowRects(wrapper.element);
    const handle = wrapper.get("[aria-label='Reorder Games']").element;
    expect(handle.getAttribute("slot")).toBe("drag");

    pointer(handle, "pointerdown", 10);
    pointer(document, "pointermove", 100);
    await nextTick();

    expect(getItemCalls).toHaveLength(1);
    expect([...getItemCalls[0]!]).toEqual([1]);
    const dragged = wrapper.get("[data-key='1']");
    expect(dragged.attributes("data-dragging")).toBe("true");
    expect(wrapper.find("[data-key='2']").attributes("data-dragging")).toBeUndefined();
    const indicator = wrapper.get("[data-slot='table-drop-indicator']");
    expect(indicator.attributes("data-drop-target")).toBe("true");
    expect(indicator.attributes("style")).toContain("height: 2px");
    expect(indicator.element.compareDocumentPosition(wrapper.get("[data-key='3']").element) & Node.DOCUMENT_POSITION_PRECEDING).toBeTruthy();

    pointer(document, "pointerup", 100);
    await nextTick();

    expect(reorderEvents).toHaveLength(1);
    expect([...reorderEvents[0]!.keys]).toEqual([1]);
    expect(reorderEvents[0]!.target).toEqual({ type: "item", key: 3, dropPosition: "after" });
    expect(wrapper.find("[data-dragging]").exists()).toBe(false);
    expect(wrapper.find("[data-slot='table-drop-indicator']").exists()).toBe(false);
  });

  it("uses TableLayout dropIndicatorThickness for the indicator", async () => {
    const { Comp } = ReorderTable({ virtualThickness: 8 });
    const wrapper = mount(Comp);
    mockRowRects(wrapper.element);
    const handle = wrapper.get("[aria-label='Reorder Games']").element;
    pointer(handle, "pointerdown", 10);
    pointer(document, "pointermove", 50);
    await nextTick();
    expect(wrapper.get("[data-slot='table-drop-indicator']").attributes("style")).toContain("height: 8px");
  });

  it("reorders with the keyboard and cancels on Escape", async () => {
    const { Comp, reorderEvents } = ReorderTable({});
    const wrapper = mount(Comp);
    const handle = wrapper.get("[aria-label='Reorder Games']").element;

    handle.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
    await nextTick();
    expect(wrapper.get("[data-key='1']").attributes("data-dragging")).toBe("true");
    expect(wrapper.get("[data-slot='table-drop-indicator']").element.compareDocumentPosition(wrapper.get("[data-key='1']").element) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }));
    await nextTick();
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
    await nextTick();

    expect(reorderEvents).toHaveLength(1);
    expect(reorderEvents[0]!.target.dropPosition).toBe("before");
    expect(reorderEvents[0]!.target.key).toBe(2);

    handle.dispatchEvent(new KeyboardEvent("keydown", { key: " ", bubbles: true, cancelable: true }));
    await nextTick();
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
    await nextTick();
    expect(reorderEvents).toHaveLength(1);
    expect(wrapper.find("[data-dragging]").exists()).toBe(false);
  });

  it("drags every selected row when the handle's row is selected", async () => {
    const { Comp, reorderEvents } = ReorderTable({ selectedKeys: new Set<Key>([1, 3]) });
    const wrapper = mount(Comp);
    mockRowRects(wrapper.element);
    const handle = wrapper.get("[aria-label='Reorder Games']").element;
    pointer(handle, "pointerdown", 10);
    pointer(document, "pointermove", 50);
    pointer(document, "pointerup", 50);
    await nextTick();
    expect(new Set(reorderEvents[0]!.keys)).toEqual(new Set([1, 3]));
  });

  it("drops on a row when onItemDrop is provided", async () => {
    const { Comp, itemDropEvents, reorderEvents } = ReorderTable({
      hooks: {
        getItems: (keys) => [...keys].map((key) => ({ "text/plain": String(key) })),
        onItemDrop: () => undefined,
      },
    });
    const wrapper = mount(Comp);
    mockRowRects(wrapper.element);
    const handle = wrapper.get("[aria-label='Reorder Program Files']").element;
    pointer(handle, "pointerdown", 50);
    pointer(document, "pointermove", 20);
    await nextTick();
    expect(wrapper.get("[data-key='1']").attributes("data-drop-target")).toBe("true");
    expect(wrapper.find("[data-slot='table-drop-indicator']").exists()).toBe(false);
    pointer(document, "pointerup", 20);
    await nextTick();
    expect(itemDropEvents).toHaveLength(1);
    expect(itemDropEvents[0]!.target).toEqual({ type: "item", key: 1, dropPosition: "on" });
    expect(itemDropEvents[0]!.items).toEqual([{ "text/plain": "2" }]);
    expect(reorderEvents).toHaveLength(0);
  });

  it("does not drag a disabled row or a table without hooks", async () => {
    const disabled = ReorderTable({ disabledId: 1 });
    const disabledWrapper = mount(disabled.Comp);
    mockRowRects(disabledWrapper.element);
    const handle = disabledWrapper.get("[aria-label='Reorder Games']").element;
    pointer(handle, "pointerdown", 10);
    pointer(document, "pointermove", 80);
    pointer(document, "pointerup", 80);
    await nextTick();
    expect(disabled.reorderEvents).toHaveLength(0);
    expect(disabledWrapper.find("[data-dragging]").exists()).toBe(false);

    const plain = mount(
      defineComponent({
        setup() {
          return () =>
            h(Table, null, () =>
              h(Table.Content, { "aria-label": "Plain" }, () =>
                h(Table.Body, null, () =>
                  h(Table.Row, { id: "a" }, () =>
                    h(Table.Cell, null, () => h(Button, { slot: "drag" }, () => "≡")),
                  ),
                ),
              ),
            );
        },
      }),
    );
    const plainHandle = plain.get("[data-slot='button']").element;
    pointer(plainHandle, "pointerdown", 4);
    pointer(document, "pointermove", 40);
    await nextTick();
    expect(plain.find("[data-dragging]").exists()).toBe(false);
  });
});
