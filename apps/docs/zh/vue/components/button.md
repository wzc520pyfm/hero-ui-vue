---
title: Button 按钮
description: 可点击的按钮组件，支持多种变体与状态
---

## 用法

<Demo name="button/BasicZh" />


## 示例

### 变体

<Demo name="button/VariantsZh" />


### 尺寸

<Demo name="button/SizesZh" />


### 带图标

<Demo name="button/WithIconsZh" />


### 仅图标

<Demo name="button/IconOnlyZh" />


### 加载中

<Demo name="button/LoadingZh" />


### 加载中（点击触发）

<Demo name="button/LoadingStateZh" />


### 宽度充满

<Demo name="button/FullWidthZh" />


### 禁用状态

<Demo name="button/DisabledZh" />


### 社交媒体按钮

<Demo name="button/SocialZh" />


### 渲染函数

<Demo name="button/RenderFunctionZh" />


### 添加自定义变体

可通过包装组件并添加自定义变体来扩展 HeroUI 组件。

<Demo name="button/CustomVariantsZh" />


### 添加涟漪效果

Button 支持通过组合实现涟漪：把涟漪组件作为子节点嵌套进去。官方 React 示例使用 [m3-ripple](https://github.com/saltyaom/m3-ripple)。该包仅支持 React，因此本示例嵌套一个等价的 Vue 涟漪，沿用相同的 Material 3 悬停蒙层与按下动画。

<Demo name="button/RippleEffectZh" />


## 自定义样式

### Tailwind CSS

<Demo name="button/CustomStylesZh" />


### 全局 CSS

可使用 `@layer components` 指令自定义 Button 组件类。
[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .button {
    @apply bg-purple-500 text-white hover:bg-purple-600;
  }

  .button--icon-only {
    @apply rounded-lg bg-blue-500;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

Button 组件使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/button.css)）：

#### 基础与尺寸类
- `.button` - 基础按钮样式
- `.button--sm` - 小尺寸变体
- `.button--md` - 中尺寸变体
- `.button--lg` - 大尺寸变体

#### 变体类
- `.button--primary`
- `.button--secondary`
- `.button--tertiary`
- `.button--outline`
- `.button--ghost`
- `.button--danger`
- `.button--danger-soft`

#### 修饰符类
- `.button--icon-only`
- `.button--icon-only.button--sm`
- `.button--icon-only.button--lg`

### 交互状态

按钮同时支持 CSS 伪类与 data 属性：

- **Hover**：`:hover` 或 `[data-hovered="true"]`
- **Active/Pressed**：`:active` 或 `[data-pressed="true"]`（含缩放变换）
- **Focus**：`:focus-visible` 或 `[data-focus-visible="true"]`（显示焦点环）
- **Disabled**：`:disabled` 或 `[aria-disabled="true"]`（降低透明度，禁用指针事件）
- **Pending**：`[data-pending]`（加载期间禁用指针事件）

::: info
本页对照官方 [Hero UI React v3 文档](https://heroui.com/docs/react/components/button) 的章节结构（Apache License 2.0，Copyright HeroUI / heroui-inc），并改写为 Vue 写法。
:::

## Vue API 对照

| 官方 React | Hero UI Vue |
| --- | --- |
| `onPress` | `@press` |
| `onChange`（ToggleButton） | `v-model:is-selected` / `@change` |
| `onSelectionChange` | `v-model:selected-keys` / `@selection-change`（发出 `Set`） |
| `onVisibilityChange` | `@visibility-change` |
| `children` 渲染函数 | 默认作用域插槽（`#default="{ isPending, isPressed, ... }"`） |
| `render` | 若组件实现了则用 `as`（Button、Typography、Separator、Link）。 |
| Avatar.Image `asChild` | `Avatar.Image` 的默认插槽 |
| `className` | `class` |
| 官方 API 表中的 `Kbd.Key` | 官方源码与示例均为 `Kbd.Content`，本移植只实现 `Kbd.Content`。 |

## API 参考

### Button

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `variant` | `'primary' \| 'secondary' \| 'tertiary' \| 'outline' \| 'ghost' \| 'danger' \| 'danger-soft'` | `'primary'` | 视觉样式变体 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 按钮尺寸 |
| `fullWidth` | `boolean` | `false` | 是否占满容器宽度 |
| `isDisabled` | `boolean` | `false` | 是否禁用 |
| `isPending` | `boolean` | `false` | 是否处于加载状态 |
| `isIconOnly` | `boolean` | `false` | 是否仅包含图标 |
| `@press` | `(e: PressEvent) => void` | - | 按下时的回调 |
| `children` | `slot content / scoped slot (ButtonRenderProps)` | - | 按钮内容（默认插槽）或作用域插槽 |
| `render` | `as` prop (element or component) | - | 通过 `as` 指定自定义渲染元素/组件 |

### Render Props

使用 scoped slot 模式时，提供以下值：

| Prop | 类型 | 描述 |
|------|------|------|
| `isPending` | `boolean` | 是否处于加载状态 |
| `isPressed` | `boolean` | 是否正在按下 |
| `isHovered` | `boolean` | 是否悬停 |
| `isFocused` | `boolean` | 是否聚焦 |
| `isFocusVisible` | `boolean` | 是否显示焦点指示器 |
| `isDisabled` | `boolean` | 是否禁用 |

## 相关组件

<RelatedComponents component="button" />
