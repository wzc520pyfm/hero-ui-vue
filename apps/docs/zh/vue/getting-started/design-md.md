---
title: DESIGN.md
description: 为编码代理提供 Hero UI 视觉语言，并附 Vue 说明
---

::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/getting-started/design-md)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。英文官方页：[heroui.com/docs/...](https://heroui.com/docs/react/getting-started/design-md)。
:::


官方 Hero UI 发布了默认主题 [DESIGN.md](https://heroui.com/react/DESIGN.md)，供编码代理使用。它描述的是 `@heroui/styles` 的 **官方视觉语言**（令牌、字体、颜色、间距）。本移植没有另做一套主题，因此对 Vue 同样有用。

## 添加到项目

你可以把官方文件 [heroui.com/react/DESIGN.md](https://heroui.com/react/DESIGN.md) 复制或链接到应用中供代理阅读。本 Vue 仓库不会把它再发布为 npm 包，也不声称存在 Vue 专用的官方 DESIGN.md URL。

## 连接到代理

告知代理：组件来自 `@hero-ui-vue/vue`，样式来自 `@heroui/styles`，DESIGN.md 中的 CSS 变量与 BEM 说明仍然适用。然后再阅读本站的 [主题](/zh/vue/getting-started/theming) 与 [颜色](/zh/vue/getting-started/colors)。

## 包含的内容

官方 DESIGN.md 覆盖默认主题原则、颜色角色和实现提示。视觉规则是共享的。其中的 JSX 是 React，请按各组件页的 Vue 映射改写。

## 默认主题原则

遵循官方令牌（`--background`、`--foreground`、`--accent` 以及主题文档中记录的其余令牌）。除非是有意进行主题定制，否则不要另起一套平行配色方案。

## 真相来源

- 视觉语言：官方 `@heroui/styles` 与 [DESIGN.md](https://heroui.com/react/DESIGN.md)
- Vue API：本文档与 `@hero-ui-vue/vue`

## 相关文档

- [主题](/zh/vue/getting-started/theming)
- [颜色](/zh/vue/getting-started/colors)
- [AGENTS.md](/zh/vue/getting-started/agents-md)
