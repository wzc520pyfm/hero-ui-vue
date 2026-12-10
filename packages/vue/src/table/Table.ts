import {
  computed,
  defineComponent,
  Fragment,
  getCurrentInstance,
  h,
  inject,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  useAttrs,
  useId,
  watchEffect,
  type PropType,
  type StyleValue,
  type VNode,
} from "vue";
import {
  BehaviorElement,
  focusSafely,
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
  usePress,
} from "@hero-ui-vue/behavior";
import { tableVariants, type TableVariants } from "@heroui/styles";
import { useControllableValue } from "../field";
import { ChevronUpIcon } from "../icons";
import {
  isKeySelected,
  normalizeSelection,
  toggleKey,
  type Key,
  type Selection,
  type SelectionMode,
} from "../selection/keys";
import { normalizeClass, omitClass } from "../utils/class-name";
import { isElementRtl } from "../utils/direction";
import {
  dropPositionForPointer,
  resolveDragAndDropOptions,
  type DragAndDropOptions,
  type DragItem,
} from "./drag-and-drop";
import { distributeFlexColumnWidths } from "./column-widths";
import { computeTableWindow, resolveTableLayoutOptions } from "./virtual-window";
import {
  DEFAULT_TABLE_LAYOUT,
  tableColumnContextKey,
  tableContentContextKey,
  tableResizableContextKey,
  tableRootContextKey,
  tableRowContextKey,
  tableRowRenderContextKey,
  tableVirtualizerContextKey,
  tableVirtualRowContextKey,
  type SortDescriptor,
  type TableCellRenderProps,
  type TableColumnRecord,
  type TableColumnRenderProps,
  type TableKeyboardNavigationBehavior,
  type TableLayoutOptions,
  type TableDragTarget,
  type TableRowRecord,
  type TableSortDirection,
  type TableVariant,
} from "./context";

export type {
  SortDescriptor,
  TableCellRenderProps,
  TableColumnRenderProps,
  TableKeyboardNavigationBehavior,
  TableLayoutOptions,
  TableSortDirection,
  TableVariant,
  TableVariants,
};

function useRootSlots() {
  return inject(tableRootContextKey, null);
}

function useContent() {
  return inject(tableContentContextKey, null);
}

function itemRecord(item: unknown): Record<string, unknown> {
  return item && typeof item === "object" ? (item as Record<string, unknown>) : { value: item };
}

function itemKey(item: unknown, index: number): Key {
  const rec = itemRecord(item);
  if (rec.id != null) return rec.id as Key;
  if (rec.key != null) return rec.key as Key;
  return index;
}

function flattenVNodes(input: unknown): VNode[] {
  if (input == null || typeof input === "boolean") return [];
  if (Array.isArray(input)) return input.flatMap((node) => flattenVNodes(node));
  if (typeof input === "object" && input && "type" in (input as VNode)) {
    const vnode = input as VNode;
    if (vnode.type === Fragment) return flattenVNodes(vnode.children);
    return [vnode];
  }
  return [];
}

function isNamedVNode(vnode: VNode, names: string[]): boolean {
  const type = vnode.type as { name?: string } | string | undefined;
  const name = typeof type === "object" ? type?.name : undefined;
  return Boolean(name && names.includes(name));
}

const CELL_INDEX = Symbol("hero-table-cell-index");

function splitRowChildren(input: unknown): { cells: VNode[]; rows: VNode[]; other: VNode[] } {
  const cells: VNode[] = [];
  const rows: VNode[] = [];
  const other: VNode[] = [];
  for (const vnode of flattenVNodes(input)) {
    if (isNamedVNode(vnode, ["HeroTableCell"])) cells.push(vnode);
    else if (isNamedVNode(vnode, ["HeroTableRow", "HeroTableLoadMore", "HeroTableCollection"])) rows.push(vnode);
    else other.push(vnode);
  }
  return { cells, rows, other };
}

function virtualTag(isVirtualized: boolean, tableTag: string, virtualizedTag = "div") {
  return isVirtualized ? virtualizedTag : tableTag;
}

function hasNamedComponent(vnodes: VNode[] | undefined, names: string[]): boolean {
  if (!vnodes) return false;
  const walk = (nodes: unknown[]): boolean => {
    for (const node of nodes) {
      if (!node || typeof node !== "object") continue;
      const vnode = node as VNode;
      const type = vnode.type as { name?: string } | string | undefined;
      const name = typeof type === "object" ? type?.name : undefined;
      if (name && names.includes(name)) return true;
      const children = vnode.children;
      if (Array.isArray(children) && walk(children)) return true;
    }
    return false;
  };
  return walk(vnodes);
}

export const TableRoot = defineComponent({
  name: "HeroTable",
  inheritAttrs: false,
  props: {
    variant: { type: String as PropType<TableVariant>, default: "primary" },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const slotsFn = computed(() => tableVariants({ variant: props.variant }));
    provide(tableRootContextKey, {
      slots: slotsFn,
      variant: computed(() => props.variant),
    });
    const className = computed(() =>
      slotsFn.value.base({ class: normalizeClass(attrs.class) }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "table",
        },
        () => slots.default?.(),
      );
  },
});

export const TableScrollContainer = defineComponent({
  name: "HeroTableScrollContainer",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const root = useRootSlots();
    const className = computed(() =>
      (root?.slots.value ?? tableVariants()).scrollContainer({
        class: normalizeClass(attrs.class),
      }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "table-scroll-container",
        },
        () => slots.default?.(),
      );
  },
});

