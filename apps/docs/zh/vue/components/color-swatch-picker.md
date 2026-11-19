---
title: ColorSwatchPicker
description: 允许用户从预置调色板中选择颜色的 swatch 列表
---

## 用法

<Demo name="color-swatch-picker/Basic" />

## 组件结构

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

### 受控组件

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

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

ColorSwatchPicker 组件使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/color-swatch-picker.css)）：

#### 基础与结构 [!toc]
- `.color-swatch-picker` - 基础容器（flex 布局）
- `.color-swatch-picker__item` - 单个 swatch 包裹层
- `.color-swatch-picker__swatch` - swatch 视觉元素

#### 尺寸类 [!toc]
- `.color-swatch-picker--xs` - 特小（16px）
- `.color-swatch-picker--sm` - 小（24px）
- `.color-swatch-picker--md` - 中（32px，默认）
- `.color-swatch-picker--lg` - 大（36px）
- `.color-swatch-picker--xl` - 特大（40px）

#### 形状变体 [!toc]
- `.color-swatch-picker--circle` - 圆形（默认）
- `.color-swatch-picker--square` - 圆角方形

#### 布局类 [!toc]
- `.color-swatch-picker--grid` - 横向换行网格（默认）
- `.color-swatch-picker--stack` - 纵向堆叠

### 交互状态

组件同时支持 CSS 伪类与 data 属性：

- **Hover**：`:hover` 或 `[data-hovered="true"]` - 缩放至 1.1（仅在未选中时）
- **Focus**：`:focus-visible` 或 `[data-focus-visible="true"]` - 焦点环
- **Selected**：`[data-selected="true"]` - 与 swatch 同色的内边框
- **Disabled**：`[data-disabled="true"]` - 降低透明度

::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/color-swatch-picker)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。英文原文：[heroui.com/docs/...](https://heroui.com/docs/react/components/color-swatch-picker)。
:::

## API 参考

### ColorSwatchPicker

继承自 [React Aria ColorSwatchPicker](https://react-spectrum.adobe.com/react-aria/ColorSwatchPicker.html)。

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `value` | `string \| Color` | - | 当前选中颜色（受控） |
| `defaultValue` | `string \| Color` | - | 默认选中颜色（非受控） |
| `@change` | `(value: Color) => void` | - | 选中变化时的回调 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | swatch 尺寸 |
| `variant` | `"circle" \| "square"` | `"circle"` | swatch 形状 |
| `layout` | `"grid" \| "stack"` | `"grid"` | 布局方向 |
| `class` | `string` | - | 附加 CSS 类 |
| `default slot` | `React.ReactNode` | - | ColorSwatchPicker.Item 元素 |
| `as` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, ColorSwatchPickerRenderProps>` | - | 使用自定义 render 函数覆盖默认 DOM 元素 |

### ColorSwatchPicker.Item

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `color` | `string \| Color` | **必填** | swatch 颜色 |
| `isDisabled` | `boolean` | `false` | 是否禁用该项 |
| `class` | `string` | - | 附加 CSS 类 |
| `default slot` | `React.ReactNode` | - | ColorSwatchPicker.Swatch 元素 |
| `as` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, ColorSwatchPickerItemRenderProps>` | - | 使用自定义 render 函数覆盖默认 DOM 元素 |

### ColorSwatchPicker.Swatch

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `class` | `string` | - | 附加 CSS 类 |

### parseColor

为方便使用，从 React Aria Components 重新导出 `parseColor` 函数：

```tsx
import { parseColor } from '@heroui/react';

// 解析十六进制颜色
const red = parseColor('#ff0000');

// 解析 RGB
const green = parseColor('rgb(0, 255, 0)');

// 解析 HSL
const blue = parseColor('hsl(240, 100%, 50%)');
```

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
