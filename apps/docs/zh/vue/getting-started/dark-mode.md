---
title: 暗色模式
description: 在 HeroUI v3 中添加浅色、深色以及跟随系统的主题切换
---

::: info
改编自官方 [Hero UI React v3 入门文档](https://heroui.com/docs/react/getting-started/quick-start)（Apache License 2.0，Copyright HeroUI / heroui-inc），并改写为 Vue 说明。
:::

::: tip
Hero UI 的暗色模式由 CSS 驱动。在 Vue 中给 `<html>` 加上 `dark` 类和 `data-theme="dark"` 即可。官方 `@heroui/react` 的 `useTheme` 与 `next-themes` 属于 React/Next.js API，尚未移植——`@hero-ui-vue/vue` 并不导出 `useTheme`。本页保留同一套 CSS 约定，并给出 Vue 示例。本站点也会把 VitePress 的 `.dark` 同步到 `data-theme`。
:::


HeroUI 的深色模式由 CSS 驱动。组件会从根元素读取主题变量，因此你不需要使用 HeroUI Provider。只需在 `<html>` 上添加 `dark` 类或 `data-theme="dark"`，HeroUI 就会应用深色主题。

```html
<html class="dark" data-theme="dark">
  <body class="bg-background text-foreground">
    <!-- Your app -->
  </body>
</html>
```

请保持你的应用根元素上有 `bg-background` 与 `text-foreground` 类，这样页面画布才会随着当前主题变化。

::: info
HeroUI 内置的浅色和深色主题同时响应 `.light` / `.dark` 类以及 `data-theme="light"` / `data-theme="dark"` 属性。如果你手动同时设置两者，请确保它们的值保持一致。
:::



## Vue 示例

在 `document.documentElement` 上切换官方 CSS 约定（`class="dark"` 与 `data-theme`）。VitePress 会添加 `.dark`，本站还会同步写入 `data-theme`。请自行持久化用户选择（例如写入 `localStorage`）——没有可导入的 `useTheme` 钩子。

```vue
<script setup lang="ts">
import { onMounted, ref } from "vue";
import { Button } from "@hero-ui-vue/vue";

const theme = ref<"light" | "dark" | "system">("system");

function apply(next: "light" | "dark" | "system") {
  theme.value = next;
  const root = document.documentElement;
  const resolved =
    next === "system"
      ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
      : next;
  root.classList.toggle("dark", resolved === "dark");
  root.classList.toggle("light", resolved === "light");
  root.setAttribute("data-theme", resolved);
  localStorage.setItem("theme", next);
}

onMounted(() => {
  const stored = localStorage.getItem("theme");
  if (stored === "light" || stored === "dark" || stored === "system") apply(stored);
});
</script>

<template>
  <div class="flex items-center gap-2">
    <Button :variant="theme === 'light' ? 'primary' : 'secondary'" @press="apply('light')">浅色</Button>
    <Button :variant="theme === 'dark' ? 'primary' : 'secondary'" @press="apply('dark')">深色</Button>
    <Button :variant="theme === 'system' ? 'primary' : 'secondary'" @press="apply('system')">跟随系统</Button>
  </div>
</template>
```


## 使用自定义主题名称

内置的 `light` 和 `dark` 主题同时响应 class 与 `data-theme`。如果你的自定义主题 CSS 是基于 `data-theme` 选择器编写的，请在 `<html>` 上设置该属性。当自定义主题为深色时，请同时保持 `dark` 类一致。自定义主题 CSS 的写法见 [主题](/vue/getting-started/theming)。

```html
<html data-theme="ocean">
  <body class="bg-background text-foreground">
    <!-- Your app -->
  </body>
</html>
```


## 同时为两种主题设置样式

主题相关的工具类会自动生效，因为它们读取的是 CSS 变量：

```vue
<main class="min-h-screen bg-background text-foreground">
  <section class="bg-surface text-surface-foreground shadow-surface">
    Theme-aware content
  </section>
</main>
```

对于仅在深色模式下生效的一次性样式调整，请使用 `dark:` 变体：

```vue
<div class="bg-background text-foreground dark:border-default">
  Custom dark-mode adjustment
</div>
```
