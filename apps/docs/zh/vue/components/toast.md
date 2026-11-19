---
title: Toast 轻提示
description: 向用户展示临时通知与消息，支持自动消失与可定制的放置位置。
---

## 用法

<Demo name="toast/DefaultZh" />

::: info
本页对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/toast) 的章节结构（Apache License 2.0，Copyright HeroUI / heroui-inc），并改写为 Vue 写法。
:::

## Vue API 对照

| 官方 React | Hero UI Vue |
| --- | --- |
| `toast()` / `toast.success` / `toast.info` / `toast.warning` / `toast.danger` | 同名；`toast.info` 映射为 `accent` 变体 |
| `toast.promise` / `toast.update` / `toast.close` / `toast.clear` / `toast.pauseAll` / `toast.resumeAll` | 同名 |
| `ToastQueue` | 同名（不依赖 React Aria 运行时） |
| `Toast.Provider` 的 `queue` / `placement` / `gap` / `maxVisibleToasts` / `hotkey` / `isExpanded` | 同名 |
| Provider `children({ toast })` | 作用域插槽 `{ toast, isLoading }` |
| `actionProps.onPress` | 同名（或在自定义渲染中使用 `@press`） |
| `className` | `class` |

官方 Gravity UI 图标已改为文档演示图标。结构示例与可复制代码只使用 `@hero-ui-vue/vue` 已导出的符号。

## 组件结构

```tsx
import { Toast } from "@hero-ui-vue/vue";

export default () => (
  <Toast.Provider>
    <Toast>
      <Toast.Indicator />
      <Toast.Content>
        <Toast.Title />
        <Toast.Description />
      </Toast.Content>
      <Toast.ActionButton />
      <Toast.CloseButton />
    </Toast>
  </Toast.Provider>
)
```

默认的 `toast()` 助手会写入共享的 `toastQueue`。请在应用根节点挂载一个 `<Toast.Provider />`（本站在 VitePress 布局中已挂载）。需要独立堆叠的示例会把自定义 `ToastQueue` 传给 `queue`。

## 示例

### 变体

<Demo name="toast/VariantsZh" />

### 放置位置

<Demo name="toast/PlacementsZh" />

### 展开堆叠

<Demo name="toast/ExpandedZh" />

### 简单 Toast

<Demo name="toast/SimpleZh" />

### 自定义指示器

<Demo name="toast/CustomIndicatorZh" />

### 自定义 Toast 渲染

<Demo name="toast/CustomToastZh" />

### Promise 与加载中

<Demo name="toast/PromiseZh" />

### 回调

<Demo name="toast/CallbacksZh" />

### 自定义队列

<Demo name="toast/CustomQueueZh" />

### 配置

在应用根节点添加一次 Provider：

```tsx
import { Toast } from "@hero-ui-vue/vue";

export default {
  setup() {
    return () => (
      <>
        <Toast.Provider />
        {/* app */}
      </>
    );
  },
};
```

之后即可在任意位置调用 `toast()`。若需要隔离的堆叠（不同位置或上限），请创建 `ToastQueue` 并传给专用的 Provider。

## 自定义样式

### Tailwind CSS

<Demo name="toast/CustomStylesZh" />

### 全局 CSS

