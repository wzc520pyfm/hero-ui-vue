---
title: TextField 文本输入框
description: 便于组合的文本字段，包含标签、说明与内联校验。
---

## 用法

```tsx
import { TextField } from "@hero-ui-vue/vue";
```

<Demo name="textfield/Basic" />

## 组件结构

```tsx
import {TextField, Label, Input, Description, FieldError} from "@hero-ui-vue/vue";

export default () => (
  <TextField>
    <Label />
    <Input />
    <Description />
    <FieldError />
  </TextField>
)
```

> **TextField** 将标签、输入、说明与错误信息整合为单个无障碍组件。若只需独立输入，请使用 **[Input](/zh/vue/components/input)** 或 **[TextArea](/zh/vue/components/text-area)**。

## 示例

### 表面样式

在 [Surface](/zh/vue/components/surface) 内使用时，请在 Input 或 TextArea 组件上使用 `variant="secondary"`，以应用适合表面背景的低强调变体。

<Demo name="textfield/OnSurface" />

### 带描述

<Demo name="textfield/WithDescription" />

### 必填字段

<Demo name="textfield/Required" />

### 禁用状态

<Demo name="textfield/Disabled" />

### 宽度充满

<Demo name="textfield/FullWidth" />

### 表单校验

将 `isInvalid` 与 `FieldError` 配合使用，以展示校验消息。

<Demo name="textfield/Validation" />

### 受控组件

控制 value 以同步计数器、预览或格式化逻辑。

<Demo name="textfield/Controlled" />

### 错误信息

<Demo name="textfield/WithError" />

### 文本域

多行内容请使用 [TextArea](/zh/vue/components/text-area)，而非 [Input](/zh/vue/components/input)。

<Demo name="textfield/TextArea" />

### Input 类型

<Demo name="textfield/InputTypes" />

### 渲染函数

<Demo name="textfield/RenderFunction" />

## 自定义样式

### Tailwind CSS

<Demo name="textfield/CustomStyles" />

### 全局 CSS

TextField 默认样式极少。可覆盖 `.textfield` 类来定制容器样式。

