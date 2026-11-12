---
title: ColorPicker
description: 可组合的颜色选择器，在多个颜色组件间同步颜色值
---

::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/color-picker)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。英文原文：[heroui.com/docs/...](https://heroui.com/docs/react/components/color-picker)。
:::

## Vue API 映射

| 官方 React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` | `v-model` + `@change` |
| `isOpen` / `onOpenChange`（浮层） | 根组件上的 `v-model:is-open` + `@open-change`（同时提供 `openChange`） |
| `ColorPicker.Popover` `placement` | 默认 `"bottom left"`（映射到已有浮层的 `bottom start`） |
| 组合的 `ColorArea` / `ColorSlider` / `ColorField` / `ColorSwatch` / `ColorSwatchPicker` | 未传入本地值时继承共享颜色 |

`ColorPicker.Popover` 复用已落地的浮层原语（锚点定位、exit-hold、Teleport）。官方受控示例中的 Iconify 随机图标改为带 “Shuffle” 文案的 tertiary [Button](/zh/vue/components/button)。

仓库内的 `Color` 对象与官方方法面对齐：`toString(format)`（`"hex"` / `"hexa"` 为小写，例如 `"#3b82f6"`）、`toFormat`、`getChannelValue`、`withChannelValue`，以及官方文档所指向的 RAC Color 完整接口中的 `getColorName()`、`getChannelName()`、`getHueName()`。

## 用法

```tsx
import { ColorArea, ColorPicker, ColorSlider, ColorSwatch, Label } from "@hero-ui-vue/vue";
```

<Demo name="color-picker/Basic" />

## 解剖结构

```tsx
import { ColorArea, ColorPicker, ColorSlider, ColorSwatch, Label } from "@hero-ui-vue/vue";

export default () => (
  <ColorPicker defaultValue="#0485F7">
    <ColorPicker.Trigger>
      <ColorSwatch />
      <Label>Pick a color</Label>
    </ColorPicker.Trigger>
    <ColorPicker.Popover>
      <ColorArea colorSpace="hsb" xChannel="saturation" yChannel="brightness">
        <ColorArea.Thumb />
      </ColorArea>
      <ColorSlider channel="hue" colorSpace="hsb">
        <ColorSlider.Track>
          <ColorSlider.Thumb />
        </ColorSlider.Track>
      </ColorSlider>
    </ColorPicker.Popover>
  </ColorPicker>
);
```

## 示例

### 受控

<Demo name="color-picker/Controlled" />

### 带色块

<Demo name="color-picker/WithSwatches" />

### 带输入框

使用 [ColorField](/zh/vue/components/color-field) 编辑单个通道，并用 [Select](/zh/vue/components/select) 切换色彩空间。

<Demo name="color-picker/WithFields" />

### 带滑块

<Demo name="color-picker/WithSliders" />

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法。（[color-picker.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/color-picker.css)）

- `.color-picker`、`.color-picker__trigger`、`.color-picker__popover`

相关：[ColorArea](/zh/vue/components/color-area)、[ColorSlider](/zh/vue/components/color-slider)、[ColorField](/zh/vue/components/color-field)、[ColorSwatch](/zh/vue/components/color-swatch)、[ColorSwatchPicker](/zh/vue/components/color-swatch-picker)。
