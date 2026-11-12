---
title: MCP 服务器
description: Hero UI Vue 的 MCP 现状说明
---

::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/getting-started/mcp-server)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。英文官方页：[heroui.com/docs/...](https://heroui.com/docs/react/getting-started/mcp-server)。
:::


官方 Hero UI 提供的 MCP 服务器用于检索 **Hero UI React** 文档。**不存在官方 Hero UI Vue MCP 服务器**，本项目也不提供或发布这样一个服务器。

## 快速设置

不要把 `npx @heroui/mcp`（或任何非官方克隆）配置成好像它能提供 `@hero-ui-vue/vue` API。那些工具描述的是 React 组件、RAC props，以及 `@heroui/react` 的 npm 安装。

## 替代方式

- 本站文档（入门与组件页）
- 本私有仓库中 `@hero-ui-vue/vue` 的 TypeScript 导出
- 官方 React MCP / llms.txt **仅**作为样式和意图参考，然后套用 Vue 映射

官方 React MCP 页上针对 Cursor、Claude Code、Windsurf 等的安装片段安装的是 **React** 文档服务器，不会让助手自动正确了解本 Vue 移植。

## 相关文档

- [LLMs.txt](/zh/vue/getting-started/llms-txt)
- [Agent Skills](/zh/vue/getting-started/agent-skills)
- [AGENTS.md](/zh/vue/getting-started/agents-md)
