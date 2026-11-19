---
title: ComboBox
description: 组合框将文本输入与列表框结合，允许用户过滤选项
---

## 用法

<Demo name="combo-box/BasicZh" />

## 组件结构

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

### 表面样式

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

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

ComboBox 组件使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/combo-box.css)）：

#### 基础类 [!toc]
- `.combo-box` - ComboBox 根容器
- `.combo-box__input-group` - 输入框与触发按钮的容器
- `.combo-box__value` - 已选值的展示区域（用于多选）
- `.combo-box__trigger` - 打开 Popover 的按钮
- `.combo-box__popover` - Popover 容器

#### 状态类 [!toc]
- `.combo-box[data-invalid="true"]` - 无效状态
- `.combo-box[data-disabled="true"]` - 禁用状态
- `.combo-box__trigger[data-focus-visible="true"]` - 触发器聚焦
- `.combo-box__trigger[data-disabled="true"]` - 触发器禁用
- `.combo-box__trigger[data-open="true"]` - 展开状态

### 交互状态

组件同时支持 CSS 伪类与 data 属性：

- **Hover**：触发器上 `:hover` 或 `[data-hovered="true"]`
- **Focus**：触发器上 `:focus-visible` 或 `[data-focus-visible="true"]`
- **Disabled**：ComboBox 上 `:disabled` 或 `[data-disabled="true"]`
- **Open**：触发器上 `[data-open="true"]`

## API 参考