export const TableContent = defineComponent({
  name: "HeroTableContent",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: undefined },
    ariaLabel: { type: String, default: undefined },
    selectionMode: { type: String as PropType<SelectionMode>, default: "none" },
    selectedKeys: {
      type: [String, Object, Array] as PropType<Selection | Iterable<Key>>,
      default: undefined,
    },
    defaultSelectedKeys: {
      type: [String, Object, Array] as PropType<Selection | Iterable<Key>>,
      default: undefined,
    },
    sortDescriptor: { type: Object as PropType<SortDescriptor>, default: undefined },
    defaultSortDescriptor: { type: Object as PropType<SortDescriptor>, default: undefined },
    keyboardNavigationBehavior: {
      type: String as PropType<TableKeyboardNavigationBehavior>,
      default: "tab",
    },
    treeColumn: { type: [String, Number] as PropType<Key>, default: undefined },
    expandedKeys: {
      type: [String, Object, Array] as PropType<Selection | Iterable<Key>>,
      default: undefined,
    },
    defaultExpandedKeys: {
      type: [String, Object, Array] as PropType<Selection | Iterable<Key>>,
      default: undefined,
    },
    /**
     * Vue mapping of React Aria `dragAndDropHooks` from `useDragAndDrop`.
     * Pass the object returned by this package's `useDragAndDrop`.
     */
    dragAndDropHooks: { type: Object as PropType<unknown>, default: undefined },
  },
  emits: {
    "update:selectedKeys": (_value: Selection) => true,
    "selection-change": (_value: Selection) => true,
    "update:sortDescriptor": (_value: SortDescriptor) => true,
    "sort-change": (_value: SortDescriptor) => true,
    "update:expandedKeys": (_value: Selection) => true,
    "expanded-change": (_value: Selection) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const root = useRootSlots();
    const virtualizer = inject(tableVirtualizerContextKey, null);
    const columns = ref<TableColumnRecord[]>([]);
    const rows = ref<TableRowRecord[]>([]);
    const columnWidths = ref(new Map<Key, number>());
    const isResizing = ref(false);
    const rootEl = ref<HTMLElement | null>(null);
    const draggingKeys = ref<Set<Key>>(new Set());
    const dropTarget = ref<TableDragTarget | null>(null);
    const dragItems = ref<DragItem[]>([]);
    const dragAndDropOptions = computed(() => resolveDragAndDropOptions(props.dragAndDropHooks));
    const virtualItemCount = ref(0);

    function distributeColumnWidths() {
      if (!virtualizer?.isVirtualized.value) return;
      const cols = columns.value;
      if (!cols.length) return;
      const total = virtualizer.viewportWidth.value || 0;
      if (total <= 0) return;
      const mins = cols.map((c) => c.minWidth ?? 0);
      const widths = distributeFlexColumnWidths(total, mins);
      const next = new Map<Key, number>();
      cols.forEach((col, index) => {
        next.set(col.id, widths[index]!);
      });
      columnWidths.value = next;
    }

    watchEffect(() => {
      // depend on these
      void columns.value.length;
      void columns.value.map((c) => `${String(c.id)}:${c.minWidth ?? ""}`).join("|");
      void virtualizer?.viewportWidth.value;
      void virtualizer?.isVirtualized.value;
      distributeColumnWidths();
    });

    const { current: selectedCurrent, set: setSelected } = useControllableValue<Selection>({
      modelValue: () =>
        props.selectedKeys !== undefined ? normalizeSelection(props.selectedKeys) : undefined,
      value: () =>
        props.selectedKeys !== undefined ? normalizeSelection(props.selectedKeys) : undefined,
      defaultValue: () =>
        props.defaultSelectedKeys !== undefined
          ? normalizeSelection(props.defaultSelectedKeys)
          : undefined,
      fallback: new Set(),
      onChange: (value) => {
        emit("update:selectedKeys", value);
        emit("selection-change", value);
      },
    });
    const { current: expandedCurrent, set: setExpanded } = useControllableValue<Selection>({
      modelValue: () =>
        props.expandedKeys !== undefined ? normalizeSelection(props.expandedKeys) : undefined,
      value: () =>
        props.expandedKeys !== undefined ? normalizeSelection(props.expandedKeys) : undefined,
      defaultValue: () =>
        props.defaultExpandedKeys !== undefined
          ? normalizeSelection(props.defaultExpandedKeys)
          : undefined,
      fallback: new Set(),
      onChange: (value) => {
        emit("update:expandedKeys", value);
        emit("expanded-change", value);
      },
    });
    const { current: sortCurrent, set: setSort } = useControllableValue<SortDescriptor | undefined>({
      modelValue: () => props.sortDescriptor,
      value: () => props.sortDescriptor,
      defaultValue: () => props.defaultSortDescriptor,
      fallback: undefined,
      onChange: (value) => {
        if (!value) return;
        emit("update:sortDescriptor", value);
        emit("sort-change", value);
      },
    });

    const selectionMode = computed(() => props.selectionMode);
    const selectedKeys = computed(() => selectedCurrent.value);
    const sortDescriptor = computed(() => sortCurrent.value);
    const disabledKeys = computed(() => new Set<Key>());
    const expandedKeys = computed(() => expandedCurrent.value);
    const treeColumn = computed(() => props.treeColumn);
    const expandableRowIds = computed(() =>
      rows.value.filter((row) => row.hasChildItems).map((row) => row.id),
    );
    function isRowExpanded(id: Key) {
      return isKeySelected(expandedKeys.value, id, expandableRowIds.value);
    }
    function toggleExpanded(id: Key) {
      setExpanded(toggleKey(expandedKeys.value, id, expandableRowIds.value));
    }
    const selectableRowIds = computed(() =>
      rows.value.filter((row) => !row.isDisabled).map((row) => row.id),
    );

    function isRowSelected(id: Key) {
      return isKeySelected(selectedKeys.value, id, selectableRowIds.value);
    }

    const areAllSelected = computed(() => {
      const ids = selectableRowIds.value;
      if (!ids.length) return false;
      if (selectedKeys.value === "all") return true;
      return ids.every((id) => isRowSelected(id));
    });
    const isIndeterminateSelection = computed(() => {
      if (areAllSelected.value || selectedKeys.value === "all") return false;
      const ids = selectableRowIds.value;
      return ids.some((id) => isRowSelected(id)) && !ids.every((id) => isRowSelected(id));
    });

    function toggleRow(id: Key) {
      if (selectionMode.value === "none") return;
      if (selectionMode.value === "single") {
        setSelected(isRowSelected(id) ? new Set() : new Set([id]));
        return;
      }
      setSelected(toggleKey(selectedKeys.value, id, selectableRowIds.value));
    }

    function toggleAll() {
      if (selectionMode.value !== "multiple") return;
      setSelected(areAllSelected.value ? new Set() : "all");
    }

    function registerColumn(column: TableColumnRecord) {
      const index = columns.value.findIndex((item) => item.id === column.id);
      if (index >= 0) {
        const next = columns.value.slice();
        next[index] = column;
        columns.value = next;
      } else {
        columns.value = [...columns.value, column];
      }
    }
    function unregisterColumn(id: Key) {
      columns.value = columns.value.filter((item) => item.id !== id);
    }
    function registerRow(row: TableRowRecord) {
      const index = rows.value.findIndex((item) => item.id === row.id);
      if (index >= 0) {
        const prev = rows.value[index]!;
        if (
          prev.isDisabled === row.isDisabled &&
          prev.level === row.level &&
          prev.hasChildItems === row.hasChildItems &&
          prev.parentId === row.parentId
        ) {
          return;
        }
        const next = rows.value.slice();
        next[index] = row;
        rows.value = next;
      } else {
        rows.value = [...rows.value, row];
      }
    }
    function unregisterRow(id: Key) {
      rows.value = rows.value.filter((item) => item.id !== id);
    }

    type DragSession = {
      mode: "pointer" | "keyboard";
      pointerId: number;
      startY: number;
      key: Key;
      active: boolean;
      gap: number;
    };
    let session: DragSession | null = null;

    function dragOptions(): DragAndDropOptions | null {
      return dragAndDropOptions.value;
    }

    function rowElements(): { key: Key; el: HTMLElement; disabled: boolean }[] {
      const root = rootEl.value;
      if (!root) return [];
      return Array.from(root.querySelectorAll<HTMLElement>("[data-slot='table-row']")).map((el) => {
        const raw = el.dataset.key ?? "";
        const match = rows.value.find((row) => String(row.id) === raw);
        return {
          key: match?.id ?? raw,
          el,
          disabled: match?.isDisabled ?? el.getAttribute("aria-disabled") === "true",
        };
      });
    }

    function keysForDrag(key: Key): Set<Key> {
      const selected = selectedKeys.value;
      const selectedHas =
        selected === "all" ||
        (selected instanceof Set && [...selected].some((item) => String(item) === String(key)));
      if (selectionMode.value !== "none" && selectedHas) {
        const enabled = rows.value.filter((row) => !row.isDisabled).map((row) => row.id);
        if (selected === "all") return new Set(enabled);
        const chosen = enabled.filter((id) =>
          [...selected].some((item) => String(item) === String(id)),
        );
        if (chosen.length) return new Set(chosen);
      }
      return new Set([key]);
    }

    function applyGap(gap: number) {
      const list = rowElements();
      if (!list.length) {
        dropTarget.value = null;
        return;
      }
      const clamped = Math.max(0, Math.min(gap, list.length));
      if (session) session.gap = clamped;
      if (clamped >= list.length) {
        const last = list[list.length - 1]!;
        dropTarget.value = { key: last.key, dropPosition: "after" };
      } else {
        dropTarget.value = { key: list[clamped]!.key, dropPosition: "before" };
      }
    }

    function targetFromPoint(clientY: number) {
      const list = rowElements();
      if (!list.length) return;
      const allowsOnItemDrop = typeof dragOptions()?.onItemDrop === "function";
      const firstRect = list[0]!.el.getBoundingClientRect();
      if (clientY < firstRect.top) {
        applyGap(0);
        return;
      }
      for (let index = 0; index < list.length; index += 1) {
        const entry = list[index]!;
        const rect = entry.el.getBoundingClientRect();
        if (clientY < rect.top || clientY > rect.bottom) continue;
        const position = dropPositionForPointer({
          clientY,
          top: rect.top,
          height: rect.height,
          allowsOnItemDrop,
        });
        if (position === "on") {
          dropTarget.value = { key: entry.key, dropPosition: "on" };
          if (session) session.gap = index;
          return;
        }
        applyGap(position === "before" ? index : index + 1);
        return;
      }
      applyGap(list.length);
    }

    function clearDragVisual() {
      draggingKeys.value = new Set();
      dropTarget.value = null;
      dragItems.value = [];
    }

    function removeSessionListeners() {
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("pointercancel", onPointerCancel);
      document.removeEventListener("keydown", onSessionKeyDown, true);
    }

    function endSession(commitDrop: boolean) {
      const options = dragOptions();
      const keys = new Set(draggingKeys.value);
      const target = dropTarget.value;
      const items = dragItems.value.slice();
      session = null;
      removeSessionListeners();
      clearDragVisual();
      if (!commitDrop || !options || !target || keys.size === 0) return;
      if (target.dropPosition === "on") {
        options.onItemDrop?.({
          keys,
          items,
          target: { type: "item", key: target.key, dropPosition: "on" },
        });
        return;
      }
      options.onReorder?.({
        keys,
        target: { type: "item", key: target.key, dropPosition: target.dropPosition },
      });
    }

    function activate(key: Key): boolean {
      const options = dragOptions();
      if (!options) return false;
      const row = rows.value.find((item) => String(item.id) === String(key));
      if (row?.isDisabled) return false;
      const keys = keysForDrag(row?.id ?? key);
      let items: DragItem[] = [];
      try {
        items = options.getItems(keys) ?? [];
      } catch {
        return false;
      }
      draggingKeys.value = keys;
      dragItems.value = items;
      const index = rowElements().findIndex((item) => String(item.key) === String(key));
      applyGap(index < 0 ? 0 : index);
      return true;
    }

    function samePointer(event: PointerEvent) {
      return Boolean(session && event.pointerId === session.pointerId);
    }

    function onPointerMove(event: PointerEvent) {
      if (!session || session.mode !== "pointer" || !samePointer(event)) return;
      if (!session.active) {
        if (Math.abs(event.clientY - session.startY) < 4) return;
        if (!activate(session.key)) {
          endSession(false);
          return;
        }
        session.active = true;
      }
      targetFromPoint(event.clientY);
    }

    function onPointerUp(event: PointerEvent) {
      if (!session || session.mode !== "pointer" || !samePointer(event)) return;
      endSession(session.active);
    }

    function onPointerCancel(event: PointerEvent) {
      if (!session || session.mode !== "pointer" || !samePointer(event)) return;
      endSession(false);
    }

    function onSessionKeyDown(event: KeyboardEvent) {
      if (!session || session.mode !== "keyboard") return;
      if (event.key === "ArrowDown") {
        event.preventDefault();
        event.stopPropagation();
        applyGap(session.gap + 1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        event.stopPropagation();
        applyGap(session.gap - 1);
      } else if (event.key === "Enter") {
        event.preventDefault();
        event.stopPropagation();
        endSession(true);
      } else if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        endSession(false);
      }
    }

    function onHandlePointerDown(key: Key, event: PointerEvent) {
      if (event.button !== 0 || !dragOptions()) return;
      const row = rows.value.find((item) => String(item.id) === String(key));
      if (row?.isDisabled) return;
      if (session) endSession(false);
      session = {
        mode: "pointer",
        pointerId: event.pointerId,
        startY: event.clientY,
        key: row?.id ?? key,
        active: false,
        gap: 0,
      };
      document.addEventListener("pointermove", onPointerMove);
      document.addEventListener("pointerup", onPointerUp);
      document.addEventListener("pointercancel", onPointerCancel);
    }

    function onHandleKeyDown(key: Key, event: KeyboardEvent) {
      if (!dragOptions()) return false;
      if (session?.mode === "keyboard") return false;
      if (event.key !== "Enter" && event.key !== " " && event.key !== "Spacebar") return false;
      const row = rows.value.find((item) => String(item.id) === String(key));
      if (!activate(row?.id ?? key)) return false;
      const index = rowElements().findIndex((item) => String(item.key) === String(key));
      session = {
        mode: "keyboard",
        pointerId: -1,
        startY: 0,
        key: row?.id ?? key,
        active: true,
        gap: index < 0 ? 0 : index,
      };
      applyGap(session.gap);
      document.addEventListener("keydown", onSessionKeyDown, true);
      return true;
    }

    onBeforeUnmount(() => {
      session = null;
      removeSessionListeners();
      clearDragVisual();
    });

    provide(tableContentContextKey, {
      slots: computed(() => root?.slots.value ?? tableVariants()),
      selectionMode,
      selectedKeys,
      setSelectedKeys: setSelected,
      sortDescriptor,
      setSortDescriptor: (value) => setSort(value),
      disabledKeys,
      registerColumn,
      unregisterColumn,
      columns,
      registerRow,
      unregisterRow,
      rows,
      selectableRowIds,
      areAllSelected,
      isIndeterminateSelection,
      toggleRow,
      toggleAll,
      isRowSelected,
      treeColumn,
      expandedKeys,
      setExpandedKeys: setExpanded,
      isRowExpanded,
      toggleExpanded,
      columnWidths,
      setColumnWidth: (id, width) => {
        const next = new Map(columnWidths.value);
        next.set(id, width);
        columnWidths.value = next;
      },
      isResizing,
      isVirtualized: computed(() => virtualizer?.isVirtualized.value ?? false),
      layoutOptions: computed(
        () => virtualizer?.layoutOptions.value ?? DEFAULT_TABLE_LAYOUT,
      ),
      virtualItemCount,
      setVirtualItemCount: (count: number) => {
        virtualItemCount.value = count;
      },
      drag: {
        enabled: computed(() => dragOptions() != null),
        draggingKeys: computed(() => draggingKeys.value),
        dropTarget: computed(() => dropTarget.value),
        onHandlePointerDown,
        onHandleKeyDown,
      },
    });

    const className = computed(() =>
      (root?.slots.value ?? tableVariants()).content({
        class: normalizeClass(attrs.class),
      }),
    );

    function onKeydown(event: KeyboardEvent) {
      if (props.keyboardNavigationBehavior !== "arrow") return;
      const current = event.target as HTMLElement | null;
      if (!current) return;
      const rootEl = current.closest("[data-slot='table-content']") as HTMLElement | null;
      if (!rootEl) return;
      const rowEls = Array.from(
        rootEl.querySelectorAll<HTMLElement>("[data-slot='table-row']"),
      );
      const row = current.closest("[data-slot='table-row']") as HTMLElement | null;
      if (!row) return;
      const rowIndex = rowEls.indexOf(row);
      const cells = Array.from(
        row.querySelectorAll<HTMLElement>("[data-slot='table-cell'], [data-slot='table-column']"),
      );
      const cell = current.closest(
        "[data-slot='table-cell'], [data-slot='table-column']",
      ) as HTMLElement | null;
      const cellIndex = cell ? cells.indexOf(cell) : 0;
      const focusAt = (nextRow: HTMLElement, nextCellIndex: number) => {
        const nextCells = Array.from(
          nextRow.querySelectorAll<HTMLElement>(
            "[data-slot='table-cell'], [data-slot='table-column']",
          ),
        );
        const target = nextCells[Math.min(Math.max(nextCellIndex, 0), nextCells.length - 1)] ?? nextRow;
        focusSafely(target);
      };
      if (event.key === "ArrowDown" && rowIndex < rowEls.length - 1) {
        event.preventDefault();
        focusAt(rowEls[rowIndex + 1]!, cellIndex);
      } else if (event.key === "ArrowUp" && rowIndex > 0) {
        event.preventDefault();
        focusAt(rowEls[rowIndex - 1]!, cellIndex);
      } else if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        const rtl = isElementRtl(rootEl);
        const movingEnd = event.key === "ArrowRight" ? !rtl : rtl;
        if (movingEnd && cellIndex < cells.length - 1) {
          event.preventDefault();
          const next = cells[cellIndex + 1];
          if (next) focusSafely(next);
        } else if (!movingEnd && cellIndex > 0) {
          event.preventDefault();
          const previous = cells[cellIndex - 1];
          if (previous) focusSafely(previous);
        }
      }
    }

    const resizable = inject(tableResizableContextKey, null);
    const isVirtualized = computed(() => virtualizer?.isVirtualized.value ?? false);
    const tag = computed(() => props.as ?? virtualTag(isVirtualized.value, "table"));
    const contentStyle = computed<StyleValue>(() => {
      const extra = (attrs.style as StyleValue | undefined) ?? {};
      const resolved: Record<string, unknown> = {
        ...(typeof extra === "object" && extra && !Array.isArray(extra) ? extra : {}),
      };
      if (resizable?.isResizable.value || columnWidths.value.size > 0) {
        resolved.tableLayout = "fixed";
        resolved.width = resolved.width ?? "100%";
      }
      if (isVirtualized.value) {
        const padding = resolveTableLayoutOptions(virtualizer?.layoutOptions.value).padding;
        if (padding) resolved.padding = `${padding}px`;
      }
      return resolved;
    });

    return () => {
      const children = slots.default?.();
      let contentChildren: unknown = children;
      if (isVirtualized.value) {
        const layoutOpts = resolveTableLayoutOptions(virtualizer?.layoutOptions.value);
        const totalWidth = (columns.value ?? []).reduce((sum, col) => {
          return sum + (columnWidths.value.get(col.id) ?? 0);
        }, 0);
        const count = virtualItemCount.value;
        const bodyHeight =
          count * layoutOpts.rowHeight + Math.max(0, count - 1) * layoutOpts.gap;
        contentChildren = h(
          "div",
          {
            role: "presentation",
            "data-slot": "table-virtual-content",
            style: {
              position: "relative",
              width: totalWidth > 0 ? `${totalWidth}px` : "100%",
              height: `${layoutOpts.headingHeight + bodyHeight}px`,
            },
          },
          children as any,
        );
      }
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: tag.value,
          role: tag.value === "table" ? undefined : "table",
          class: className.value,
          style: contentStyle.value,
          "data-slot": "table-content",
          "aria-label": props.ariaLabel ?? (attrs["aria-label"] as string | undefined),
          "aria-multiselectable": selectionMode.value === "multiple" ? "true" : undefined,
          onKeydown,
          ref: (el: unknown) => {
            const node = el as { $el?: HTMLElement } | HTMLElement | null;
            rootEl.value =
              node && typeof node === "object" && "$el" in node
                ? (node.$el ?? null)
                : ((node as HTMLElement | null) ?? null);
          },
        },
        () => contentChildren,
      );
    };
  },
});

