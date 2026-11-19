---
title: ColorSwatchPicker
description: 允许用户从预置调色板中选择颜色的 swatch 列表
---

## 用法

<Demo name="color-swatch-picker/Basic" />

## 解剖结构

```tsx
import { ColorSwatchPicker } from "@hero-ui-vue/vue";

export default () => (
  <ColorSwatchPicker>
    <ColorSwatchPicker.Item color="#F43F5E">
      <ColorSwatchPicker.Swatch />
      <ColorSwatchPicker.Indicator />
    </ColorSwatchPicker.Item>
    <ColorSwatchPicker.Item color="#D946EF">
      <ColorSwatchPicker.Swatch />
      <ColorSwatchPicker.Indicator />
    </ColorSwatchPicker.Item>
    <ColorSwatchPicker.Item color="#8B5CF6">
      <ColorSwatchPicker.Swatch />
      <ColorSwatchPicker.Indicator />
    </ColorSwatchPicker.Item>
  </ColorSwatchPicker>
);
```

## 示例

### 变体

<Demo name="color-swatch-picker/VariantsZh" />

### 尺寸

<Demo name="color-swatch-picker/Sizes" />

### 禁用

<Demo name="color-swatch-picker/Disabled" />

### 堆叠布局

<Demo name="color-swatch-picker/StackLayout" />

### 默认值

<Demo name="color-swatch-picker/DefaultValue" />

### 受控

<Demo name="color-swatch-picker/ControlledZh" />

### 自定义指示器

官方示例把 Gravity UI `HeartFill` 放进 `ColorSwatchPicker.Indicator`。该图标是 MIT `heart-fill` 路径，内联在文档应用中，因此不依赖 `@gravity-ui/icons`。指示器插槽内容会替换默认对勾。官方中英文示例相同。

<Demo name="color-swatch-picker/CustomIndicator" />

### 渲染函数

React 的 `render={(props) => <div {...props} data-custom="foo" />}` 对应 `as` 加上透传属性。`as` 替换元素（默认 `"div"`）。选择器行为与类名仍在该宿主上。官方中英文示例相同。

<Demo name="color-swatch-picker/RenderFunction" />

## 自定义样式

### Tailwind CSS

<Demo name="color-swatch-picker/CustomStyles" />

### 全局 CSS

可使用 `@layer components` 指令自定义 ColorSwatchPicker 组件类。
[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .color-swatch-picker {
    @apply gap-4;
  }

  .color-swatch-picker__item {
    @apply shadow-md;
  }

  .color-swatch-picker__swatch {
    @apply border-2 border-white;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法。（[color-swatch-picker.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/color-swatch-picker.css)）

- `.color-swatch-picker`、`.color-swatch-picker--grid`、`.color-swatch-picker--stack`
- `.color-swatch-picker--circle`、`.color-swatch-picker--square`
- `.color-swatch-picker--xs` … `.color-swatch-picker--xl`
- `.color-swatch-picker__item`、`.color-swatch-picker__swatch`、`.color-swatch-picker__indicator`

相关：[ColorSwatch](/zh/vue/components/color-swatch)、[ColorPicker](/zh/vue/components/color-picker)。
::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/color-swatch-picker)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。英文原文：[heroui.com/docs/...](https://heroui.com/docs/react/components/color-swatch-picker)。
:::

## Vue API 映射

| 官方 React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` | `v-model` + `@change`（回调参数为 `Color`） |
| `defaultValue` | `default-value` |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"`（默认 `"md"`） |
| `variant` | `"circle"`（默认）或 `"square"` |
| `layout` | `"grid"`（默认）或 `"stack"` |
| `ColorSwatchPicker.Item` `color` | 必填 `color` |
| `isDisabled`（Item） | `is-disabled` |
| `parseColor` | 从 `@hero-ui-vue/vue` 重新导出 |
| `render` | `as`（默认 `"div"`）加上透传属性，例如 `data-custom` |
| `ColorSwatchPicker.Indicator` 子节点 | 插槽内容替换默认对勾 |

在 [ColorPicker](/zh/vue/components/color-picker) 内，未传入本地值的选择器会继承共享颜色。

## 相关组件

<RelatedComponents component="color-swatch-picker" />
