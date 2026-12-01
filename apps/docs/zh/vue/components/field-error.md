---
title: FieldError 字段错误
description: 展示表单字段校验错误消息
---

## 用法

<Demo name="field-error/BasicZh" />

FieldError 组件展示表单字段的校验错误消息。当父字段标记为无效时自动显示，并提供平滑的透明度过渡。

## 示例

### 基础校验

```vue
<script setup lang="ts">
import { computed, ref } from "vue";
import { FieldError, Input, Label, TextField } from "@hero-ui-vue/vue";

const value = ref("");
const isInvalid = computed(() => value.value.length > 0 && value.value.length < 3);
</script>

<template>
  <TextField v-model="value" class="w-64" :is-invalid="isInvalid">
    <Label for="username">Username</Label>
    <Input id="username" placeholder="Enter username" />
    <FieldError>Username must be at least 3 characters</FieldError>
  </TextField>
</template>
```

### 动态错误信息

```vue
<template>
  <TextField :is-invalid="errors.length > 0">
    <Label>Password</Label>
    <Input type="password" />
    <FieldError v-slot="validation">
      {{ validation.validationErrors.join(", ") }}
    </FieldError>
  </TextField>
</template>
```

### 自定义校验逻辑

```vue
<script setup lang="ts">
import { computed, ref } from "vue";
import { FieldError, Input, Label, TextField } from "@hero-ui-vue/vue";

const email = ref("");
const isInvalid = computed(() => email.value.length > 0 && !email.value.includes("@"));
</script>

<template>
  <TextField v-model="email" :is-invalid="isInvalid">
    <Label>Email</Label>
    <Input type="email" />
    <FieldError>Email must include @ symbol</FieldError>
  </TextField>
</template>
```

### 多条错误信息

```vue
<template>
  <TextField :is-invalid="hasErrors">
    <Label>Username</Label>
    <Input />
    <FieldError>
      <div v-for="(error, i) in errors" :key="i">{{ error }}</div>
    </FieldError>
  </TextField>
</template>
```

块级子节点（例如 `<div>`）需要 `element-type="div"`。默认宿主是 `<span>`，与 React Aria `FieldError` 一致。

## 自定义样式

### Tailwind CSS

<Demo name="field-error/CustomStylesZh" />

### 全局 CSS

可使用 `@layer components` 指令自定义 FieldError 组件类。[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .field-error {
    @apply font-medium text-danger;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

FieldError 组件使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/field-error.css)）：

#### 基础类 [!toc]

- `.field-error` - 基础错误样式，danger 色
- 仅在存在 `data-visible` 属性时显示
- 长消息以省略号截断

::: info
本页对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/field-error) 的章节结构（Apache License 2.0，Copyright HeroUI / heroui-inc），并改写为 Vue 写法。
:::

## Vue API 对照

| 官方 React | Hero UI Vue |
| --- | --- |
| renders when invalid | 相同；显示时带 `data-visible="true"` |
| `className` | `class`；若为函数则用 `className` |
| `elementType` | `elementType` 或 `as`（默认 `span`） |
| `style` 函数 | `renderStyle` |
| `children` render prop | 默认作用域插槽（`isInvalid`、`validationErrors`、`validationDetails`、`defaultChildren`） |
| `render` | 组件用 `as`。接收 DOM props 与 ref 的 React `render` 函数未实现 |

`className` 与 `renderStyle` 收到 `FieldErrorSlotProps`。Vue 会丢掉作为 `class` 或 `style` 传入的函数。React Aria 还会向 `className` 函数传入 `defaultClassName`（`react-aria-FieldError`）；Hero UI 用 `field-error` 替换该类，因此 Vue 函数不接收它。React Aria render props 上的空 `data-rac` 属性已省略。

插槽返回 `null` 或 `undefined` 时，回退到 `defaultChildren`（校验错误以空格拼接）。若该项也不存在，则不渲染。

## API 参考

### FieldError

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `class` | `string` | - | 附加 CSS 类 |
| `className` | `string \| ((state: FieldErrorSlotProps) => string)` | - | 官方 `className`，包含 render prop 函数 |
| `elementType` | `string` | `span` | 宿主元素。`as` 是别名，也可以是组件 |
| `renderStyle` | `(state: FieldErrorSlotProps) => StyleValue` | - | 官方函数形式的 `style` |
| `children` | `slot content / scoped slot (FieldErrorSlotProps)` | - | 错误消息内容或 render 函数 |

## 无障碍

FieldError 组件通过以下方式确保无障碍性：

- 使用适当的 ARIA 属性播报错误
- 语义化 HTML 支持屏幕阅读器
- 提供视觉与程序化错误指示
- 根据校验状态自动管理可见性

宿主是带 `slot="errorMessage"` 的 `<span>`，不会设置 `role="alert"`。消息挂载期间，其 id 会计入字段的 `aria-describedby`。字段有效，或消息为空时，元素会被移除，该 id 也不再出现。[`ErrorMessage`](./error-message) 相反：只要元素挂载着，其 id 就留在 `aria-describedby` 中，包括字段有效时。

## 相关组件

<RelatedComponents component="field-error" />
