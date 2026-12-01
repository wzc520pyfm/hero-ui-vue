---
title: 快速开始
description: 用几分钟开始使用 Hero UI Vue
---

::: info
改编自官方 [Hero UI React v3 快速开始](https://heroui.com/docs/react/getting-started/quick-start)（Apache License 2.0，Copyright HeroUI / heroui-inc），并改写为 Vue 说明。
:::

## 环境要求

- [Vue 3.5+](https://vuejs.org/)
- [Tailwind CSS v4](https://tailwindcss.com/docs/installation/framework-guides)

## 安装

`@heroui/styles` 是官方已发布的样式包。Vue 组件位于本 **private** monorepo 的 `@hero-ui-vue/vue`，**尚未发布到 npm**。请以 workspace 包或 git 依赖的方式使用，不要把本项目当成已公开发布的 npm 包。

**npm**

```bash
npm i @heroui/styles
```

**pnpm**

```bash
pnpm add @heroui/styles
```

**yarn**

```bash
yarn add @heroui/styles
```

**bun**

```bash
bun add @heroui/styles
```

在本 monorepo 中，应用依赖 workspace 包：

```json
{
  "dependencies": {
    "@hero-ui-vue/vue": "workspace:*",
    "@heroui/styles": "^3.2.8"
  }
}
```

## 引入样式

在主 CSS 文件（例如 `src/styles.css`）中加入：

```css
@import "tailwindcss";
@import "@heroui/styles";
```

::: warning
导入顺序很重要：必须先导入 `tailwindcss`。
:::

## 使用组件

```vue
<script setup lang="ts">
import { Button } from "@hero-ui-vue/vue";
</script>

<template>
  <Button>我的按钮</Button>
</template>
```

Hero UI v3 不需要 Provider。安装并引入样式后即可使用组件。官方的 `onPress` 在 Vue 中对应 `@press`。

## 接下来

- [框架集成](/zh/vue/getting-started/frameworks) — Vite、Nuxt 与 Astro
- [样式](/zh/vue/getting-started/styling) — 用 Tailwind CSS 自定义
- [主题](/zh/vue/getting-started/theming) — 设计令牌与自定义主题
- [暗色模式](/zh/vue/getting-started/dark-mode) — 浅色、深色与跟随系统
- [浏览组件](/zh/vue/components/button) — Button 及本批组件
- [演练场](https://hero-ui-vue.vercel.app/playground) — 在线示例
