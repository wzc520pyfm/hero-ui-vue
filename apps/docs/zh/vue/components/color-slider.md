---
title: ColorSlider 颜色滑块
description: 颜色滑块允许用户调整颜色值的单个通道
---

## 用法

<Demo name="color-slider/BasicZh" />

## 组件结构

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

### 垂直方向

<Demo name="color-slider/VerticalZh" />

### 受控组件

<Demo name="color-slider/ControlledZh" />

### HSL 通道

使用多个 ColorSlider 控制颜色值的不同通道。滑块可共享同一颜色值以构建完整颜色选择器。

<Demo name="color-slider/ChannelsZh" />

### 透明度通道

Alpha 通道滑块显示透明棋盘格图案，帮助可视化透明度级别。

<Demo name="color-slider/AlphaChannelZh" />

### RGB 通道

也可使用 RGB 颜色空间的红、绿、蓝通道。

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

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

ColorSlider 组件使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/color-slider.css)）：

#### 基础类 [!toc]
- `.color-slider` - 基础滑块容器
- `.color-slider__output` - 显示当前值的输出元素
- `.color-slider__track` - 带颜色渐变的轨道元素
- `.color-slider__thumb` - 显示当前颜色的滑块元素

#### 状态类 [!toc]
- `.color-slider[data-disabled="true"]` - 禁用滑块状态
- `.color-slider[data-orientation="vertical"]` - 垂直方向
- `.color-slider__thumb[data-dragging="true"]` - 滑块正在拖拽
- `.color-slider__thumb[data-focus-visible="true"]` - 滑块键盘聚焦
- `.color-slider__thumb[data-disabled="true"]` - 禁用滑块状态

### 交互状态

组件同时支持 CSS 伪类与 data 属性：

- **Hover**：滑块上的 `:hover` 或 `[data-hovered="true"]`
- **Focus**：滑块上的 `:focus-visible` 或 `[data-focus-visible="true"]`
- **Dragging**：滑块上的 `[data-dragging="true"]`
- **Disabled**：滑块或 thumb 上的 `:disabled` 或 `[data-disabled="true"]`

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
| 阅读方向 | 跟随 `I18nProvider` 的 locale。RTL locale 会翻转水平方向的填充、滑块、指针和左右方向键；仅设置 `document.dir` 不会翻转 |
| `render` | `as`（默认 `"div"`）加上透传属性，例如 `data-custom` |

可与已提供的 [Label](/zh/vue/components/label) 组合。在 [ColorPicker](/zh/vue/components/color-picker) 内未传入本地值时继承共享颜色。

## API 参考

### ColorSlider

继承自 [React Aria ColorSlider](https://react-spectrum.adobe.com/react-aria/ColorSlider.html)。

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `channel` | `ColorChannel` | - | 滑块操作的颜色通道（hue、saturation、lightness、brightness、alpha、red、green、blue） |
| `colorSpace` | `ColorSpace` | - | 颜色空间（hsl、hsb、rgb）。默认为值的颜色空间 |
| `value` | `string \| Color` | - | 当前颜色值（受控） |
| `defaultValue` | `string \| Color` | - | 默认颜色值（非受控） |
| `@change` | `(value: Color) => void` | - | 拖拽过程中值变化时的回调 |
| `@change-end` | `(value: Color) => void` | - | 拖拽结束时的回调 |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | 滑块方向 |
| `isDisabled` | `boolean` | - | 是否禁用 |
| `name` | `string` | - | 表单提交时 input 元素的名称 |
| `class` | `string` | - | 附加 CSS 类 |
| `default slot` | `ReactNode \| RenderFunction` | - | 滑块内容或 render 函数 |
| `as` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, ColorSliderRenderProps>` | - | 使用自定义 render 函数覆盖默认 DOM 元素 |

### ColorSlider.Output

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `class` | `string` | - | 附加 CSS 类 |
| `default slot` | `ReactNode \| RenderFunction` | - | 输出内容或 render 函数 |

### ColorSlider.Track

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `class` | `string` | - | 附加 CSS 类 |
| `default slot` | `ReactNode \| RenderFunction` | - | 轨道内容或 render 函数 |

### ColorSlider.Thumb

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `class` | `string` | - | 附加 CSS 类 |
| `default slot` | `ReactNode \| RenderFunction` | - | 滑块内容或 render 函数 |

## 无障碍

ColorSlider 组件实现 ARIA slider 模式，提供：

- 完整键盘导航支持（方向键、Home、End、Page Up/Down）
- 值变化的屏幕阅读器播报
- 正确的焦点管理
- 禁用状态支持
- 通过隐藏 input 元素集成 HTML 表单
- 支持 locale 感知值格式化的国际化
- 水平方向的填充、滑块、指针和左右方向键跟随 `I18nProvider` 的 locale 方向，与 React Aria 一致。仅在文档上设置 `dir` 不会翻转滑块

更多信息请参阅 [React Aria ColorSlider 文档](https://react-spectrum.adobe.com/react-aria/ColorSlider.html)。

下列官方行未写入，因为当前 Vue 公开 API 没有对应的 prop、事件或部件：`aria-label`、`style`、`state`、`color`。默认插槽不会收到 `state`、`color`、`orientation` 或 `isDisabled`。Track 与 Thumb 会把对象形式的 `style` 与自身定位样式合并，但不接受 style 渲染函数。

## 相关组件

<RelatedComponents component="color-slider" />
