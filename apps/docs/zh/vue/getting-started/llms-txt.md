---
title: LLMs.txt
description: AI 助手如何如实阅读 Hero UI Vue 文档
---

::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/getting-started/llms-txt)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。英文官方页：[heroui.com/docs/...](https://heroui.com/docs/react/getting-started/llms-txt)。
:::


官方 Hero UI 提供的 [LLMs.txt](https://llmstxt.org/) 面向 **React**（以及 Native）。**不存在** 本移植的官方 `https://heroui.com/vue/llms.txt`，本私有文档站也不是公开的 llmstxt 托管。

## 可用文件（官方 React）

这些官方文件仍是 Hero UI React 索引。引用页面时请使用不含 `/en/` 的规范文档 URL（`https://heroui.com/docs/react/...`）。

- [https://heroui.com/react/llms.txt](https://heroui.com/react/llms.txt) — React 文档索引
- [https://heroui.com/react/llms-full.txt](https://heroui.com/react/llms-full.txt)
- [https://heroui.com/react/llms-components.txt](https://heroui.com/react/llms-components.txt)
- [https://heroui.com/react/llms-patterns.txt](https://heroui.com/react/llms-patterns.txt)

请把它们用于 **样式、令牌和组件意图**。它们描述的是 React API。Vue 请遵循本站映射。

## 集成

你仍可以把官方 React 索引用于视觉语言，同时明确要求使用 `@hero-ui-vue/vue` 而不是 `@heroui/react`。Vue API 请优先阅读本站 `/zh/vue/components/...` 与 `/zh/vue/getting-started/...`（包括本批次的 `I18nProvider`、小写 `Color.toString("hex")` 和 `getColorName()`）。

## 贡献

官方 React llms.txt 的问题请提交到[官方 Hero UI 仓库](https://github.com/heroui-inc/heroui)。Vue 映射的问题请提交到本私有仓库。

## 相关文档

- [MCP 服务器](/zh/vue/getting-started/mcp-server)
- [Agent Skills](/zh/vue/getting-started/agent-skills)
