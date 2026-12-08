---
title: ProgressBar 进度条
description: 进度条用于展示某项操作随时间变化的确定或不确定进度。
---

## 用法

<Demo name="progress-bar/BasicZh" />

::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/progress-bar)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。英文原文：[heroui.com/docs/...](https://heroui.com/docs/react/components/progress-bar)。
:::

## Vue API 对照

| 官方 React | Hero UI Vue |
| --- | --- |
| `value` / `minValue` / `maxValue` | `value`（默认 `0`）/ `min-value`（默认 `0`）/ `max-value`（默认 `100`） |
| `isIndeterminate` | `is-indeterminate`（默认 `false`）。省略 `aria-valuenow` 以启用官方 CSS 动画；`ProgressBar.Fill` 不设置 `width` |
| `formatOptions` | `format-options`（默认 `{style: 'percent'}`） |
| `valueLabel` | `value-label`（字符串或数字）。`ProgressBar.Output` 默认显示格式化后的文本 |
| `size` | `"sm" \| "md" \| "lg"`（默认 `"md"`） |
| `color` | `"default" \| "accent" \| "success" \| "warning" \| "danger"`（默认 `"accent"`） |
| `isDisabled` | `is-disabled` |
| children / render props | 默认作用域插槽（`percentage`、`valueText`、`isIndeterminate`） |

官方 Meter / ProgressBar / ProgressCircle 只提供 `value`（没有 `onChange`），因此本移植使用 props，而不使用 `v-model`。可见的 `Label` 通过 field context 关联（`aria-labelledby`）。没有可见标签时请传入 `aria-label`。

## 组件结构

```tsx
import { ProgressBar, Label } from "@hero-ui-vue/vue";

export default () => (
  <ProgressBar value={60}>
    <Label>Loading</Label>
    <ProgressBar.Output />
    <ProgressBar.Track>
      <ProgressBar.Fill />
    </ProgressBar.Track>
  </ProgressBar>
);
```

> **ProgressBar** 将标签、输出、轨道和填充组合为一个可访问的组件。

## 示例

### 尺寸

<Demo name="progress-bar/SizesZh" />

### 颜色

<Demo name="progress-bar/ColorsZh" />

### 无可见标签

无需可见标签时，使用 `aria-label` 提供无障碍标签。

<Demo name="progress-bar/WithoutLabelZh" />

### 不确定进度

无法确定进度时使用 `isIndeterminate`。

<Demo name="progress-bar/IndeterminateZh" />

### 自定义数值范围

使用 `minValue`、`maxValue` 与 `formatOptions` 自定义取值范围与显示格式。

<Demo name="progress-bar/CustomValueZh" />

## 自定义样式

### Tailwind CSS

<Demo name="progress-bar/CustomStylesZh" />

### 全局 CSS

若要自定义组件类，可使用 `@layer components` 指令。[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .progress-bar {
    @apply w-full gap-2;
  }

  .progress-bar__track {
    @apply h-3 rounded-full;
  }

  .progress-bar__fill {
    @apply rounded-full;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

ProgressBar 使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/progress-bar.css)）：

#### 基础与元素类

- `.progress-bar` - 基础容器（网格布局）
- `.progress-bar__output` - 数值文本展示
- `.progress-bar__track` - 轨道背景
- `.progress-bar__fill` - 轨道上已填充部分

#### 尺寸类

- `.progress-bar--sm` - 小尺寸变体（更细的轨道）
- `.progress-bar--md` - 中等尺寸变体（默认）
- `.progress-bar--lg` - 大尺寸变体（更粗的轨道）

#### 颜色类

- `.progress-bar--default` - 默认颜色变体
- `.progress-bar--accent` - 强调色变体
- `.progress-bar--success` - 成功色变体
- `.progress-bar--warning` - 警告色变体
- `.progress-bar--danger` - 危险色变体

## API 参考

### ProgressBar

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `value` | `number` | `0` | 当前值 |
| `minValue` | `number` | `0` | 最小值 |
| `maxValue` | `number` | `100` | 最大值 |
| `isIndeterminate` | `boolean` | `false` | 是否为不确定进度 |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | 进度轨道尺寸 |
| `color` | `"default" \| "accent" \| "success" \| "warning" \| "danger"` | `"accent"` | 填充条颜色 |
| `formatOptions` | `Intl.NumberFormatOptions` | `{style: 'percent'}` | 数值展示的数字格式 |
| `valueLabel` | `string \| number` | - | 自定义数值标签内容 |
| `isDisabled` | `boolean` | - | 是否禁用 |
| `default slot` | `VNode` | - | 内容或渲染 prop |

### 渲染属性（默认作用域插槽）

| Prop | 类型 | 描述 |
|------|------|------|
| `percentage` | `number` | 进度百分比（0–100） |
| `valueText` | `string` | 格式化后的数值文本 |
| `isIndeterminate` | `boolean` | 是否为不确定进度 |

## 相关组件

<RelatedComponents component="progress-bar" />
