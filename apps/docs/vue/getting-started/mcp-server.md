---
title: MCP Server
description: Honest status of MCP for Hero UI Vue
---

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/getting-started/mcp-server) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue. Chinese source attribution: [heroui.com/cn/...](https://heroui.com/cn/docs/react/getting-started/mcp-server).
:::


Official Hero UI documents an MCP server so assistants can search **Hero UI React** documentation. There is **no official Hero UI Vue MCP server**, and this project does not provide or publish one.

## Quick Setup

Do not configure `npx @heroui/mcp` (or any unofficial clone) as if it served `@hero-ui-vue/vue` APIs. Those tools, when they exist, describe React components, RAC props, and npm installation of `@heroui/react`.

## What to use instead

- This documentation site (Getting Started and component pages)
- The TypeScript exports of `@hero-ui-vue/vue` in this private monorepo
- Official React MCP / llms.txt **only** as a style and intent reference, then apply Vue mappings (`v-model`, scoped slots, `I18nProvider`, and the rest documented here)

If official setup snippets for Cursor, Claude Code, Windsurf, Zed, VS Code, Codex, or OpenCode appear on [the React MCP page](https://heroui.com/docs/react/getting-started/mcp-server), they install the **React** documentation server. Using them will not make an assistant automatically correct about this Vue port.

## Related Documentation

- [LLMs.txt](/vue/getting-started/llms-txt)
- [Agent Skills](/vue/getting-started/agent-skills)
- [AGENTS.md](/vue/getting-started/agents-md)
