---
title: ColorSwatch
description: 颜色值的视觉预览，并提供无障碍支持
---

::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/color-swatch)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。英文原文：[heroui.com/docs/...](https://heroui.com/docs/react/components/color-swatch)。
:::

## Vue API 映射

| 官方 React | Hero UI Vue |
| --- | --- |
| `color` | `color`（`string` 或 `Color`）。未传值时继承最近的 `ColorPicker` / `ColorField` |
| `colorName` | `color-name` 在未设置 `aria-label` 时覆盖无障碍名称 |
| `shape` | `"circle"`（默认）或 `"square"` |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"`（默认 `"md"`） |
| `parseColor` | 从 `@hero-ui-vue/vue` 重新导出 |

`parseColor` / `Color` 由 `@hero-ui-vue/vue` 提供。`@internationalized/color` 未在 npm 上发布，本移植也不依赖 RAC / `@react-stately/color`。相同的解析 / 通道 / 转换接口在仓库内实现，并包含官方风格的 `getColorName(locale)`、`getChannelName(channel, locale)` 与 `getHueName(locale)`（OKLCH 分类 + 英文词库，无 React 运行时）。`toString("hex")` / `toString("hexa")` 使用小写，与官方示例 `"#3b82f6"` 一致。调用方传入的 `aria-label` 不会被覆盖；否则依次使用 `color-name` 和 `getColorName()`。

官方渲染函数 / Tailwind 自定义示例因 React render props 而略过。

## 用法

```tsx
import { ColorSwatch } from "@hero-ui-vue/vue";
```

<Demo name="color-swatch/Basic" />

## 示例

### 尺寸

<Demo name="color-swatch/Sizes" />

### 形状

<Demo name="color-swatch/Shapes" />

### 透明度

色块在 `--color-swatch-current` 下层使用棋盘格背景，半透明颜色可见。

<Demo name="color-swatch/Transparency" />

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法。（[color-swatch.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/color-swatch.css)）

- `.color-swatch`、`.color-swatch--circle`、`.color-swatch--square`
- `.color-swatch--xs`、`.color-swatch--sm`、`.color-swatch--md`、`.color-swatch--lg`、`.color-swatch--xl`
- `--color-swatch-current`

相关：[ColorSwatchPicker](/zh/vue/components/color-swatch-picker)、[ColorField](/zh/vue/components/color-field)、[ColorPicker](/zh/vue/components/color-picker)。