export const TableHeader = defineComponent({
  name: "HeroTableHeader",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: undefined },
    columns: { type: Array as PropType<unknown[]>, default: undefined },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const root = useRootSlots();
    const content = useContent();
    const virtualizer = inject(tableVirtualizerContextKey, null);
    const isVirtualized = computed(() => virtualizer?.isVirtualized.value ?? false);
    const tag = computed(() => props.as ?? virtualTag(isVirtualized.value, "thead"));
    const className = computed(() =>
      (root?.slots.value ?? tableVariants()).header({
        class: normalizeClass(attrs.class),
      }),
    );
    return () => {
      const children =
        props.columns != null
          ? props.columns.map((column, index) =>
              slots.default?.({ ...itemRecord(column), index, id: itemKey(column, index) }),
            )
          : slots.default?.();
      const rowTag = tag.value === "thead" ? "tr" : "div";
      const row = h(
        rowTag,
        { role: rowTag === "tr" ? undefined : "row" },
        children,
      );
      const layoutOpts = resolveTableLayoutOptions(virtualizer?.layoutOptions.value);
      const headingHeight = isVirtualized.value ? layoutOpts.headingHeight : undefined;
      const totalWidth = (content?.columns.value ?? []).reduce((sum, col) => {
        return sum + (content?.columnWidths.value.get(col.id) ?? 0);
      }, 0);
      const style: StyleValue = {
        ...((typeof attrs.style === "object" && attrs.style) || {}),
        ...(headingHeight != null ? { height: `${headingHeight}px` } : {}),
        ...(isVirtualized.value
          ? {
              position: "sticky",
              top: 0,
              zIndex: 1,
              width: totalWidth > 0 ? `${totalWidth}px` : "100%",
            }
          : {}),
      };
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: tag.value,
          role: tag.value === "thead" ? undefined : "rowgroup",
          class: className.value,
          style,
          "data-slot": "table-header",
        },
        () => (tag.value === "tr" ? children : row),
      );
    };
  },
});

