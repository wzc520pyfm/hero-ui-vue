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

`allowsEmptyCollection` 让列表为空时字段仍然可用。没有公开的 `EmptyState` 组件，空结果使用 `.empty-state`。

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

### 尚未移植

变体到受控打开，以及 `allowsEmptyCollection`，已对齐当前 HeroUI 页面。空集合使用 `.empty-state`（`data-slot="empty-state"`）。本轮仍不做：

- 异步过滤、自定义指示器、自定义值、Surface、虚拟化
- 用户、地点、标签、邮件展示
- 公开的 `EmptyState` 组件

## 相关组件

- [Select](/zh/vue/components/select)
- [ComboBox](/zh/vue/components/combo-box)
- [SearchField](/zh/vue/components/search-field)
- [ListBox](/zh/vue/components/list-box)
