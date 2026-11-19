---
title: Sheet 面板
description: 支持原生滚动吸附、分段展开和嵌套的滑动面板
---

## 用法

<Demo name="sheet/Basic" />

::: info
本页对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/sheet) 的章节结构（Apache License 2.0，Copyright HeroUI / heroui-inc），并改写为 Vue 写法。
:::

## Vue API 对照

| 官方 React | Hero UI Vue |
| --- | --- |
| Root 的 `isOpen` / `onOpenChange` | Root 上的 `v-model:is-open` + `@open-change`（不在 Backdrop 上） |
| `onClose` | `@close` |
| `snapPoints` / `isDetached` / `isDismissable` | 同名，位于 Root |
| `Sheet.Trigger` | 无 DOM 的包裹器，用于包裹如 `Button` 的可按压子节点 |
| `Sheet.Close` | 无 DOM 的包裹器，将子节点 `@press` 与关闭组合 |
| `Sheet.NestedRoot` | 同名；必须放在父级 Sheet 内 |
| `onPress` | `@press` |
| `Button slot="close"` | 同名 |
| `className` | `class` |

数字吸附点按 px 处理；末尾的 `1` / `"1"` / `"100%"` 哨兵会被丢弃。本移植以第一个吸附点作为初始 CSS 高度，手柄拖动关闭为简化实现，并非完整的 React Aria Sheet 物理效果。官方 Gravity UI / Iconify 图标已改为文档演示图标。结构示例与可复制代码只使用 `@hero-ui-vue/vue` 已导出的符号。

职业选择器示例使用已导出的 `SearchField`、`ListBox`、`Virtualizer`、`ListLayout` 与 `EmptyState`。空状态放大镜是内联在文档图标里的 Gravity UI MIT 路径，不是 Iconify 依赖。Sheet 拖动物理效果仍是上文所述的简化手柄关闭；示例仍以官方的 `355px` 吸附点打开。

## 组件结构

```tsx
import { Button, Sheet } from "@hero-ui-vue/vue";

export default () => (
  <Sheet>
    <Sheet.Trigger>
      <Button>Open sheet</Button>
    </Sheet.Trigger>
    <Sheet.Backdrop>
      <Sheet.Content>
        <Sheet.Dialog>
          <Sheet.Handle />
          <Sheet.CloseTrigger />
          <Sheet.Header>
            <Sheet.Heading>Details</Sheet.Heading>
          </Sheet.Header>
          <Sheet.Body>Sheet content</Sheet.Body>
          <Sheet.Footer>
            <Sheet.Close>
              <Button>Done</Button>
            </Sheet.Close>
          </Sheet.Footer>
        </Sheet.Dialog>
      </Sheet.Content>
    </Sheet.Backdrop>
  </Sheet>
)
```

`Sheet.Root` 是 `Sheet` 的别名。`Sheet.Trigger` 包裹可按压子节点并直接放在根节点内。请使用 `Sheet.Heading`、`aria-label` 或 `aria-labelledby` 为对话框提供无障碍名称。使用 `Sheet.Close`、`Sheet.CloseTrigger` 或带 `slot="close"` 的按钮进行可键盘操作的关闭；手柄对辅助技术是装饰性的。

## 示例

### 位置

<Demo name="sheet/PlacementsZh" />

### 吸附点

<Demo name="sheet/SnapPointsZh" />

### 连续吸附点

<Demo name="sheet/SnapPointsSequential" />

### 吸附点（遮罩渐显）

<Demo name="sheet/SnapPointsCustomFade" />

### 遮罩变体

<Demo name="sheet/BackdropVariantsZh" />

### 不可关闭

<Demo name="sheet/NonDismissable" />

### 可滚动内容

<Demo name="sheet/ScrollableContent" />

### 搭配表单

<Demo name="sheet/WithFormZh" />

### 悬浮面板

<Demo name="sheet/DetachedZh" />

### 受控状态

<Demo name="sheet/ControlledZh" />

### 拖动手柄

<Demo name="sheet/HandleOnly" />

### 嵌套面板

<Demo name="sheet/Nested" />

### 职业选择器

在初始吸附点为 355px 的面板中组合搜索框和虚拟列表。选择职业后更新所选值并关闭面板。

<Demo name="sheet/ProfessionsPickerZh" />

## 自定义样式

