---
title: LLMs.txt
description: How AI assistants can read Hero UI Vue docs honestly
---

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/getting-started/llms-txt) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue. Chinese source attribution: [heroui.com/cn/...](https://heroui.com/cn/docs/react/getting-started/llms-txt).
:::


Official Hero UI provides [LLMs.txt](https://llmstxt.org/) files for **React** (and Native) documentation. There is **no** official `https://heroui.com/vue/llms.txt` (or similar) for this port, and this private site is not published as a public llmstxt host.

## Available Files (official React)

These official files remain the Hero UI React index. They often link with `/en/` on the raw list; use the canonical docs URLs without `/en/` when you cite pages here (`https://heroui.com/docs/react/...`).

- [https://heroui.com/react/llms.txt](https://heroui.com/react/llms.txt) — React documentation index
- [https://heroui.com/react/llms-full.txt](https://heroui.com/react/llms-full.txt) — Full React documentation
- [https://heroui.com/react/llms-components.txt](https://heroui.com/react/llms-components.txt)
- [https://heroui.com/react/llms-patterns.txt](https://heroui.com/react/llms-patterns.txt)

Use them for **styles, tokens, and component intent**. They describe React APIs (`@heroui/react`, RAC). For Vue, follow this site's mappings instead.

## Integration

You can still attach the official React index for visual language:

```
Use official Hero UI styles and intent from https://heroui.com/react/llms.txt
Implement components with @hero-ui-vue/vue Vue mappings, not @heroui/react.
```

For Vue APIs, prefer the pages under `/vue/components/...` and `/vue/getting-started/...` in this documentation (including this batch's `I18nProvider`, lowercase `Color.toString("hex")`, and `getColorName()`).

## Contributing

Issues with official React llms.txt belong on the [official Hero UI repository](https://github.com/heroui-inc/heroui). Vue mapping issues belong in this private repo.

## Related Documentation

- [MCP Server](/vue/getting-started/mcp-server)
- [Agent Skills](/vue/getting-started/agent-skills)
