---
title: ColorSlider
description: 颜色滑块允许用户调整颜色值的单个通道
---

## 用法

<Demo name="color-slider/BasicZh" />

## 解剖结构

```tsx
import { ColorSlider, Label } from "@hero-ui-vue/vue";

export default () => (
  <ColorSlider channel="hue" defaultValue="hsl(0, 100%, 50%)">
    <Label>Hue</Label>
    <ColorSlider.Output />
    <ColorSlider.Track>
      <ColorSlider.Thumb />
    </ColorSlider.Track>
  </ColorSlider>
);
```

## 示例

### 禁用

<Demo name="color-slider/DisabledZh" />

### 垂直

<Demo name="color-slider/VerticalZh" />

### 受控

<Demo name="color-slider/ControlledZh" />

### HSL 通道

<Demo name="color-slider/ChannelsZh" />

### Alpha 通道

<Demo name="color-slider/AlphaChannelZh" />

### RGB 通道

<Demo name="color-slider/RgbChannelsZh" />

### 渲染函数

React 的 `render={(props) => <div {...props} data-custom="foo" />}` 对应 `as` 加上透传属性。`as` 替换元素（默认 `"div"`）。滑块行为与类名仍在该宿主上。标签使用线上中文示例的「色相」。

<Demo name="color-slider/RenderFunctionZh" />

## 自定义样式

### Tailwind CSS

<Demo name="color-slider/CustomStylesZh" />

### 全局 CSS

可使用 `@layer components` 指令自定义 ColorSlider 组件类。
[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .color-slider {
    @apply flex flex-col gap-2;
  }

  .color-slider__output {
    @apply text-muted text-sm;
  }

  .color-slider__track {
    @apply relative h-5 w-full rounded-full;
  }

  .color-slider__thumb {
    @apply size-4 rounded-full border-3 border-white shadow-overlay;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法。（[color-slider.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/color-slider.css)）

- `.color-slider`、`.color-slider__output`、`.color-slider__track`、`.color-slider__thumb`
- `--track-start-color`、`--track-end-color`

相关：[ColorArea](/zh/vue/components/color-area)、[ColorPicker](/zh/vue/components/color-picker)、[Label](/zh/vue/components/label)。
::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/color-slider)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。英文原文：[heroui.com/docs/...](https://heroui.com/docs/react/components/color-slider)。
:::

## Vue API 映射

| 官方 React | Hero UI Vue |
| --- | --- |
| `channel` | 必填 `channel` |
| `colorSpace` | `color-space`。非法组合会按官方 Hero 自动纠正（`red`/`green`/`blue` → `rgb`，`lightness` → `hsl`，`brightness` → `hsb`，`hue`/`saturation` 搭配 `rgb` → `hsl`） |
| `value` / `onChange` | `v-model` + `@change` |
| `onChangeEnd` | `@change-end` |
| `orientation` | 默认 `"horizontal"` |
| `isDisabled` | `is-disabled` |
| `ColorSlider.Output` | 默认展示格式化后的通道值 |
| `name` | `name` — 渲染隐藏表单字段，值为当前通道数值，对应官方的表单集成 |
| `render` | `as`（默认 `"div"`）加上透传属性，例如 `data-custom` |

可与已提供的 [Label](/zh/vue/components/label) 组合。在 [ColorPicker](/zh/vue/components/color-picker) 内未传入本地值时继承共享颜色。

## 相关组件

<RelatedComponents component="color-slider" />
