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

### 多选

<Demo name="select/Multiple" />

### 清除按钮

由于 ARIA 将触发器子级视为表现性内容，`Select.ClearButton` 是指针辅助（`span`，`aria-hidden`）。组合该按钮后，关闭状态下的 Backspace / Delete 也会清空选择。

<Demo name="select/ClearButton" />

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

### 尚未移植

用法、多选、清除按钮示例已对齐官方。以下官方能力本轮不做：

- 示例：变体、全宽、描述、必填、禁用、禁用选项、分组、受控、受控多选、受控打开、异步加载、自定义指示器、自定义值、渲染函数、Surface、Tailwind 自定义样式
- `EmptyState` 组件与集合虚拟化
- 异步加载选项
- `children` 渲染函数（Vue 使用作用域插槽；支持的宿主上 `render` 映射为 `as`）

## API 参考

根组件支持 `v-model`、`v-model:is-open`、`selectionMode`、`placeholder`、`disabledKeys`、`isDisabled` / `isInvalid` / `isRequired`、`fullWidth`、`variant`、`name`。`Select.Value` 的 render props：`defaultChildren`、`isPlaceholder`、`selectedItems`。

## 相关组件

- [ListBox](/zh/vue/components/list-box)
- [ComboBox](/zh/vue/components/combo-box)
- [Autocomplete](/zh/vue/components/autocomplete)
