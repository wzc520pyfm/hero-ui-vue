---
title: ColorArea 颜色区域
description: 二维颜色选择器，允许用户从渐变区域中选择颜色
---

## 用法

<Demo name="color-area/Basic" />

## 组件结构

```tsx
import { ColorArea } from "@hero-ui-vue/vue";

export default () => (
  <ColorArea>
    <ColorArea.Thumb />
  </ColorArea>
);
```

## 示例

### 带定位点

<Demo name="color-area/WithDots" />

### 色彩空间与通道

使用 `colorSpace` 设置颜色空间（RGB、HSL、HSB），使用 `xChannel`/`yChannel` 自定义各轴显示的颜色通道。

<Demo name="color-area/SpaceAndChannels" />

### 禁用

<Demo name="color-area/Disabled" />

### 受控组件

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

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

ColorArea 组件使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/color-area.css)）：

#### 基础类 [!toc]
- `.color-area` - 渐变背景与内阴影的基础样式
- `.color-area--show-dots` - 添加点阵网格覆盖层以精确选色

#### 元素类 [!toc]
- `.color-area__thumb` - 可拖拽的滑块指示器

### 交互状态

组件同时支持 CSS 伪类与 data 属性：

- **Disabled**：`[data-disabled="true"]`
- **Focus**：`[data-focus-visible="true"]`
- **Dragging**：`[data-dragging="true"]`（仅 thumb）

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
| 阅读方向 | 跟随 `I18nProvider` 的 locale。RTL locale 会翻转水平轴、滑块、指针和左右方向键；仅设置 `document.dir` 不会翻转 |

在 [ColorPicker](/zh/vue/components/color-picker) 内未传入本地值时，会读写共享颜色。

## API 参考

### ColorArea

继承自 [React Aria ColorArea](https://react-spectrum.adobe.com/react-aria/ColorArea.html)。

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `value` | `string \| Color` | - | 当前颜色值（受控） |
| `defaultValue` | `string \| Color` | - | 默认颜色值（非受控） |
| `@change` | `(color: Color) => void` | - | 拖拽过程中颜色变化时的回调 |
| `@change-end` | `(color: Color) => void` | - | 用户停止拖拽时的回调 |
| `xChannel` | `ColorChannel` | `"saturation"` | 水平轴的颜色通道 |
| `yChannel` | `ColorChannel` | `"brightness"` | 垂直轴的颜色通道 |
| `colorSpace` | `ColorSpace` | - | 通道使用的颜色空间 |
| `isDisabled` | `boolean` | `false` | 是否禁用 |
| `showDots` | `boolean` | `false` | 是否显示点阵网格覆盖层 |
| `class` | `string` | - | 附加 CSS 类 |
| `as` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, ColorAreaRenderProps>` | - | 使用自定义 render 函数覆盖默认 DOM 元素 |

### ColorArea.Thumb

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `class` | `string` | - | 附加 CSS 类 |
| `as` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, ColorThumbRenderProps>` | - | 使用自定义 render 函数覆盖默认 DOM 元素 |

下列官方行未写入，因为当前 Vue 公开 API 没有对应的 prop、事件或部件：`style`。

## 相关组件

<RelatedComponents component="color-area" />
