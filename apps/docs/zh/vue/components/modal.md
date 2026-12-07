---
title: Modal 模态框
description: 用于聚焦用户交互与重要内容的对话框遮罩层。
---

## 用法

<Demo name="modal/DefaultZh" />

::: info
本页对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/modal) 的章节结构（Apache License 2.0，Copyright HeroUI / heroui-inc），并改写为 Vue 写法。
:::

## Vue API 对照

| 官方 React | Hero UI Vue |
| --- | --- |
| `isOpen` / `onOpenChange` | Root 或 Backdrop 上的 `v-model:is-open` + `@open-change`（同时触发 `openChange`） |
| `useOverlayState` | 已从 `@hero-ui-vue/vue` 导出 |
| `state` | 同名（`UseOverlayStateReturn`） |
| `onPress` | `@press` |
| `Button slot="close"` | 同名；位于 Root 下、内容区外的 Button 是隐式打开触发器 |
| Dialog `children({ close })` | Dialog 作用域插槽 `{ close }` |
| `UNSTABLE_portalContainer` | `portalContainer` |
| `className` | `class` |
| `render` | `as` 与额外 DOM 属性（官方 render 回调未移植） |

官方 React 示例中的 Gravity UI 图标已改为文档演示图标。结构示例与可复制代码只使用 `@hero-ui-vue/vue` 已导出的符号。

## 组件结构

```tsx
import { Button, Modal } from "@hero-ui-vue/vue";

export default () => (
  <Modal>
    <Button>Open Modal</Button>
    <Modal.Backdrop>
      <Modal.Container>
        <Modal.Dialog>
          <Modal.CloseTrigger />
          <Modal.Header>
            <Modal.Icon />
            <Modal.Heading />
          </Modal.Header>
          <Modal.Body />
          <Modal.Footer />
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  </Modal>
)
```

`Modal` 根节点渲染为片段（不产生包裹 DOM），与官方非 DOM 的 trigger root 一致。Backdrop 也可以单独使用并绑定 `v-model:is-open`。

## 示例

### 尺寸

<Demo name="modal/SizesZh" />

### 位置

<Demo name="modal/PlacementsZh" />

### 滚动行为

<Demo name="modal/ScrollComparisonZh" />

### 受控状态

<Demo name="modal/ControlledZh" />

### 搭配表单

<Demo name="modal/WithFormZh" />

### 自定义触发器

<Demo name="modal/CustomTriggerZh" />

### 遮罩变体

<Demo name="modal/BackdropVariantsZh" />

### 自定义遮罩

<Demo name="modal/CustomBackdropZh" />

### 关闭行为

<Demo name="modal/DismissBehaviorZh" />

### 关闭方式

<Demo name="modal/CloseMethodsZh" />

### 自定义动画

<Demo name="modal/CustomAnimationsZh" />

### 自定义 Portal

<Demo name="modal/CustomPortalZh" />

## 自定义样式

### Tailwind CSS

<Demo name="modal/CustomStylesZh" />

### 全局 CSS

