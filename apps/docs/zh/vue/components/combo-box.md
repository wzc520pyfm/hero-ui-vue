---
title: ComboBox
description: 组合框将文本输入与列表框结合，允许用户过滤选项
---

## 用法

<Demo name="combo-box/BasicZh" />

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

### 宽度充满

<Demo name="combo-box/FullWidthZh" />

### 带描述

<Demo name="combo-box/WithDescriptionZh" />

### 必填

`is-required` 会给输入框设置原生 `required`，并向 `Form` 注册。提交空值时 `FieldError` 会显示错误。

<Demo name="combo-box/RequiredZh" />

### 禁用

<Demo name="combo-box/DisabledZh" />

### 含禁用选项

<Demo name="combo-box/WithDisabledOptionsZh" />

### 分组选项

<Demo name="combo-box/WithSectionsZh" />

### 受控组件

<Demo name="combo-box/ControlledZh" />

### 受控输入值

<Demo name="combo-box/ControlledInputValueZh" />

### 异步加载

`useAsyncList` 对应 React Stately 的 `useAsyncList`。`ListBox.Collection` 对应 RAC 的 `items` 渲染（`#default` 接收 `{ item, index }`）。`ListBox` 的 `#empty` 渲染 `EmptyState`，`ListBox.LoadMoreItem` 通过 `@load-more` 监听。

<Demo name="combo-box/AsynchronousLoadingZh" />

### 默认选中项

关闭的弹出层会卸载选项，因此在菜单挂载前输入框读不到选中项文案。此示例同时设置 `default-input-value`。选项挂载后，未被编辑过的单选输入框会填入选中项文本。

<Demo name="combo-box/DefaultSelectedKeyZh" />

### 允许自定义值

<Demo name="combo-box/AllowsCustomValueZh" />

### 自定义指示器

触发器图标是 Gravity UI 的 `chevrons-expand-vertical`（MIT），内联在文档中，与 Select 自定义指示器示例使用同一路径。

<Demo name="combo-box/CustomIndicatorZh" />

### 自定义展示值

<Demo name="combo-box/CustomValueZh" />

### 自定义过滤

<Demo name="combo-box/CustomFilteringZh" />

### 渲染函数

React 的 `render={(props) => <div {...props} data-custom="foo" />}` 对应 `as` 加上透传属性。`as` 替换根元素（默认 `"div"`）。组合框类名与状态仍在该宿主上。文案使用线上中文示例（「最喜欢的动物」、占位符「搜索动物…」、土豚 / 猫 / 狗 / 袋鼠 / 熊猫 / 蛇）。

<Demo name="combo-box/RenderFunctionZh" />

### 菜单触发方式

使用 `menu-trigger` 控制弹出层何时打开。`focus`（默认）在输入框聚焦时打开，`input` 在输入时打开，`manual` 仅在按下触发按钮或使用方向键时打开。

<Demo name="combo-box/MenuTriggerZh" />

### 表单值

`form-value` 决定隐藏域提交选中项的 key（`"key"`，默认）还是输入文本（`"text"`）。设置 `allows-custom-value` 时始终提交文本。

<Demo name="combo-box/FormValueZh" />

### 校验行为

使用 `validation-behavior` 控制校验信息的展示方式：

- `native`（默认）：值为空或无效时阻止表单提交
- `aria`：实时显示错误，不阻止提交

<Demo name="combo-box/ValidationBehaviorZh" />

### 自定义校验

`validate` 收到 `{ inputValue, selectedKey, selectedKeys }`。值无效时返回错误信息，有效时返回 `true`。

<Demo name="combo-box/CustomValidationZh" />

### 只读

<Demo name="combo-box/ReadOnlyZh" />

### 多选

`selection-mode="multiple"` 在选择时保持弹出层打开。`ComboBox.Value` 列出已选文案，并把同一模式传给 `ListBox`。值是 `Key[]`，通过 `v-model` 控制。

<Demo name="combo-box/MultipleSelectionZh" />

### 在 Surface 中使用

当组合框放在[Surface](/zh/vue/components/surface)内时，使用 `variant="secondary"` 应用适合表面背景的较低强调样式。

<Demo name="combo-box/InSurfaceZh" />

## 自定义样式

### Tailwind CSS

<Demo name="combo-box/CustomStylesZh" />

### 全局 CSS

可使用 `@layer components` 指令自定义 ComboBox 组件类。
[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .combo-box {
    @apply flex flex-col gap-1;
  }

  .combo-box__input-group {
    @apply relative inline-flex items-center;
  }

  .combo-box__trigger {
    @apply absolute right-0 text-muted;
  }

  .combo-box__popover {
    @apply rounded-lg border border-border bg-surface p-2;
  }
}
```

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
| `render` | `as`（默认 `"div"`）加上透传属性，例如 `data-custom` |
| `validate` | `validate`（`{ inputValue, selectedKey, selectedKeys }`） |
| `validationBehavior` | `validation-behavior`（`"native" \| "aria"`，默认 `"native"`） |

RAC 的 `items` 渲染对应 `ListBox.Collection`，不是单独的集合层。`validate` 和 `validationBehavior` 会向 `Form` / `FieldError` 注册。仍支持 `isRequired` / `isInvalid` / `name`。关闭的弹出层会卸载选项；在菜单挂载前用 `default-input-value` 显示选中文案。

## 相关组件

<RelatedComponents component="combo-box" />
