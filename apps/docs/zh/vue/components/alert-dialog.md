---
title: AlertDialog 警告对话框
description: 用于关键确认操作的模态对话框，需要用户关注并明确操作
---

## 用法

<Demo name="alert-dialog/DefaultZh" />

::: info
本页对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/alert-dialog) 的章节结构（Apache License 2.0，Copyright HeroUI / heroui-inc），并改写为 Vue 写法。
:::

## Vue API 对照

| 官方 React | Hero UI Vue |
| --- | --- |
| `isOpen` / `onOpenChange` | Root 或 Backdrop 上的 `v-model:is-open` + `@open-change`（同时触发 `openChange`） |
| `useOverlayState` / `state` | 已导出 / 同名 |
| `onPress` | `@press` |
| `Button slot="close"` | 同名；Root 下、内容区外的 Button 是隐式打开触发器 |
| Dialog `children({ close })` | Dialog 作用域插槽 `{ close }` |
| `UNSTABLE_portalContainer` | `portalContainer` |
| `AlertDialog.Icon` 的 `status` | 同名，默认 `"danger"` |
| `className` | `class` |
| `render` | `as` 与额外 DOM 属性（官方 render 回调未移植） |

与 Modal 不同，AlertDialog 默认 `isDismissable=false`、`isKeyboardDismissDisabled=true`，且 `role="alertdialog"`。官方 Gravity UI 图标已改为文档演示图标。结构示例与可复制代码只使用 `@hero-ui-vue/vue` 已导出的符号。

## 组件结构

```tsx
import { AlertDialog, Button } from "@hero-ui-vue/vue";

export default () => (
  <AlertDialog>
    <Button>Open Alert Dialog</Button>
    <AlertDialog.Backdrop>
      <AlertDialog.Container>
        <AlertDialog.Dialog>
          <AlertDialog.CloseTrigger />
          <AlertDialog.Header>
            <AlertDialog.Icon />
            <AlertDialog.Heading />
          </AlertDialog.Header>
          <AlertDialog.Body />
          <AlertDialog.Footer />
        </AlertDialog.Dialog>
      </AlertDialog.Container>
    </AlertDialog.Backdrop>
  </AlertDialog>
)
```

## 示例

### 状态类型

<Demo name="alert-dialog/StatusesZh" />

### 弹出位置

<Demo name="alert-dialog/PlacementsZh" />

### 尺寸

<Demo name="alert-dialog/SizesZh" />

### 受控模式

<Demo name="alert-dialog/ControlledZh" />

### 自定义图标

<Demo name="alert-dialog/CustomIconZh" />

### 自定义触发器

<Demo name="alert-dialog/CustomTriggerZh" />

### 遮罩变体

<Demo name="alert-dialog/BackdropVariantsZh" />

### 自定义遮罩

<Demo name="alert-dialog/CustomBackdrop" />

### 关闭行为

<Demo name="alert-dialog/DismissBehaviorZh" />

### 关闭方式

<Demo name="alert-dialog/CloseMethodsZh" />

### 自定义动画

<Demo name="alert-dialog/CustomAnimations" />

### 自定义 Portal

<Demo name="alert-dialog/CustomPortal" />

## 自定义样式

### Tailwind CSS

<Demo name="alert-dialog/CustomStylesZh" />

### 全局 CSS

若要自定义 AlertDialog 组件类，可使用 `@layer components` 指令。

[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .alert-dialog__backdrop {
    @apply bg-gradient-to-br from-black/60 to-black/80;
  }

  .alert-dialog__dialog {
    @apply rounded-2xl border border-red-500/20 shadow-2xl;
  }

  .alert-dialog__header {
    @apply gap-4;
  }

  .alert-dialog__icon {
    @apply size-16;
  }

  .alert-dialog__close-trigger {
    @apply rounded-full bg-white/10 hover:bg-white/20;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法。

### CSS 类

AlertDialog 使用这些 CSS 类（[查看源样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/alert-dialog.css)）：

#### 基础类

- `.alert-dialog__trigger`、`.alert-dialog__backdrop`、`.alert-dialog__container`、`.alert-dialog__dialog`
- `.alert-dialog__header`、`.alert-dialog__heading`、`.alert-dialog__body`、`.alert-dialog__footer`
- `.alert-dialog__icon`、`.alert-dialog__close-trigger`

#### 遮罩变体

- `.alert-dialog__backdrop--opaque`（默认）、`.alert-dialog__backdrop--blur`、`.alert-dialog__backdrop--transparent`

#### 状态变体（图标）

- `.alert-dialog__icon--default`、`--accent`、`--success`、`--warning`、`--danger`

### 交互状态

聚焦、悬停、按下、`[data-entering]`、`[data-exiting]` 与 `[data-placement="*"]` 与官方一致。

## API 参考

### AlertDialog

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 触发器与容器 |
| `state` | `UseOverlayStateReturn` | - | 共享浮层状态 |
| `isOpen` / `defaultOpen` | `boolean` | - / `false` | 打开状态（`v-model:is-open`） |

### AlertDialog.Backdrop

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `variant` | `"opaque" \| "blur" \| "transparent"` | `"opaque"` | 遮罩样式 |
| `isDismissable` | `boolean` | `false` | 点击遮罩是否关闭 |
| `isKeyboardDismissDisabled` | `boolean` | `true` | 是否禁用 Escape 关闭 |
| `isOpen` | `boolean` | - | 受控打开状态；Backdrop 可单独使用 |
| `portalContainer` | `HTMLElement` | - | 自定义传送门容器 |

### AlertDialog.Container

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `placement` | `"auto" \| "center" \| "top" \| "bottom"` | `"auto"` | 对话框在屏幕上的位置 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "cover"` | `"md"` | 尺寸 |

### AlertDialog.Dialog

默认插槽或作用域插槽 `{ close }`。默认 `role` 为 `"alertdialog"`。

### AlertDialog.Icon

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `status` | `"default" \| "accent" \| "success" \| "warning" \| "danger"` | `"danger"` | 状态颜色与默认图标 |
| `children` | 插槽 | 默认状态图标 | 自定义图标 |

Header、Heading、Body、Footer、Trigger 与 CloseTrigger 接受 `class` 和默认插槽。

### useOverlayState Hook

与 [Modal](/zh/vue/components/modal#useoverlaystate-hook) 相同。

## 无障碍

实现 [WAI-ARIA AlertDialog 模式](https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/)：

- 打开时焦点陷阱与滚动锁定
- `role="alertdialog"`
- 默认需要明确操作（不支持点击遮罩或 Escape 关闭）

## 相关组件

<RelatedComponents component="alert-dialog" />
