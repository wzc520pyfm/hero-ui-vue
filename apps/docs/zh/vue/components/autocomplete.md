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

用法示例对齐官方多选（值里的标签、secondary 搜索框、空结果文案）。还没有公开的 `EmptyState` 组件；示例使用官方 `.empty-state` / `data-slot="empty-state"`。本轮不做：

- 用法以外的示例：变体、全宽、描述、必填、禁用、禁用选项、允许空集合、分组、受控、受控多选、受控打开、异步过滤、自定义指示器、自定义值、Surface、虚拟化，以及用户 / 地点 / 标签 / 邮件展示
- 公开 `EmptyState` 组件与集合虚拟化
- 异步过滤
- `allowsEmptyCollection`

## 相关组件

- [Select](/zh/vue/components/select)
- [ComboBox](/zh/vue/components/combo-box)
- [SearchField](/zh/vue/components/search-field)
- [ListBox](/zh/vue/components/list-box)
