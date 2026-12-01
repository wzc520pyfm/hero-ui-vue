---
title: Quick Start
description: Get started with Hero UI Vue in minutes
---

::: info
Adapted from the official [Hero UI React v3 Quick Start](https://heroui.com/docs/react/getting-started/quick-start) (Apache License 2.0, Copyright HeroUI / heroui-inc) and rewritten for Vue.
:::

## Requirements

- [Vue 3.5+](https://vuejs.org/)
- [Tailwind CSS v4](https://tailwindcss.com/docs/installation/framework-guides)

## Install

`@heroui/styles` is the official, published style package. The Vue components live in this **private** monorepo as `@hero-ui-vue/vue` and are **not published to npm**. Consume them as a workspace package (this repo) or a git dependency — do not expect a public npm release from this project.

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

In this monorepo, applications depend on the workspace package:

```json
{
  "dependencies": {
    "@hero-ui-vue/vue": "workspace:*",
    "@heroui/styles": "^3.2.8"
  }
}
```

## Import Styles

Add to your main CSS file (`src/styles.css` or equivalent):

```css
@import "tailwindcss";
@import "@heroui/styles";
```

::: warning
Import order matters. Always import `tailwindcss` first.
:::

## Use Components

```vue
<script setup lang="ts">
import { Button } from "@hero-ui-vue/vue";
</script>

<template>
  <Button>My Button</Button>
</template>
```

Hero UI v3 does not require a provider. Components work after installation and the style import. Official `onPress` is `@press` in Vue.

## What's Next?

- [Frameworks](/vue/getting-started/frameworks) — Vite, Nuxt, and Astro
- [Learn Styling](/vue/getting-started/styling) — Customize with Tailwind CSS
- [Theming](/vue/getting-started/theming) — Tokens and custom themes
- [Dark Mode](/vue/getting-started/dark-mode) — Light, dark, and system
- [Browse Components](/vue/components/button) — Button and the rest of this batch
- [Playground](https://hero-ui-vue.vercel.app/playground) — Live component gallery
