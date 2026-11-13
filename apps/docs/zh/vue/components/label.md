---
title: Label 标签
description: 渲染与表单控件关联的无障碍标签。
---

::: info
本页对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/label) 的章节结构（Apache License 2.0，Copyright HeroUI / heroui-inc），并改写为 Vue 写法。
:::

## Vue API 对照

| 官方 React | Hero UI Vue |
| --- | --- |
| `htmlFor` | `for` 或 `htmlFor`（字段内会继承上下文） |
| `className` | `class` |
| `children` render prop | 默认作用域插槽（`#default="{ ... }"`） |
| `render` | 若实现了则用 `as`；额外 DOM 属性可直接写在组件上 |

## 用法

```tsx
import { Label } from "@hero-ui-vue/vue";
```

<Demo name="label/Basic" />

## 示例

### 带必填指示符

```tsx
<Label htmlFor="email" isRequired>
  Email Address
</Label>
<Input id="email" type="email" />
```

### 禁用状态

<Demo name="label/WithDisabled" />

### 无效状态

<Demo name="label/WithInvalid" />

## 自定义样式

### Tailwind CSS

<Demo name="label/CustomStyles" />

### 全局 CSS

若要自定义组件类，可使用 `@layer components` 指令。[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .label {
    @apply font-semibold text-foreground;
  }

  .label--required::after {
    @apply text-accent;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

Label 使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/label.css)）：

#### 基础类 [!toc]
- `.label` — 基础标签文本样式

#### 状态修饰类 [!toc]
- `.label--required` 或 `[data-required="true"] > .label` — 显示必填星号
- `.label--disabled` 或 `[data-disabled="true"] .label` — 禁用状态样式
- `.label--invalid` 或 `[data-invalid="true"] .label` 或 `[aria-invalid="true"] .label` — 无效状态样式（危险/红色文本）
 
**说明：** 必填星号会基于 role 与 `data-slot` 智能应用，并排除：
- `role="group"`、`role="radiogroup"`、`role="checkboxgroup"` 的元素
- `data-slot="radio"` 或 `data-slot="checkbox"` 的元素

从而在分组组件与必填字段组合时避免重复星号。

## API 参考

### Label
| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `htmlFor` | `string` | - | 标签所关联元素的 id |
| `isRequired` | `boolean` | `false` | 是否显示必填指示符 |
| `isDisabled` | `boolean` | `false` | 标签是否处于禁用状态 |
| `isInvalid` | `boolean` | `false` | 标签是否处于无效状态 |
| `className` | `string` | - | 附加的 CSS 类 |
| `children` | `slot content` | - | 标签内容 |

## 无障碍

Label 基于原生 HTML `<label>`（[MDN 参考](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/label)），并遵循 WAI-ARIA 最佳实践：

- 使用 `htmlFor` 与表单控件关联
- 提供语义化的 `<label>` 元素
- 与表单控件关联时支持键盘导航
- 向屏幕阅读器传达必填与无效状态
- 点击标签可聚焦/激活关联的表单控件

## 相关组件

## 相关组件

- [Description](/zh/vue/components/description)
- [TextField](/zh/vue/components/text-field)
- [Input](/zh/vue/components/input)
- [FieldError](/zh/vue/components/field-error)