export const TableColumn = defineComponent({
  name: "HeroTableColumn",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: undefined },
    id: { type: [String, Number] as PropType<Key>, default: undefined },
    allowsSorting: { type: Boolean, default: false },
    isRowHeader: { type: Boolean, default: false },
    defaultWidth: { type: [String, Number] as PropType<string | number>, default: undefined },
    minWidth: { type: Number, default: undefined },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const root = useRootSlots();
    const content = useContent();
    const generatedId = useId();
    const columnId = computed(() => props.id ?? generatedId);
    const virtualizer = inject(tableVirtualizerContextKey, null);
    const isVirtualized = computed(() => virtualizer?.isVirtualized.value ?? false);
    const tag = computed(() => props.as ?? virtualTag(isVirtualized.value, "th"));
    const element = ref<HTMLElement | null>(null);
    const sortDirection = computed(() => {
      const descriptor = content?.sortDescriptor.value;
      if (!descriptor || descriptor.column !== columnId.value) return undefined;
      return descriptor.direction;
    });
    const allowsSorting = computed(() => props.allowsSorting);
    const { isHovered, hoverProps } = useHover({
      isDisabled: computed(() => !allowsSorting.value),
    });
    const { isFocusVisible, isFocused, focusProps } = useFocusVisible();
    const { isPressed, pressProps } = usePress({
      isDisabled: computed(() => !allowsSorting.value),
      onPress: () => {
        if (!content || !allowsSorting.value) return;
        const current = content.sortDescriptor.value;
        const nextDirection: TableSortDirection =
          current?.column === columnId.value && current.direction === "ascending"
            ? "descending"
            : "ascending";
        content.setSortDescriptor({ column: columnId.value, direction: nextDirection });
      },
    });

    provide(tableColumnContextKey, {
      id: columnId,
      allowsSorting,
      sortDirection,
      minWidth: computed(() => props.minWidth),
      element,
    });

    content?.registerColumn({
      id: columnId.value,
      allowsSorting: props.allowsSorting,
      isRowHeader: props.isRowHeader,
      defaultWidth: props.defaultWidth,
      minWidth: props.minWidth,
    });
    onBeforeUnmount(() => content?.unregisterColumn(columnId.value));

    const className = computed(() =>
      (content?.slots.value ?? root?.slots.value ?? tableVariants()).column({
        class: normalizeClass(attrs.class),
      }),
    );
    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "table-column",
        hovered: isHovered.value,
        pressed: isPressed.value,
        focused: isFocused.value,
        focusVisible: isFocusVisible.value,
      }),
    );
    const width = computed(() => content?.columnWidths.value.get(columnId.value));
    const style = computed<StyleValue>(() => {
      const extra = (attrs.style as StyleValue | undefined) ?? {};
      const resolved: Record<string, unknown> = {
        ...(typeof extra === "object" && extra && !Array.isArray(extra) ? extra : {}),
      };
      if (width.value != null) resolved.width = `${width.value}px`;
      else if (typeof props.defaultWidth === "number") resolved.width = `${props.defaultWidth}px`;
      else if (typeof props.defaultWidth === "string" && props.defaultWidth !== "1fr") {
        resolved.width = props.defaultWidth;
      }
      if (props.minWidth != null) resolved.minWidth = `${props.minWidth}px`;
      return resolved;
    });

    return () => {
      const renderProps: TableColumnRenderProps = {
        sortDirection: sortDirection.value,
        allowsSorting: allowsSorting.value,
        isResizing: content?.isResizing.value,
      };
      const node = h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...hoverProps,
          ...focusProps,
          ...pressProps,
          as: tag.value,
          class: className.value,
          style: style.value,
          scope: tag.value === "th" ? "col" : undefined,
          role: tag.value === "th" ? undefined : "columnheader",
          tabindex: allowsSorting.value ? 0 : (attrs.tabindex as number | undefined),
          "data-allows-sorting": allowsSorting.value ? "true" : undefined,
          "data-sort-direction": sortDirection.value,
          ref: (el: unknown) => {
            const nodeEl = el as { $el?: HTMLElement } | HTMLElement | null;
            element.value =
              nodeEl && typeof nodeEl === "object" && "$el" in nodeEl
                ? (nodeEl.$el ?? null)
                : ((nodeEl as HTMLElement | null) ?? null);
          },
          ...dataAttrs.value,
        },
        () => slots.default?.(renderProps) ?? slots.default?.(),
      );
      if (isVirtualized.value) {
        const cols = content?.columns.value ?? [];
        const idx = cols.findIndex((c) => c.id === columnId.value);
        let left = 0;
        for (let i = 0; i < idx && i >= 0; i += 1) {
          left += content?.columnWidths.value.get(cols[i]!.id) ?? 0;
        }
        const w = content?.columnWidths.value.get(columnId.value);
        const headingHeight = resolveTableLayoutOptions(virtualizer?.layoutOptions.value).headingHeight;
        return h(
          "div",
          {
            role: "presentation",
            style: {
              position: "absolute",
              top: 0,
              left: `${left}px`,
              width: w != null ? `${w}px` : undefined,
              height: `${headingHeight}px`,
              overflow: "hidden",
            },
          },
          [node],
        );
      }
      return node;
    };
  },
});

