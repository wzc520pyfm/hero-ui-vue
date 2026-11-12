---
title: DESIGN.md
description: Give coding agents Hero UI's visual language, with Vue setup notes
---

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/getting-started/design-md) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue. Chinese source attribution: [heroui.com/cn/...](https://heroui.com/cn/docs/react/getting-started/design-md).
:::


Official Hero UI publishes a default-theme [DESIGN.md](https://heroui.com/react/DESIGN.md) for coding agents. That file describes the **official visual language** (tokens, typography, color, spacing) used by `@heroui/styles`. It is useful for Vue work too, because this port does not invent a second theme.

## Add It to Your Project

You may copy or link the official file from [heroui.com/react/DESIGN.md](https://heroui.com/react/DESIGN.md) into an agent-readable location in *your* app. This Vue monorepo does not republish that file as a npm package or claim a Vue-specific official DESIGN.md URL.

## Connect It to Your Agent

Tell the agent that components come from `@hero-ui-vue/vue` and styles from `@heroui/styles`, and that CSS variable / BEM guidance in DESIGN.md still applies. Then send it to [Theming](/vue/getting-started/theming) and [Colors](/vue/getting-started/colors) on this site.

## What's Included

Official DESIGN.md covers the default theme principles, color roles, and implementation hints for agents generating UI. Those visual rules are shared. Component JSX in that file is React — rewrite it with the Vue mappings on each component page.

## Default Theme Principles

Follow official tokens (`--background`, `--foreground`, `--accent`, and the rest documented under Theming). Do not fork a parallel palette unless you are intentionally theming.

## Source of Truth

- Visual language: official `@heroui/styles` and [DESIGN.md](https://heroui.com/react/DESIGN.md)
- Vue API: this documentation and `@hero-ui-vue/vue`

## Related Documentation

- [Theming](/vue/getting-started/theming)
- [Colors](/vue/getting-started/colors)
- [AGENTS.md](/vue/getting-started/agents-md)
