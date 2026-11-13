---
title: Agent Skills
description: How AI assistants should work with Hero UI Vue in this private repo
---

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/getting-started/agent-skills) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue. Chinese source attribution: [heroui.com/cn/...](https://heroui.com/cn/docs/react/getting-started/agent-skills).
:::


Official Hero UI documents **React** Agent Skills that teach assistants to install `@heroui/react` and generate React usage. Those skills do **not** describe this Vue port, and this repository does not publish a Hero UI Vue skill pack or a public npm package.

## Installation

There is no official `npx heroui skills` (or similar) workflow for Vue. Do not install a skill that tells an agent `@hero-ui-vue/vue` is on npm.

## Usage

Point the assistant at **this** documentation set and the source in this private monorepo:

- Vue docs on this site (Getting Started and `/vue/components/...`)
- Public exports from `@hero-ui-vue/vue` (including `parseColor`, `I18nProvider`, `useLocale`, and `useFilter`, plus the compound components already documented). `getColorName()` is a method on a `Color` instance, not a named barrel export.
- Official `@heroui/styles` for class names and `data-*` hooks
- Official React docs only as a design-language / API-intent reference — then apply the Vue mappings on each component page

## What's Included / Structure

Official React skills typically include component recipes, theming notes, and RAC-oriented examples. A Vue agent should instead:

1. Import only symbols exported from `@hero-ui-vue/vue`.
2. Use `v-model` / scoped slots instead of React `value` / render props.
3. Never add `@heroui/react`, React Aria, RAC, or `@tanstack/vue-table` as a runtime.
4. Treat the repo as private; do not publish packages.

## Related Documentation

- [AGENTS.md](/vue/getting-started/agents-md)
- [LLMs.txt](/vue/getting-started/llms-txt)
- [MCP Server](/vue/getting-started/mcp-server)
- [DESIGN.md](/vue/getting-started/design-md)
