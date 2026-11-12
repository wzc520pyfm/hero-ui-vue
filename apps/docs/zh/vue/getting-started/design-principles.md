---
title: 设计原则
description: 指导 Hero UI v3 的核心原则，按 Vue 移植改写
---

::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/getting-started/design-principles)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。英文官方页：[heroui.com/docs/...](https://heroui.com/docs/react/getting-started/design-principles)。
:::


这些官方 Hero UI v3 原则同样适用。Vue 移植用 props / `v-model` / 作用域插槽表达它们，而不是 React render props。

## 核心原则

### 1. 语义意图优于视觉样式

优先使用 `isInvalid`、`isDisabled`、`variant` 等语义名称。样式合约仍是官方 `@heroui/styles` 类名与 `data-*`。

### 2. 无障碍是基础

键盘支持、焦点可见性和 ARIA 由组件提供。Vue 使用同一套官方选择器。

### 3. 组合优于配置

使用复合部件（`Dialog.Trigger`、`DateField.Input`、`Table.Column`）。官方 React render props 映射为 Vue 作用域插槽（`v-slot="{ segment }"`、`v-slot="{ date }"`）。

### 4. 渐进式披露

默认解剖保持精简。年份选择器、`Select.ClearButton`、表格虚拟化等在需要时再组合。

### 5. 行为可预测

受控 / 非受控遵循现有 Hero UI Vue 映射。本批次已对齐的默认值包括 `hideTimeZone` 为 `false`，Dropdown `placement` 为 `"bottom"`。

### 6. 类型优先

公共类型从 `@hero-ui-vue/vue` 导出。

### 7. 样式与逻辑分离

样式只来自官方 `@heroui/styles`。行为在 `@hero-ui-vue/behavior`（Reka 只是内部宿主）。没有 React / RAC 运行时。

### 8. 开发体验

可复制示例只导入 `@hero-ui-vue/vue` 已导出的符号。站内链接使用 `/zh/vue/components/...`。

### 9. 完整可定制

按 [样式](/zh/vue/getting-started/styling) 与 [主题](/zh/vue/getting-started/theming) 覆盖官方 BEM 类或 CSS 变量。

### 10. 开放与可扩展

本 Vue 移植结构开放，但仓库仍为 **私有**，包未发布。请在仓库内扩展，不要假设存在公开 npm 安装路径。

## 与 HeroUI v2 的对比

官方 React v2→v3 迁移文档不在本 Vue 站点范围内。请使用当前的 v3 Vue 组件页。

## 下一步

- [组合](/zh/vue/getting-started/composition)
- [样式](/zh/vue/getting-started/styling)
- [快速开始](/zh/vue/getting-started/quick-start)
