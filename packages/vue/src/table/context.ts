import type { ComputedRef, InjectionKey, Ref } from "vue";
import type { tableVariants } from "@heroui/styles";
import type { Key, Selection, SelectionMode } from "../selection/keys";
import type { TableDropPosition } from "./drag-and-drop";

export type TableVariant = "primary" | "secondary";
export type TableSortDirection = "ascending" | "descending";
export type TableKeyboardNavigationBehavior = "tab" | "arrow";

export type SortDescriptor = {
  column: Key;
  direction: TableSortDirection;
};

export type TableColumnRenderProps = {
  sortDirection?: TableSortDirection;
  allowsSorting: boolean;
  isResizing?: boolean;
};

export type TableCellRenderProps = {
  hasChildItems: boolean;
  isDisabled: boolean;
  isExpanded: boolean;
  isTreeColumn: boolean;
};

export type TableColumnRecord = {
  id: Key;
  allowsSorting: boolean;
  isRowHeader: boolean;
  defaultWidth?: string | number;
  minWidth?: number;
};

export type TableRowRecord = {
  id: Key;
  isDisabled: boolean;
  parentId?: Key | null;
  level: number;
  hasChildItems: boolean;
};

export interface TableRootContext {
  slots: ComputedRef<ReturnType<typeof tableVariants>>;
  variant: ComputedRef<TableVariant>;
}

export interface TableContentContext {
  slots: ComputedRef<ReturnType<typeof tableVariants>>;
  selectionMode: ComputedRef<SelectionMode>;
  selectedKeys: ComputedRef<Selection>;
  setSelectedKeys: (value: Selection) => void;
  sortDescriptor: ComputedRef<SortDescriptor | undefined>;
  setSortDescriptor: (value: SortDescriptor) => void;
  disabledKeys: ComputedRef<Set<Key>>;
  registerColumn: (column: TableColumnRecord) => void;
  unregisterColumn: (id: Key) => void;
  columns: Ref<TableColumnRecord[]>;
  registerRow: (row: TableRowRecord) => void;
  unregisterRow: (id: Key) => void;
  rows: Ref<TableRowRecord[]>;
  selectableRowIds: ComputedRef<Key[]>;
  areAllSelected: ComputedRef<boolean>;
  isIndeterminateSelection: ComputedRef<boolean>;
  toggleRow: (id: Key) => void;
  toggleAll: () => void;
  isRowSelected: (id: Key) => boolean;
  // Advanced (filled in later PRs; safe no-ops/defaults here)
  treeColumn?: ComputedRef<Key | undefined>;
  expandedKeys: ComputedRef<Selection>;
  setExpandedKeys: (value: Selection) => void;
  isRowExpanded: (id: Key) => boolean;
  toggleExpanded: (id: Key) => void;
  columnWidths: Ref<Map<Key, number>>;
  setColumnWidth: (id: Key, width: number) => void;
  isResizing: Ref<boolean>;
  isVirtualized: ComputedRef<boolean>;
  layoutOptions: ComputedRef<TableLayoutOptions>;
  virtualItemCount: Ref<number>;
  setVirtualItemCount: (count: number) => void;
  drag: TableDragController;
}

export type TableDragTarget = {
  key: Key;
  dropPosition: TableDropPosition;
};

export interface TableDragController {
  enabled: ComputedRef<boolean>;
  draggingKeys: ComputedRef<ReadonlySet<Key>>;
  dropTarget: ComputedRef<TableDragTarget | null>;
  onHandlePointerDown: (key: Key, event: PointerEvent) => void;
  /** Returns true when the key event was consumed by an active or starting drag. */
  onHandleKeyDown: (key: Key, event: KeyboardEvent) => boolean;
}

export type TableLayoutOptions = {
  rowHeight?: number;
  estimatedRowHeight?: number;
  headingHeight?: number;
  estimatedHeadingHeight?: number;
  loaderHeight?: number;
  dropIndicatorThickness?: number;
  gap?: number;
  padding?: number;
};

export interface TableRowContext {
  id: ComputedRef<Key>;
  isSelected: ComputedRef<boolean>;
  isDisabled: ComputedRef<boolean>;
  isExpanded: ComputedRef<boolean>;
  hasChildItems: ComputedRef<boolean>;
  level: ComputedRef<number>;
  toggle: () => void;
  toggleExpanded: () => void;
}

export interface TableColumnContext {
  id: ComputedRef<Key>;
  allowsSorting: ComputedRef<boolean>;
  sortDirection: ComputedRef<TableSortDirection | undefined>;
  minWidth: ComputedRef<number | undefined>;
  element: Ref<HTMLElement | null>;
}

export interface TableVirtualizerContext {
  layout: ComputedRef<unknown>;
  isTableLayout: ComputedRef<boolean>;
  isListLayout: ComputedRef<boolean>;
  layoutOptions: ComputedRef<TableLayoutOptions>;
  isVirtualized: ComputedRef<boolean>;
  scrollTop: Ref<number>;
  viewportHeight: Ref<number>;
  viewportWidth: Ref<number>;
  registerScrollElement: (el: HTMLElement | null) => void;
  /** Move the list window. The ref stays put when the element cannot scroll yet. */
  setScrollTop: (value: number) => void;
}

export interface TableResizableContext {
  isResizable: ComputedRef<boolean>;
}

export interface TableRowRenderContext {
  claimCellIndex: () => number;
  resetCellIndex: () => void;
  isTreeColumnAt: (index: number) => boolean;
  isRowHeaderAt: (index: number) => boolean;
}

export interface TableVirtualRowContext {
  index: Ref<number>;
}

export const tableRootContextKey: InjectionKey<TableRootContext> = Symbol("hero-ui-vue-table-root");
export const tableContentContextKey: InjectionKey<TableContentContext> = Symbol(
  "hero-ui-vue-table-content",
);
export const tableRowContextKey: InjectionKey<TableRowContext> = Symbol("hero-ui-vue-table-row");
export const tableColumnContextKey: InjectionKey<TableColumnContext> = Symbol(
  "hero-ui-vue-table-column",
);
export const tableVirtualizerContextKey: InjectionKey<TableVirtualizerContext> = Symbol(
  "hero-ui-vue-table-virtualizer",
);
export const tableResizableContextKey: InjectionKey<TableResizableContext> = Symbol(
  "hero-ui-vue-table-resizable",
);
export const tableRowRenderContextKey: InjectionKey<TableRowRenderContext> = Symbol(
  "hero-ui-vue-table-row-render",
);

export const tableVirtualRowContextKey: InjectionKey<TableVirtualRowContext> = Symbol(
  "hero-ui-vue-table-virtual-row",
);

export const DEFAULT_TABLE_LAYOUT: Required<
  Pick<TableLayoutOptions, "rowHeight" | "headingHeight" | "loaderHeight" | "dropIndicatorThickness" | "gap" | "padding">
> = {
  rowHeight: 48,
  headingHeight: 48,
  loaderHeight: 48,
  dropIndicatorThickness: 2,
  gap: 0,
  padding: 0,
};
