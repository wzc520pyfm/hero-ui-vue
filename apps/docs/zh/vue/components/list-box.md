---
title: ListBox
description: 列表框展示一组选项，并允许用户选择其中一项或多项
---

## 用法

<Demo name="list-box/BasicZh" />

## 组件结构

```tsx
import { Description, Header, Label, ListBox } from "@hero-ui-vue/vue";

export default () => (
  <ListBox>
    <ListBox.Item>
      <Label />
      <Description />
      <ListBox.ItemIndicator />
    </ListBox.Item>
    <ListBox.Section>
      <Header />
      <ListBox.Item>
        <Label />
      </ListBox.Item>
    </ListBox.Section>
  </ListBox>
)
```

## 示例

### 含禁用项

Gravity UI 的 `SquarePlus`、`Pencil`、`TrashBin` 未引入。列表项保留标签、描述和快捷键。下方演示沿用英文页面的文案。

<Demo name="list-box/Disabled" />

### 分组选项

<Demo name="list-box/Sections" />

### 多选

<Demo name="list-box/Multiple" />

### 受控组件

`v-model:selected-keys` 对应 `selectedKeys` / `onSelectionChange`。Gravity UI 的 `Check` 改为 `ItemIndicator` 插槽里的文本勾号（`isSelected`）。演示文案与英文页面一致；线上中文示例的状态行是「已选：… / 无」。

<Demo name="list-box/ControlledZh" />

### 虚拟滚动