const VirtualRowProvider = defineComponent({
  name: "HeroTableVirtualRowProvider",
  props: {
    index: { type: Number, required: true },
  },
  setup(props, { slots }) {
    provide(tableVirtualRowContextKey, {
      index: computed(() => props.index),
    });
    return () => slots.default?.();
  },
});

export const TableBody = defineComponent({
  name: "HeroTableBody",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: undefined },
    items: { type: Array as PropType<unknown[]>, default: undefined },
    renderEmptyState: { type: Function as PropType<() => unknown>, default: undefined },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const root = useRootSlots();
    const content = useContent();
    const virtualizer = inject(tableVirtualizerContextKey, null);
    const isVirtualized = computed(() => virtualizer?.isVirtualized.value ?? false);
    const tag = computed(() => props.as ?? virtualTag(isVirtualized.value, "tbody"));
    const className = computed(() =>
      (content?.slots.value ?? root?.slots.value ?? tableVariants()).body({
        class: normalizeClass(attrs.class),
      }),
    );
    function renderItem(item: unknown, index: number) {
      return slots.default?.({ ...itemRecord(item), index, id: itemKey(item, index) });
    }

    return () => {
      let children: unknown;
      const layoutOpts = resolveTableLayoutOptions(virtualizer?.layoutOptions.value ?? content?.layoutOptions.value);
      const totalWidth = (content?.columns.value ?? []).reduce((sum, col) => {
        return sum + (content?.columnWidths.value.get(col.id) ?? 0);
      }, 0);

      if (props.items != null && isVirtualized.value && virtualizer?.isTableLayout.value) {
        content?.setVirtualItemCount(props.items.length);
        const target = content?.drag?.dropTarget.value ?? null;
        let dropIndicator: { gap: number; thickness: number } | null = null;
        if (target && target.dropPosition !== "on") {
          const index = props.items.findIndex(
            (item, itemIndex) => String(itemKey(item, itemIndex)) === String(target.key),
          );
          if (index >= 0) {
            dropIndicator = {
              gap: target.dropPosition === "before" ? index : index + 1,
              thickness: layoutOpts.dropIndicatorThickness,
            };
          }
        }
        const windowed = computeTableWindow({
          scrollTop: virtualizer.scrollTop.value,
          viewportHeight: virtualizer.viewportHeight.value,
          itemCount: props.items.length,
          options: virtualizer.layoutOptions.value,
          dropIndicator,
        });
        children = props.items.slice(windowed.start, windowed.end).map((item, offset) => {
          const index = windowed.start + offset;
          return h(VirtualRowProvider, { index }, { default: () => renderItem(item, index) });
        });
      } else if (props.items != null) {
        content?.setVirtualItemCount(0);
        children = props.items.map((item, index) => renderItem(item, index));
      } else {
        content?.setVirtualItemCount(0);
        children = slots.default?.();
      }

      const isEmpty =
        (props.items != null && props.items.length === 0) ||
        (props.items == null &&
          !hasNamedComponent(Array.isArray(children) ? (children as VNode[]) : children ? [children as VNode] : [], [
            "HeroTableRow",
            "HeroTableCollection",
            "HeroTableLoadMore",
          ]));
      const empty = isEmpty
        ? (slots.empty?.() ?? props.renderEmptyState?.())
        : undefined;
      const colSpan = Math.max(content?.columns.value.length ?? 0, 1);
      const emptyRow =
        empty != null
          ? h(tag.value === "tbody" ? "tr" : "div", { "data-slot": "table-row", role: tag.value === "tbody" ? undefined : "row" }, [
              h(tag.value === "tbody" ? "td" : "div", { class: (content?.slots.value ?? tableVariants()).cell(), colspan: colSpan, role: tag.value === "tbody" ? undefined : "cell" }, empty),
            ])
          : undefined;

      const virtualizedBody = isVirtualized.value && virtualizer?.isTableLayout.value && props.items != null;
      const bodyHeight = virtualizedBody
        ? props.items.length * layoutOpts.rowHeight + Math.max(0, props.items.length - 1) * layoutOpts.gap
        : undefined;
      const style: StyleValue = {
        ...((typeof attrs.style === "object" && attrs.style) || {}),
        ...(virtualizedBody
          ? {
              position: "absolute",
              top: `${layoutOpts.headingHeight}px`,
              left: 0,
              width: totalWidth > 0 ? `${totalWidth}px` : "100%",
              height: `${bodyHeight}px`,
            }
          : {}),
      };

      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: tag.value,
          role: tag.value === "tbody" ? undefined : "rowgroup",
          class: className.value,
          style,
          "data-slot": "table-body",
        },
        () => emptyRow ?? children,
      );
    };
  },
});

