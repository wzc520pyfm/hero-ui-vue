---
title: 动画
description: 为 Hero UI Vue 组件添加流畅的动画和过渡
---

::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/getting-started/animation)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。英文官方页：[heroui.com/docs/...](https://heroui.com/docs/react/getting-started/animation)。
:::


Hero UI Vue 与官方 React 使用同一套 `@heroui/styles` 状态属性，因此进入、退出、按压和悬停动画都可以用 CSS 或 Tailwind 编写。本移植不依赖 Framer Motion（那是 React 库）。

## 内置动画

组件通过官方 data 属性暴露状态：

```css
.popover[data-entering] {
  @apply animate-in zoom-in-90 fade-in-0 duration-200;
}

.popover[data-exiting] {
  @apply animate-out zoom-out-95 fade-out duration-150;
}

.button:active,
.button[data-pressed="true"] {
  transform: scale(0.97);
}
```

**可用于样式的状态属性**（布尔标志仅在激活时输出，值为 `"true"`）：

- `[data-hovered="true"]`
- `[data-pressed="true"]`
- `[data-focus-visible="true"]`
- `[data-disabled="true"]`
- `[data-open="true"]` / `[data-expanded="true"]`
- `[data-entering]` / `[data-exiting]`
- `[aria-expanded="true"]`

`@hero-ui-vue/behavior` 中的 `toHeroDataAttrs` 是发出这些标志的 Vue 辅助函数。

## CSS 动画

在官方类名上使用 Tailwind 或自定义 CSS：

```vue
<script setup>
import { Alert, Button, Card } from "@hero-ui-vue/vue";
</script>

<template>
  <Button class="hover:animate-pulse">悬停试试</Button>
  <Alert class="animate-fade-in">欢迎</Alert>
  <Card class="animate-fade-in">项目</Card>
</template>
```

## JavaScript 动画库

官方 React 文档演示的是 Framer Motion。该库面向 React，**不是** `@hero-ui-vue/vue` 的依赖。在 Vue 中请使用官方 CSS / `data-*` 钩子，或自行选择 Vue 动画方案，不要把部件包进 React 的 `motion.*` 组件。

## 无障碍

请尊重 `prefers-reduced-motion`。官方样式已在多处使用 `motion-reduce:transition-none`。不要只靠动画传达状态，请保留 `data-*` 与 ARIA 属性。

## 渲染属性

官方 React 动画示例使用 RAC render props 时省略。Vue 的作用域插槽已经在文档中描述的部分上暴露了 `{ isOpen }` 或 `{ isPressed }` 等状态。

## 性能

尽可能使用 `transform` 和 `opacity`。本移植中覆盖层的退出动画已经在 `data-exiting` 结束前保留元素。

## 下一步

- [样式](/zh/vue/getting-started/styling)
- [组合](/zh/vue/getting-started/composition)
- [主题](/zh/vue/getting-started/theming)
