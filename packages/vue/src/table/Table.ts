import {
  computed,
  defineComponent,
  h,
  inject,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  useAttrs,
  useId,
  type PropType,
  type StyleValue,
  type VNode,
} from "vue";
import {
  BehaviorElement,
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
import {
  DEFAULT_TABLE_LAYOUT,
  tableColumnContextKey,
  tableContentContextKey,
  tableRootContextKey,
  tableRowContextKey,
  tableVirtualizerContextKey,
  type SortDescriptor,
  type TableCellRenderProps,
  type TableColumnRecord,
  type TableColumnRenderProps,
  type TableKeyboardNavigationBehavior,
  type TableLayoutOptions,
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
    as: { type: [String, Object] as PropType<string | object>, default: "table" },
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
  },
  emits: {
    "update:selectedKeys": (_value: Selection) => true,
    "selection-change": (_value: Selection) => true,
    "update:sortDescriptor": (_value: SortDescriptor) => true,
    "sort-change": (_value: SortDescriptor) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const root = useRootSlots();
    const virtualizer = inject(tableVirtualizerContextKey, null);
    const columns = ref<TableColumnRecord[]>([]);
    const rows = ref<TableRowRecord[]>([]);
    const columnWidths = ref(new Map<Key, number>());
    const isResizing = ref(false);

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
    const expandedKeys = computed<Selection>(() => new Set());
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
      treeColumn: computed(() => undefined),
      expandedKeys,
      setExpandedKeys: () => {},
      isRowExpanded: () => false,
      toggleExpanded: () => {},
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
        target.focus();
      };
      if (event.key === "ArrowDown" && rowIndex < rowEls.length - 1) {
        event.preventDefault();
        focusAt(rowEls[rowIndex + 1]!, cellIndex);
      } else if (event.key === "ArrowUp" && rowIndex > 0) {
        event.preventDefault();
        focusAt(rowEls[rowIndex - 1]!, cellIndex);
      } else if (event.key === "ArrowRight" && cellIndex < cells.length - 1) {
        event.preventDefault();
        cells[cellIndex + 1]?.focus();
      } else if (event.key === "ArrowLeft" && cellIndex > 0) {
        event.preventDefault();
        cells[cellIndex - 1]?.focus();
      }
    }

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "table-content",
          "aria-label": props.ariaLabel ?? (attrs["aria-label"] as string | undefined),
          "aria-multiselectable": selectionMode.value === "multiple" ? "true" : undefined,
          onKeydown,
        },
        () => slots.default?.(),
      );
  },
});

export const TableHeader = defineComponent({
  name: "HeroTableHeader",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "thead" },
    columns: { type: Array as PropType<unknown[]>, default: undefined },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const root = useRootSlots();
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
      const isVirtual = props.as !== "thead" && props.as !== "tr";
      const row = h(
        "tr",
        { role: isVirtual ? "row" : undefined },
        children,
      );
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "table-header",
        },
        () => (props.as === "tr" ? children : row),
      );
    };
  },
});

export const TableColumn = defineComponent({
  name: "HeroTableColumn",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "th" },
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
    });

    onMounted(() => {
      content?.registerColumn({
        id: columnId.value,
        allowsSorting: props.allowsSorting,
        isRowHeader: props.isRowHeader,
        defaultWidth: props.defaultWidth,
        minWidth: props.minWidth,
      });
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
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...hoverProps,
          ...focusProps,
          ...pressProps,
          as: props.as,
          class: className.value,
          style: style.value,
          scope: props.as === "th" ? "col" : undefined,
          tabindex: allowsSorting.value ? 0 : (attrs.tabindex as number | undefined),
          "data-allows-sorting": allowsSorting.value ? "true" : undefined,
          "data-sort-direction": sortDirection.value,
          ...dataAttrs.value,
        },
        () => slots.default?.(renderProps) ?? slots.default?.(),
      );
    };
  },
});