```css
@layer components {
  .textfield {
    @apply flex flex-col gap-1;
  }

  /* When invalid, the description is hidden automatically */
  .textfield[data-invalid="true"] [data-slot="description"],
  .textfield[aria-invalid="true"] [data-slot="description"] {
    @apply hidden;
  }

  /* Description has default padding */
  .textfield [data-slot="description"] {
    @apply px-1;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

- `.textfield` – 根容器，样式极少（`flex flex-col gap-1`）

> **提示：** 子组件（[Label](/zh/vue/components/label)、[Input](/zh/vue/components/input)、[TextArea](/zh/vue/components/text-area)、[Description](/zh/vue/components/description)、[FieldError](/zh/vue/components/field-error)）各自拥有 CSS 类与样式，定制方式请参见对应文档。

### 交互状态

TextField 会根据状态自动管理以下 data 属性：

- **无效**：`[data-invalid="true"]` 或 `[aria-invalid="true"]` — 无效时自动隐藏 description 插槽
- **禁用**：`[data-disabled="true"]` — 在 `isDisabled` 为 true 时应用
- **焦点在内部**：`[data-focus-within="true"]` — 任一子级 input 聚焦时应用
- **可见焦点**：`[data-focus-visible="true"]` — 键盘导航产生可见焦点时应用

更多属性可通过 scoped slot 获取（见下文 TextFieldRenderProps）。

::: info
本页对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/text-field) 的章节结构（Apache License 2.0，Copyright HeroUI / heroui-inc），并改写为 Vue 写法。
:::

## Vue API 对照

| 官方 React | Hero UI Vue |
| --- | --- |
| `value` / `onChange(value: string)` | `v-model` + `@change` |
| `type` / `minLength` / `maxLength` / `pattern` 写在 `TextField` 上 | 转发给 `Input`（`minLength` / `maxLength` 也转发给 `TextArea`），控件自己设置时以其为准 |
| `children` scoped slot | 默认作用域插槽 |
| `className` | `class` |
| `htmlFor` | `for` 或 `htmlFor` |
| `render` | 若实现了则用 `as`；额外 DOM 属性可直接写在组件上 |

## API 参考

### TextField
继承 React Aria [TextField](https://react-spectrum.adobe.com/react-aria/TextField.html) 的全部 props。

#### Base Props

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `children` | `slot content / scoped slot (TextFieldRenderProps)` | - | 子组件（Label、Input 等）或作用域插槽。 |
| `class` | `string` | - | 与组件样式合并的 Vue class。 |
| `className` | `string \| (values: TextFieldRenderProps) => string` | - | 官方 `className`，可以是渲染函数。Vue 会先规范化函数形式的 `class`。 |
| `style` | `StyleValue` | - | Vue 行内样式。 |
| `renderStyle` | `(values: TextFieldRenderProps) => StyleValue` | - | 官方函数形式的 `style`。Vue 会先规范化函数形式的 `style`。 |
| `fullWidth` | `boolean` | `false` | TextField 是否占满容器宽度。 |
| `id` | `string` | - | 元素的唯一 id。 |
| `render` | `as` prop (element or component) | - | 使用`as` 属性覆盖默认 DOM 元素。|

#### Validation Props

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `isRequired` | `boolean` | `false` | 提交表单前是否必须填写。 |
| `isInvalid` | `boolean` | - | 当前值是否无效。 |
| `validate` | `(value: string) => ValidationError \| true \| null \| undefined` | - | 自定义校验函数。 |
| `validationBehavior` | `'native' \| 'aria'` | `'native'` | 使用原生 HTML 表单校验还是 ARIA 属性。 |
| `validationErrors` | `string[]` | - | 服务端校验错误。 |

#### Value Props

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `value` | `string` | - | 当前值（受控）。 |
| `defaultValue` | `string` | - | 默认值（非受控）。 |
| `onChange` | `(value: string) => void` | - | 值变化时调用的事件处理函数。 |

#### State Props

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `isDisabled` | `boolean` | - | 是否禁用输入。 |
| `isReadOnly` | `boolean` | - | 是否可选中但不可修改。 |

#### Form Props

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `name` | `string` | - | 用于 HTML 表单提交的 input 名称。 |
| `autoFocus` | `boolean` | - | 是否在挂载时自动聚焦。 |
| `type` | `string` | - | `Input` 未设置 `type` 时转发给它。 |
| `minLength` | `number` | - | `Input` / `TextArea` 未设置时转发。 |
| `maxLength` | `number` | - | `Input` / `TextArea` 未设置时转发。 |
| `pattern` | `string` | - | `Input` 未设置时转发。 |

#### Accessibility Props

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `aria-label` | `string` | - | 无可见标签时的无障碍标签。 |
| `aria-labelledby` | `string` | - | 用于标注该字段的元素 id。 |
| `aria-describedby` | `string` | - | 用于描述该字段的元素 id。 |
| `aria-details` | `string` | - | 提供附加详情的元素 id。 |

### Composition Components

TextField 与以下独立组件配合使用，请直接按需引入并组合：

- **Label** — `@hero-ui-vue/vue` 的字段标签组件
- **Input** — `@hero-ui-vue/vue` 的单行文本输入
- **TextArea** — `@hero-ui-vue/vue` 的多行文本输入
- **Description** — `@hero-ui-vue/vue` 的辅助说明组件
- **FieldError** — `@hero-ui-vue/vue` 的校验错误信息组件

这些组件各自有独立的 props API，请在 TextField 内直接使用：

```vue
<TextField is-required :is-invalid="hasError">
  <Label>Email Address</Label>
  <Input v-model="email" type="email" />
  <Description>We'll never share your email.</Description>
  <FieldError>Please enter a valid email address.</FieldError>
</TextField>
```

### TextFieldRenderProps

对 `className`、`style` 或 `children` 使用渲染 prop 时，可使用以下值：

| Prop | 类型 | 描述 |
|------|------|------|
| `isDisabled` | `boolean` | 字段是否禁用。 |
| `isInvalid` | `boolean` | 字段当前是否无效。 |
| `isReadOnly` | `boolean` | 字段是否只读。 |
| `isRequired` | `boolean` | 字段是否必填。 |
| `isFocused` | `boolean` | 字段是否聚焦（已弃用 — 请使用 `isFocusWithin`）。 |
| `isFocusWithin` | `boolean` | 是否有任一子元素聚焦。 |
| `isFocusVisible` | `boolean` | 是否为可见键盘焦点。 |

`className` 与 `renderStyle` 可以是 `TextFieldRenderProps` 的函数。默认作用域插槽收到同一组状态。Vue 会规范化函数形式的 `class` 和 `style`，因此这两个渲染 prop 使用 `className` 与 `renderStyle`。

当前 TextField 文档没有 `I18nProvider` 示例，因此本移植不加该示例。

## 相关案例

## 相关组件


- [Input](/zh/vue/components/input)
- [TextArea](/zh/vue/components/text-area)
- [InputGroup](/zh/vue/components/input-group)
- [Label](/zh/vue/components/label)
- [Description](/zh/vue/components/description)
- [FieldError](/zh/vue/components/field-error)
