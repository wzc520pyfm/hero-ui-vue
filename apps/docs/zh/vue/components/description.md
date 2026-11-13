---
title: Description 描述
description: 为表单字段及其他组件提供补充说明文本
---

::: info
本页对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/description) 的章节结构（Apache License 2.0，Copyright HeroUI / heroui-inc），并改写为 Vue 写法。
:::

## Vue API 对照

| 官方 React | Hero UI Vue |
| --- | --- |
| `className` | `class` |
| `htmlFor` | `for` 或 `htmlFor` |
| `children` render prop | 默认作用域插槽（`#default="{ ... }"`） |
| `render` | 若实现了则用 `as`；额外 DOM 属性可直接写在组件上 |

## 用法

```tsx
import { Description } from "@hero-ui-vue/vue";
```

<Demo name="description/Basic" />

## 示例

### 搭配表单字段

```tsx
<div className="flex flex-col gap-1">
  <Label htmlFor="password">Password</Label>
  <Input id="password" type="password" aria-describedby="password-description" />
  <Description id="password-description">
    至少 8 个字符，且包含一个大写字母
  </Description>
</div>
```

### 与 TextField 配合

```tsx
import {TextField, Label, Input, Description} from "@hero-ui-vue/vue";

<TextField type="email">
  <Label>Email</Label>
  <Input placeholder="Enter your email" />
  <Description>We'll never share your email</Description>
</TextField>
```

使用 [TextField](./text-field) 组件时，无障碍属性会自动应用到标签与描述。

## 自定义样式

### Tailwind CSS

<Demo name="description/CustomStyles" />

### 全局 CSS

可使用 `@layer components` 指令自定义 Description 组件类。[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .description {
    @apply text-muted;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

Description 组件使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/description.css)）：

#### 基础类 [!toc]

- `.description` - 基础描述样式，使用 `muted` 文本颜色

## API 参考

### Description

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `className` | `string` | - | 附加 CSS 类 |
| `children` | `slot content` | - | 描述内容 |

## 无障碍

Description 组件通过以下方式增强无障碍性：

- 使用屏幕阅读器可识别的语义化 HTML
- 提供 `slot="description"` 属性以集成 React Aria
- 支持适当的文本对比度

## 相关组件

## 相关组件

- [Label](/zh/vue/components/label)
- [TextField](/zh/vue/components/text-field)
- [FieldError](/zh/vue/components/field-error)
- [ErrorMessage](/zh/vue/components/error-message)