export const TableBody = defineComponent({
  name: "HeroTableBody",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "tbody" },
    items: { type: Array as PropType<unknown[]>, default: undefined },
    renderEmptyState: { type: Function as PropType<() => unknown>, default: undefined },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const root = useRootSlots();
    const content = useContent();
    const className = computed(() =>
      (content?.slots.value ?? root?.slots.value ?? tableVariants()).body({
        class: normalizeClass(attrs.class),
      }),
    );
    return () => {
      let children: unknown;
      if (props.items != null) {
        children = props.items.map((item, index) =>
          slots.default?.({ ...itemRecord(item), index, id: itemKey(item, index) }),
        );
      } else {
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
          ? h("tr", { "data-slot": "table-row" }, [
              h("td", { class: (content?.slots.value ?? tableVariants()).cell(), colspan: colSpan }, empty),
            ])
          : undefined;
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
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
    as: { type: [String, Object] as PropType<string | object>, default: "tr" },
    id: { type: [String, Number] as PropType<Key>, default: undefined },
    textValue: { type: String, default: undefined },
    isDisabled: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const root = useRootSlots();
    const content = useContent();
    const generatedId = useId();
    const rowId = computed(() => props.id ?? generatedId);
    const isDisabled = computed(() => props.isDisabled);
    const isSelected = computed(() => content?.isRowSelected(rowId.value) ?? false);
    const isExpanded = computed(() => content?.isRowExpanded(rowId.value) ?? false);
    const hasChildItems = computed(() => false);
    const level = computed(() => 1);
    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocusVisible, isFocused, focusProps } = useFocusVisible({ isDisabled });

    provide(tableRowContextKey, {
      id: rowId,
      isSelected,
      isDisabled,
      isExpanded,
      hasChildItems,
      level,
      toggle: () => content?.toggleRow(rowId.value),
      toggleExpanded: () => content?.toggleExpanded(rowId.value),
    });

    onMounted(() => {
      content?.registerRow({
        id: rowId.value,
        isDisabled: props.isDisabled,
        level: 1,
        hasChildItems: false,
      });
    });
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

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...hoverProps,
          ...focusProps,
          as: props.as,
          class: className.value,
          tabindex: isDisabled.value ? undefined : 0,
          "aria-selected":
            content?.selectionMode.value && content.selectionMode.value !== "none"
              ? isSelected.value
              : undefined,
          "aria-disabled": isDisabled.value ? "true" : undefined,
          style: {
            ...((typeof attrs.style === "object" && attrs.style) || {}),
            "--table-row-level": level.value,
          },
          onClick,
          onKeydown,
          ...dataAttrs.value,
        },
        () => slots.default?.(),
      );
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
    const { isFocusVisible, isFocused, focusProps } = useFocusVisible();
    const isTreeColumn = computed(() => false);
    const tag = computed(() => {
      if (props.as) return props.as;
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
      const renderProps: TableCellRenderProps = {
        hasChildItems: row?.hasChildItems.value ?? false,
        isDisabled: row?.isDisabled.value ?? false,
        isExpanded: row?.isExpanded.value ?? false,
        isTreeColumn: isTreeColumn.value,
      };
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...focusProps,
          as: tag.value,
          class: className.value,
          tabindex: -1,
          "data-level": row?.level.value,
          "data-tree-column": isTreeColumn.value ? "true" : undefined,
          ...dataAttrs.value,
        },
        () => slots.default?.(renderProps) ?? slots.default?.(),
      );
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
      const indicator =
        slots.indicator?.({ sortDirection: direction.value }) ??
        ChevronUpIcon({
          class: indicatorClass.value,
          "data-slot": "table-sortable-column-indicator",
          "data-direction": direction.value,
        });
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "table-sortable-column-header",
          "data-direction": direction.value,
        },
        () => [slots.default?.({ sortDirection: direction.value }) ?? slots.default?.(), props.showIndicator ? indicator : null],
      );
    };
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
});
