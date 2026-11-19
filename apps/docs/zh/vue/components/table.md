---
title: Table 表格
description: 表格以行和列展示结构化数据，支持排序、选择、列宽调整与无限滚动。
---

## 用法

<Demo name="table/BasicZh" />

::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/table)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。英文原文：[heroui.com/docs/...](https://heroui.com/docs/react/components/table)。
:::

## Vue API 对照

| 官方 React | Hero UI Vue |
| --- | --- |
| `selectedKeys` / `onSelectionChange` | `v-model:selected-keys` + `@selection-change`（`Selection` 为 `"all" \| Set<Key>`） |
| `sortDescriptor` / `onSortChange` | `v-model:sort-descriptor` + `@sort-change` |
| `expandedKeys` / `onExpandedChange` | `v-model:expanded-keys` + `@expanded-change` |
| `selectionMode` / `treeColumn` | `selection-mode` / `tree-column` |
| `Header` / `Body` / `Collection` 函数子节点 | Vue 作用域插槽（`#default="column"` / `#default="item"`） |
| `Column` 渲染参数 `{ sortDirection }` | `v-slot="{ sortDirection }"` |
| `Cell` 渲染参数 | `v-slot="{ hasChildItems, isDisabled, isExpanded, isTreeColumn }"` |
| `Checkbox slot="selection"` | 同样使用 `slot="selection"`（需组合 `Checkbox.Content` / `Control` / `Indicator`） |
| `Button slot="chevron"` | 同样使用 `slot="chevron"` |
| `useDragAndDrop` / `dragAndDropHooks` | `useDragAndDrop()` 与 `:drag-and-drop-hooks`。`getItems(keys)` 没有集合节点参数。`Button slot="drag"` |
| `renderEmptyState` | `render-empty-state` 或 `#empty` |
| `LoadMore` `onLoadMore` / `isLoading` / `scrollOffset` | `@load-more` / `is-loading` / `scroll-offset` |
| RAC `Virtualizer` + `TableLayout` | 从 `@hero-ui-vue/vue` 导出的 Vue `Virtualizer` + `TableLayout`（Vue 移植，不是 React Aria） |
| `className` | `class` |

官方示例中的 Iconify / Gravity 图标已替换为已导出组件（`Avatar`、`Chip`、`Button`、`Spinner`）或展开按钮上的 `›` 文本，以保证示例只从 `@hero-ui-vue/vue` 导入符号。官方 TanStack Table 示例未移植（见下文），因此不会把 `@tanstack/vue-table` 加为运行时依赖。

## 组件结构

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

## 示例

### 次要变体

<Demo name="table/SecondaryVariantZh" />

### 异步加载

使用 `Table.LoadMore` 实现无限滚动。它会渲染一个哨兵行，在滚入视图时触发 `@load-more`。

<Demo name="table/AsyncLoadingZh" />

### 排序

在 `Table.Column` 上设置 `allows-sorting` 即可排序。在 `Table.Content` 上使用 `v-model:sort-descriptor`（或 `sort-descriptor` + `@sort-change`）管理排序状态。把标签包在 `Table.SortableColumnHeader` 中，并把列作用域插槽里的 `sortDirection` 传下去，即可显示默认的升序/降序指示器。

<Demo name="table/SortingZh" />

### 选择

在 `Table.Content` 上设置 `selection-mode` 以启用行选择。使用带 `slot="selection"` 的 `Checkbox` 作为表头全选和行内选择框。

<Demo name="table/SelectionZh" />

### 可展开行

可以通过嵌套行展示层级数据。用 `tree-column` 指定树列，并在该列单元格中渲染 `slot="chevron"` 的 `Button` 以展开/折叠。用 `v-model:expanded-keys` 控制展开的行。官方 Iconify chevron 已替换为简短的 `›` 文本。

<Demo name="table/ExpandableRowsZh" />

### 分页

使用 `Table.Footer` 在表格下方放置 [Pagination](/zh/vue/components/pagination) 组件。

<Demo name="table/PaginationZh" />

### 列宽调整

用 `Table.ResizableContainer` 包裹表格，并在需要调整宽度的列中放入 `Table.ColumnResizer`。

<Demo name="table/ColumnResizingZh" />

### 空状态

在 `Table.Body` 上使用 `render-empty-state` 在没有数据时显示自定义内容。也支持 `#empty` 插槽。

<Demo name="table/EmptyStateZh" />

### 虚拟滚动

表格可通过从 `@hero-ui-vue/vue` 导出的 Vue `Virtualizer` 与 `TableLayout` 进行虚拟滚动。包裹表格并传入 `layout-options`（`rowHeight` 与 `headingHeight` 默认 48），即可只渲染视口内的行。这不是 React Aria 的 `Virtualizer`。

<Demo name="table/VirtualizationZh" />

### TanStack Table

官方 React 文档把 Hero UI Table 用作 [TanStack Table](https://tanstack.com/table) 之上的渲染层。该示例未在此移植：`@tanstack/vue-table` 不是 `@hero-ui-vue/vue` 的运行时依赖。如果你在应用中自行加入该库，仍可以把本 Table 当作带样式与无障碍能力的渲染层，由你自己的无头表格状态管理列定义、排序和分页。

### 自定义单元格

该示例中的官方 Iconify 图标已替换为 [Avatar](/zh/vue/components/avatar)、[Chip](/zh/vue/components/chip) 和 [Button](/zh/vue/components/button)。

<Demo name="table/CustomCellsZh" />

### 拖放

线上 HeroUI Table 页面没有拖放示例。heroui.com 上的 `Table.Content` 继承 [React Aria Table](https://react-spectrum.adobe.com/react-aria/Table.html#drag-and-drop)，该指南中的可重排表格就是下面这个示例的 Vue 映射。

`useDragAndDrop({ getItems, onReorder })` 返回交给 `Table.Content` 的 `dragAndDropHooks`。拖动手柄是带 `slot="drag"` 的 `Button`。没有 `useListData`；在 `onReorder` 里更新你自己的数组。`getItems` 只接收被拖动的 key。React Aria 的第二个参数（集合节点）不会传入——官方示例是从自己的列表里查找行，本示例也是这样做的。

拖动 ≡ 手柄，或聚焦后按 Enter，再用 Arrow Up / Arrow Down 移动，最后按 Enter 放下。Escape 取消。如果被拖动的行已选中，所有选中行会一起移动。点击行即可选中（`selection-mode="multiple"`）。

行与行之间的指示线为 `[data-drop-target="true"]`，高度是 `dropIndicatorThickness`（默认 2）。被拖动的行带有 `[data-dragging="true"]`。用 `Virtualizer`、`TableLayout` 和 `layout-options` 可以改厚度。

<Demo name="table/Reorder" />

下列 React Aria Table 拖放示例不在 HeroUI Table 页面上，也尚未移植：

- 来自表格外部的放置（`onInsert`、`onRootDrop`、`acceptedDragTypes`）
- 在层级之间移动行（`onMove`）
- 自定义 `renderDragPreview`
- 用 Tab 在不同集合之间移动的屏幕阅读器拖放模式
- 拖动过程中的虚拟滚动自动滚动

支持 `onItemDrop`。传入后，行的中部成为 “on” 目标，该行会带上 `[data-drop-target="true"]`。React Aria 的文件夹放置示例没有放在本页。

## 自定义样式

### Tailwind CSS

<Demo name="table/CustomStylesZh" />

### 全局 CSS

若要自定义组件类，可使用 `@layer components` 指令。[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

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

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

Table 组件使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/table.css)）：

#### 基础类 [!toc]
- `.table-root` - 根容器（命名为 `table-root` 而非 `table`，因为 `table` 是 Tailwind CSS 内置的 `display: table` 工具类）
- `.table__scroll-container` - 横向滚动包裹层与自定义滚动条
- `.table__content` - `<table>` 元素
- `.table__header` - 表头行（`<thead>`）
- `.table__column` - 列表头单元格（`<th>`）
- `.table__body` - 表体（`<tbody>`）
- `.table__row` - 行（`<tr>`）
- `.table__cell` - 数据单元格（`<td>`）
- `.table__footer` - 表底容器（位于 table 外部）

#### 进阶类 [!toc]
- `.table__column-resizer` - 列宽拖拽手柄
- `.table__resizable-container` - 启用列宽调整的包裹层
- `.table__load-more` - 无限滚动的哨兵行
- `.table__load-more-content` - 加载指示器的样式容器
- `.table__sortable-column-header` - 可排序列标签与指示器的包裹层
- `.table__sortable-column-indicator` - 排序方向 chevron（通过 `[data-direction="descending"]` 翻转）

#### 变体类 [!toc]
- `.table-root--primary` - 灰色背景容器与卡片式表体（默认）
- `.table-root--secondary` - 无背景，独立圆角表头

### 交互状态

Table 同时支持 CSS 伪类与 data 属性，以提供更灵活的状态控制：

- **悬停**：`:hover` 或 `[data-hovered="true"]`（行背景变化）
- **已选中**：`[data-selected="true"]`（行高亮）
- **聚焦**：`:focus-visible` 或 `[data-focus-visible="true"]`（行、列与单元格的内嵌焦点环）
- **禁用**：`:disabled` 或 `[aria-disabled="true"]`（降低透明度）
- **可排序**：`[data-allows-sorting="true"]`（列上的交互指针样式）
- **拖动中**：`[data-dragging="true"]`（降低透明度）
- **放置目标**：`[data-drop-target="true"]`（强调色背景）

## API 参考

以下是官方 Table API 的 Vue 移植，不包含 React Aria / RAC 运行时。

### Table

| 属性 | 类型 | 默认值 | 说明 |
|------|------|---------|------|
| `variant` | `"primary" \| "secondary"` | `"primary"` | 视觉变体。primary 为灰色背景容器，secondary 为扁平透明行 |
| `class` | `string` | - | 根容器的额外 CSS 类 |
| `default slot` | `VNode` | - | 表格内容（ScrollContainer、Footer 等）。 |

### Table.ScrollContainer

| 属性 | 类型 | 默认值 | 说明 |
|------|------|---------|------|
| `class` | `string` | - | 额外 CSS 类 |
| `default slot` | `VNode` | - | `Table.Content` 元素。 |

### Table.Content

| 属性 | 类型 | 默认值 | 说明 |
|------|------|---------|------|
| `aria-label` | `string` | - | 表格的无障碍标签 |
| `selectionMode` | `"none" \| "single" \| "multiple"` | `"none"` | 选择行为 |
| `selectedKeys` | `Selection` | - | 受控选中项（`v-model:selected-keys`） |
| `defaultSelectedKeys` | `Selection` | - | 非受控初始选中项 |
| `sortDescriptor` | `SortDescriptor` | - | 当前排序（`v-model:sort-descriptor`） |
| `defaultSortDescriptor` | `SortDescriptor` | - | 非受控初始排序 |
| `treeColumn` | `Key` | - | 树/展开列的列 id |
| `expandedKeys` | `Selection` | - | 受控展开行（`v-model:expanded-keys`） |
| `defaultExpandedKeys` | `Selection` | - | 非受控初始展开行 |
| `keyboardNavigationBehavior` | `"tab" \| "arrow"` | `"tab"` | 为 `"arrow"` 时，方向键在单元格之间移动焦点。在 `direction: rtl` 下左右键会对调。 |
| `dragAndDropHooks` | `{ options: DragAndDropOptions }` | - | 由 `useDragAndDrop` 返回。启用行重排（`onReorder`）以及可选的放到行上（`onItemDrop`）。 |
| `class` | `string` | - | 额外 CSS 类 |

事件：`@selection-change`、`@sort-change`、`@expanded-change`。

### Table.Header

| 属性 | 类型 | 默认值 | 说明 |
|------|------|---------|------|
| `columns` | `T[]` | - | 动态列数据（作用域插槽） |
| `class` | `string` | - | 额外 CSS 类 |
| `default slot` | `VNode` | - | 静态列或渲染函数。 |

默认插槽可以是渲染函数（`#default="column"`）。

### Table.Column

| 属性 | 类型 | 默认值 | 说明 |
|------|------|---------|------|
| `id` | `string \| number` | - | 列标识 |
| `allowsSorting` | `boolean` | `false` | 是否可排序 |
| `isRowHeader` | `boolean` | `false` | 是否为行标题列 |
| `defaultWidth` | `string \| number` | - | 可调整列的默认宽度（数字或 `"1fr"`） |
| `minWidth` | `number` | - | 最小宽度 |
| `class` | `string` | - | 额外 CSS 类 |
| `default slot` | `VNode` | - | 列内容或带排序方向的渲染函数。 |

默认作用域插槽会收到 `{ sortDirection, allowsSorting, isResizing }`。

### Table.Body

| 属性 | 类型 | 默认值 | 说明 |
|------|------|---------|------|
| `items` | `T[]` | - | 动态行数据（作用域插槽） |
| `renderEmptyState` | `() => any` | - | 无数据时的内容（也支持 `#empty`） |
| `class` | `string` | - | 额外 CSS 类 |
| `default slot` | `VNode` | - | 静态行或渲染函数。 |

### Table.Row

| 属性 | 类型 | 默认值 | 说明 |
|------|------|---------|------|
| `id` | `string \| number` | - | 行标识 |
| `textValue` | `string` | - | 行的纯文本值 |
| `isDisabled` | `boolean` | `false` | 是否禁用 |
| `class` | `string` | - | 额外 CSS 类 |
| `default slot` | `VNode` | - | 行单元格。 |

嵌套的 `Table.Collection` / `Table.Row` 会在父行展开时展平为兄弟行。

### Table.Cell

| 属性 | 类型 | 默认值 | 说明 |
|------|------|---------|------|
| `textValue` | `string` | - | 单元格纯文本值 |
| `class` | `string` | - | 额外 CSS 类 |
| `default slot` | `VNode` | - | 单元格内容。 |

默认作用域插槽会收到 `{ hasChildItems, isDisabled, isExpanded, isTreeColumn }`。

### Table.SortableColumnHeader

在可排序列中渲染标签和升降序指示器。把它放在 `Table.Column` 的作用域插槽中，并传入 `sortDirection`。默认指示器是仓库内的 chevron（不是 Iconify），并带有 `data-direction`。

| 属性 | 类型 | 默认值 | 说明 |
|------|------|---------|------|
| `sortDirection` | `"ascending" \| "descending"` | - | 当前排序方向。请从 `Table.Column` 的作用域插槽中透传。 |
| `showIndicator` | `boolean` | `true` | 当存在排序方向时是否渲染指示器图标。 |
| `class` | `string` | - | 包裹元素的额外 CSS 类。 |
| `default slot` | `VNode` | - | 列标签内容。 |

自定义指示器可通过 `#indicator` 插槽提供。

### Table.Footer

| 属性 | 类型 | 默认值 | 说明 |
|------|------|---------|------|
| `class` | `string` | - | 额外 CSS 类 |
| `default slot` | `VNode` | - | 表底内容（例如分页）。 |

### Table.ColumnResizer

放在可调整宽度的 `Table.Column` 内的拖动手柄。

| 属性 | 类型 | 默认值 | 说明 |
|------|------|---------|------|
| `class` | `string` | - | 额外的 CSS 类。 |

### Table.ResizableContainer

包裹 `Table.Content` 以启用列宽调整。

| 属性 | 类型 | 默认值 | 说明 |
|------|------|---------|------|
| `class` | `string` | - | 额外的 CSS 类。 |
| `default slot` | `VNode` | - | `Table.Content` 元素。 |

### Table.LoadMore

| 属性 | 类型 | 默认值 | 说明 |
|------|------|---------|------|
| `isLoading` | `boolean` | `false` | 是否正在加载 |
| `scrollOffset` | `number` | `0` | IntersectionObserver 的 rootMargin（官方 stories 使用该属性） |
| `default slot` | `VNode` | - | 加载指示器内容。 |

事件：`@load-more`。

### Table.LoadMoreContent

`Table.LoadMore` 内加载指示器的样式容器（例如 [Spinner](/zh/vue/components/spinner)）。

| 属性 | 类型 | 默认值 | 说明 |
|------|------|---------|------|
| `class` | `string` | - | 额外的 CSS 类。 |
| `default slot` | `VNode` | - | 加载指示器内容（例如 Spinner）。 |

### Table.Collection

根据 `items` 渲染动态行或单元格，也可在可展开的 `Table.Row` 内渲染子行。

| 属性 | 类型 | 默认值 | 说明 |
|------|------|---------|------|
| `items` | `T[]` | `[]` | 集合项 |
| `default slot` | `VNode` | - | 每个条目的渲染函数。 |

默认插槽为 `#default="item"`。

### useDragAndDrop

```ts
const { dragAndDropHooks } = useDragAndDrop({
  getItems(keys) {
    return [...keys].map((key) => ({ "text/plain": String(key) }));
  },
  onReorder(event) {
    // event.keys、event.target.key、event.target.dropPosition（"before" | "after"）
  },
});
```

| 选项 | 类型 | 说明 |
|------|------|------|
| `getItems` | `(keys: Set<Key>) => Record<string, string>[]` | 必填。被移动 key 的拖放载荷。 |
| `onReorder` | `(event: TableReorderEvent) => void` | 行被放到另一行之前或之后时调用。 |
| `onItemDrop` | `(event: TableItemDropEvent) => void` | 行被放到另一行之上时调用。 |

`TableReorderEvent.target` 为 `{ type: "item", key, dropPosition: "before" \| "after" }`。`TableItemDropEvent` 还包含 `getItems` 返回的 `items`，且 `dropPosition` 为 `"on"`。

### Virtualizer 与 TableLayout

官方虚拟滚动组合的 Vue 移植。从 `@hero-ui-vue/vue` 导入 `Virtualizer` 和 `TableLayout`。

| `layoutOptions` | 类型 | 默认值 | 说明 |
|------|------|---------|------|
| `rowHeight` | `number` | 48 | 固定行高（px） |
| `estimatedRowHeight` | `number` | - | 行高不固定时的估算值 |
| `headingHeight` | `number` | 48 | 固定表头高度（px） |
| `estimatedHeadingHeight` | `number` | - | 表头高度不固定时的估算值 |
| `loaderHeight` | `number` | 48 | 加载更多元素的固定高度 |
| `dropIndicatorThickness` | `number` | 2 | 拖动行时，行间放置指示器的高度（px）。没有 `Virtualizer` 时使用该默认值。 |
| `gap` | `number` | 0 | 项目间距 |
| `padding` | `number` | 0 | 列表内边距 |

## 相关组件

<RelatedComponents component="table" />