通过各部分的 `class` 或 `@layer components` 中的 `sheet__*` BEM 类自定义样式。保留滚动定位，不要叠加独立的位移动画。

### Tailwind CSS

通过 `class` 为各部分添加 Tailwind CSS 工具类。

<Demo name="sheet/CustomStylesZh" />

### 全局 CSS

使用 `@layer components` 自定义 Sheet 的 BEM 类。

```css
@layer components {
  .sheet__dialog {
    @apply border border-border;
  }

  .sheet__header {
    @apply text-center;
  }

  .sheet__body {
    @apply px-6 pb-6;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法。

### CSS 类

#### 基础类

- `.sheet__overlay`、`.sheet__backdrop`、`.sheet__content`、`.sheet__dialog`
- `.sheet__header`、`.sheet__heading`、`.sheet__body`、`.sheet__footer`
- `.sheet__handle`、`.sheet__handle-bar`、`.sheet__close-trigger`

#### 遮罩变体

- `.sheet__backdrop--opaque`（默认）、`--blur`、`--transparent`

嵌套堆叠中只有最底层的 Sheet 会给页面着色。

#### 位置变体

- `.sheet__content--bottom` / `.sheet__dialog--bottom`（默认）、`--top`、`--left`、`--right`

### 交互状态

`[data-dragging]`、`[data-expanded]`、`[data-has-descendants]`、`[data-detached]`、`[data-snap-points]`、`[data-entering]`、`[data-exiting]`、`[data-closed]`，以及关闭按钮的悬停/聚焦/禁用状态。

### 数据属性

渲染部件暴露 `data-slot`：`sheet-overlay`、`sheet-backdrop`、`sheet-content`、`sheet-dialog`、`sheet-header`、`sheet-heading`、`sheet-body`、`sheet-footer`、`sheet-handle`、`sheet-handle-bar`、`sheet-close-trigger`。根节点、Trigger 与 Close 包裹器不额外产生 DOM。

## API 参考

### Sheet / Sheet.Root / Sheet.NestedRoot

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `isOpen` / `defaultOpen` | `boolean` | - / `false` | 打开状态（`v-model:is-open`） |
| `snapPoints` | `Array<number \| string>` | - | 分段吸附位置；末尾的全高度哨兵会被丢弃 |
| `isDetached` | `boolean` | `false` | 内边距与圆角（悬浮） |
| `isDismissable` | `boolean` | `true` | 是否允许遮罩 / Escape 关闭 |
| `onClose` / `@close` | `() => void` | - | 关闭时回调 |

`Sheet.NestedRoot` 必须放在父级 Sheet 内。嵌套面板打开时父级带有 `data-has-descendants`。嵌套面板不会再次锁定页面滚动。

### Sheet.Trigger / Sheet.Close

无 DOM 的包裹器。Trigger 会打开最近的 Sheet（即使在父级 Body 中与 `Button` 组合）。Close 将子节点的按压处理与关闭组合。

### Sheet.Backdrop / Sheet.Content / Sheet.Dialog / 其他部件

Backdrop 的 `variant` 为 `"opaque" | "blur" | "transparent"`。Content 接受 `placement`。Dialog 默认 `role` 为 `"dialog"`。Header、Heading、Body、Footer、Handle 与 CloseTrigger 接受 `class` 和默认插槽。Handle 在没有子节点时渲染默认横条。CloseTrigger 的 `@press` 会与关闭一起执行。

## Sheet 与 Drawer

Sheet 面向可滑动、可吸附和嵌套堆叠。Drawer 保留原有 API 和行为；新增 Sheet 不会迁移或弃用 Drawer。本 Vue 移植同时保留二者的公共接口；Sheet 的物理效果相对官方 React Aria 手势做了简化。

## 无障碍

- **无障碍名称**：使用 `Sheet.Heading`、`aria-label` 或 `aria-labelledby`。
- **焦点管理**：打开时焦点移入面板；关闭后回到触发器；关闭嵌套面板时焦点回到父级内。
- **键盘**：Tab / Shift+Tab 在控件间移动。可关闭时 Escape 关闭。
- **关闭控件**：即使 `isDismissable` 为 `false`，`Sheet.Close` 与 `Sheet.CloseTrigger` 仍可用。
- **滚动锁定**：打开时锁定页面滚动。嵌套面板不会再次锁定。
- **拖动手柄**：对手辅助技术是装饰性的。

## 相关组件

<RelatedComponents component="sheet" />
