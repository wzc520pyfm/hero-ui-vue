---
title: Tooltip 工具提示
description: 当用户悬停或聚焦某个元素时，展示提示性文本。
---

## 用法

<Demo name="tooltip/BasicZh" />

::: info
本页对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/tooltip) 的章节结构（Apache License 2.0，Copyright HeroUI / heroui-inc），并改写为 Vue 写法。
:::

## Vue API 对照

| 官方 React | Hero UI Vue |
| --- | --- |
| `delay` / `closeDelay` | 同名（默认 `1500` / `500`，或 CSS `--tooltip-delay` / `--tooltip-close-delay`） |
| `trigger` | `"hover" \| "focus"`（hover 也会监听聚焦以兼顾无障碍） |
| `Tooltip.Content` 的 `placement` / `offset` / `showArrow` | 同名（默认 `placement` 为 `top`，`offset` 为 `3`，带 `showArrow` 时为 `7`） |
| `isDisabled` | 同名 |
| `className` | `class` |
| `render` | `as` 与额外 DOM 属性（官方 render 回调未移植） |

示例图标使用 demos-local Gravity UI 路径（`CircleInfo`、`CircleCheckFill`、`CircleQuestion`），内联于 `gravity-icons.ts`。结构示例与可复制代码只使用 `@hero-ui-vue/vue` 已导出的符号。

## 组件结构

```tsx
import { Button, Tooltip } from "@hero-ui-vue/vue";

export default () => (
  <Tooltip>
    <Tooltip.Trigger>
      <Button>Hover for tooltip</Button>
    </Tooltip.Trigger>
    <Tooltip.Content>
      <Tooltip.Arrow />
      Helpful information about this element
    </Tooltip.Content>
  </Tooltip>
)
```

## 示例

### 位置

<Demo name="tooltip/PlacementZh" />

### 带箭头

<Demo name="tooltip/WithArrowZh" />

### 自定义触发

<Demo name="tooltip/CustomTriggerZh" />

### 渲染函数

官方 `render` 回调未移植。示例改用 `class` 与额外 DOM 属性。

<Demo name="tooltip/RenderFunctionZh" />

## 自定义样式

### Tailwind CSS

<Demo name="tooltip/CustomStylesZh" />

### 全局 CSS

若要自定义组件类，可使用 `@layer components` 指令。[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .tooltip {
    @apply rounded-xl shadow-lg;
  }

  .tooltip__trigger {
    @apply cursor-help;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### 全局延迟配置

你可以通过定义 CSS 变量，为应用中所有 Tooltip 设置默认的显示与隐藏延迟：

```css
/* 在你的全局 CSS 文件中 */
:root {
  --tooltip-delay: 1500ms;
  --tooltip-close-delay: 500ms;
}

/* 也可以为浅色/深色主题设置不同的值 */
.light, [data-theme="light"] {
  --tooltip-delay: 1200ms;
}

.dark, [data-theme="dark"] {
  --tooltip-close-delay: 300ms;
}
```

值支持 `ms`、`s` 等 CSS 时间单位。在单个 Tooltip 上指定 `delay` 或 `closeDelay` 时，会覆盖这些全局设置。

### CSS 类

Tooltip 使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/tooltip.css)）：

#### 基础类 [!toc]

- `.tooltip` - 带动画的基础 Tooltip 样式
- `.tooltip__trigger` - 触发元素样式

### 交互状态

组件支持以下动画相关状态：

- **进入**：`[data-entering]` — Tooltip 出现过程中应用
- **离开**：`[data-exiting]` — Tooltip 消失过程中应用
- **位置**：`[data-placement="*"]` — 根据 Tooltip 位置应用

## API 参考

### Tooltip

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 触发元素与内容 |
| `delay` | `number` | `1500` 或 CSS 变量 | 显示 Tooltip 前的延迟（毫秒）；可通过 `--tooltip-delay` CSS 变量全局配置 |
| `closeDelay` | `number` | `500` 或 CSS 变量 | 隐藏 Tooltip 前的延迟（毫秒）；可通过 `--tooltip-close-delay` CSS 变量全局配置 |
| `trigger` | `"hover" \| "focus"` | `"hover"` | Tooltip 的触发方式 |
| `isDisabled` | `boolean` | `false` | 是否禁用 Tooltip |

### Tooltip.Content

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 在 Tooltip 中展示的内容 |
| `showArrow` | `boolean` | `false` | 是否显示箭头指示器 |
| `offset` | `number` | `3`（带箭头时为 7） | 与触发元素的距离 |
| `placement` | `"top" \| "bottom" \| "left" \| "right"`（及变体） | `"top"` | Tooltip 的位置 |
| `class` | `string` | - | 额外的 CSS 类名 |

### Tooltip.Trigger

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 触发 Tooltip 的元素 |
| `class` | `string` | - | 额外的 CSS 类名 |

### Tooltip.Arrow

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 自定义箭头元素 |
| `class` | `string` | - | 额外的 CSS 类名 |

没有子节点时，Arrow 渲染官方路径。

## 相关组件

<RelatedComponents component="tooltip" />
