---
title: ScrollShadow 滚动阴影
description: 通过阴影提示可滚动溢出内容，并根据滚动位置自动检测显示或隐藏。
---

## 用法

<Demo name="scroll-shadow/Default" />


## 示例

### 方向

<Demo name="scroll-shadow/Orientation" />


### 阴影尺寸

<Demo name="scroll-shadow/Size" />


### 与 Card 组合

<Demo name="scroll-shadow/WithCard" />


### 隐藏滚动条

<Demo name="scroll-shadow/HideScrollBar" />


### 可见性变化

<Demo name="scroll-shadow/VisibilityChangeZh" />


## 自定义样式

### Tailwind CSS

<Demo name="scroll-shadow/CustomStylesZh" />


### 全局 CSS

若要自定义组件类，可使用 `@layer components` 指令。[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .scroll-shadow {
    @apply rounded-xl border border-default-200;
  }

  .scroll-shadow--vertical {
    @apply pr-2; /* Add padding for custom scrollbar styling */
  }

  .scroll-shadow--horizontal {
    @apply pb-2;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

ScrollShadow 组件使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/scroll-shadow.css)）：

#### 基础类

- `.scroll-shadow` - 根容器元素

#### 方向变体

- `.scroll-shadow--vertical` - 纵向滚动（默认）
- `.scroll-shadow--horizontal` - 横向滚动

#### 状态修饰符

- `.scroll-shadow--hide-scrollbar` - 隐藏原生滚动条

### CSS 变量

ScrollShadow 组件使用 CSS 变量设置渐变遮罩尺寸，并为可见的原生滚动条保留空间：

| 变量                              | 默认值                                 | 描述                                                                                                               |
| --------------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `--scroll-shadow-size`            | `40px`                                 | 控制渐变阴影尺寸。该值由 `size` prop 设置。                                                                         |
| `--scroll-shadow-offset`          | `0px`                                  | 开始显示渐变之前需要滚动的距离。该值由 `offset` prop 设置。                                                         |
| `--scroll-shadow-scrollbar-size`  | `10px`（`hideScrollBar` 时为 `0px`）   | 为原生滚动条保留一段实色遮罩区域，避免渐变覆盖滚动条。使用更宽的自定义滚动条时可以覆盖该值。                       |

### Data 属性

组件使用 data 属性控制阴影可见性：

- **滚动状态**：`[data-top-scroll]`、`[data-bottom-scroll]`、`[data-left-scroll]`、`[data-right-scroll]` — 当内容可向对应方向滚动时应用
- **组合状态**：`[data-top-bottom-scroll]`、`[data-left-right-scroll]` — 当内容可向两个方向滚动时应用
- **方向**：`[data-orientation="vertical"]` 或 `[data-orientation="horizontal"]` — 表示滚动方向
- **尺寸**：`[data-scroll-shadow-size]` — 阴影渐变尺寸数值
- **阴影模式**：`[data-scroll-shadow-mode]` — 渐变由滚动位置推导时为 `"auto"`；`visibility` 受控或 `isEnabled` 为 `false` 时为 `"manual"`

### 滚动驱动的渐变

在 `auto` 模式下，支持[滚动驱动动画](https://developer.mozilla.org/zh-CN/docs/Web/CSS/animation-timeline)的浏览器会直接在 CSS
中根据滚动位置推导渐变。因此遮罩在首次绘制时就是正确的，无需测量，也不会在 hydration 期间出现未渐变内容的闪烁。
不支持的浏览器会回退到上面的 `[data-*-scroll]` 属性，这些属性在 hydration 之后才写入。自定义样式时需要注意两点：

- 在 `auto` 模式下，即使没有可滚动内容，根元素也始终会解析出 `mask-image`。这会使其成为层叠上下文，
  并成为 `position: fixed` 后代元素的包含块。如需退出该行为，请显式设置 `visibility`。
- 滚动驱动的渐变依赖根元素上的 `animation` 属性。在同一元素上使用 `animate-*` 工具类会覆盖它，导致渐变消失。
  请改为对外层容器应用动画。

::: info
本页对照官方 [Hero UI React v3 文档](https://heroui.com/docs/react/components/scroll-shadow) 的章节结构（Apache License 2.0，Copyright HeroUI / heroui-inc），并改写为 Vue 写法。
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

### ScrollShadow

| Prop | 类型 | 默认值 | 描述 |
| -------------------- | ----------------------------------------------------------------------------- | ------------ | ------------------------------------------------------- |
| `orientation`        | `"vertical"` \| `"horizontal"`                                                | `"vertical"` | 滚动方向                                    |
| `variant`            | `"fade"`                                                                      | `"fade"`     | 阴影视觉效果样式                          |
| `size`               | `number`                                                                      | `40`         | 阴影渐变尺寸（像素）                      |
| `offset`             | `number`                                                                      | `0`          | 开始显示阴影前的滚动偏移量（像素）    |
| `hideScrollBar`      | `boolean`                                                                     | `false`      | 是否隐藏原生滚动条                    |
| `isEnabled`          | `boolean`                                                                     | `true`       | 是否启用滚动阴影检测              |
| `visibility`         | `"auto"` \| `"both"` \| `"top"` \| `"bottom"` \| `"left"` \| `"right"` \| `"none"` | `"auto"`     | 受控的阴影可见性                      |
| `onVisibilityChange` | `(visibility: ScrollShadowVisibility) => void`                                | -            | 阴影可见性变化时调用的回调         |
| `class`          | `string`                                                                      | -            | 应用到根元素上的额外 CSS 类     |
| `children`           | `slot content`                                                                   | -            | 可滚动的子内容                                  |

## 相关组件

<RelatedComponents component="scroll-shadow" />
