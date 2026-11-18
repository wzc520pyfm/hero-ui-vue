---
title: ListBox
description: 列表框展示一组选项，并允许用户选择其中一项或多项
---

## 用法

```tsx
import { ListBox } from "@hero-ui-vue/vue";
```

<Demo name="list-box/Basic" />

## 解剖结构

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

### 多选

<Demo name="list-box/Multiple" />

### 分组

<Demo name="list-box/Sections" />

### 禁用项

<Demo name="list-box/Disabled" />

### 推迟的官方示例

- **虚拟化**（`Virtualizer` / `ListLayout`）已经导出。同一组合在 [Select](/zh/vue/components/select)（集合虚拟化）和 [Autocomplete](/zh/vue/components/autocomplete) 中演示。本页不重复该示例。
- 官方部分示例中的 Gravity UI / Iconify 图标改为 `Label` / `Description` / 文本。

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论。样式源文件：[list-box.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/list-box.css)。

- `.list-box`、`.list-box-item`、`.list-box-item__indicator`、`.list-box-section`
- 变体：`.list-box--default` / `.list-box--danger`，以及对应的 item 变体
- 状态：`[data-selected]`、`[data-focus-visible]`、`[data-disabled]`、`[data-visible]`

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

`ListBox.Section` 解剖使用官方独立的 `Header`（`data-slot="header"`），已从 `@hero-ui-vue/vue` 导出。`Virtualizer`、`ListLayout` 和 `EmptyState` 也已导出。`ListLayout` 会窗口化 `ListBox` 的 `items` 与 `ListBox.Collection`。

## API 参考

### ListBox

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `selectionMode` | `"none" \| "single" \| "multiple"` | `"single"` | 选择模式 |
| `selectedKeys` / `defaultSelectedKeys` | `"all" \| Set<Key>` | - | 选中项（`v-model:selected-keys`） |
| `disabledKeys` | `Iterable<Key>` | - | 不可选的 key |
| `variant` | `"default" \| "danger"` | `"default"` | 视觉变体 |

`ListBox.Item` 接受 `id`、`textValue`、`isDisabled`。`ItemIndicator` 在选中时显示勾选（`data-visible`）。`Section` 用 `Header` 作为分组标题。

## 相关组件

- [Select](/zh/vue/components/select)
- [ComboBox](/zh/vue/components/combo-box)
- [TagGroup](/zh/vue/components/tag-group)