### ComboBox

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `inputValue` | `string` | - | 当前输入值（受控） |
| `defaultInputValue` | `string` | - | 默认输入值（非受控） |
| `@input-change` | `(value: string) => void` | - | 输入值变化时的回调 |
| `selectionMode` | `"single" \| "multiple"` | `"single"` | 启用单选还是多选 |
| `selectedKey` | `Key \| null` | - | 当前选中的 key（受控，单选） |
| `defaultSelectedKey` | `Key \| null` | - | 默认选中的 key（非受控，单选） |
| `@selection-change` | `(key: Key \| null) => void` | - | 选中变化时的回调（单选） |
| `value` | `Key \| null \| Key[]` | - | 当前选中的 key（受控）。当 `selectionMode="multiple"` 时为 `Key[]` |
| `defaultValue` | `Key \| null \| Key[]` | - | 初始选中的 key（非受控）。当 `selectionMode="multiple"` 时为 `Key[]` |
| `@change` | `(value: Key \| null \| Key[]) => void` | - | 选中变化时的回调 |
| `disabledKeys` | `Iterable<Key>` | - | 禁用项的 key |
| `defaultFilter` | `(text: string, inputValue: string) => boolean` | - | 用于过滤 items 的自定义过滤函数 |
| `isDisabled` | `boolean` | - | 是否禁用 ComboBox |
| `isReadOnly` | `boolean` | - | 输入是否可选中但不可由用户更改 |
| `isRequired` | `boolean` | - | 是否必填 |
| `isInvalid` | `boolean` | - | ComboBox 的值是否无效 |
| `validate` | `(value: ComboBoxValidationValue) => ValidationError \| true \| null \| undefined` | - | 若给定值无效则返回错误信息的函数。当 `validationBehavior="native"` 时，提交表单会向用户展示校验错误；实时校验请改用 `isInvalid` prop |
| `validationBehavior` | `"native" \| "aria"` | `"native"` | 使用原生 HTML 表单校验在值缺失或无效时阻止提交，还是通过 ARIA 将字段标记为必填或无效 |
| `formValue` | `"text" \| "key"` | `"key"` | 在 HTML 表单提交时提交选中项的文本还是 key。当 `allowsCustomValue` 为 `true` 时该选项不适用，始终提交文本 |
| `autoComplete` | `string` | - | 自动完成行为类型 |
| `allowsCustomValue` | `boolean` | - | 是否允许不在列表中的自定义值 |
| `allowsEmptyCollection` | `boolean` | - | 是否允许空集合 |
| `menuTrigger` | `"focus" \| "input" \| "manual"` | `"focus"` | 展示 ComboBox 菜单所需的交互 |
| `fullWidth` | `boolean` | `false` | ComboBox 是否占满容器宽度 |
| `variant` | `"primary" \| "secondary"` | `"primary"` | 视觉变体。`primary` 为默认带阴影样式；`secondary` 为低强调无阴影，适用于 Surface 内 |
| `class` | `string` | - | 附加 CSS 类 |
| `default slot` | `ReactNode \| RenderFunction` | - | ComboBox 内容或 render 函数 |
| `as` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, ComboBoxRenderProps>` | - | 使用自定义 render 函数覆盖默认 DOM 元素 |
| `name` | `string` | - | 提交 HTML 表单时 input 的 name |

### ComboBox.InputGroup

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `class` | `string` | - | 附加 CSS 类 |
| `default slot` | `ReactNode` | - | InputGroup 内容 |

### ComboBox.Value

渲染 ComboBox 已选中的值，若未选中任何值则渲染占位符。默认情况下，已选项以逗号分隔的列表形式渲染。可使用 render 函数自定义（例如以标签形式展示）。

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `placeholder` | `ReactNode` | - | 未选中任何项时展示的值 |
| `class` | `string \| (values: ComboBoxValueRenderProps) => string` | - | 附加 CSS 类 |
| `default slot` | `ReactNode \| (values: ComboBoxValueRenderProps) => ReactNode` | - | 自定义已选值的 render 函数 |

### ComboBox.Trigger

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `class` | `string` | - | 附加 CSS 类 |
| `default slot` | `ReactNode` | - | 自定义触发器内容 |

### ComboBox.Popover

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `placement` | `"bottom" \| "bottom left" \| "bottom right" \| "bottom start" \| "bottom end" \| "top" \| "top left" \| "top right" \| "top start" \| "top end" \| "left" \| "left top" \| "left bottom" \| "start" \| "start top" \| "start bottom" \| "right" \| "right top" \| "right bottom" \| "end" \| "end top" \| "end bottom"` | `"bottom"` | 相对于触发器的 Popover 位置 |
| `class` | `string` | - | 附加 CSS 类 |
| `default slot` | `ReactNode` | - | 子内容 |

### Render Props

`ComboBox.Value` 的作用域插槽提供这些值：

| Prop | 类型 | 描述 |
|------|------|------|
| `defaultChildren` | `string` | 默认渲染的值。未选中时为占位内容；否则为各选中项的 `textValue`，以 `", "` 连接 |
| `isPlaceholder` | `boolean` | 是否为占位符 |
| `selectedItems` | `Node[]` | 当前选中项 |
| `inputValue` | `string` | 当前输入值 |

## 无障碍

ComboBox 实现 ARIA ComboBox 模式，并提供：

- 完整键盘导航
- 选择与输入变化时的屏幕阅读器播报
- 合理的焦点管理
- 禁用状态支持
- 输入过滤（typeahead）式搜索
- 与 HTML 表单的集成
- 自定义值支持

更多信息见 [React Aria ComboBox 文档](https://react-spectrum.adobe.com/react-aria/ComboBox.html)。

下列官方行未写入，因为当前 Vue 公开 API 没有对应的 prop、事件或部件：`items`、`form`、`autoFocus`、`shouldFocusWrap`、`state`、`selectedItem`。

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

RAC 的 `items` 渲染对应 `ListBox.Collection`，不是单独的集合层。`validate` 和 `validationBehavior` 会向 `Form` / `FieldError` 注册。仍支持 `isRequired` / `isInvalid` / `name`。关闭的输入框会从选项集合读取选中文案（`textValue` 或选项文本），不必先打开弹出层。这段集合渲染留在文档之外，因此页面上不会出现第二个列表框。SSR 期间不会构建集合，文案在水合之后出现。虚拟列表只登记已挂载窗口里的选项，窗口外的选中 key 仍显示 key 本身。

## 相关组件

<RelatedComponents component="combo-box" />
