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

<Demo name="drawer/NonDismissable" />

### 可滚动内容

<Demo name="drawer/ScrollableContent" />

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

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法。

### CSS 类

Drawer 使用这些 CSS 类（[查看源样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/drawer.css)）：

#### 基础类

- `.drawer__trigger`、`.drawer__backdrop`、`.drawer__content`、`.drawer__dialog`
- `.drawer__header`、`.drawer__heading`、`.drawer__body`、`.drawer__footer`
- `.drawer__handle`、`.drawer__close-trigger`

#### 遮罩变体

- `.drawer__backdrop--opaque`（默认）、`--blur`、`--transparent`

#### 位置变体

- `.drawer__content--bottom`（默认）、`--top`、`--left`、`--right`
- `.drawer__dialog--bottom`、`--top`、`--left`、`--right`

### 交互状态

聚焦、悬停、按下、`[data-entering]`、`[data-exiting]` 与 `[data-placement="*"]`。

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
| `portalContainer` | `HTMLElement` | - | 自定义传送门容器 |

### Drawer.Content

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `placement` | `"top" \| "bottom" \| "left" \| "right"` | `"bottom"` | 滑出的边缘 |

Trigger、Dialog（`role="dialog"`）、Header、Heading、Body、Footer、Handle 与 CloseTrigger 接受 `class` 和默认插槽。

### useOverlayState Hook

与 [Modal](/zh/vue/components/modal#useoverlaystate-hook) 相同。

## 无障碍

实现 [WAI-ARIA Dialog 模式](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)：

- 打开时焦点陷阱与滚动锁定
- 可关闭时 Escape 关闭，Tab 循环焦点
- 可在手柄、头部和底部拖动关闭

## 相关组件

<RelatedComponents component="drawer" />
