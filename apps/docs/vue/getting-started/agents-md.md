---
title: AGENTS.md
description: Guidance for AI coding agents working on Hero UI Vue
---

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/getting-started/agents-md) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue. Chinese source attribution: [heroui.com/cn/...](https://heroui.com/cn/docs/react/getting-started/agents-md).
:::


Official Hero UI offers a downloadable React `AGENTS.md` so coding agents can load v3 React documentation. There is **no** official Hero UI Vue `AGENTS.md` published beside it, and this private repo does not ship a public download endpoint for one.

## Usage

If you add an `AGENTS.md` to *your* Vue app, point agents at:

- This documentation site (`/vue/getting-started/...` and `/vue/components/...`)
- The source of `@hero-ui-vue/vue` in this monorepo
- Official [Hero UI React llms.txt](https://heroui.com/react/llms.txt) **only** for styles, tokens, and intent — then apply Vue mappings

## What It Should Tell an Agent

- Packages in this repo stay `private` / `0.0.0` / no `publishConfig`.
- Public API is `@hero-ui-vue/vue`. Reka is not the stable contract.
- Date and color utilities already in the public surface include `I18nProvider`, `hideTimeZone` (default `false`), `Color.toString("hex")` (lowercase), and `getColorName()` as a method on the `Color` instance.
- Dropdown requires an explicit `Dropdown.Trigger`. Table row reorder uses `useDragAndDrop` and `dragAndDropHooks` (`dropIndicatorThickness` defaults to 2). External drops, `onMove`, and custom drag previews are not ported.

## Requirements

Agents should use Vue 3.5+ and Tailwind CSS v4, matching [Quick Start](/vue/getting-started/quick-start).

## Related Documentation

- [Agent Skills](/vue/getting-started/agent-skills)
- [LLMs.txt](/vue/getting-started/llms-txt)
- [DESIGN.md](/vue/getting-started/design-md)
