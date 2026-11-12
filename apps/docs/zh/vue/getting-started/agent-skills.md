---
title: Agent Skills
description: AI 助手应如何在本私有仓库中使用 Hero UI Vue
---

::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/getting-started/agent-skills)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。英文官方页：[heroui.com/docs/...](https://heroui.com/docs/react/getting-started/agent-skills)。
:::


官方 Hero UI 的 Agent Skills 面向 **React**，指导助手安装 `@heroui/react` 并生成 React 用法。那些技能并不描述本 Vue 移植，本仓库也不发布 Hero UI Vue skill 包或公开 npm 包。

## 安装

不存在官方的 Vue `npx heroui skills` 流程。不要安装会让助手以为 `@hero-ui-vue/vue` 已在 npm 上的 skill。

## 用法

请让助手阅读 **本站** 文档和本私有仓库源码：

- 本站 Vue 文档（入门与 `/zh/vue/components/...`）
- `@hero-ui-vue/vue` 的公开导出（包括 `I18nProvider`、`useLocale`、`parseColor`、`getColorName()`、`useFilter` 以及各组件页已记录的复合部件）
- 官方 `@heroui/styles` 的类名与 `data-*`
- 官方 React 文档仅作为设计语言 / API 意图参考，然后套用各组件页上的 Vue 映射

## 相关文档

- [AGENTS.md](/zh/vue/getting-started/agents-md)
- [LLMs.txt](/zh/vue/getting-started/llms-txt)
- [MCP 服务器](/zh/vue/getting-started/mcp-server)
- [DESIGN.md](/zh/vue/getting-started/design-md)