export const TableRow = defineComponent({
  name: "HeroTableRow",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: undefined },
    id: { type: [String, Number] as PropType<Key>, default: undefined },
    textValue: { type: String, default: undefined },
    isDisabled: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const root = useRootSlots();
    const content = useContent();
    const parentRow = inject(tableRowContextKey, null);
    const virtualizer = inject(tableVirtualizerContextKey, null);
    const virtualRow = inject(tableVirtualRowContextKey, null);
    const isVirtualized = computed(() => virtualizer?.isVirtualized.value ?? false);
    const tag = computed(() => props.as ?? virtualTag(isVirtualized.value, "tr"));
    const generatedId = useId();
    const rowId = computed(() => props.id ?? generatedId);
    const isDisabled = computed(() => props.isDisabled);
    const isSelected = computed(() => content?.isRowSelected(rowId.value) ?? false);
    const isExpanded = computed(() => content?.isRowExpanded(rowId.value) ?? false);
    const hasChildItems = ref(false);
    const level = computed(() => (parentRow ? parentRow.level.value + 1 : 1));
    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocusVisible, isFocused, focusProps } = useFocusVisible({ isDisabled });
    let cellCursor = 0;

    provide(tableRowContextKey, {
      id: rowId,
      isSelected,
      isDisabled,
      isExpanded,
      hasChildItems: computed(() => hasChildItems.value),
      level,
      toggle: () => content?.toggleRow(rowId.value),
      toggleExpanded: () => content?.toggleExpanded(rowId.value),
    });
    provide(tableRowRenderContextKey, {
      claimCellIndex: () => cellCursor++,
      resetCellIndex: () => {
        cellCursor = 0;
      },
      isTreeColumnAt: (index) => {
        const tree = content?.treeColumn?.value;
        if (tree == null) return false;
        return content?.columns.value[index]?.id === tree;
      },
      isRowHeaderAt: (index) => content?.columns.value[index]?.isRowHeader ?? false,
    });

    function syncRegistration() {
      content?.registerRow({
        id: rowId.value,
        isDisabled: props.isDisabled,
        parentId: parentRow?.id.value ?? null,
        level: level.value,
        hasChildItems: hasChildItems.value,
      });
    }
    onMounted(syncRegistration);
    onBeforeUnmount(() => content?.unregisterRow(rowId.value));

    const className = computed(() =>
      (content?.slots.value ?? root?.slots.value ?? tableVariants()).row({
        class: normalizeClass(attrs.class),
      }),
    );
    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "table-row",
        selected: isSelected.value,
        disabled: isDisabled.value,
        hovered: isHovered.value,
        focused: isFocused.value,
        focusVisible: isFocusVisible.value,
      }),
    );

    function onClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      if (!target || isDisabled.value) return;
      if (target.closest("button, a, input, textarea, select, [data-slot='checkbox']")) return;
      if (content?.selectionMode.value && content.selectionMode.value !== "none") {
        content.toggleRow(rowId.value);
      }
    }

    function onKeydown(event: KeyboardEvent) {
      if (isDisabled.value) return;
      if (event.key === " " || event.key === "Enter") {
        const target = event.target as HTMLElement | null;
        if (target && target !== event.currentTarget && target.closest("button, a, input, [data-slot='checkbox']")) {
          return;
        }
        if (content?.selectionMode.value && content.selectionMode.value !== "none") {
          event.preventDefault();
          content.toggleRow(rowId.value);
        }
      }
    }

    function renderDropIndicator(position: "before" | "after") {
      const target = content?.drag?.dropTarget.value;
      if (!content || !target || target.dropPosition !== position || String(target.key) !== String(rowId.value)) {
        return null;
      }
      const thickness = resolveTableLayoutOptions(content.layoutOptions.value).dropIndicatorThickness;
      const indicatorTag = tag.value === "tr" ? "tr" : "div";
      const cellTag = indicatorTag === "tr" ? "td" : "div";
      const rowClass = (content?.slots.value ?? root?.slots.value ?? tableVariants()).row();
      const cellClass = (content?.slots.value ?? root?.slots.value ?? tableVariants()).cell();
      return h(
        indicatorTag,
        {
          "data-slot": "table-drop-indicator",
          "data-drop-target": "true",
          "aria-hidden": "true",
          role: indicatorTag === "tr" ? undefined : "row",
          class: rowClass,
          style: { height: `${thickness}px` },
        },
        h(cellTag, {
          colspan: cellTag === "td" ? Math.max(content?.columns.value.length ?? 1, 1) : undefined,
          role: cellTag === "td" ? undefined : "cell",
          class: cellClass,
          style: {
            height: `${thickness}px`,
            padding: 0,
            border: "none",
          },
        }),
      );
    }

    return () => {
      const raw = slots.default?.();
      const split = splitRowChildren(raw);
      // Stamp the column index onto each cell vnode in order. When a single cell re-renders alone,
      // Vue keeps the instance but reuses the vnode reference from the parent's last patch; reading
      // this stamp avoids depending on a per-row cursor that is only reset on full row renders.
      split.cells.forEach((vnode, index) => {
        (vnode as unknown as Record<symbol, unknown>)[CELL_INDEX] = index;
      });
      hasChildItems.value = split.rows.some((vnode) => {
        if (isNamedVNode(vnode, ["HeroTableRow", "HeroTableLoadMore"])) return true;
        if (isNamedVNode(vnode, ["HeroTableCollection"])) {
          const items = (vnode.props as Record<string, unknown> | null)?.items;
          return Array.isArray(items) && items.length > 0;
        }
        return false;
      });
      syncRegistration();
      cellCursor = 0;
      const drag = content?.drag;
      const dragging = [...(drag?.draggingKeys.value ?? [])].some(
        (key) => String(key) === String(rowId.value),
      );
      const dropOn =
        drag?.dropTarget.value?.dropPosition === "on" &&
        String(drag.dropTarget.value.key) === String(rowId.value);
      const rowNode = h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...hoverProps,
          ...focusProps,
          as: tag.value,
          role: tag.value === "tr" ? undefined : "row",
          class: className.value,
          tabindex: isDisabled.value ? undefined : 0,
          "data-key": String(rowId.value),
          "aria-selected":
            content?.selectionMode.value && content.selectionMode.value !== "none"
              ? isSelected.value
              : undefined,
          "aria-disabled": isDisabled.value ? "true" : undefined,
          "aria-expanded": hasChildItems.value ? (isExpanded.value ? "true" : "false") : undefined,
          ...(dragging ? { "data-dragging": "true" } : {}),
          ...(dropOn ? { "data-drop-target": "true" } : {}),
          style: (() => {
            const base: Record<string, unknown> = {
              ...((typeof attrs.style === "object" && attrs.style) || {}),
              "--table-row-level": level.value,
            };
            if (isVirtualized.value) {
              const layoutOpts = resolveTableLayoutOptions(virtualizer?.layoutOptions.value);
              const index = virtualRow?.index.value ?? 0;
              const totalWidth = (content?.columns.value ?? []).reduce((sum, col) => {
                return sum + (content?.columnWidths.value.get(col.id) ?? 0);
              }, 0);
              base.position = "absolute";
              base.top = `${index * (layoutOpts.rowHeight + layoutOpts.gap)}px`;
              base.left = 0;
              base.width = totalWidth > 0 ? `${totalWidth}px` : "100%";
              base.height = `${layoutOpts.rowHeight}px`;
            }
            return base as StyleValue;
          })(),
          onClick,
          onKeydown,
          ...dataAttrs.value,
        },
        () => [...split.cells, ...split.other],
      );
      const visibleChildren = hasChildItems.value && isExpanded.value ? split.rows : [];
      const before = renderDropIndicator("before");
      const after = renderDropIndicator("after");
      if (!before && !after && !visibleChildren.length) return rowNode;
      return [before, rowNode, ...visibleChildren, after].filter(Boolean);
    };
  },
});

