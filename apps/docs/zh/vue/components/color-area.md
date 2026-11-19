---
title: ColorArea
description: 二维颜色选择器，允许用户从渐变区域中选择颜色
---

## 用法

<Demo name="color-area/Basic" />

## 解剖结构

```tsx
import { ColorArea } from "@hero-ui-vue/vue";

export default () => (
  <ColorArea>
    <ColorArea.Thumb />
  </ColorArea>
);
```

## 示例

### 点阵

<Demo name="color-area/WithDots" />

### 色彩空间与通道

<Demo name="color-area/SpaceAndChannels" />

### 禁用

<Demo name="color-area/Disabled" />

### 受控

<Demo name="color-area/Controlled" />

### 渲染函数

React 的 `render={(props) => <div {...props} data-custom="slider" />}`（ColorArea）和 `render={(props) => <div {...props} data-custom="thumb" />}`（`ColorArea.Thumb`）对应 `as` 加上透传属性。`as` 替换元素（默认 `"div"`）。组件仍会把区域行为、类名和滑块位置应用到该宿主上。官方中英文示例文案相同。

<Demo name="color-area/RenderFunction" />

## 自定义样式

### Tailwind CSS

<Demo name="color-area/CustomStyles" />

### 全局 CSS

可使用 `@layer components` 指令自定义 ColorArea 组件类。
[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .color-area {
    @apply rounded-3xl;
  }

  .color-area__thumb {
    @apply size-5 border-4;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法。（[color-area.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/color-area.css)）

- `.color-area`、`.color-area--show-dots`、`.color-area__thumb`
- `--color-area-background`、`--color-area-thumb-color`

相关：[ColorSlider](/zh/vue/components/color-slider)、[ColorPicker](/zh/vue/components/color-picker)、[ColorSwatch](/zh/vue/components/color-swatch)。
::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/color-area)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。英文原文：[heroui.com/docs/...](https://heroui.com/docs/react/components/color-area)。
:::

## Vue API 映射

| 官方 React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` | `v-model` + `@change` |
| `onChangeEnd` | `@change-end` |
| `xChannel` | `x-channel`（默认 `"saturation"`） |
| `yChannel` | `y-channel`（默认 `"brightness"`） |
| `colorSpace` | `color-space`（`"hsl" \| "hsb" \| "rgb"`） |
| `isDisabled` | `is-disabled` |
| `showDots` | `show-dots`（默认 `false`） |
| `render` | `as`（默认 `"div"`）加上透传属性，例如 `data-custom` |

在 [ColorPicker](/zh/vue/components/color-picker) 内未传入本地值时，会读写共享颜色。

## 相关组件

<RelatedComponents component="color-area" />
