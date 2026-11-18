---
title: Select
description: 选择器展示可折叠的选项列表，并允许用户选择其中一项
---

## 用法

```tsx
import { ListBox, Select } from "@hero-ui-vue/vue";
```

<Demo name="select/Basic" />

## 解剖结构

```tsx
import { Description, Header, Label, ListBox, Select } from "@hero-ui-vue/vue";

export default () => (
  <Select>
    <Label />
    <Select.Trigger>
      <Select.Value />
      <Select.ClearButton />
      <Select.Indicator />
    </Select.Trigger>
    <Description />
    <Select.Popover>
      <ListBox>
        <ListBox.Item>
          <Label />
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Section>
          <Header />
          <ListBox.Item />
        </ListBox.Section>
      </ListBox>
    </Select.Popover>
  </Select>
)
```

## 示例

### 变体

Select 支持两种视觉变体：

- **`primary`**（默认）— 带阴影的标准样式
- **`secondary`** — 无阴影的低强调样式，适合放在 Surface 里

<Demo name="select/Variants" />

### 全宽

<Demo name="select/FullWidth" />

### 带描述

<Demo name="select/WithDescription" />

### 必填

<Demo name="select/Required" />

### 禁用

<Demo name="select/Disabled" />

### 禁用选项

<Demo name="select/DisabledOptions" />

### 多选

<Demo name="select/Multiple" />

### 分组

<Demo name="select/Sections" />

### 受控

<Demo name="select/Controlled" />

### 受控多选

<Demo name="select/ControlledMultiple" />

### 受控打开

<Demo name="select/ControlledOpen" />

### 清除按钮

由于 ARIA 将触发器子级视为表现性内容，`Select.ClearButton` 是指针辅助（`span`，`aria-hidden`）。组合该按钮后，关闭状态下的 Backspace / Delete 也会清空选择。

<Demo name="select/ClearButton" />

### 异步加载

`useAsyncList` 对应 React Stately 的 `useAsyncList`。`ListBox.Collection` 对应 React Aria 的 `Collection`（默认插槽参数为 `{ item, index }`）。`ListBox.LoadMoreItem` 对应 `ListBoxLoadMoreItem`，用 `@load-more` 监听。

<Demo name="select/AsynchronousLoading" />

### 集合虚拟化

当前线上 Select 页面没有虚拟化小节，也没有把虚拟化和异步加载放在同一个示例里。把 `ListBox.Collection` 放进 `Virtualizer` 与 `ListLayout` 后，只会挂载滚动窗口内的行（`rowHeight` 为 50）。这与 Autocomplete、Table 一样是固定行高窗口，不是 React Aria 的绝对定位 `Virtualizer`。Select 弹出层在当前样式 pin 里没有最大高度，因此列表本身作为滚动容器。

<Demo name="select/Virtualization" />

### 自定义指示器

<Demo name="select/CustomIndicator" />

### 自定义展示值

`Select.Value` 的作用域插槽包含 `state.selectedItems`，每一项都有 `key` 与 `textValue`。

<Demo name="select/CustomValue" />

### 渲染函数

React 的 `render={(props) => <div {...props} data-custom="foo" />}` 对应 `as` 属性加上透传属性。`as` 替换根元素（默认 `"div"`）。

<Demo name="select/RenderFunction" />

### 表面样式

放在 [Surface](/zh/vue/components/surface) 里时，使用 `variant="secondary"`，这是适合表面背景的低强调变体。

<Demo name="select/OnSurface" />

## 自定义样式

### Tailwind CSS

<Demo name="select/CustomStyles" />

## 样式参考

样式源文件：[select.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/select.css)。

- `.select`、`.select__trigger`、`.select__value`、`.select__clear-button`、`.select__indicator`、`.select__popover`
- 变体：`.select--primary`、`.select--secondary`

::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/select)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。
:::

## Vue API 映射

官方 Select 使用 **value** 模型（`value` / `onChange`，类型为 `Key | Key[] | null`），不是 `selectedKeys`。

| 官方 React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` | `v-model`（同时接受官方 `value`）+ `@change` |
| `defaultValue` | `default-value` |
| `isOpen` / `onOpenChange` | `v-model:is-open` + `@open-change` |
| `onClear` | `onClear` + `@clear` |
| `selectionMode` | `selection-mode`（默认 `"single"`） |
| `placeholder` | 默认 `"Select an item"` |

`Select.Popover` 复用已有 overlay 定位。嵌套的 `ListBox` 会继承 Select 的 value、`selectionMode` 与 `disabledKeys`。

React 的 `render` 对应 `as`（默认 `"div"`）加上透传属性。`Select.Value` 插槽提供 `defaultChildren`、`isPlaceholder`、`selectedItems`、`selectedText` 与 `state.selectedItems`。

### 尚未移植

异步加载、自定义指示器、自定义展示值、渲染函数（`as`）、表面样式、Tailwind 和集合虚拟化已对齐当前 HeroUI 页面中确实存在的示例。线上 Select 页面没有单独的 EmptyState 示例，也没有自己的虚拟化示例。上面的集合虚拟化把 `ListBox.Collection` 放进 `Virtualizer` 与 `ListLayout`。线上 ListBox 与 Autocomplete 示例使用同一对 `Virtualizer` / `ListLayout`，数据来自 `items` 而不是 `Collection`。线上 Select 页面没有仍留在这份清单里的示例。

## API 参考

根组件支持 `v-model`、`v-model:is-open`、`selectionMode`、`placeholder`、`disabledKeys`、`isDisabled` / `isInvalid` / `isRequired`、`fullWidth`、`variant`、`name`、`as`。`Select.Value` 的 render props：`defaultChildren`、`isPlaceholder`、`selectedItems`、`selectedText`、`state.selectedItems`。自定义指示器把子节点包在 `data-slot="select-indicator"` 里。

`Virtualizer` 接受 `layout`（`ListLayout` 或 `TableLayout`）和 `layout-options`（`rowHeight`、`estimatedRowHeight`、`gap`、`padding`）。`ListLayout` 激活时，`ListBox.Collection` 和 `ListBox` 的 `items` 只渲染可见窗口。

## 相关组件

- [ListBox](/zh/vue/components/list-box)
- [ComboBox](/zh/vue/components/combo-box)
- [Autocomplete](/zh/vue/components/autocomplete)