export const TableCell = defineComponent({
  name: "HeroTableCell",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: undefined },
    textValue: { type: String, default: undefined },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const root = useRootSlots();
    const content = useContent();
    const row = inject(tableRowContextKey, null);
    const rowRender = inject(tableRowRenderContextKey, null);
    const virtualizer = inject(tableVirtualizerContextKey, null);
    const isVirtualized = computed(() => virtualizer?.isVirtualized.value ?? false);
    const { isFocusVisible, isFocused, focusProps } = useFocusVisible();
    const cellIndex = ref(0);
    const isTreeColumn = computed(() => rowRender?.isTreeColumnAt(cellIndex.value) ?? false);
    const isRowHeader = computed(() => rowRender?.isRowHeaderAt(cellIndex.value) ?? false);
    const tag = computed(() => {
      if (props.as) return props.as;
      // Match RAC Cell: always <td> (or <div> when virtualized); row headers use role=rowheader.
      if (isVirtualized.value) return "div";
      return "td";
    });
    const className = computed(() =>
      (content?.slots.value ?? root?.slots.value ?? tableVariants()).cell({
        class: normalizeClass(attrs.class),
      }),
    );
    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "table-cell",
        focused: isFocused.value,
        focusVisible: isFocusVisible.value,
      }),
    );

    return () => {
      const stamped = (getCurrentInstance()?.vnode as unknown as Record<symbol, unknown> | undefined)?.[CELL_INDEX];
      cellIndex.value = typeof stamped === "number" ? stamped : (rowRender?.claimCellIndex() ?? 0);
      const renderProps: TableCellRenderProps = {
        hasChildItems: row?.hasChildItems.value ?? false,
        isDisabled: row?.isDisabled.value ?? false,
        isExpanded: row?.isExpanded.value ?? false,
        isTreeColumn: isTreeColumn.value,
      };
      const node = h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...focusProps,
          as: tag.value,
          role:
            tag.value === "td"
              ? (isRowHeader.value ? "rowheader" : undefined)
              : (isRowHeader.value ? "rowheader" : "cell"),
          class: className.value,
          tabindex: -1,
          "data-level": row?.level.value,
          "data-tree-column": isTreeColumn.value ? "true" : undefined,
          ...dataAttrs.value,
        },
        () => slots.default?.(renderProps) ?? slots.default?.(),
      );
      if (isVirtualized.value) {
        const cols = content?.columns.value ?? [];
        let left = 0;
        for (let i = 0; i < cellIndex.value && i < cols.length; i += 1) {
          const col = cols[i];
          if (col) left += content?.columnWidths.value.get(col.id) ?? 0;
        }
        const colId = cols[cellIndex.value]?.id;
        const w = colId != null ? content?.columnWidths.value.get(colId) : undefined;
        const rowHeight = resolveTableLayoutOptions(virtualizer?.layoutOptions.value).rowHeight;
        return h(
          "div",
          {
            role: "presentation",
            style: {
              position: "absolute",
              top: 0,
              left: `${left}px`,
              width: w != null ? `${w}px` : undefined,
              height: `${rowHeight}px`,
              overflow: "hidden",
            },
          },
          [node],
        );
      }
      return node;
    };
  },
});

export const TableFooter = defineComponent({
  name: "HeroTableFooter",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const root = useRootSlots();
    const className = computed(() =>
      (root?.slots.value ?? tableVariants()).footer({
        class: normalizeClass(attrs.class),
      }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "table-footer",
        },
        () => slots.default?.(),
      );
  },
});

export const TableCollection = defineComponent({
  name: "HeroTableCollection",
  inheritAttrs: false,
  props: {
    items: { type: Array as PropType<unknown[]>, default: () => [] },
  },
  setup(props, { slots }) {
    return () =>
      (props.items ?? []).map((item, index) =>
        slots.default?.({ ...itemRecord(item), index, id: itemKey(item, index) }),
      );
  },
});