若要自定义组件类，可使用 `@layer components` 指令。[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .toast {
    @apply rounded-xl shadow-lg;
  }

  .toast__content {
    @apply gap-2;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

Toast 使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/toast.css)）：

#### 基础类 [!toc]

- `.toast` — Toast 根容器
- `.toast-region` — Toast 区域容器
- `.toast__content` — 包裹标题与说明的内容容器
- `.toast__indicator` — 图标/指示器容器
- `.toast__title` — Toast 标题文本
- `.toast__description` — Toast 说明文本
- `.toast__action` — 操作按钮容器
- `.toast__close-button` — 关闭按钮容器

#### 变体类 [!toc]

- `.toast--default` — 默认灰色变体
- `.toast--accent` — 强调蓝色变体
- `.toast--success` — 成功绿色变体
- `.toast--warning` — 警告黄/橙色变体
- `.toast--danger` — 危险红色变体

### 交互状态

组件支持多种状态：

- **最前**：`[data-frontmost]` — 应用于堆叠中最上层可见的 Toast
- **索引**：`[data-index]` — 基于 Toast 在堆叠中的位置
- **放置**：`[data-placement="*"]` — 基于 Toast 区域的放置位置
- **进入中**：`[data-entering]` — Toast 首次绘制时应用
- **退出中**：`[data-exiting]` — 关闭中的 Toast 播放退出过渡时应用
- **展开**：`[data-expanded]` — 堆叠展开时应用于每个 Toast
- **隐藏**：`[data-hidden]` — 应用于超出 `maxVisibleToasts` 的 Toast

## API 参考

### Toast.Provider

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `placement` | `"top start" \| "top" \| "top end" \| "bottom start" \| "bottom" \| "bottom end"` | `"bottom"` | Toast 区域的放置位置 |
| `gap` | `number` | `12` | Toast 之间的间距（像素） |
| `isExpanded` | `boolean` | `false` | 强制堆叠保持展开布局（不会暂停计时器） |
| `maxVisibleToasts` | `number` | `3` | 同时最多显示的 Toast 数量 |
| `hotkey` | `string[]` | `["altKey", "KeyT"]` | 将焦点移入 Toast 区域并展开堆叠的快捷键。修饰键使用 `KeyboardEvent` 布尔属性名（如 `"altKey"`），其他按键使用 `event.code`（如 `"KeyT"`）。未列出的修饰键必须处于松开状态，因此 `Alt`+`T` 不会在 `Ctrl`+`Alt`+`T` 时触发。传 `[]` 可禁用 |
| `scaleFactor` | `number` | `0.05` | 堆叠 Toast 的缩放系数（0–1） |
| `width` | `number \| string` | `460` | Toast 宽度（像素或 CSS 值） |
| `queue` | `ToastQueue` | 默认 `toastQueue` | 自定义 Toast 队列实例 |
| 默认插槽 | `{ toast, isLoading }` | 默认布局 | 自定义渲染函数或子节点 |
| `class` | `string` | - | 附加的 CSS 类 |

悬停或聚焦区域时会暂停自动关闭计时器。

### Toast

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `toast` | `QueuedToast` | 必填 | 来自队列的 Toast 数据（必填） |
| `variant` | `"default" \| "accent" \| "success" \| "warning" \| "danger"` | `"default"` | Toast 的视觉变体 |
| `placement` | `ToastPlacement` | - | 放置位置（继承自 Provider） |
| `scaleFactor` | `number` | - | 缩放系数（继承自 Provider） |
| `class` | `string` | - | 附加的 CSS 类 |
| `children` | 插槽 | - | Toast 内容（ToastContent、ToastIndicator 等） |

### Toast.Content

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 内容（通常为 ToastTitle 与 ToastDescription） |
| `class` | `string` | - | 附加的 CSS 类 |

### Toast.Indicator

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `variant` | `"default" \| "accent" \| "success" \| "warning" \| "danger"` | - | 默认图标的变体 |
| `children` | 插槽 | 变体图标 | 自定义指示图标（默认使用变体图标） |
| `class` | `string` | - | 附加的 CSS 类 |

### Toast.Title

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 标题文本 |
| `class` | `string` | - | 附加的 CSS 类 |

### Toast.Description

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 说明文本 |
| `class` | `string` | - | 附加的 CSS 类 |

### Toast.ActionButton

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | 插槽 | - | 操作按钮内容 |
| `class` | `string` | - | 附加的 CSS 类 |
| Button props | - | - | 接受 Button 的 props，包括 `onPress` |

### Toast.CloseButton

会转发 `class`、`variant` 与 `isDisabled`。按下时关闭 Toast。

`indicator: null` 会隐藏指示器；`isLoading` 显示 `Spinner`。

### ToastQueue

`ToastQueue` 将状态保存在组件树之外，因此可以在应用任意位置触发 Toast。

#### 构造选项

| 选项 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `exitDuration` | `number` | `300` | 关闭中的 Toast 为播放退出动画而保持挂载的时长（0 表示立即移除） |
| `maxVisibleToasts` | `number` | `3` | 同时最多显示的 Toast 数量（仅视觉） |
| `wrapUpdate` | `(fn: () => void) => void` | - | 包裹状态更新的函数（例如 `document.startViewTransition`）；默认直接应用更新并由 CSS transition 驱动动画 |

#### 方法

| 方法 | 参数 | 返回值 | 说明 |
| --- | --- | --- | --- |
| `add` | `(content, options?)` | `string` | 将 Toast 加入队列，返回 Toast key |
| `update` | `(key, content, options?)` | `boolean` | 原地更新 Toast，保持其在堆叠中的位置；`timeout` 重新开始倒计时（0 表示保持打开），省略则沿用当前倒计时。Toast 已不存在时返回 `false` |
| `close` | `(key)` | `void` | 按 key 关闭 Toast |
| `pauseAll` | `()` | `void` | 暂停所有 Toast 计时器 |
| `resumeAll` | `()` | `void` | 恢复所有 Toast 计时器 |
| `clear` | `()` | `void` | 关闭所有 Toast（每个 Toast 播放退出动画并触发各自的 `onClose`） |
| `subscribe` | `(fn)` | `() => void` | 订阅队列变化，返回取消订阅函数 |

### toast 函数

```tsx
import { toast } from "@hero-ui-vue/vue";

toast("Event has been created");
toast.success("File saved");
toast.info("New update available"); // accent
toast.warning("Please check your settings");
toast.danger("Something went wrong");

const eventId = toast("Event has been created", {
  description: "Your event has been scheduled for tomorrow",
  timeout: 5000,
  onClose: () => {},
  actionProps: { children: "View", onPress: () => toast.close(eventId) },
});

toast.update(eventId, "Updated title", { timeout: 4000 });
toast.promise(upload(), {
  loading: "Uploading...",
  success: (data) => `Uploaded ${data.name}`,
  error: (err) => err.message,
});
```

默认超时为 `4000` 毫秒。`timeout: 0` 会保持打开。`toast.promise` 会先添加常驻的 loading toast，settle 后原地 `update` 并开始默认倒计时。

#### toast 选项

| 选项 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title` | 内容 | - | Toast 标题（变体方法的第一个参数） |
| `description` | 内容 | - | 可选说明文本 |
| `variant` | `"default" \| "accent" \| "success" \| "warning" \| "danger"` | `"default"` | 视觉变体 |
| `indicator` | 内容 | - | 自定义指示图标（`null` 可隐藏） |
| `actionProps` | Button props | - | 操作按钮 props |
| `isLoading` | `boolean` | `false` | 使用加载指示替代指示器 |
| `timeout` | `number` | `4000` | 自动消失超时（毫秒）。默认 4000ms（4 秒）。设为 `0` 表示持久 Toast，不自动消失 |
| `onClose` | `() => void` | - | Toast 被关闭时触发（此时退出动画开始播放） |

#### toast.promise 选项

| 选项 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `loading` | 内容 | - | Promise pending 时显示的消息 |
| `success` | 内容或 `(data) => 内容` | - | 成功时显示的消息（可为函数） |
| `error` | 内容或 `(error) => 内容` | - | 失败时显示的消息（可为函数） |

## 无障碍

每条 toast 实现 [WAI-ARIA alertdialog 模式](https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/)，并放在带标签的地标区域内：

- **地标区域**：Toast 渲染在带标签的区域中；`Alt+T`（可通过 `hotkey` 配置）将焦点移入。可用 `aria-label` 覆盖标签。
- **键盘**：Tab 可到达可见 toast 的控件。
- **读屏**：每条 toast 使用 `role="alertdialog"`，并关联标题与描述。
- **计时器**：悬停或聚焦堆叠时暂停自动关闭。

## 相关组件

<RelatedComponents component="toast" />
