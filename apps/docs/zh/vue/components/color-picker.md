---
title: ColorPicker 颜色选择器
description: 可组合的颜色选择器，在多个颜色组件间同步颜色值
---

## 用法

<Demo name="color-picker/BasicZh" />

## 组件结构

ColorPicker 是组合多个颜色组件的可组合组件：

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

### 受控组件

<Demo name="color-picker/ControlledZh" />

### 带色板

<Demo name="color-picker/WithSwatchesZh" />

### 带输入字段

使用 [ColorField](/zh/vue/components/color-field) 允许用户编辑单个颜色通道值，配合 [Select](/zh/vue/components/select) 切换颜色空间。

<Demo name="color-picker/WithFieldsZh" />

### 带滑块

使用多个 `ColorSlider` 组件调整颜色值的各通道。

<Demo name="color-picker/WithSlidersZh" />

## 自定义样式

### Tailwind CSS

<Demo name="color-picker/CustomStylesZh" />

### 全局 CSS

可使用 `@layer components` 指令自定义 ColorPicker 组件类。
[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .color-picker {
    @apply inline-flex;
  }

  .color-picker__trigger {
    @apply inline-flex items-center gap-4 rounded-lg;
  }

  .color-picker__popover {
    @apply p-4 rounded-xl;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

ColorPicker 组件使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/color-picker.css)）：

#### 基础类 [!toc]
- `.color-picker` - 基础容器
- `.color-picker__trigger` - 触发按钮
- `.color-picker__popover` - 弹出层容器

### 交互状态

组件同时支持 CSS 伪类与 data 属性：

- **Focus**：`:focus-visible` 或 `[data-focus-visible="true"]`
- **Disabled**：`:disabled` 或 `[data-disabled="true"]`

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

## API 参考

### ColorPicker

继承自 [React Aria ColorPicker](https://react-spectrum.adobe.com/react-aria/ColorPicker.html)。

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `value` | `string \| Color` | - | 当前颜色值（受控） |
| `defaultValue` | `string \| Color` | - | 默认颜色值（非受控） |
| `@change` | `(color: Color) => void` | - | 颜色变化时的回调 |
| `default slot` | `React.ReactNode` | - | 颜色选择器内容（Trigger、Popover 等） |
| `class` | `string` | - | 附加 CSS 类 |

### ColorPicker.Trigger

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `default slot` | `React.ReactNode \| ((renderProps) => React.ReactNode)` | - | 触发器内容或 render prop |
| `class` | `string` | - | 附加 CSS 类 |

### ColorPicker.Popover

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `placement` | `Placement` | `"bottom left"` | 弹出层位置 |
| `default slot` | `React.ReactNode` | - | 弹出层内容 |
| `class` | `string` | - | 附加 CSS 类 |

### Related Types

#### Color

表示颜色值。完整 API 请参阅 [React Aria Color](https://react-spectrum.adobe.com/react-aria/ColorPicker.html#color)。

| Method | Description |
|--------|-------------|
| `toString(format)` | 将颜色转换为指定格式的字符串（hex、rgb、hsl、hsb、css） |
| `toFormat(format)` | 将颜色转换为指定格式并返回新的 Color 对象 |
| `getChannelValue(channel)` | 返回指定通道的数值 |
| `withChannelValue(channel, value)` | 设置通道数值并返回新的 Color |

#### parseColor

```tsx
import { parseColor } from 'react-aria-components';

// Parse from string
const color = parseColor('#ff0000');
const hslColor = parseColor('hsl(0, 100%, 50%)');
```

## 相关组件

<RelatedComponents component="color-picker" />