若要自定义组件类，可使用 `@layer components` 指令。[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .modal__backdrop {
    @apply bg-gradient-to-br from-black/50 to-black/70;
  }

  .modal__dialog {
    @apply rounded-2xl border border-white/10 shadow-2xl;
  }

  .modal__header {
    @apply text-center;
  }

  .modal__close-trigger {
    @apply rounded-full bg-white/10 hover:bg-white/20;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

Modal 使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/modal.css)）：

#### 基础类 [!toc]

- `.modal__trigger` — 打开 Modal 的触发元素
- `.modal__backdrop` — Modal 背后的遮罩层
- `.modal__container` — 支持 placement 的定位包裹层
- `.modal__dialog` — Modal 内容容器
- `.modal__header` — 标题与图标区域
- `.modal__body` — 主内容区域
- `.modal__footer` — 操作区域
- `.modal__close-trigger` — 关闭按钮元素

#### 遮罩变体 [!toc]

- `.modal__backdrop--opaque` — 不透明有色遮罩（默认）
- `.modal__backdrop--blur` — 带玻璃效果的模糊遮罩
- `.modal__backdrop--transparent` — 透明遮罩（无叠加层）

#### 滚动变体 [!toc]

- `.modal__container--scroll-outside` — 允许整个 Modal 滚动
- `.modal__dialog--scroll-inside` — 限制 Modal 高度，由 body 区域滚动
- `.modal__body--scroll-inside` — 仅 body 区域可滚动
- `.modal__body--scroll-outside` — 允许整页滚动

### 交互状态

组件支持以下交互状态：

- **焦点**：`:focus-visible` 或 `[data-focus-visible="true"]` — 应用于触发器、对话框与关闭按钮
- **悬停**：`:hover` 或 `[data-hovered="true"]` — 应用于关闭按钮悬停
- **按下**：`:active` 或 `[data-pressed="true"]` — 应用于关闭按钮按下
- **进入**：`[data-entering]` — Modal 打开动画期间
- **离开**：`[data-exiting]` — Modal 关闭动画期间
- **位置**：`[data-placement="*"]` — 基于 Modal 位置（auto、top、center、bottom）

## API 参考

### Modal

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 触发器与容器 |
| `state` | `UseOverlayStateReturn` | - | 来自 `useOverlayState()` 的共享状态 |
| `isOpen` | `boolean` | - | 受控打开状态（`v-model:is-open`） |
| `defaultOpen` | `boolean` | `false` | 初始打开状态 |

事件：`update:isOpen`、`open-change`、`openChange`。

### Modal.Trigger

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 自定义触发器内容 |
| `class` | `string` | - | CSS 类名 |

### Modal.Backdrop

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `variant` | `"opaque" \| "blur" \| "transparent"` | `"opaque"` | 遮罩样式 |
| `isDismissable` | `boolean` | `true` | 点击遮罩是否关闭 |
| `isKeyboardDismissDisabled` | `boolean` | `false` | 是否禁用 Escape 关闭 |
| `isOpen` | `boolean` | - | 受控打开状态（`v-model:is-open`）；Backdrop 可单独使用 |
| `@open-change` | `(isOpen: boolean) => void` | - | 打开状态变化处理函数 |
| `portalContainer` | `HTMLElement` | - | 自定义传送门容器（官方 `UNSTABLE_portalContainer`） |
| `class` | `string` | - | 遮罩 CSS 类 |

同时发出 `update:isOpen` 与 `openChange`。

### Modal.Container

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `placement` | `"auto" \| "center" \| "top" \| "bottom"` | `"auto"` | 对话框位置 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "cover" \| "full"` | `"md"` | 尺寸 |
| `scroll` | `"inside" \| "outside"` | `"inside"` | 滚动行为 |
| `class` | `string` | - | 容器 CSS 类名 |

### Modal.Dialog

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| 默认插槽 | `() => VNode` 或作用域 `{ close }` | - | 内容，或带 `close()` 的作用域插槽 |
| `class` | `string` | - | CSS 类名 |
| `role` | `string` | `"dialog"` | ARIA 角色 |
| `aria-label` | `string` | - | 无障碍标签 |
| `aria-labelledby` | `string` | - | 标签元素的 id |
| `aria-describedby` | `string` | - | 描述元素的 id |

存在 Heading 时会自动关联 `aria-labelledby`。

### Modal.Header

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 头部内容 |
| `class` | `string` | - | CSS 类 |

### Modal.Body

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 正文内容 |
| `class` | `string` | - | CSS 类 |

### Modal.Footer

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 底部内容 |
| `class` | `string` | - | CSS 类 |

### Modal.CloseTrigger

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 自定义关闭按钮 |
| `class` | `string` | - | CSS 类 |

### Modal.Heading

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 标题内容 |
| `class` | `string` | - | CSS 类 |

### Modal.Icon

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 自定义图标 |
| `class` | `string` | - | CSS 类 |

### useOverlayState Hook

```tsx
import { useOverlayState } from "@hero-ui-vue/vue";

const state = useOverlayState({
  defaultOpen: false,
  onOpenChange: (isOpen) => console.log(isOpen),
});

state.isOpen;
state.open();
state.close();
state.toggle();
state.setOpen(true);
```

## 无障碍

实现 [WAI-ARIA Dialog 模式](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)：

- **焦点陷阱**：焦点锁定在模态框内
- **键盘**：在启用时 Escape 关闭，Tab 循环焦点
- **读屏**：正确的 ARIA 属性；`role="dialog"`
- **滚动锁定**：打开时禁用页面滚动

## 相关组件

<RelatedComponents component="modal" />
