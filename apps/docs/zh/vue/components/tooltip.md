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

官方 Gravity UI 图标已改为文档演示图标。结构示例与可复制代码只使用 `@hero-ui-vue/vue` 已导出的符号。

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

<Demo name="tooltip/Placement" />

### 带箭头

<Demo name="tooltip/WithArrow" />

### 自定义触发

<Demo name="tooltip/CustomTrigger" />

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

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法。

### 全局延迟配置

默认主题将打开延迟设为 `1500ms`，关闭延迟设为 `500ms`。可在全局样式中覆盖这些 CSS 变量：

```css
:root {
  --tooltip-delay: 1500ms;
  --tooltip-close-delay: 500ms;
}

.light, [data-theme="light"] {
  --tooltip-delay: 1200ms;
}

.dark, [data-theme="dark"] {
  --tooltip-close-delay: 300ms;
}
```

值支持 `ms`、`s` 等 CSS 时间单位。单个 Tooltip 上的 `delay` 与 `closeDelay` 会覆盖全局设置。

### CSS 类

Tooltip 使用这些 CSS 类（[查看源样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/tooltip.css)）：

#### 基础类

- `.tooltip` - 带动画的基础样式
- `.tooltip__trigger` - 触发器样式

### 交互状态

- 进入：`[data-entering]`
- 退出：`[data-exiting]`
- 位置：`[data-placement="*"]`

## API 参考

### Tooltip

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 触发器与内容 |
| `delay` | `number` | `1500` 或 CSS 变量 | 打开延迟（毫秒） |
| `closeDelay` | `number` | `500` 或 CSS 变量 | 关闭延迟（毫秒） |
| `trigger` | `"hover" \| "focus"` | `"hover"` | 触发方式 |
| `isDisabled` | `boolean` | `false` | 是否禁用 |

### Tooltip.Content

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `showArrow` | `boolean` | `false` | 是否显示箭头指示器 |
| `offset` | `number` | `3`（带箭头时为 `7`） | 与触发器的距离 |
| `placement` | `"top" \| "bottom" \| "left" \| "right"`（及变体） | `"top"` | Tooltip 的位置 |
| `class` | `string` | - | CSS 类名 |

### Tooltip.Trigger / Tooltip.Arrow

这些部件接受 `class` 和默认插槽。

## 相关组件

<RelatedComponents component="tooltip" />
