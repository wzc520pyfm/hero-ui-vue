---
title: Drawer 抽屉
description: 用于补充内容与操作的滑出面板
---

## 用法

<Demo name="drawer/BasicZh" />

::: info
本页对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/drawer) 的章节结构（Apache License 2.0，Copyright HeroUI / heroui-inc），并改写为 Vue 写法。
:::

## Vue API 对照

| 官方 React | Hero UI Vue |
| --- | --- |
| `isOpen` / `onOpenChange` | Root 或 Backdrop 上的 `v-model:is-open` + `@open-change` |
| `useOverlayState` / `state` | 已导出 / 同名 |
| `Drawer.Content` 的 `placement` | 同名（`top` \| `bottom` \| `left` \| `right`，默认 `bottom`） |
| `onPress` | `@press` |
| `Button slot="close"` | 同名；Root 下、内容区外的 Button 是隐式打开触发器 |
| `className` | `class` |

拖动关闭从手柄、头部或底部开始（不包括 Body），阈值与官方一致。官方 Gravity UI 图标已改为文档演示图标。结构示例与可复制代码只使用 `@hero-ui-vue/vue` 已导出的符号。

## 组件结构

```tsx
import { Button, Drawer } from "@hero-ui-vue/vue";

export default () => (
  <Drawer>
    <Button>Open Drawer</Button>
    <Drawer.Backdrop>
      <Drawer.Content>
        <Drawer.Dialog>
          <Drawer.Handle />
          <Drawer.CloseTrigger />
          <Drawer.Header>
            <Drawer.Heading />
          </Drawer.Header>
          <Drawer.Body />
          <Drawer.Footer />
        </Drawer.Dialog>
      </Drawer.Content>
    </Drawer.Backdrop>
  </Drawer>
)
```

## 示例

### 弹出位置

<Demo name="drawer/PlacementsZh" />

### 不可关闭

<Demo name="drawer/NonDismissableZh" />

### 可滚动内容

<Demo name="drawer/ScrollableContentZh" />

### 受控模式

<Demo name="drawer/ControlledZh" />

### 搭配表单

<Demo name="drawer/WithFormZh" />

### 导航抽屉

<Demo name="drawer/NavigationZh" />

### 遮罩变体

<Demo name="drawer/BackdropVariantsZh" />

## 自定义样式

### Tailwind CSS

<Demo name="drawer/CustomStylesZh" />

### 全局 CSS

可使用 `@layer components` 指令自定义 Drawer 组件类。

