---
title: Frameworks
description: Integrate Hero UI Vue with Vite, Nuxt, or Astro
---

::: info
The official [Frameworks](https://heroui.com/docs/react/getting-started/frameworks) guide covers Next.js, Vite (React), and other React setups (Apache License 2.0, Copyright HeroUI / heroui-inc). This page is the Vue integration guide. The official `heroui-cli` templates target React and are not used here.
:::

Hero UI v3 does not require a provider. After you install `@heroui/styles` and import it behind `tailwindcss`, Vue components from `@hero-ui-vue/vue` work in the app.

## Vite

### 1. Create a Vue project

```bash
npm create vite@latest my-app -- --template vue-ts
cd my-app
pnpm install
pnpm add @heroui/styles
```

Point the app at this monorepo's `@hero-ui-vue/vue` workspace package (or a git dependency). Add the Tailwind Vite plugin (`@tailwindcss/vite`) if the template does not already include Tailwind CSS v4.

### 2. Import styles

In `src/style.css` (or your CSS entry):

```css
@import "tailwindcss";
@import "@heroui/styles";
```

Import that file from `src/main.ts`.

### 3. Use a component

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

This repository's playground (`apps/playground`) is a Vite + Vue reference setup.

## Nuxt

### 1. Create a Nuxt project

```bash
npx nuxi@latest init my-app
cd my-app
pnpm add @heroui/styles
```

Use [Tailwind CSS v4 with Nuxt](https://tailwindcss.com/docs/installation/framework-guides/nuxt) and add `@hero-ui-vue/vue` as a workspace or git dependency.

### 2. Import styles

In the global CSS file referenced by `nuxt.config.ts`:

```css
@import "tailwindcss";
@import "@heroui/styles";
```

### 3. Use a component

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

If the package is consumed from source, you may need to add `@hero-ui-vue/vue` (and `@hero-ui-vue/behavior`) to Nuxt `build.transpile` / Vite `optimizeDeps.exclude`.

## Astro

### 1. Create an Astro project with Vue

```bash
npm create astro@latest
npx astro add vue
pnpm add @heroui/styles
```

### 2. Import styles

In the global stylesheet:

```css
@import "tailwindcss";
@import "@heroui/styles";
```

### 3. Use a component in a Vue island

```vue
<script setup lang="ts">
import { Button } from "@hero-ui-vue/vue";
</script>

<template>
  <Button variant="tertiary">Hello Hero UI Vue</Button>
</template>
```

## Locale and direction

Set `lang` and `dir` on `<html>` in your app shell (or a Nuxt / Vite HTML template). Official React locale helpers such as `I18nProvider` and `isRTL` from `@heroui/react` are not part of this Vue package.

```html
<html lang="en-US" dir="ltr">
```

## Styles without the Vue package

`@heroui/styles` has no Vue or React dependency. You can apply BEM classes or variant functions from it in any framework. Keyboard, focus, and ARIA behavior then have to be provided by your own components. This port already wraps those styles with a Vue behavior layer — prefer `@hero-ui-vue/vue` when you want the components.
