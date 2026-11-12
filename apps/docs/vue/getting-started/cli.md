---
title: CLI
description: Honest Vue guidance for managing Hero UI in this private monorepo
---

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/getting-started/cli) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue. Chinese source attribution: [heroui.com/cn/...](https://heroui.com/cn/docs/react/getting-started/cli).
:::


Official Hero UI documents a **React** CLI (`@heroui/cli`) for initializing projects and managing `@heroui/react` dependencies. That toolchain is **not** a Vue CLI, and this repository does **not** publish a Hero UI Vue CLI or the `@hero-ui-vue/vue` package to npm.

## What exists today

- Official, published styles: `@heroui/styles` (npm).
- Vue components: `@hero-ui-vue/vue` in this **private** monorepo, version `0.0.0`, `private: true`, no `publishConfig`.
- Root package manager: `pnpm@9.15.9`.

Do not run an invented `hero-ui-vue` CLI, and do not expect `npm i @hero-ui-vue/vue` to work from the public registry.

## Vue workflow (this repo)

```bash
pnpm install
pnpm test
pnpm build
pnpm docs:dev
```

Install official styles in an app that consumes this workspace (or a git dependency you control):

```bash
pnpm add @heroui/styles
```

Follow [Quick Start](/vue/getting-started/quick-start) and [Frameworks](/vue/getting-started/frameworks) for Tailwind v4 setup. Publishing this Vue package is **not authorized**.

## Official React CLI

If you need the official React CLI documented at [heroui.com/docs/react/getting-started/cli](https://heroui.com/docs/react/getting-started/cli), use it only for **Hero UI React** projects. Its install, init, add-component, and cache commands target the React package graph and do not configure `@hero-ui-vue/vue`.

## Next Steps

- [Quick Start](/vue/getting-started/quick-start)
- [Frameworks](/vue/getting-started/frameworks)
