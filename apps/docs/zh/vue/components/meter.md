---
title: Meter 计量条
description: Meter 表示已知范围内的数量，或一个比例值。
---

::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/meter)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。英文原文：[heroui.com/docs/...](https://heroui.com/docs/react/components/meter)。
:::

## Vue API 对照

| 官方 React | Hero UI Vue |
| --- | --- |
| `value` / `minValue` / `maxValue` | `value`（默认 `0`）/ `min-value`（默认 `0`）/ `max-value`（默认 `100`） |
| `formatOptions` | `format-options`（默认 `{style: 'percent'}`）。`percent` 格式化 0–1 比例，其它样式格式化原始 `value` |
| `valueLabel` | `value-label`（字符串或数字）。`Output` 默认显示格式化后的文本 |
| `size` | `"sm" \| "md" \| "lg"`（默认 `"md"`） |
| `color` | `"default" \| "accent" \| "success" \| "warning" \| "danger"`（默认 `"accent"`） |
| `isDisabled` | `is-disabled` |
| children / render props | 默认作用域插槽（`percentage`、`valueText`） |

官方 Meter / ProgressBar / ProgressCircle 只提供 `value`（没有 `onChange`），因此本移植使用 props，而不使用 `v-model`。可见的 `Label` 通过 field context 关联（`aria-labelledby`）。没有可见标签时请传入 `aria-label`。

## 用法

```tsx
import { Meter, Label } from "@hero-ui-vue/vue";
```

<Demo name="meter/Basic" />

## 组件结构

```tsx
import { Meter, Label } from "@hero-ui-vue/vue";

export default () => (
  <Meter value={60}>
    <Label>Storage</Label>
    <Meter.Output />
    <Meter.Track>
      <Meter.Fill />
    </Meter.Track>
  </Meter>
);
```

> **Meter** 将标签、输出、轨道和填充组合为一个可访问的组件。

## 示例

### 尺寸

<Demo name="meter/Sizes" />

### 颜色

<Demo name="meter/Colors" />

### 无可见标签

不需要可见标签时，请使用 `aria-label` 保证可访问性。

<Demo name="meter/WithoutLabel" />

### 自定义取值范围与格式

使用 `minValue`、`maxValue` 和 `formatOptions` 自定义取值范围与展示格式。

<Demo name="meter/CustomValue" />

## 自定义样式

### Tailwind CSS

<Demo name="meter/CustomStyles" />

### 全局 CSS

可以使用 `@layer components` 指令自定义 Meter 的类名。
[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .meter {
    @apply w-full gap-2;
  }

  .meter__track {
    @apply h-3 rounded-full;
  }

  .meter__fill {
    @apply rounded-full;
  }
}
```

## 样式参考

HeroUI 采用 [BEM](https://bem.info/en/methodology/) 方法论，以便组件变体与状态可复用、易定制。

### CSS 类

#### 基础与元素类

- `.meter` — 基础容器（grid 布局）
- `.meter__output` — 数值文本展示
- `.meter__track` — 轨道背景
- `.meter__fill` — 轨道已填充部分

#### 尺寸类

- `.meter--sm` — 小尺寸变体（更细的轨道）
- `.meter--md` — 中等尺寸变体（默认）
- `.meter--lg` — 大尺寸变体（更粗的轨道）

#### 颜色类

- `.meter--default` — 默认颜色变体
- `.meter--accent` — 强调色变体
- `.meter--success` — 成功色变体
- `.meter--warning` — 警告色变体
- `.meter--danger` — 危险色变体

## API 参考

### Meter

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `value` | `number` | `0` | 当前值 |
| `minValue` | `number` | `0` | 最小值 |
| `maxValue` | `number` | `100` | 最大值 |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Meter 轨道尺寸 |
| `color` | `"default" \| "accent" \| "success" \| "warning" \| "danger"` | `"accent"` | 填充条颜色 |
| `formatOptions` | `Intl.NumberFormatOptions` | `{style: 'percent'}` | 数值展示的格式化选项 |
| `valueLabel` | `string \| number` | - | 自定义数值标签内容 |
| `isDisabled` | `boolean` | - | 是否禁用 |

模板中请使用 `format-options`。默认 `{style: 'percent'}` 会格式化 0–1 比例。

### 渲染属性（默认作用域插槽）

| Prop | 类型 | 描述 |
|------|------|------|
| `percentage` | `number` | Meter 百分比（0–100） |
| `valueText` | `string` | 格式化后的数值文本 |

相关组件：[ProgressBar](/zh/vue/components/progress-bar)、[ProgressCircle](/zh/vue/components/progress-circle)、[Label](/zh/vue/components/label)、[Slider](/zh/vue/components/slider)。
