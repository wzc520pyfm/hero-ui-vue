---
title: 框架集成
description: 在 Vite、Nuxt 或 Astro 中集成 Hero UI Vue
---

::: info
官方 [Frameworks](https://heroui.com/docs/react/getting-started/frameworks) 文档面向 Next.js、Vite（React）等 React 方案（Apache License 2.0，Copyright HeroUI / heroui-inc）。本页是 Vue 集成说明。官方 `heroui-cli` 模板面向 React，这里不会使用。
:::

Hero UI v3 不需要 Provider。安装 `@heroui/styles`，并在 `tailwindcss` 之后导入样式，即可使用 `@hero-ui-vue/vue` 中的组件。

## Vite

### 1. 创建 Vue 项目

```bash
npm create vite@latest my-app -- --template vue-ts
cd my-app
pnpm install
pnpm add @heroui/styles
```

将应用指向本 monorepo 的 `@hero-ui-vue/vue` workspace 包（或 git 依赖）。如果模板尚未包含 Tailwind CSS v4，请添加 `@tailwindcss/vite`。

### 2. 引入样式

在 `src/style.css`（或 CSS 入口）中：

```css
@import "tailwindcss";
@import "@heroui/styles";
```

并在 `src/main.ts` 中导入该文件。

### 3. 使用组件

```vue
<script setup lang="ts">
import { Button } from "@hero-ui-vue/vue";
</script>

<template>
  <main class="flex min-h-screen items-center justify-center">
    <Button variant="tertiary">Hello Hero UI Vue</Button>
  </main>
</template>
```

本仓库的 `apps/playground` 是 Vite + Vue 的参考实现。

## Nuxt

### 1. 创建 Nuxt 项目

```bash
npx nuxi@latest init my-app
cd my-app
pnpm add @heroui/styles
```

按 [Nuxt + Tailwind CSS v4](https://tailwindcss.com/docs/installation/framework-guides/nuxt) 配置样式，并将 `@hero-ui-vue/vue` 作为 workspace 或 git 依赖引入。

### 2. 引入样式

在 `nuxt.config.ts` 引用的全局 CSS 中：

```css
@import "tailwindcss";
@import "@heroui/styles";
```

### 3. 使用组件

```vue
<script setup lang="ts">
import { Button } from "@hero-ui-vue/vue";
</script>

<template>
  <main class="flex min-h-screen items-center justify-center">
    <Button variant="tertiary">Hello Hero UI Vue</Button>
  </main>
</template>
```

如果从源码引用该包，可能需要把 `@hero-ui-vue/vue`（以及 `@hero-ui-vue/behavior`）加入 Nuxt 的 `build.transpile` 或 Vite 的 `optimizeDeps.exclude`。

## Astro

### 1. 创建带 Vue 的 Astro 项目

```bash
npm create astro@latest
npx astro add vue
pnpm add @heroui/styles
```

### 2. 引入样式

在全局样式表中：

```css
@import "tailwindcss";
@import "@heroui/styles";
```

### 3. 在 Vue 岛屿中使用组件

```vue
<script setup lang="ts">
import { Button } from "@hero-ui-vue/vue";
</script>

<template>
  <Button variant="tertiary">Hello Hero UI Vue</Button>
</template>
```

## 语言与方向

在应用壳层（或 Nuxt / Vite 的 HTML 模板）里为 `<html>` 设置 `lang` 和 `dir`。官方 React 的 `I18nProvider`、`isRTL` 不属于本 Vue 包。

```html
<html lang="zh-CN" dir="ltr">
```

## 只使用样式包

`@heroui/styles` 不依赖 Vue 或 React。你可以在任意框架里直接使用其 BEM 类或 variant 函数；键盘、焦点和 ARIA 行为需自行实现。本移植已经用 Vue 行为层包好这些样式——需要完整组件时请优先使用 `@hero-ui-vue/vue`。
