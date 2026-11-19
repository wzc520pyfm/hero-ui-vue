---
title: Table
description: Tables display structured data in rows and columns with support for sorting, selection, column resizing, and infinite scrolling.
---

## Usage

<Demo name="table/Basic" />

## Anatomy

```tsx
import { Table } from "@hero-ui-vue/vue";

export default () => (
  <Table>
    <Table.ScrollContainer>
      <Table.Content aria-label="Example table">
        <Table.Header>
          <Table.Column>Name</Table.Column>
          <Table.Column>Role</Table.Column>
        </Table.Header>
        <Table.Body>
          <Table.Row>
            <Table.Cell>Kate Moore</Table.Cell>
            <Table.Cell>CEO</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Content>
    </Table.ScrollContainer>
    <Table.Footer>{/* Optional footer content */}</Table.Footer>
  </Table>
);
```

The anatomy comment above is illustrative only; VitePress will not interpolate it.

## Examples

### Secondary Variant

<Demo name="table/SecondaryVariant" />

### Async Loading

Use `Table.LoadMore` for infinite scrolling. It renders a sentinel row that triggers `@load-more` when scrolled into view.

<Demo name="table/AsyncLoading" />

### Sorting

Columns can be made sortable using the `allows-sorting` prop on `Table.Column`. Use `v-model:sort-descriptor` (or `sort-descriptor` + `@sort-change`) on `Table.Content` to manage sort state. Wrap the label in `Table.SortableColumnHeader` and forward `sortDirection` from the column's scoped slot to render the default ascending/descending indicator.

<Demo name="table/Sorting" />

### Selection

Enable row selection with `selection-mode` on `Table.Content`. Use `Checkbox` with `slot="selection"` for select-all and per-row checkboxes.

<Demo name="table/Selection" />

### Expandable Rows

Rows can be nested to display hierarchical data. Use the `tree-column` prop to designate a column, and render a `Button` with `slot="chevron"` in that column's cells so users can expand and collapse the row. Use `v-model:expanded-keys` to control which rows are expanded. Official Iconify chevrons are replaced with a short `›` label.

<Demo name="table/ExpandableRows" />

### Pagination

Use `Table.Footer` to add a [Pagination](/vue/components/pagination) component below the table.

<Demo name="table/Pagination" />

### Column Resizing

Wrap the table in `Table.ResizableContainer` and add `Table.ColumnResizer` inside each resizable column.

<Demo name="table/ColumnResizing" />

### Empty State

Use `render-empty-state` on `Table.Body` to display a custom message when the table has no data. A `#empty` slot is also supported.

<Demo name="table/EmptyState" />

### Virtualization

Table supports virtualization through the Vue `Virtualizer` and `TableLayout` ports exported from `@hero-ui-vue/vue`. Wrap the table and pass `layout-options` (`rowHeight` and `headingHeight` default to 48) so only the rows visible in the viewport are rendered. This is not the React Aria `Virtualizer`.

<Demo name="table/Virtualization" />

### TanStack Table