[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .drawer__backdrop {
    @apply bg-gradient-to-br from-black/50 to-black/70;
  }

  .drawer__dialog {
    @apply rounded-2xl border border-white/10 shadow-2xl;
  }

  .drawer__header {
    @apply text-center;
  }

  .drawer__close-trigger {
    @apply rounded-full bg-white/10 hover:bg-white/20;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

Drawer 组件使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/drawer.css)）：

#### 基础类 [!toc]

- `.drawer__trigger` - 打开抽屉的触发元素
- `.drawer__backdrop` - 抽屉背后的遮罩层
- `.drawer__content` - 抽屉面板的定位包裹层
- `.drawer__dialog` - 抽屉面板本身
- `.drawer__header` - 标题区域
- `.drawer__heading` - 主标题文本
- `.drawer__body` - 主可滚动内容区域
- `.drawer__footer` - 操作按钮区域
- `.drawer__handle` - 视觉拖拽手柄指示器
- `.drawer__close-trigger` - 关闭按钮元素

#### 遮罩变体 [!toc]

- `.drawer__backdrop--opaque` - 不透明彩色遮罩（默认）
- `.drawer__backdrop--blur` - 模糊遮罩，玻璃效果
- `.drawer__backdrop--transparent` - 透明遮罩（无覆盖层）

#### 位置变体 [!toc]

- `.drawer__content--bottom` - 从底部边缘滑入（默认）
- `.drawer__content--top` - 从顶部边缘滑入
- `.drawer__content--left` - 从左侧边缘滑入
- `.drawer__content--right` - 从右侧边缘滑入

#### 对话框变体 [!toc]

- `.drawer__dialog--top` - 从顶部边缘滑入
- `.drawer__dialog--bottom` - 从底部边缘滑入
- `.drawer__dialog--left` - 从左侧边缘滑入
- `.drawer__dialog--right` - 从右侧边缘滑入

### 交互状态

组件支持以下交互状态：

- **Focus**：`:focus-visible` 或 `[data-focus-visible="true"]` - 应用于触发器与关闭按钮
- **Hover**：`:hover` 或 `[data-hovered="true"]` - 悬停时应用于关闭按钮
- **Active**：`:active` 或 `[data-pressed="true"]` - 按下时应用于触发器与关闭按钮
- **Entering**：`[data-entering]` - 抽屉打开动画期间
- **Exiting**：`[data-exiting]` - 抽屉关闭动画期间
- **Placement**：`[data-placement="*"]` - 根据抽屉位置（top、bottom、left、right）应用

## API 参考

### Drawer

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 触发器与遮罩 |
| `state` | `UseOverlayStateReturn` | - | 共享浮层状态 |
| `isOpen` / `defaultOpen` | `boolean` | - / `false` | 打开状态（`v-model:is-open`） |

### Drawer.Backdrop

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `variant` | `"opaque" \| "blur" \| "transparent"` | `"opaque"` | 遮罩样式 |
| `isDismissable` | `boolean` | `true` | 点击遮罩是否关闭 |
| `isKeyboardDismissDisabled` | `boolean` | `false` | 是否禁用 Escape 关闭 |
| `isOpen` | `boolean` | - | 受控打开状态；Backdrop 可单独使用 |
| `@open-change` | `(isOpen: boolean) => void` | - | 打开状态变化处理函数 |
| `class` | `string` | - | Backdrop CSS 类 |
| `portalContainer` | `HTMLElement` | - | 自定义传送门容器 |

同时发出 `update:isOpen` 与 `openChange`。

### Drawer.Content

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `placement` | `"top" \| "bottom" \| "left" \| "right"` | `"bottom"` | 抽屉滑入的边缘 |
| `class` | `string` | - | Content CSS 类 |

### Drawer.Trigger

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 自定义触发器内容 |
| `class` | `string` | - | CSS 类 |

### Drawer.Dialog

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | Dialog 内容 |
| `class` | `string` | - | CSS 类 |
| `role` | `string` | `"dialog"` | ARIA role |
| `aria-label` | `string` | - | 无障碍标签 |
| `aria-labelledby` | `string` | - | 标签元素 ID |

默认插槽会收到 `{ close }`。

### Drawer.Header

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | Header 内容 |
| `class` | `string` | - | CSS 类 |

### Drawer.Heading

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 标题文本 |
| `class` | `string` | - | CSS 类 |

### Drawer.Body

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | Body 内容 |
| `class` | `string` | - | CSS 类 |

### Drawer.Footer

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | Footer 内容 |
| `class` | `string` | - | CSS 类 |

### Drawer.Handle

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `class` | `string` | - | CSS 类 |
| `children` | 插槽 | 默认横条 | 自定义握把。省略插槽时渲染默认横条 |

### Drawer.CloseTrigger

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 自定义关闭按钮 |
| `class` | `string` | - | CSS 类 |

### useOverlayState Hook

与 [Modal](/zh/vue/components/modal#useoverlaystate-hook) 相同。

## 无障碍

实现 [WAI-ARIA Dialog 模式](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)：

- **焦点陷阱**：打开时焦点锁定在抽屉内
- **键盘**：Escape 关闭（可关闭时），Tab 循环元素
- **屏幕阅读器**：对话框上的 ARIA 属性
- **滚动锁定**：打开时禁用 body 滚动
- **拖拽关闭**：在 handle、header 和 footer 区域支持指针拖拽手势

## 相关组件

<RelatedComponents component="drawer" />
