---
title: Sheet 面板
description: 支持原生滚动吸附、分段展开和嵌套的滑动面板
---

## 用法

<Demo name="sheet/BasicZh" />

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

数字吸附点是像素。字符串是 CSS 长度，百分比相对面板视口计算。末尾的 `1` / `"1"` / `"100%"` 哨兵会被丢弃。面板从第一个吸附点打开。用鼠标拖动手柄，或在部分展开时用触摸/手写笔滑动面板，会停在最近的吸附点。快于 0.4px/ms 的甩动沿该方向前进一档。在顶部或底部吸附面板上，垂直滚轮把滚动量加到可见高度上，停轮后落到最近的吸附点。全高是隐含的。背景遮罩在部分吸附点保持透明，越过最后一档后才淡入。

官方 Hero UI 用 React Aria 的滚动容器展开带吸附点的面板。部分位置是 scroll-snap 停止点，因此在正文上触摸滑动或滚动滚轮会移动面板，而鼠标拖动正文只会选中文字。正文在完全展开前保持 `overflow: hidden`，`overscroll-behavior: auto` 只在正文滚到边缘时才把滑动交回面板。手柄是鼠标路径，它滚动的是同一个滚动容器。本移植不运行 React Aria。面板上的触摸和手写笔，以及垂直吸附面板上的滚轮，使用与手柄相同的吸附结算。只在吸附面板尚未完全展开时给对话框设置 `touch-action: none`，避免浏览器把这次触摸当成平移。完全展开后正文滚动；朝边缘的触摸或滚轮只有在正文无法再往该方向滚动时才会移动面板。按压一旦变成滑动，就不会再触发指针下的控件。仍存在的差距：没有原生 scroll-snap 滚动容器，因此没有橡皮筋 overscroll padding，也没有 view-timeline 遮罩。内容盒子就是可见档位，而不是被滚动容器裁切的全高面板。遮罩仍按可见尺寸淡入。`isExiting` 在退出保持结束后继续挂载已关闭的面板并把它隐藏；React Aria 会保留该节点，并把它滚出滚动容器。

官方 Gravity UI / Iconify 图标已改为文档演示图标。结构示例与可复制代码只使用 `@hero-ui-vue/vue` 已导出的符号。

职业选择器示例使用已导出的 `SearchField`、`ListBox`、`Virtualizer`、`ListLayout` 与 `EmptyState`。空状态放大镜是内联在文档图标里的 Gravity UI MIT 路径，不是 Iconify 依赖。该示例仍以官方的 `355px` 吸附点打开。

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

<Demo name="sheet/SnapPointsSequentialZh" />

### 吸附点（遮罩渐显）

<Demo name="sheet/SnapPointsCustomFadeZh" />

### 遮罩变体

<Demo name="sheet/BackdropVariantsZh" />

### 不可关闭

<Demo name="sheet/NonDismissableZh" />

### 可滚动内容

<Demo name="sheet/ScrollableContentZh" />

### 搭配表单

<Demo name="sheet/WithFormZh" />

### 悬浮面板

<Demo name="sheet/DetachedZh" />

### 受控状态

<Demo name="sheet/ControlledZh" />

### 拖动手柄

<Demo name="sheet/HandleOnlyZh" />

### 嵌套面板

<Demo name="sheet/NestedZh" />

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