ListBox 通过 [Virtualizer](https://react-aria.adobe.com/Virtualizer) 支持虚拟化，仅渲染视口内可见行，从而高效展示大数据集。

示例与官方 Hero UI 3.2.8 一致：1000 个用户、`Virtualizer` 加 `ListLayout`、`rowHeight` 50，滚动区域为 400×300（`h-[400px] w-[300px] overflow-y-auto`）。无障碍名称使用线上中文示例的「包含 1000 项的虚拟化列表」。React 的 `items={(user) => ...}` 对应默认插槽 `{ item, index }`。列表本身是滚动容器。可见行、分组标题和加载行共用一个内容盒。分组 `Header` 在这条轴上占 `headingHeight`（默认 48），`gap` 加在行与行之间，最后一行后面不加间距。

<Demo name="list-box/VirtualizationZh" />

### 自定义勾选图标

<Demo name="list-box/CustomCheckIconZh" />

### 渲染函数

React 的 `render={(props) => <div {...props} data-custom="true" />}`（ListBox）和 `render={(props) => <span {...props} data-custom="foo" />}`（每个 `ListBox.Item`）对应 `as` 加上透传属性。`as` 替换元素（列表和列表项默认都是 `"div"`）。组件仍会把列表行为、类名和无障碍属性应用到该宿主上。列表项内容的 render props 仍是作用域插槽。无障碍名称使用线上中文示例的「用户」。

<Demo name="list-box/RenderFunctionZh" />

## 自定义样式

### Tailwind CSS

<Demo name="list-box/CustomStylesZh" />

### 全局 CSS

若要自定义组件类，可使用 `@layer components` 指令。[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .list-box {
    @apply rounded-lg border border-border bg-surface p-2;
  }

  .list-box-item {
    @apply rounded px-2 py-1 cursor-pointer;
  }

  .list-box-item--danger {
    @apply text-danger;
  }

  .list-box-item__indicator {
    @apply text-accent;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。样式源文件：[list-box.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/list-box.css)。

### CSS 类

#### 基础类

- `.list-box` - ListBox 根容器
- `.list-box-item` - 单个列表项
- `.list-box-item__indicator` - 选中指示图标
- `.list-box-section` - 用于分组的区块容器

#### 变体类

- `.list-box--default` - 默认变体样式
- `.list-box--danger` - 危险变体样式
- `.list-box-item--default` - 列表项默认变体
- `.list-box-item--danger` - 列表项危险变体

#### 状态类

- `.list-box-item[data-selected="true"]` - 选中状态
- `.list-box-item[data-focus-visible="true"]` - 聚焦状态
- `.list-box-item[data-disabled="true"]` - 禁用状态
- `.list-box-item__indicator[data-visible="true"]` - 指示器可见状态

### 交互状态

组件同时支持 CSS 伪类与 data 属性：

- **悬停**：列表项上 `:hover` 或 `[data-hovered="true"]`
- **聚焦**：列表项上 `:focus-visible` 或 `[data-focus-visible="true"]`
- **已选中**：列表项上 `[data-selected="true"]`
- **禁用**：列表项上 `:disabled` 或 `[data-disabled="true"]`

::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/list-box)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。
:::

## Vue API 映射

官方 ListBox 是 **key-based**（`selectedKeys` / `onSelectionChange`）。本移植不另外发明 `value` 模型。

| 官方 React | Hero UI Vue |
| --- | --- |
| `selectedKeys` / `onSelectionChange` | `v-model:selected-keys` + `@selection-change`（同时 emit `selectionChange`） |
| `defaultSelectedKeys` | `default-selected-keys` |
| `disabledKeys` | `disabled-keys` |
| `onAction` | `@action` |
| `selectionMode` | `selection-mode`（默认 `"single"`） |
| `className` | `class` |
| `render` | `as`（默认 `"div"`）加上 `data-custom` 等透传属性 |
| `items` + 渲染函数 `(user) => …` | `:items` + 默认插槽 `{ item, index }` |
| `layout` / `layoutOptions` | `:layout` / `:layout-options` |
| `ListBox.Item` / `ItemIndicator` render props | 作用域插槽 `{ isSelected, isFocused, isDisabled, isPressed }` |

`ListBox.Section` 解剖使用官方独立的 `Header`（`data-slot="header"`），已从 `@hero-ui-vue/vue` 导出。`Virtualizer`、`ListLayout` 和 `EmptyState` 也已导出。`ListLayout` 会把 `ListBox` 的 `items`、`ListBox.Collection` 和分组 `Header` 排在同一条轴上并做窗口。

### 尚未移植

- 不引入 Gravity UI / Iconify。文件操作示例保留 `Label`、`Description` 和 `Kbd`。受控选择与自定义指示器在 `ItemIndicator` 插槽中使用文本勾号。
- 官方 `ListLayout` 列出了 `dropIndicatorThickness`（默认 2），本移植不读取它。HeroUI 3.2.8 没有 ListBox 放置指示器，也没有拖放示例。表格行重排仍从 `TableLayout` 读取该选项。
- `estimatedRowHeight` 与 `estimatedHeadingHeight` 是固定高度。行在渲染后不会重新测量。

## API 参考

### ListBox

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `aria-label` | `string` | - | ListBox 的无障碍标签。 |
| `aria-labelledby` | `string` | - | 标注 ListBox 的元素 id。 |
| `selectionMode` | `"none" \| "single" \| "multiple"` | `"single"` | 选择行为。 |
| `selectedKeys` / `defaultSelectedKeys` | `"all" \| Set<Key>` | - | 选中项（`v-model:selected-keys`） |
| `disabledKeys` | `Iterable<Key>` | - | 禁用项的 key。 |
| `@selection-change` | `(keys: Selection) => void` | - | 选中变化时调用的事件处理函数。 |
| `@action` | `(key: Key) => void` | - | 激活某项时调用的事件处理函数。 |
| `items` | `readonly unknown[]` | - | 集合。默认插槽收到 `{ item, index }` |
| `dependencies` | `readonly unknown[]` | - | 某一项变化时丢弃虚拟列表的条目缓存。对应 React Aria `Collection` 的 `dependencies` |
| `variant` | `"default" \| "danger"` | `"default"` | 视觉变体 |
| `class` | `string` | - | 额外的 Tailwind CSS 类。 |
| `default slot` | `VNode` | - | ListBox 项与分组。 |
| `as` | `string \| Component` | `"div"` | 根元素。React `render` 的 Vue 对应 |

`@action` 收到列表项 key。`@selection-change` 收到下一次选择。

### ListBox.Item

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `id` | `Key` | - | 列表项唯一标识。 |
| `textValue` | `string` | - | 用于无障碍与首字母导航的文本值。 |
| `isDisabled` | `boolean` | `false` | 是否禁用该项。 |
| `variant` | `"default" \| "danger"` | 继承 | 视觉变体。 |
| `class` | `string` | - | 额外的 Tailwind CSS 类。 |
| `default slot` | `VNode` | - | 列表项内容或渲染函数。 |
| `as` | `string \| Component` | `"div"` | 列表项元素。React `render` 的 Vue 对应 |

渲染属性：`isSelected`、`isFocused`、`isDisabled`、`isPressed`。

### ListBox.ItemIndicator

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `class` | `string` | - | 额外的 Tailwind CSS 类。 |
| 默认插槽 | 渲染属性 | 勾选图标 | 自定义指示器内容，替换默认图标 |

`ItemIndicator` 在选中时显示勾选（`data-visible`）。插槽收到 `{ isSelected, isFocused, isDisabled, isPressed }`。

### ListBox.Section

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `class` | `string` | - | 额外的 Tailwind CSS 类。 |
| 默认插槽 | `VNode` | - | 分组内容，包含 Header 与列表项。 |

`Section` 分组列表项（`role="group"`），通常以 `Header` 作为标题。

### Virtualizer / ListLayout

把这些字段作为 `Virtualizer` 的 `layout-options` 传入，并设置 `:layout="ListLayout"`。列表处于虚拟滚动时，CSS 内边距会重置为 0，由这里的 `padding` 提供内边距。

| 名称 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `layout` | `ListLayout` \| `TableLayout` | `TableLayout` | 列表使用 `ListLayout` |
| `rowHeight` | `number` | `48` | 行固定高度（px）。未传 `rowHeight` 时使用 `estimatedRowHeight` |
| `estimatedRowHeight` | `number` | — | 未传 `rowHeight` 时的固定估算高度。渲染后不会重新测量 |
| `headingHeight` | `number` | `48` | 分组 `Header` 的固定高度（px）。不跟随 `rowHeight` |
| `estimatedHeadingHeight` | `number` | — | 未传 `headingHeight` 时的固定估算高度 |
| `loaderHeight` | `number` | 行高 | `isLoading` 为真时 `ListBox.LoadMoreItem` 的高度。省略时使用解析后的行高（行高也省略时为 48）。未在加载的加载器不占高度 |
| `gap` | `number` | `0` | 行与行之间的间距。最后一行后面不加 |
| `padding` | `number` | `0` | 虚拟内容四周的内边距 |
| `dropIndicatorThickness` | `number` | `2` | 官方 `ListLayout` 有该字段。不生效：HeroUI 3.2.8 的 ListBox 没有放置指示器 |

## 无障碍

ListBox 组件实现 ARIA listbox 模式，并提供：

- 完整键盘导航支持
- 屏幕阅读器对选中变化的播报
- 合理的焦点管理
- 禁用状态支持
- 首字母导航（typeahead）搜索能力

更多信息见 [React Aria ListBox 文档](https://react-spectrum.adobe.com/react-aria/ListBox.html)。

## 相关组件

<RelatedComponents component="list-box" />
