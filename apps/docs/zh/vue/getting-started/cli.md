---
title: 命令行
description: 在本私有仓库中管理 Hero UI Vue 的如实说明
---

::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/getting-started/cli)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。英文官方页：[heroui.com/docs/...](https://heroui.com/docs/react/getting-started/cli)。
:::


官方 Hero UI 文档中的 CLI（`@heroui/cli`）用于初始化项目并管理 `@heroui/react` 依赖。那是 **React** 工具链，不是 Vue CLI。本仓库也 **不会** 发布 Hero UI Vue CLI，或把 `@hero-ui-vue/vue` 发布到 npm。

## 当前实际可用的内容

- 官方已发布的样式包：`@heroui/styles`（npm）。
- Vue 组件：本 **私有** 仓库中的 `@hero-ui-vue/vue`，版本 `0.0.0`，`private: true`，没有 `publishConfig`。
- 根目录包管理器：`pnpm@9.15.9`。

请不要运行虚构的 `hero-ui-vue` CLI，也不要指望在公共 npm 上执行 `npm i @hero-ui-vue/vue`。

## Vue 工作流（本仓库）

```bash
pnpm install
pnpm test
pnpm build
pnpm docs:dev
```

在使用本 workspace（或你自行控制的 git 依赖）的应用中安装官方样式：

```bash
pnpm add @heroui/styles
```

Tailwind v4 配置见 [快速开始](/zh/vue/getting-started/quick-start) 与 [框架集成](/zh/vue/getting-started/frameworks)。**未授权** 发布这个 Vue 包。

## 官方 React CLI

若你需要官方 React CLI，请只用于 **Hero UI React** 项目。它的 init / 添加组件 / 缓存命令针对的是 React 包图，不会配置 `@hero-ui-vue/vue`。

## 下一步

- [快速开始](/zh/vue/getting-started/quick-start)
- [框架集成](/zh/vue/getting-started/frameworks)