export const TableSortableColumnHeader = defineComponent({
  name: "HeroTableSortableColumnHeader",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
    sortDirection: { type: String as PropType<TableSortDirection>, default: undefined },
    showIndicator: { type: Boolean, default: true },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const root = useRootSlots();
    const column = inject(tableColumnContextKey, null);
    const direction = computed(() => props.sortDirection ?? column?.sortDirection.value);
    const className = computed(() =>
      (root?.slots.value ?? tableVariants()).sortableColumnHeader({
        class: normalizeClass(attrs.class),
      }),
    );
    const indicatorClass = computed(() =>
      (root?.slots.value ?? tableVariants()).sortableColumnIndicator(),
    );
    return () => {
      // Official: default (and custom) indicator only when showIndicator && !!sortDirection.
      const shouldRenderIndicator = Boolean(props.showIndicator && direction.value);
      const indicator = shouldRenderIndicator
        ? (slots.indicator?.({ sortDirection: direction.value }) ??
          ChevronUpIcon({
            class: indicatorClass.value,
            "data-slot": "table-sortable-column-indicator",
            "data-direction": direction.value,
          }))
        : null;
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "table-sortable-column-header",
          "data-direction": direction.value,
        },
        () => [slots.default?.({ sortDirection: direction.value }) ?? slots.default?.(), indicator],
      );
    };
  },
});


export const TableResizableContainer = defineComponent({
  name: "HeroTableResizableContainer",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const root = useRootSlots();
    provide(tableResizableContextKey, { isResizable: computed(() => true) });
    const className = computed(() =>
      (root?.slots.value ?? tableVariants()).resizableContainer({
        class: normalizeClass(attrs.class),
      }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "table-resizable-container",
        },
        () => slots.default?.(),
      );
  },
});

export const TableColumnResizer = defineComponent({
  name: "HeroTableColumnResizer",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props) {
    const attrs = useAttrs();
    const root = useRootSlots();
    const content = useContent();
    const column = inject(tableColumnContextKey, null);
    const isHovered = ref(false);
    const isResizingLocal = ref(false);
    const { isFocusVisible, isFocused, focusProps } = useFocusVisible();
    const className = computed(() =>
      (root?.slots.value ?? tableVariants()).columnResizer({
        class: normalizeClass(attrs.class),
      }),
    );

    function startDrag(event: PointerEvent) {
      if (event.button !== 0 || !column) return;
      event.preventDefault();
      event.stopPropagation();
      const el = column.element.value;
      const startWidth =
        content?.columnWidths.value.get(column.id.value) ??
        el?.getBoundingClientRect().width ??
        column.minWidth.value ??
        100;
      const startX = event.clientX;
      const minWidth = column.minWidth.value ?? 40;
      const rootEl = el?.closest("[dir]") as HTMLElement | null;
      const rtl =
        (rootEl?.dir || (typeof document !== "undefined" ? document.documentElement.dir : "ltr")) ===
        "rtl";
      isResizingLocal.value = true;
      if (content) content.isResizing.value = true;
      const target = event.currentTarget as HTMLElement;
      try {
        target.setPointerCapture(event.pointerId);
      } catch {
        // happy-dom
      }
      function onMove(move: PointerEvent) {
        const delta = rtl ? startX - move.clientX : move.clientX - startX;
        const next = Math.max(minWidth, Math.round(startWidth + delta));
        content?.setColumnWidth(column!.id.value, next);
      }
      function onUp() {
        isResizingLocal.value = false;
        if (content) content.isResizing.value = false;
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
      }
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    }

    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "table-column-resizer",
        hovered: isHovered.value,
        focused: isFocused.value,
        focusVisible: isFocusVisible.value,
      }),
    );

    return () =>
      h(BehaviorElement, {
        ...omitClass(attrs as Record<string, unknown>),
        ...focusProps,
        as: props.as,
        role: "separator",
        "aria-orientation": "vertical",
        tabindex: 0,
        class: className.value,
        "data-resizing": isResizingLocal.value ? "true" : undefined,
        onPointerdown: startDrag,
        onPointerenter: () => {
          isHovered.value = true;
        },
        onPointerleave: () => {
          isHovered.value = false;
        },
        ...dataAttrs.value,
      });
  },
});

export const TableLoadMore = defineComponent({
  name: "HeroTableLoadMore",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: undefined },
    isLoading: { type: Boolean, default: false },
    scrollOffset: { type: Number, default: 0 },
  },
  emits: {
    "load-more": () => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const root = useRootSlots();
    const content = useContent();
    const virtualizer = inject(tableVirtualizerContextKey, null);
    const isVirtualized = computed(() => virtualizer?.isVirtualized.value ?? false);
    const tag = computed(() => props.as ?? virtualTag(isVirtualized.value, "tr"));
    const sentinel = ref<HTMLElement | null>(null);
    const className = computed(() =>
      (root?.slots.value ?? tableVariants()).loadMore({
        class: normalizeClass(attrs.class),
      }),
    );

    let observer: IntersectionObserver | null = null;
    function trigger() {
      if (props.isLoading) return;
      emit("load-more");
    }
    onMounted(() => {
      const el = sentinel.value;
      if (!el || typeof IntersectionObserver === "undefined") return;
      const rootEl =
        el.closest(
          "[data-slot='table-resizable-container'], [data-slot='table-scroll-container'], [data-slot='table-content']",
        ) ?? undefined;
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) trigger();
        },
        {
          root: rootEl instanceof Element ? rootEl : null,
          rootMargin: `0px 0px ${props.scrollOffset ?? 0}px 0px`,
          threshold: 0,
        },
      );
      observer.observe(el);
    });
    onBeforeUnmount(() => observer?.disconnect());

    return () => {
      const colSpan = Math.max(content?.columns.value.length ?? 0, 1);
      const inner =
        tag.value === "tr"
          ? h("td", { colspan: colSpan }, slots.default?.())
          : h("div", { role: "rowheader" }, slots.default?.());
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: tag.value,
          role: tag.value === "tr" ? undefined : "row",
          class: className.value,
          style: {
            ...((typeof attrs.style === "object" && attrs.style) || {}),
            ...(isVirtualized.value
              ? { height: `${resolveTableLayoutOptions(virtualizer?.layoutOptions.value).loaderHeight}px` }
              : {}),
          },
          "data-slot": "table-load-more",
          "data-loading": props.isLoading ? "true" : undefined,
          ref: (el: unknown) => {
            const node = el as { $el?: HTMLElement } | HTMLElement | null;
            sentinel.value =
              node && typeof node === "object" && "$el" in node
                ? (node.$el ?? null)
                : ((node as HTMLElement | null) ?? null);
          },
        },
        () => inner,
      );
    };
  },
});

export const TableLoadMoreContent = defineComponent({
  name: "HeroTableLoadMoreContent",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const root = useRootSlots();
    const className = computed(() =>
      (root?.slots.value ?? tableVariants()).loadMoreContent({
        class: normalizeClass(attrs.class),
      }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "table-load-more-content",
        },
        () => slots.default?.(),
      );
  },
});

export const Table = Object.assign(TableRoot, {
  Root: TableRoot,
  ScrollContainer: TableScrollContainer,
  Content: TableContent,
  Header: TableHeader,
  Column: TableColumn,
  Body: TableBody,
  Row: TableRow,
  Cell: TableCell,
  Footer: TableFooter,
  Collection: TableCollection,
  SortableColumnHeader: TableSortableColumnHeader,
  ResizableContainer: TableResizableContainer,
  ColumnResizer: TableColumnResizer,
  LoadMore: TableLoadMore,
  LoadMoreContent: TableLoadMoreContent,
});
