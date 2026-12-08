---
title: ProgressCircle 环形进度条
description: 环形进度指示器，用于展示确定或不确定的进度。
---

## 用法

<Demo name="progress-circle/BasicZh" />

::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/progress-circle)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。英文原文：[heroui.com/docs/...](https://heroui.com/docs/react/components/progress-circle)。
:::

## Vue API 对照

| 官方 React | Hero UI Vue |
| --- | --- |
| `value` / `minValue` / `maxValue` | `value`（默认 `0`）/ `min-value`（默认 `0`）/ `max-value`（默认 `100`） |
| `isIndeterminate` | `is-indeterminate`（默认 `false`）。省略 `aria-valuenow` 以启用官方旋转动画；`FillCircle` 使用官方 `circumference * 0.75` 虚线偏移 |
| `formatOptions` | `format-options`（默认 `{style: 'percent'}`） |
| `size` | `"sm" \| "md" \| "lg"`（默认 `"md"`） |
| `color` | `"default" \| "accent" \| "success" \| "warning" \| "danger"`（默认 `"accent"`） |
| `isDisabled` | `is-disabled` |
| children / render props | 默认作用域插槽（`percentage`、`valueText`、`isIndeterminate`） |

官方 Meter / ProgressBar / ProgressCircle 只提供 `value`（没有 `onChange`），因此本移植使用 props，而不使用 `v-model`。没有可见标签时，请像官方示例一样传入 `aria-label`。

可直接在 `ProgressCircle.Track`、`TrackCircle` 和 `FillCircle` 上覆盖 `stroke-width`、`r`、`cx`、`cy`、`viewBox` 等 SVG 属性。

## 组件结构

```tsx
import { ProgressCircle } from "@hero-ui-vue/vue";

export default () => (
  <ProgressCircle aria-label="Loading" value={60}>
    <ProgressCircle.Track>
      <ProgressCircle.TrackCircle />
      <ProgressCircle.FillCircle />
    </ProgressCircle.Track>
  </ProgressCircle>
);
```

## 示例

### 尺寸

<Demo name="progress-circle/SizesZh" />

### 颜色

<Demo name="progress-circle/ColorsZh" />

### 不确定进度

无法确定进度时使用 `isIndeterminate`。

<Demo name="progress-circle/IndeterminateZh" />

### 带标签

<Demo name="progress-circle/WithLabelZh" />

### 自定义 SVG 属性

各子部分均为可组合组件，可直接覆盖 `strokeWidth`、`r`、`cx`、`cy`、`viewBox` 等 SVG 属性。

<Demo name="progress-circle/CustomSvgZh" />

## 自定义样式

### Tailwind CSS

<Demo name="progress-circle/CustomStylesZh" />

### 全局 CSS

若要自定义组件类，可使用 `@layer components` 指令。[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .progress-circle {
    @apply inline-flex;
  }

  .progress-circle__track {
    @apply size-12;
  }

  .progress-circle__fill-circle {
    stroke: purple;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

ProgressCircle 组件使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/progress-circle.css)）：

#### 基础与元素类

- `.progress-circle` - 基础容器
- `.progress-circle__track` - SVG 元素
- `.progress-circle__track-circle` - 背景圆环
- `.progress-circle__fill-circle` - 进度弧

#### 尺寸类

- `.progress-circle--sm` - 小尺寸
- `.progress-circle--md` - 中等尺寸（默认）
- `.progress-circle--lg` - 大尺寸

#### 颜色类

- `.progress-circle--default` - 默认颜色
- `.progress-circle--accent` - 强调色
- `.progress-circle--success` - 成功色
- `.progress-circle--warning` - 警告色
- `.progress-circle--danger` - 危险色

## API 参考

### ProgressCircle

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `value` | `number` | `0` | 当前值 |
| `minValue` | `number` | `0` | 最小值 |
| `maxValue` | `number` | `100` | 最大值 |
| `isIndeterminate` | `boolean` | `false` | 是否为不确定进度 |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | 圆环尺寸 |
| `color` | `"default" \| "accent" \| "success" \| "warning" \| "danger"` | `"accent"` | 进度弧颜色 |
| `formatOptions` | `Intl.NumberFormatOptions` | `{style: 'percent'}` | 数值展示格式 |
| `isDisabled` | `boolean` | - | 是否禁用 |
| `default slot` | `VNode` | - | 内容或渲染 prop |

### 渲染属性（默认作用域插槽）

| Prop | 类型 | 描述 |
|------|------|------|
| `percentage` | `number` | 进度百分比（0–100） |
| `valueText` | `string` | 格式化后的数值文案 |
| `isIndeterminate` | `boolean` | 是否为不确定进度 |

## 相关组件

<RelatedComponents component="progress-circle" />
