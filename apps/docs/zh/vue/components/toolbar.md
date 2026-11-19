---
title: Toolbar 工具栏
description: 用于承载可交互控件的容器，并支持方向键导航。
---

## 用法

<Demo name="toolbar/BasicZh" />

## 示例

### 垂直方向

<Demo name="toolbar/VerticalZh" />

### 组合模式

<Demo name="toolbar/AttachedZh" />

### 与 ButtonGroup 组合

<Demo name="toolbar/WithButtonGroupZh" />

## 自定义样式

### Tailwind CSS

<Demo name="toolbar/CustomStylesZh" />

### 全局 CSS

可以使用 `@layer components` 指令自定义 Toolbar 的类名。
[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .toolbar {
    @apply gap-4 rounded-lg bg-surface p-3;
  }
}
```

## 样式参考

HeroUI 采用 [BEM](https://bem.info/en/methodology/) 方法论，以便组件变体与状态可复用、易定制。

### CSS 类

- `.toolbar` - 基础容器
- `.toolbar--horizontal` - 水平方向（默认）
- `.toolbar--vertical` - 垂直方向
- `.toolbar--attached` - Attached 变体：surface 背景与完全圆角

::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/toolbar)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。英文原文：[heroui.com/docs/...](https://heroui.com/docs/react/components/toolbar)。
:::

## Vue API 对照

| 官方 React | Hero UI Vue |
| --- | --- |
| `orientation` | `orientation`（默认 `"horizontal"`） |
| `isAttached` | `is-attached`（默认 `false`） |
| `aria-label` / `aria-labelledby` | 同名属性 |
| children / render props | 默认插槽（作用域 `{ orientation }`） |

放在 Toolbar 内且未指定 `orientation` 的 `Separator` 会使用相反方向（水平工具栏 → 垂直分割线）。未指定方向的 `ToggleButtonGroup` 会继承 Toolbar 的 `orientation`。方向键移动焦点（水平为 `ArrowRight`/`ArrowLeft`，垂直为 `ArrowDown`/`ArrowUp`，另支持 `Home`/`End`）。水平工具栏在自身或祖先为 `direction: rtl` 时会交换左右方向键，与官方 RTL 行为一致。

官方示例中的 Iconify 图标改为短文本标签（`B` / `I` / `U`、`Copy` / `Cut`、`Undo` / `Redo`），以便示例只从 `@hero-ui-vue/vue` 导入已导出的符号。

## API 参考

### Toolbar

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `isAttached` | `boolean` | `false` | Toolbar 是否使用带完全圆角的 surface 背景 |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Toolbar 的方向 |
| `aria-label` | `string` | - | Toolbar 的无障碍标签 |
| `aria-labelledby` | `string` | - | 用于标注该 Toolbar 的元素 id |
| `class` | `string` | - | 额外的 CSS 类名 |
| `default slot` | `VNode` | - | 内容或渲染 prop |
| `as` | `string \| object` | `"div"` | 宿主元素 |

官方 Toolbar 没有 `render` 行。`as` 只替换宿主元素，不是官方 `render` 的对应。

### Render Props

使用渲染 prop 模式时，会提供以下值：

| Prop | 类型 | 描述 |
| --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical"` | 当前 Toolbar 的方向 |

## 相关组件

<RelatedComponents component="toolbar" />
