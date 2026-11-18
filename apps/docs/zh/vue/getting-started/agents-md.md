---
title: AGENTS.md
description: 面向处理 Hero UI Vue 的 AI 编码代理的说明
---

::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/getting-started/agents-md)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。英文官方页：[heroui.com/docs/...](https://heroui.com/docs/react/getting-started/agents-md)。
:::


官方 Hero UI 提供可下载的 React `AGENTS.md`。**没有**一并发布的官方 Hero UI Vue `AGENTS.md`，本私有仓库也不提供公开下载地址。

## 用法

若你在自己的 Vue 应用中添加 `AGENTS.md`，请让代理阅读：

- 本站文档（`/zh/vue/getting-started/...` 与 `/zh/vue/components/...`）
- 本仓库中 `@hero-ui-vue/vue` 的源码
- 官方 [Hero UI React llms.txt](https://heroui.com/react/llms.txt) **仅**用于样式、令牌和意图，然后套用 Vue 映射

## 应告知代理的内容

- 本仓库的包保持 `private` / `0.0.0` / 无 `publishConfig`。
- 公共 API 是 `@hero-ui-vue/vue`。Reka 不是稳定合约。
- 已在公共表面中的能力包括 `I18nProvider`、`hideTimeZone`（默认 `false`）、小写的 `Color.toString("hex")`，以及 `Color` 实例上的 `getColorName()`。
- Dropdown 需要显式的 `Dropdown.Trigger`。表格行重排使用 `useDragAndDrop` 与 `dragAndDropHooks`（`dropIndicatorThickness` 默认为 2）。外部放置、`onMove` 和自定义拖放预览尚未移植。

## 要求

代理应当使用 Vue 3.5+ 与 Tailwind CSS v4，与[快速开始](/zh/vue/getting-started/quick-start)保持一致。

## 相关文档

- [Agent Skills](/zh/vue/getting-started/agent-skills)
- [LLMs.txt](/zh/vue/getting-started/llms-txt)
- [DESIGN.md](/zh/vue/getting-started/design-md)
