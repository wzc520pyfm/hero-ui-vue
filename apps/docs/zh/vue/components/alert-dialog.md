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

<Demo name="alert-dialog/CustomBackdropZh" />

### 关闭行为

<Demo name="alert-dialog/DismissBehaviorZh" />

### 关闭方式

<Demo name="alert-dialog/CloseMethodsZh" />

### 自定义动画

<Demo name="alert-dialog/CustomAnimationsZh" />

### 自定义 Portal

<Demo name="alert-dialog/CustomPortalZh" />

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

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

AlertDialog 组件使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/alert-dialog.css)）：

#### 基础类 [!toc]

- `.alert-dialog__trigger` - 打开警告对话框的触发元素
- `.alert-dialog__backdrop` - 对话框背后的遮罩层
- `.alert-dialog__container` - 支持 placement 的定位包裹层
- `.alert-dialog__dialog` - 对话框内容容器
- `.alert-dialog__header` - 图标与标题的头部区域
- `.alert-dialog__heading` - 标题文本样式
- `.alert-dialog__body` - 主内容区域
- `.alert-dialog__footer` - 操作按钮的底部区域
- `.alert-dialog__icon` - 带状态色的图标容器
- `.alert-dialog__close-trigger` - 关闭按钮元素

#### 遮罩变体 [!toc]

- `.alert-dialog__backdrop--opaque` - 不透明彩色遮罩（默认）
- `.alert-dialog__backdrop--blur` - 带玻璃效果的模糊遮罩
- `.alert-dialog__backdrop--transparent` - 透明遮罩（无覆盖层）

#### 状态变体（图标）[!toc]

- `.alert-dialog__icon--default` - 默认灰色状态
- `.alert-dialog__icon--accent` - 强调蓝色状态
- `.alert-dialog__icon--success` - 成功绿色状态
- `.alert-dialog__icon--warning` - 警告橙色状态
- `.alert-dialog__icon--danger` - 危险红色状态

### 交互状态

该组件支持以下交互状态：

- **Focus**：`:focus-visible` 或 `[data-focus-visible="true"]` — 应用于 trigger、dialog 和 close 按钮
- **Hover**：`:hover` 或 `[data-hovered="true"]` — 应用于 close 按钮悬停时
- **Active**：`:active` 或 `[data-pressed="true"]` — 应用于 close 按钮按下时
- **Entering**：`[data-entering]` — 对话框打开动画期间
- **Exiting**：`[data-exiting]` — 对话框关闭动画期间
- **Placement**：`[data-placement="*"]` — 根据对话框位置应用（auto、top、center、bottom）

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
| `isOpen` | `boolean` | - | 受控的打开状态；Backdrop 可单独使用 |
| `@open-change` | `(isOpen: boolean) => void` | - | 打开状态变化处理函数 |
| `class` | `string` | - | 遮罩 CSS 类 |
| `portalContainer` | `HTMLElement` | - | 自定义 portal 容器 |

同时发出 `update:isOpen` 与 `openChange`。

### AlertDialog.Container

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `placement` | `"auto" \| "center" \| "top" \| "bottom"` | `"auto"` | 对话框在屏幕上的位置 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "cover"` | `"md"` | Alert Dialog 尺寸变体 |
| `class` | `string` | - | 容器 CSS 类 |

### AlertDialog.Dialog

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| 默认插槽 | `() => VNode` 或作用域 `{ close }` | - | 内容，或带 `close()` 的作用域插槽 |
| `class` | `string` | - | CSS 类 |
| `role` | `string` | `"alertdialog"` | ARIA role |
| `aria-label` | `string` | - | 无障碍标签 |
| `aria-labelledby` | `string` | - | 标签元素的 ID |
| `aria-describedby` | `string` | - | 描述元素的 ID |

### AlertDialog.Trigger

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 自定义触发器内容 |
| `class` | `string` | - | CSS 类 |

### AlertDialog.Header

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 头部内容（通常为 Icon 和 Heading） |
| `class` | `string` | - | CSS 类 |

### AlertDialog.Heading

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 标题文本 |
| `class` | `string` | - | CSS 类 |

### AlertDialog.Body

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 正文内容 |
| `class` | `string` | - | CSS 类 |

### AlertDialog.Footer

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 底部内容（通常为操作按钮） |
| `class` | `string` | - | CSS 类 |

### AlertDialog.Icon

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | 默认状态图标 | 自定义图标元素 |
| `status` | `"default" \| "accent" \| "success" \| "warning" \| "danger"` | `"danger"` | 状态颜色变体 |
| `class` | `string` | - | CSS 类 |

### AlertDialog.CloseTrigger

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 自定义关闭按钮 |
| `class` | `string` | - | CSS 类 |

### useOverlayState Hook

与 [Modal](/zh/vue/components/modal#useoverlaystate-hook) 相同。

## 无障碍

实现 [WAI-ARIA AlertDialog 模式](https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/)：

- **焦点陷阱**：焦点锁定在警告对话框内
- **键盘**：Escape 关闭（启用时），Tab 循环切换元素
- **屏幕阅读器**：使用 `role="alertdialog"` 的 ARIA 属性
- **滚动锁定**：打开时禁用 body 滚动
- **必需操作**：默认需要用户明确操作（不可通过遮罩或 Escape 关闭）

## 相关组件

<RelatedComponents component="alert-dialog" />
