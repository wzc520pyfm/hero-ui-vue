---
title: Autocomplete
description: 自动完成是可搜索的选择器，会从列表中过滤选项
---

## 用法

```tsx
import { Autocomplete, ListBox, SearchField, useFilter } from "@hero-ui-vue/vue";
```

<Demo name="autocomplete/Basic" />

## 解剖结构

```tsx
import { Autocomplete, Label, ListBox, SearchField } from "@hero-ui-vue/vue";

export default () => (
  <Autocomplete>
    <Label />
    <Autocomplete.Trigger>
      <Autocomplete.Value />
      <Autocomplete.ClearButton />
      <Autocomplete.Indicator />
    </Autocomplete.Trigger>
    <Autocomplete.Popover>
      <Autocomplete.Filter>
        <SearchField>
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input />
          </SearchField.Group>
        </SearchField>
        <ListBox>
          <ListBox.Item>
            <Label />
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Autocomplete.Filter>
    </Autocomplete.Popover>
  </Autocomplete>
)
```

## 示例

### 变体

<Demo name="autocomplete/Variants" />

### 全宽

<Demo name="autocomplete/FullWidth" />

### 带描述

<Demo name="autocomplete/WithDescription" />

### 必填

<Demo name="autocomplete/Required" />

### 禁用

<Demo name="autocomplete/Disabled" />

### 禁用选项

<Demo name="autocomplete/DisabledOptions" />

### 允许空集合

`allowsEmptyCollection` 让列表为空时字段仍然可用。在 `ListBox` 的 `#empty` 插槽里渲染公开的 `EmptyState`（对应 React 的 `renderEmptyState`）。

<Demo name="autocomplete/AllowsEmpty" />

### 分组

<Demo name="autocomplete/Sections" />

### 多选

<Demo name="autocomplete/Multiple" />

多选时，单独的 `Autocomplete.Value` 会用所选项目的 `textValue` 拼接显示。作用域插槽还提供 `selectedText`、`defaultChildren`、`isPlaceholder` 与 `selectedItems`。

### 受控

<Demo name="autocomplete/Controlled" />

### 受控多选

<Demo name="autocomplete/ControlledMultiple" />

### 受控打开

<Demo name="autocomplete/ControlledOpen" />

### 异步搜索

把 `Autocomplete.Filter` 绑到 `:input-value="list.filterText"` 与 `@input-change="list.setFilterText"`。过滤文本变化时 `useAsyncList` 会中止上一次请求。`#empty` 对应 React 的 `renderEmptyState`。

<Demo name="autocomplete/AsynchronousFiltering" />

### 自定义指示器

<Demo name="autocomplete/CustomIndicator" />

### 自定义展示值

可以用作用域插槽自定义展示值。`state.selectedItems` 与 React render prop 一致。

<Demo name="autocomplete/CustomValue" />

### 表面样式

放在 [Surface](/zh/vue/components/surface) 里时，使用 `variant="secondary"`。

<Demo name="autocomplete/OnSurface" />

## 自定义样式

### Tailwind CSS

<Demo name="autocomplete/CustomStyles" />

::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/autocomplete)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。
:::

## Vue API 映射

Autocomplete 的触发器更接近 Select（`Trigger` / `Value` / `ClearButton` / `Indicator`）。过滤发生在弹出层内的 `Autocomplete.Filter`，通常组合已导出的 `SearchField` 与 `ListBox`。

| 官方 React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` | `v-model` + `@change` |
| `isOpen` / `onOpenChange` | `v-model:is-open` + `@open-change` |
| `placeholder` | 默认 `"Select an item"` |
| `Autocomplete.Filter` 的 `filter` / `inputValue` / `onInputChange` | `filter` + `v-model:input-value` + `@input-change` |
| `useFilter`（`@heroui/react`） | `useFilter`（`@hero-ui-vue/vue`，提供 `contains` / `startsWith` / `endsWith`，`sensitivity` 默认 `"base"`）。使用 `Intl.Collator({ usage: "search" })`，因此 `"base"` 与 `"accent"` 会区分开（仅 `"base"` 忽略重音）。 |
| `onClear` | `@clear` |

`Autocomplete.Trigger` 渲染为 `div`（对应官方 Group），以便 `ClearButton` 和标签移除按钮使用真正的 `button`。从 `[data-slot="autocomplete-clear-button"]` 或 `[data-slot="tag-remove-button"]` 开始的按下不会切换菜单。

`EmptyState` 是公开组件（`emptyStateVariants`，`data-slot="empty-state"`）。当前线上文档从 `@heroui/react` 导出它；样式 pin 里已经包含 `.empty-state`。

### 尚未移植

异步搜索、自定义指示器、自定义展示值、表面样式、Tailwind 和 `EmptyState` 已对齐当前 HeroUI 页面。本轮仍不做：

- 虚拟化
- 用户、地点、标签、邮件展示（Tailwind 示例里包含可移除的成员标签）

## 相关组件

- [Select](/zh/vue/components/select)
- [ComboBox](/zh/vue/components/combo-box)
- [SearchField](/zh/vue/components/search-field)
- [ListBox](/zh/vue/components/list-box)