HeroUI 使用 [BEM](https://bem.info/en/methodology/) 命名规范，使组件样式易于复用和自定义。

### CSS 类

#### 基础类 [!toc]

- `.sheet__overlay` - 模态遮罩容器
- `.sheet__backdrop` - 面板后方的背景遮罩
- `.sheet__content` - 控制面板尺寸与堆叠的容器
- `.sheet__dialog` - 对话框表面
- `.sheet__header` - 头部区域
- `.sheet__heading` - 对话框标题
- `.sheet__body` - 完全展开后可滚动的内容区域
- `.sheet__footer` - 底部操作区域
- `.sheet__handle` - 可拖动的手柄区域
- `.sheet__handle-bar` - 默认手柄指示条
- `.sheet__close-trigger` - 关闭按钮

#### 遮罩变体 [!toc]

- `.sheet__backdrop--opaque` - 暗色遮罩（默认）
- `.sheet__backdrop--blur` - 模糊背景遮罩
- `.sheet__backdrop--transparent` - 透明背景遮罩

嵌套时，仅最底层面板显示背景遮罩。该面板为 `data-stack-index="0"`。`@heroui/styles` 只在这个属性上应用不透明和模糊遮罩；模糊为 `backdrop-blur-sm`，没有触摸设备进入或退出时的例外。

#### 位置变体 [!toc]

- `.sheet__content--bottom`, `.sheet__dialog--bottom` - 底部（默认）
- `.sheet__content--top`, `.sheet__dialog--top` - 顶部
- `.sheet__content--left`, `.sheet__dialog--left` - 左侧
- `.sheet__content--right`, `.sheet__dialog--right` - 右侧

### 交互状态

- `[data-focus-visible="true"]` - 关闭按钮的键盘焦点；原生回退选择器为 `:focus-visible:not([data-focused])`
- `:hover`, `[data-hovered="true"]` - 关闭按钮悬停
- `:disabled`, `[aria-disabled="true"]` - 关闭按钮禁用
- `[data-has-descendants]` - 存在已打开的嵌套面板
- `[data-detached]` - 面板与边缘留有间距，并使用圆角
- `[data-snap-points]` - 面板配置了部分展开吸附点
- `[data-entering]`, `[data-exiting]` - 打开与关闭的生命周期状态（在 overlay 与 backdrop 上）
- `[data-closed]` - 保留的已关闭遮罩，禁用指针交互

配置了 `snapPoints` 时，用鼠标拖动手柄会在这些吸附点之间移动，并可以继续拖到全高。在面板上用触摸或手写笔滑动也一样。用鼠标拖动正文不会移动面板。`[data-dragging]` 只出现在正在拖动的手柄上，到达全高时内容带有 `[data-expanded="true"]`。没有吸附点的面板一打开就是完全展开，内容会立刻带有 `[data-expanded="true"]`。`Sheet.Body` 只在这个状态下滚动。没有吸附点的面板仍只在手柄朝边缘移动超过 48px 时关闭。在正文上滑动不会关闭这种面板。

### 数据属性

DOM 部分提供以下 `data-slot`：`sheet-overlay`、`sheet-backdrop`、`sheet-content`、`sheet-dialog`、`sheet-header`、`sheet-heading`、`sheet-body`、`sheet-footer`、`sheet-handle`、`sheet-handle-bar` 和 `sheet-close-trigger`。根组件、Trigger 和 Close 不添加 DOM 元素。

`Sheet.Content` 提供 `data-placement`、`data-position`、`data-detached`、`data-snap-points`、`data-has-descendants` 和 `data-stack-index`。面板完全展开时提供 `data-expanded="true"`：没有吸附点的面板一打开就是这个状态，带吸附点的面板只在全高档进入这个状态。拖动中的手柄提供 `data-dragging`。Overlay 与 backdrop 提供 `data-position`、`data-entering`、`data-exiting` 和 `data-stack-index`；overlay 还提供 `data-closed`。`data-position` 是物理边缘（`bottom`、`top`、`left` 或 `right`），与传给 React Aria 的 `position` 相同。打开中或仍在退出的 overlay 从栈底开始编号。`isExiting` 在退出保持结束后仍保留的面板留在文档中，并离开这个栈。`.sheet__overlay` 使用 `z-index: var(--z-index-overlay)`，与其他模态浮层同一层级，并保持 `position: fixed`。

## API 参考

### Sheet / Sheet.Root / Sheet.NestedRoot

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `isOpen` / `defaultOpen` | `boolean` | - / `false` | 打开状态（`v-model:is-open`） |
| `snapPoints` | `Array<number \| string>` | - | 分段吸附位置；末尾的全高度哨兵会被丢弃 |
| `isDetached` | `boolean` | `false` | 内边距与圆角（悬浮） |
| `isDismissable` | `boolean` | `true` | 是否允许遮罩 / Escape 关闭 |
| `placement` | `"bottom" \| "top" \| "left" \| "right"` | `"bottom"` | 屏幕的物理边缘 |
| `@open-change` | `(open: boolean) => void` | - | 请求打开或关闭时调用 |
| `onClose` / `@close` | `() => void` | - | 关闭时回调 |
| `default slot` | `VNode` | - | 组合部分 |

`Sheet.NestedRoot` 必须放在父级 Sheet 内。嵌套面板打开时父级带有 `data-has-descendants`。嵌套面板不会再次锁定页面滚动。

### Sheet.Trigger / Sheet.Close

无 DOM 的包裹器。Trigger 会打开最近的 Sheet（即使在父级 Body 中与 `Button` 组合）。Close 将子节点的按压处理与关闭组合。

### Sheet.Backdrop / Sheet.Content / Sheet.Dialog / 其他部件

Backdrop 的 `variant` 为 `"opaque" | "blur" | "transparent"`。`isExiting` 在退出保持结束后继续保留已关闭的面板，直到该标志被清除。保留的 overlay 仍在文档中，带有 `hidden`、`inert` 和 `data-closed`，离开堆叠，并且不再锁定页面滚动。清除 `isExiting` 会卸载它。再次打开会复用同一 DOM。根组件的 `placement` 会设置 Content 与 Dialog 上的 `data-placement`，以及 overlay、backdrop 和 content 上的 `data-position`。Dialog 默认 `role` 为 `"dialog"`。Header、Heading、Body、Footer、Handle 与 CloseTrigger 接受 `class` 和默认插槽。Handle 在没有子节点时渲染默认横条。CloseTrigger 的 `@press` 会与关闭一起执行。

## Sheet 与 Drawer

Sheet 面向可滑动、可吸附和嵌套堆叠。Drawer 保留原有 API 和行为；新增 Sheet 不会迁移或弃用 Drawer。本 Vue 移植同时保留二者的公共接口。吸附点拖动遵循文档中的档位：鼠标拖动手柄、触摸或手写笔滑动面板，以及垂直吸附面板上的滚轮。没有吸附点的面板仍使用手柄 48px 关闭阈值，而不是滚动吸附面板。

## 无障碍

- **无障碍名称**：使用 `Sheet.Heading`、`aria-label` 或 `aria-labelledby` 为对话框提供名称。
- **焦点管理**：打开时将焦点移入面板并限制在当前模态面板内。关闭后，焦点返回触发器；关闭嵌套面板后返回父面板。
- **键盘**：使用 `Tab` 和 `Shift+Tab` 在控件间移动；允许关闭时，`Escape` 关闭面板。
- **关闭控件**：`Sheet.Close` 和 `Sheet.CloseTrigger` 支持键盘操作，即使 `isDismissable` 为 `false` 也可关闭面板。
- **滚动锁定**：模态面板打开时锁定页面滚动。保留的已关闭内容不会继续锁定页面。嵌套面板不会再次锁定。内容带有 `[data-expanded="true"]` 时 `Sheet.Body` 可以滚动。没有吸附点的面板打开时就是这个状态。带吸附点的面板只在全高档进入这个状态；部分档位不会让正文滚动。
- **拖动手柄**：手柄对辅助技术隐藏，不可通过键盘拖动。请提供可访问的关闭控件，不要仅依赖滑动手势。

## 相关组件

<RelatedComponents component="sheet" />
