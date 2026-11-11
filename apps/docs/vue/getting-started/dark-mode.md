---
title: Dark Mode
description: Add light, dark, and system theme switching to HeroUI v3
---

::: info
Adapted from the official [Hero UI React v3 getting started guides](https://heroui.com/docs/react/getting-started/quick-start) (Apache License 2.0, Copyright HeroUI / heroui-inc) and rewritten for Vue.
:::

::: tip
Hero UI dark mode is CSS-driven. In Vue, toggle the `dark` class and `data-theme="dark"` on `<html>`. Official `useTheme` from `@heroui/react` and `next-themes` are React/Next.js APIs and have not been ported — `@hero-ui-vue/vue` does not export `useTheme`. This page shows the same CSS contract plus a Vue example. This docs site also syncs VitePress's `.dark` class to `data-theme`.
:::


HeroUI dark mode is CSS-driven. Components read theme variables from the root element, so you do not need a HeroUI provider. Add the `dark` class or `data-theme="dark"` to `<html>` and HeroUI will apply the dark theme.

```html
<html class="dark" data-theme="dark">
  <body class="bg-background text-foreground">
    <!-- Your app -->
  </body>
</html>
```

Keep the `bg-background` and `text-foreground` classes on your app shell so the page canvas changes with the active theme.

::: info
HeroUI's built-in light and dark themes respond to both `.light` / `.dark` classes and `data-theme="light"` / `data-theme="dark"` attributes. If you set both manually, keep the values in sync.
:::



## Vue example

Toggle the official CSS contract (`class="dark"` and `data-theme`) on `document.documentElement`. VitePress already applies `.dark`; this docs site also writes `data-theme`. Persist the user's choice yourself (for example in `localStorage`) — there is no `useTheme` hook to import.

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
    <Button :variant="theme === 'light' ? 'primary' : 'secondary'" @press="apply('light')">Light</Button>
    <Button :variant="theme === 'dark' ? 'primary' : 'secondary'" @press="apply('dark')">Dark</Button>
    <Button :variant="theme === 'system' ? 'primary' : 'secondary'" @press="apply('system')">System</Button>
  </div>
</template>
```


## Using custom theme names

Built-in `light` and `dark` themes respond to both the class and `data-theme`. If your custom theme CSS is written with `data-theme` selectors, set that attribute on `<html>`. When the custom theme is dark, also keep the `dark` class in sync. See [Theming](/vue/getting-started/theming) for defining custom theme CSS.

```html
<html data-theme="ocean">
  <body class="bg-background text-foreground">
    <!-- Your app -->
  </body>
</html>
```


## Styling for both themes

Theme-aware utilities work automatically because they read CSS variables:

```vue
<main class="min-h-screen bg-background text-foreground">
  <section class="bg-surface text-surface-foreground shadow-surface">
    Theme-aware content
  </section>
</main>
```

Use the `dark:` variant for one-off changes that only apply in dark mode:

```vue
<div class="bg-background text-foreground dark:border-default">
  Custom dark-mode adjustment
</div>
```