The official React docs show Hero UI Table as a rendering layer on top of [TanStack Table](https://tanstack.com/table). That demo is not ported here: `@tanstack/vue-table` is not a runtime dependency of `@hero-ui-vue/vue`. You can still use this Table as a styled, accessible rendering layer with your own headless table state (column definitions, sorting, and pagination) if you add that library in the app.

### Custom Cells

Official Iconify icons in this example are replaced with [Avatar](/vue/components/avatar), [Chip](/vue/components/chip), and [Button](/vue/components/button).

<Demo name="table/CustomCells" />

### Drag and drop

The live HeroUI Table page does not include a drag-and-drop example. `Table.Content` on [heroui.com](https://heroui.com/docs/react/components/table) inherits [React Aria Table](https://react-spectrum.adobe.com/react-aria/Table.html#drag-and-drop), and that guide's reorderable table is the example below, mapped to Vue.

`useDragAndDrop({ getItems, onReorder })` returns `dragAndDropHooks` for `Table.Content`. The drag handle is `Button` with `slot="drag"`. There is no `useListData` helper; update your own array in `onReorder`. `getItems` receives the dragged keys only. The React Aria second argument (collection nodes) is not passed — the official example looks each row up from its own list, which is what this demo does.

Drag the ≡ handle, or focus it and press Enter, then Arrow Up or Arrow Down, then Enter. Escape cancels. If the dragged row is selected, every selected row moves with it. Click a row to select it (`selection-mode="multiple"`).

The line between rows is `[data-drop-target="true"]` and its height is `dropIndicatorThickness` (default 2). Dragged rows get `[data-dragging="true"]`. Change the thickness with `Virtualizer`, `TableLayout`, and `layout-options`.

<Demo name="table/Reorder" />

These React Aria Table drag-and-drop examples are not on the HeroUI Table page, and they are not ported:

- External drops (`onInsert`, `onRootDrop`, `acceptedDragTypes`)
- Moving rows between hierarchy levels (`onMove`)
- A custom `renderDragPreview`
- Screen-reader drag mode that uses Tab to move between collections
- Virtualized auto-scroll while dragging

`onItemDrop` is supported. When you pass it, the middle of a row is an "on" target and that row gets `[data-drop-target="true"]`. The React Aria folder-drop example is not reproduced here.

## Customization

### Tailwind CSS

<Demo name="table/CustomStyles" />

### Global CSS

To customize the Table component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .table-root {
    @apply relative grid w-full overflow-clip;
  }

  .table__header {
    @apply bg-gray-100;
  }

  .table__column {
    @apply px-4 py-2.5 text-left text-xs font-medium text-gray-600;
  }

  .table__row {
    @apply bg-white border-b border-gray-200;
  }

  .table__cell {
    @apply px-4 py-3 text-sm;
  }

  .table__footer {
    @apply flex items-center px-4 py-2.5;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The Table component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/table.css)):

#### Base Classes
- `.table-root` - Root container (named `table-root` instead of `table` because `table` is a built-in Tailwind CSS utility class for `display: table`)
- `.table__scroll-container` - Horizontal scroll wrapper with custom scrollbar
- `.table__content` - The `<table>` element
- `.table__header` - Header row (`<thead>`)
- `.table__column` - Column header cell (`<th>`)
- `.table__body` - Body section (`<tbody>`)
- `.table__row` - Row element (`<tr>`)
- `.table__cell` - Data cell (`<td>`)
- `.table__footer` - Footer container (outside table)

#### Advanced Classes
- `.table__column-resizer` - Drag handle for column resizing
- `.table__resizable-container` - Wrapper enabling column resizing
- `.table__load-more` - Sentinel row for infinite scrolling
- `.table__load-more-content` - Styled container for the loading indicator
- `.table__sortable-column-header` - Wrapper for the sortable column label and indicator
- `.table__sortable-column-indicator` - Sort direction chevron (flips via `[data-direction="descending"]`)

#### Variant Classes
- `.table-root--primary` - Gray background container with card-style body (default)
- `.table-root--secondary` - No background, standalone rounded headers

### Interactive States

The Table supports both CSS pseudo-classes and data attributes for flexibility:

- **Hover**: `:hover` or `[data-hovered="true"]` (row background change)
- **Selected**: `[data-selected="true"]` (row highlight)
- **Focus**: `:focus-visible` or `[data-focus-visible="true"]` (inset focus ring on rows, columns, and cells)
- **Disabled**: `:disabled` or `[aria-disabled="true"]` (reduced opacity)
- **Sortable**: `[data-allows-sorting="true"]` (interactive cursor on columns)
- **Dragging**: `[data-dragging="true"]` (reduced opacity)
- **Drop Target**: `[data-drop-target="true"]` (accent background)

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/table) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue. Chinese source: [heroui.com/cn/...](https://heroui.com/cn/docs/react/components/table).
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `selectedKeys` / `onSelectionChange` | `v-model:selected-keys` + `@selection-change` (`Selection` is `"all" \| Set<Key>`) |
| `sortDescriptor` / `onSortChange` | `v-model:sort-descriptor` + `@sort-change` |
| `expandedKeys` / `onExpandedChange` | `v-model:expanded-keys` + `@expanded-change` |
| `selectionMode` / `treeColumn` | `selection-mode` / `tree-column` |
| `Header` / `Body` / `Collection` function children | Vue scoped slots (`#default="column"` / `#default="item"`) |
| `Column` render prop `{ sortDirection }` | `v-slot="{ sortDirection }"` |
| `Cell` render props | `v-slot="{ hasChildItems, isDisabled, isExpanded, isTreeColumn }"` |
| `Checkbox slot="selection"` | same `slot="selection"` (compose `Checkbox.Content` / `Control` / `Indicator`) |
| `Button slot="chevron"` | same `slot="chevron"` |
| `useDragAndDrop` / `dragAndDropHooks` | `useDragAndDrop()` and `:drag-and-drop-hooks`. `getItems(keys)` has no collection-node argument. `Button slot="drag"` |
| `renderEmptyState` | `render-empty-state` or `#empty` |
| `LoadMore` `onLoadMore` / `isLoading` / `scrollOffset` | `@load-more` / `is-loading` / `scroll-offset` |
| RAC `Virtualizer` + `TableLayout` | Vue `Virtualizer` + `TableLayout` exported from `@hero-ui-vue/vue` (Vue ports, not React Aria) |
| `className` | `class` |

Official Iconify / Gravity icons in table demos are replaced with already-exported components (`Avatar`, `Chip`, `Button`, `Spinner`) or a short `›` label on the expand chevron, so examples only import symbols exported from `@hero-ui-vue/vue`. The official TanStack Table demo is omitted (see below) so `@tanstack/vue-table` is not added as a runtime dependency.

## API Reference

Vue ports of the official Table API. There is no React Aria / RAC runtime.

### Table

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `"primary" \| "secondary"` | `"primary"` | Visual variant. Primary has a gray background container; secondary is flat with transparent rows. |
| `class` | `string` | - | Additional CSS classes for the root container |
| `default slot` | `VNode` | - | Table content (ScrollContainer, Footer, etc.) |

### Table.ScrollContainer

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `VNode` | - | Table.Content element |

### Table.Content

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `aria-label` | `string` | - | Accessible label for the table |
| `selectionMode` | `"none" \| "single" \| "multiple"` | `"none"` | Selection behavior |
| `selectedKeys` | `Selection` | - | Controlled selected keys (`v-model:selected-keys`) |
| `defaultSelectedKeys` | `Selection` | - | Uncontrolled initial selected keys |
| `sortDescriptor` | `SortDescriptor` | - | Current sort state (`v-model:sort-descriptor`) |
| `defaultSortDescriptor` | `SortDescriptor` | - | Uncontrolled initial sort |
| `treeColumn` | `Key` | - | Column id used as the tree/expand column |
| `expandedKeys` | `Selection` | - | Controlled expanded row keys (`v-model:expanded-keys`) |
| `defaultExpandedKeys` | `Selection` | - | Uncontrolled initial expanded keys |
| `keyboardNavigationBehavior` | `"tab" \| "arrow"` | `"tab"` | When `"arrow"`, arrow keys move focus between cells. Left/Right are flipped under `direction: rtl`. |
| `dragAndDropHooks` | `{ options: DragAndDropOptions }` | - | Returned by `useDragAndDrop`. Enables row reorder (`onReorder`) and optional on-row drops (`onItemDrop`). |
| `class` | `string` | - | Additional CSS classes |

Events: `@selection-change`, `@sort-change`, `@expanded-change`.

### Table.Header

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `columns` | `T[]` | - | Dynamic column data for the scoped-slot pattern |
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `VNode` | - | Static columns or render prop |

The default slot may be a render function (`#default="column"`).

### Table.Column

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `id` | `string \| number` | - | Column identifier |
| `allowsSorting` | `boolean` | `false` | Whether the column is sortable |
| `isRowHeader` | `boolean` | `false` | Whether this column is a row header |
| `defaultWidth` | `string \| number` | - | Default width for resizable columns (`number` or `"1fr"`) |
| `minWidth` | `number` | - | Minimum width for resizable columns |
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `VNode` | - | Column content or render prop with sort direction |

The default scoped slot receives `{ sortDirection, allowsSorting, isResizing }`.

### Table.Body

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | `T[]` | - | Dynamic row data for the scoped-slot pattern |
| `renderEmptyState` | `() => any` | - | Content to display when the table is empty (`#empty` is also supported) |
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `VNode` | - | Static rows or render prop |

### Table.Row

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `id` | `string \| number` | - | Row identifier |
| `textValue` | `string` | - | Plain-text value for the row |
| `isDisabled` | `boolean` | `false` | Whether the row is disabled |
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `VNode` | - | Row cells |

Nested `Table.Collection` / `Table.Row` children are flattened into sibling rows when the parent is expanded.

### Table.Cell

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `textValue` | `string` | - | Plain-text value for the cell |
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `VNode` | - | Cell content |

The default scoped slot receives `{ hasChildItems, isDisabled, isExpanded, isTreeColumn }`.

### Table.SortableColumnHeader

Renders a sortable column label with an ascending/descending indicator. Use it inside a `Table.Column` scoped slot and forward the `sortDirection` value. The default indicator is the in-repo chevron (not Iconify) and receives `data-direction`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `sortDirection` | `"ascending" \| "descending"` | - | Current sort direction. Passed through from the `Table.Column` scoped slot. |
| `showIndicator` | `boolean` | `true` | Whether to render the sort indicator icon when a direction is set. |
| `class` | `string` | - | Additional CSS classes for the wrapper. |
| `default slot` | `VNode` | - | Column label content |

A custom indicator can be provided with the `#indicator` slot.

### Table.Footer

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `VNode` | - | Footer content (for example pagination) |

### Table.ColumnResizer

Drag handle rendered inside a resizable `Table.Column`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Additional CSS classes |

### Table.ResizableContainer

Wrapper that enables column resizing around `Table.Content`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `VNode` | - | Table.Content element |

### Table.LoadMore

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isLoading` | `boolean` | `false` | Whether data is currently loading |
| `scrollOffset` | `number` | `0` | Intersection observer root margin in px (used by official stories) |
| `default slot` | `VNode` | - | Loading indicator content |

Event: `@load-more`.

### Table.LoadMoreContent

Styled container for the loading indicator inside `Table.LoadMore` (for example [Spinner](/vue/components/spinner)).

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `VNode` | - | Loading indicator content (for example Spinner) |

### Table.Collection

Used to render dynamic rows or cells from an `items` list, including nested child rows inside an expandable `Table.Row`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | `T[]` | `[]` | Collection items |
| `default slot` | `VNode` | - | Render prop for each item |

The default slot is `#default="item"`.

### useDragAndDrop

```ts
const { dragAndDropHooks } = useDragAndDrop({
  getItems(keys) {
    return [...keys].map((key) => ({ "text/plain": String(key) }));
  },
  onReorder(event) {
    // event.keys, event.target.key, event.target.dropPosition ("before" | "after")
  },
});
```

| Option | Type | Description |
|------|------|-------------|
| `getItems` | `(keys: Set<Key>) => Record<string, string>[]` | Required. Drag payloads for the keys being moved. |
| `onReorder` | `(event: TableReorderEvent) => void` | Called when a row is dropped before or after another row. |
| `onItemDrop` | `(event: TableItemDropEvent) => void` | Called when a row is dropped on another row. |

`TableReorderEvent.target` is `{ type: "item", key, dropPosition: "before" \| "after" }`. `TableItemDropEvent` also includes `items` from `getItems`, and `dropPosition` is `"on"`.

### Virtualizer and TableLayout

Vue ports of the official virtualization composition. Import `Virtualizer` and `TableLayout` from `@hero-ui-vue/vue`.

| `layoutOptions` | Type | Default | Description |
|------|------|---------|-------------|
| `rowHeight` | `number` | 48 | Fixed row height in px |
| `estimatedRowHeight` | `number` | - | Estimated row height when heights are variable |
| `headingHeight` | `number` | 48 | Fixed header height in px |
| `estimatedHeadingHeight` | `number` | - | Estimated header height when variable |
| `loaderHeight` | `number` | 48 | Fixed height of a load-more element |
| `dropIndicatorThickness` | `number` | 2 | Height, in px, of the between-row drop indicator while a row is dragged. Without a `Virtualizer`, the indicator uses this default. |
| `gap` | `number` | 0 | Gap between items |
| `padding` | `number` | 0 | Padding around the list |

## Related Components

<RelatedComponents component="table" />
