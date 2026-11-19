---
title: ColorSwatch
description: 颜色值的视觉预览，并提供无障碍支持
---

## 用法

<Demo name="color-swatch/BasicZh" />

## 示例

### 尺寸

<Demo name="color-swatch/Sizes" />

### 形状

<Demo name="color-swatch/Shapes" />

### 透明度

色块在 `--color-swatch-current` 下层使用棋盘格背景，半透明颜色可见。

<Demo name="color-swatch/TransparencyZh" />

### 渲染函数

可使用 `style` render prop 读取颜色值并创建自定义视觉效果。

<Demo name="color-swatch/RenderFunctionZh" />

### 无障碍

使用 `colorName` 为颜色提供自定义可访问名称，并使用 `aria-label` 补充颜色用途的上下文。

<Demo name="color-swatch/AccessibilityZh" />

## 自定义样式

### Tailwind CSS

<Demo name="color-swatch/CustomStylesZh" />

### 全局 CSS

可使用 `@layer components` 指令自定义 ColorSwatch 组件类。
[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .color-swatch {
    @apply border-2 border-white;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

ColorSwatch 组件使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/color-swatch.css)）：

#### 基础类 [!toc]
- `.color-swatch` - 基础 swatch 样式，透明区域使用棋盘格背景

#### 形状类 [!toc]
- `.color-swatch--circle` - 圆形（默认）
- `.color-swatch--square` - 圆角方形

#### 尺寸类 [!toc]
- `.color-swatch--xs` - 特小（16px）
- `.color-swatch--sm` - 小（24px）
- `.color-swatch--md` - 中（32px，默认）
- `.color-swatch--lg` - 大（36px）
- `.color-swatch--xl` - 特大（40px）

::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/color-swatch)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。英文原文：[heroui.com/docs/...](https://heroui.com/docs/react/components/color-swatch)。
:::

## API 参考

### ColorSwatch

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `color` | `string \| Color` | - | 要展示的颜色值（hex、rgb、hsl 等） |
| `colorName` | `string` | - | 颜色的可访问名称（会覆盖自动生成的描述） |
| `class` | `string` | - | 附加 CSS 类 |
| `shape` | `"circle" \| "square"` | `"circle"` | swatch 形状 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | swatch 尺寸 |
| `style` | `StyleValue` | - | 对象形式的行内样式，应用在 `--color-swatch-current` 之后 |
| `renderStyle` | `(state: { color: Color }) => StyleValue` | - | 官方函数形式的 `style`。收到 `{ color }`，并应用在 `--color-swatch-current` 之后 |
| `aria-label` | `string` | - | swatch 的无障碍标签 |
| `as` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, ColorSwatchRenderProps>` | - | 使用自定义 render 函数覆盖默认 DOM 元素 |

### Style Render
官方 style 渲染函数对应 Vue 的 `renderStyle`。函数收到 `{ color }`：

```vue
<ColorSwatch
  color="#0485F7"
  :render-style="({ color }) => ({
    boxShadow: `0 4px 14px ${color.toString('css')}80`,
  })"
/>
```

`color` 对象提供例如：
- `color.toString("css")` - 返回 CSS 颜色字符串
- `color.toString("hex")` - 返回十六进制颜色字符串
- `color.getChannelValue("alpha")` - 返回 alpha 通道数值

## Vue API 映射

| 官方 React | Hero UI Vue |
| --- | --- |
| `color` | `color`（`string` 或 `Color`）。未传值时继承最近的 `ColorPicker` / `ColorField` |
| `colorName` | `color-name` 在未设置 `aria-label` 时覆盖无障碍名称 |
| `shape` | `"circle"`（默认）或 `"square"` |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"`（默认 `"md"`） |
| `parseColor` | 从 `@hero-ui-vue/vue` 重新导出 |
| `style` 函数 | `renderStyle`（`(state: { color: Color }) => StyleValue`）。模板里写成 `render-style` |
| `render` | `as` 加上透传属性，例如 `data-custom` |

### Style Render

官方把 `style` 作为函数传入时，写成 `renderStyle`（模板里是 `render-style`）。它收到 `{ color }`，并应用在 `--color-swatch-current` 之后。对象形式的 `style` 是另一条行内样式。

```vue
<ColorSwatch
  color="#0485F7"
  :render-style="({ color }) => ({
    boxShadow: `0 4px 14px ${color.toString("css")}80`,
  })"
/>
```

`color` 对象提供例如：

- `color.toString("css")` — 返回 CSS 颜色字符串
- `color.toString("hex")` — 返回十六进制颜色字符串
- `color.getChannelValue("alpha")` — 返回 alpha 通道数值

`parseColor` / `Color` 由 `@hero-ui-vue/vue` 提供。`@internationalized/color` 未在 npm 上发布，本移植也不依赖 RAC / `@react-stately/color`。相同的解析 / 通道 / 转换接口在仓库内实现，并包含官方风格的 `getColorName(locale)`、`getChannelName(channel, locale)` 与 `getHueName(locale)`（OKLCH 分类 + 英文词库，无 React 运行时）。`toString("hex")` / `toString("hexa")` 使用小写，与官方示例 `"#3b82f6"` 一致。调用方传入的 `aria-label` 不会被覆盖；否则依次使用 `color-name` 和 `getColorName()`。

渲染函数示例把官方 `render` 映射为 `as` 加上透传属性。Tailwind 自定义使用 `class`。发光与渐变示例把官方 `style` 渲染函数写成 `renderStyle`，参数为 `{ color }`，并应用在 `--color-swatch-current` 之后。

## 相关组件

<RelatedComponents component="color-swatch" />
