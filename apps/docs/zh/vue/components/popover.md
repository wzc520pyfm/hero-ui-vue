---
title: Popover 弹出框
description: 在由按钮或任意自定义元素触发后，于 portal 中展示丰富内容。
---

## 用法

<Demo name="popover/BasicZh" />

::: info
本页对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/popover) 的章节结构（Apache License 2.0，Copyright HeroUI / heroui-inc），并改写为 Vue 写法。
:::

## Vue API 对照

| 官方 React | Hero UI Vue |
| --- | --- |
| `isOpen` / `onOpenChange` | Root 或 Content 上的 `v-model:is-open` + `@open-change` |
| `Popover.Content` 的 `placement` / `offset` / `shouldFlip` | 同名（默认 `placement` 为 `bottom`，`offset` 为 `8`，`shouldFlip` 为 true） |
| `onPress` | `@press` |
| 隐式 Button 触发器 | Root 下、Content 外的 Button 会打开弹出框 |
| `className` | `class` |
| `render` | `as` 与额外 DOM 属性（官方 render 回调未移植） |

Popover 是非模态的：不会锁定页面滚动。Escape 与外部指针会关闭它。官方 Gravity UI 图标已改为文档演示图标。结构示例与可复制代码只使用 `@hero-ui-vue/vue` 已导出的符号。

## 组件结构

```tsx
import { Popover } from "@hero-ui-vue/vue";

export default () => (
  <Popover>
    <Popover.Trigger />
    <Popover.Content>
      <Popover.Dialog>
        <Popover.Arrow />
        <Popover.Heading />
      </Popover.Dialog>
    </Popover.Content>
  </Popover>
)
```

## 示例

### 带箭头

<Demo name="popover/WithArrowZh" />

### 可交互内容

<Demo name="popover/Interactive" />

### 位置

<Demo name="popover/Placement" />

### 渲染函数

官方 `render` 回调未移植。示例改用 `class` 与额外 DOM 属性。

<Demo name="popover/RenderFunctionZh" />

## 自定义样式

### Tailwind CSS

<Demo name="popover/CustomStylesZh" />

### 全局 CSS

若要自定义组件类，可使用 `@layer components` 指令。[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .popover {
    @apply rounded-xl shadow-2xl;
  }

  .popover__dialog {
    @apply p-4;
  }

  .popover__heading {
    @apply text-lg font-bold;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

Popover 使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/popover.css)）：

#### 基础类 [!toc]

- `.popover` - Popover 根容器样式
- `.popover__dialog` - 对话框内容包裹层
- `.popover__heading` - 标题文本样式
- `.popover__trigger` - 触发元素样式

### 交互状态

组件支持以下动画相关状态：

- **进入**：`[data-entering]` — Popover 出现过程中应用
- **离开**：`[data-exiting]` — Popover 消失过程中应用
- **位置**：`[data-placement="*"]` — 根据 Popover 位置应用
- **焦点**：`:focus-visible` 或 `[data-focus-visible="true"]`

## API 参考

### Popover

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 触发器与内容 |
| `isOpen` / `defaultOpen` | `boolean` | - / `false` | 打开状态（`v-model:is-open`） |
| `state` | `UseOverlayStateReturn` | - | 共享浮层状态 |

### Popover.Content

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `placement` | `"top" \| "bottom" \| "left" \| "right"`（及变体） | `"bottom"` | 相对触发器的位置 |
| `offset` | `number` | `8` | 与触发器的距离 |
| `shouldFlip` | `boolean` | `true` | 是否允许 Popover 改变方向以适配空间 |
| `portalContainer` | `HTMLElement` | - | 自定义传送门容器 |
| `class` | `string` | - | CSS 类名 |

### Popover.Dialog / Popover.Trigger / Popover.Arrow / Popover.Heading

这些部件接受 `class` 和默认插槽。Arrow 在没有子节点时渲染官方路径。

## 相关组件

<RelatedComponents component="popover" />
