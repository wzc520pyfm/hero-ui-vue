---
title: ComboBox
description: 组合框将文本输入与列表框结合，允许用户过滤选项
---

::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/combo-box)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。
:::

## Vue API 映射

官方 ComboBox 同时记录了 `value` / `onChange` 与单选别名 `selectedKey` / `onSelectionChange`，以及独立的 `inputValue` / `onInputChange`。解剖使用已导出的 `Input` 放在 `ComboBox.InputGroup` 内。`ComboBox.Value` 主要用于展示多选结果。

| 官方 React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` | `v-model` + `@change` |
| `selectedKey` / `onSelectionChange` | `v-model:selected-key` + `@selection-change` |
| `inputValue` / `onInputChange` | `v-model:input-value` + `@input-change` |
| `isOpen` / `onOpenChange` | `v-model:is-open` + `@open-change` |
| `menuTrigger` | `menu-trigger`（`"focus" \| "input" \| "manual"`，默认 `"focus"`） |
| `defaultFilter` | `default-filter`（默认大小写不敏感 contains） |
| `allowsCustomValue` / `formValue` | `allows-custom-value` / `form-value` |
| `allowsEmptyCollection` | `allows-empty-collection`（默认 `false`） |
| `variant` | `variant`（`"primary" \| "secondary"`，默认 `"primary"`） |
| `fullWidth` | `full-width`（默认 `false`） |

RAC `items` 集合渲染层未单独移植，请组合 `ListBox` 子项。完整的原生 `validate` / `validationBehavior` 未完全移植，保留 `isRequired` / `isInvalid` / `name`。

## 用法

```tsx
import { ComboBox, Input, ListBox } from "@hero-ui-vue/vue";
```

<Demo name="combo-box/Basic" />

## 解剖结构

```tsx
import { ComboBox, Description, Input, Label, ListBox } from "@hero-ui-vue/vue";

export default () => (
  <ComboBox>
    <Label />
    <ComboBox.InputGroup>
      <Input />
      <ComboBox.Trigger />
    </ComboBox.InputGroup>
    <ComboBox.Value />
    <Description />
    <ComboBox.Popover>
      <ListBox>
        <ListBox.Item>
          <Label />
          <ListBox.ItemIndicator />
        </ListBox.Item>
      </ListBox>
    </ComboBox.Popover>
  </ComboBox>
)
```

## 示例

### 菜单触发方式

`menuTrigger="input"` 会在输入时打开列表，而不是在聚焦时打开。

<Demo name="combo-box/MenuTrigger" />

### 在 Surface 中使用

当组合框放在[Surface](/zh/vue/components/surface)内时，使用 `variant="secondary"` 应用适合表面背景的较低强调样式。

<Demo name="combo-box/InSurface" />

### 推迟的官方示例

异步加载、自定义 `items` 集合渲染以及 Gravity UI 图标已省略或改写为已导出组件。

## 相关组件

- [Select](/zh/vue/components/select)
- [Autocomplete](/zh/vue/components/autocomplete)
- [Input](/zh/vue/components/input)
- [ListBox](/zh/vue/components/list-box)
