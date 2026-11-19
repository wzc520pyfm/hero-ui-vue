---
title: Accordion 手风琴
description: 在紧凑空间中组织信息的可折叠内容面板
---

## 用法

<Demo name="accordion/BasicZh" />

::: info
本页对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/accordion) 的章节结构（Apache License 2.0，Copyright HeroUI / heroui-inc），并改写为 Vue 写法。
:::

## Vue API 对照

| 官方 React | Hero UI Vue |
| --- | --- |
| `expandedKeys` / `defaultExpandedKeys` / `onExpandedChange` | `v-model:expanded-keys` + `@expanded-change`（`Set`，也接受 `Iterable`） |
| `Accordion.Item` 的 `isExpanded` / `onExpandedChange` | `v-model:is-expanded` + `@expanded-change` |
| `allowsMultipleExpanded` | 同名，默认 `false` |
| `hideSeparator` | `hide-separator` / `hideSeparator` |
| `onPress` | `@press` |
| `useDisclosureGroupNavigation` | 已从 `@hero-ui-vue/vue` 导出 |
| `render` | `as` 与额外 DOM 属性（`data-custom` 等会透传） |
| `className` | `class` |

官方 React 示例中的 Gravity UI 图标已改为文档演示图标。结构示例与可复制代码只使用 `@hero-ui-vue/vue` 已导出的符号。

## 组件结构

```tsx
import { Accordion } from "@hero-ui-vue/vue";

export default () => (
  <Accordion>
    <Accordion.Item>
      <Accordion.Heading>
        <Accordion.Trigger>
          <Accordion.Indicator />
        </Accordion.Trigger>
      </Accordion.Heading>
      <Accordion.Panel>
        <Accordion.Body />
      </Accordion.Panel>
    </Accordion.Item>
  </Accordion>
)
```

## 示例

### 表面样式

<Demo name="accordion/SurfaceZh" />

### 无分隔线

<Demo name="accordion/WithoutSeparatorZh" />

### 多项展开

<Demo name="accordion/MultipleZh" />

### 禁用状态

<Demo name="accordion/DisabledZh" />

### 受控组件

官方受控示例同样使用 `useDisclosureGroupNavigation` 做上一项 / 下一项控制。

<Demo name="accordion/ControlledZh" />

### 自定义指示器

<Demo name="accordion/CustomIndicatorZh" />

### 渲染函数

官方 `render` 对应 `as` 以及会透传的属性（例如 `data-custom`）。Gravity UI 图标是内联的 MIT 路径。

<Demo name="accordion/RenderFunctionZh" />

### 常见问题布局

<Demo name="accordion/FAQZh" />

## 自定义样式

### Tailwind CSS

<Demo name="accordion/CustomStylesZh" />

### 全局 CSS

若要自定义 Accordion 组件类，可使用 `@layer components` 指令。
[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .accordion {
    @apply rounded-xl bg-gray-50;
  }

  .accordion__trigger {
    @apply font-semibold text-lg;
  }

  .accordion--surface {
    @apply shadow-lg border-2;
  }
}
```

当前线上页面这段示例仍写着 `.accordion--outline`。公开变体是 `surface`，对应类名是 `.accordion--surface`。

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

Accordion 组件使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/accordion.css)）：

#### 基础类 [!toc]

- `.accordion` - Accordion 根容器
- `.accordion__body` - 正文容器
- `.accordion__heading` - 标题包裹层
- `.accordion__indicator` - 展开/收起指示图标
- `.accordion__item` - 单个 Accordion 项
- `.accordion__panel` - 可折叠面板容器
- `.accordion__trigger` - 可点击的触发按钮

#### 变体类 [!toc]

- `.accordion--surface` - Surface 变体（背景与圆角）

#### 状态类 [!toc]

- `.accordion__trigger[aria-expanded="true"]` - 展开状态
- `.accordion__panel[aria-hidden="false"]` - 面板可见状态
- `.accordion__item[data-hide-separator="true"]` - 隐藏分隔线

### 交互状态

该组件同时支持 CSS 伪类与 data 属性：

- **悬停**：触发器上 `:hover` 或 `[data-hovered="true"]`
- **聚焦**：触发器上 `:focus-visible` 或 `[data-focus-visible="true"]`
- **禁用**：触发器上 `:disabled` 或 `[aria-disabled="true"]`
- **展开**：触发器上 `[aria-expanded="true"]`

## API 参考

### Accordion

| Prop | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `allowsMultipleExpanded` | `boolean` | `false` | 是否允许同时展开多项 |
| `defaultExpandedKeys` | `Iterable` | - | 初始展开的 keys |
| `expandedKeys` | `Iterable` | - | 受控展开 keys（`v-model:expanded-keys`） |
| `isDisabled` | `boolean` | `false` | 是否禁用整个手风琴 |
| `variant` | `"default" \| "surface"` | `"default"` | 视觉变体 |
| `hideSeparator` | `boolean` | `false` | 是否隐藏 Accordion 项之间的分隔线 |
| `class` | `string` | - | 附加 CSS 类 |
| `default slot` | `VNode` | - | Accordion 项。作用域插槽收到 `{ expandedKeys, isDisabled }` |
| `as` | `string \| object` | `"div"` | 宿主元素。官方 `render` 的 Vue 对应 |
| `@expanded-change` | `(keys: Set) => void` | - | 展开 key 变化时调用的事件处理函数 |

事件：`update:expandedKeys`、`expanded-change`。

### Accordion.Item

| Prop | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `id` | `string \| number` | 自动生成 | 项的唯一标识 |
| `isDisabled` | `boolean` | `false` | 是否禁用该项 |
| `defaultExpanded` | `boolean` | `false` | 是否默认展开 |
| `isExpanded` | `boolean` | - | 受控展开状态（`v-model:is-expanded`） |
| `class` | `string` | - | 附加 CSS 类 |
| `default slot` | `VNode` | - | 项内容。作用域插槽收到 `{ isExpanded, isDisabled }` |
| `as` | `string \| object` | `"div"` | 宿主元素。官方 `render` 的 Vue 对应 |
| `@expanded-change` | `(isExpanded: boolean) => void` | - | 展开状态变化时调用的事件处理函数 |

### Accordion.Trigger

| Prop | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `class` | `string` | - | 额外的 CSS 类 |
| `isDisabled` | `boolean` | - | 是否禁用触发器 |
| `@press` | `(e: PressEvent) => void` | - | 额外的按下事件处理函数 |
| `default slot` | `VNode` | - | 触发器内容或渲染函数。作用域插槽收到 `{ isExpanded, isDisabled }` |
| `as` | `string \| object` | `"button"` | 宿主元素。官方 `render` 的 Vue 对应 |

### Accordion.Panel

| Prop | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `class` | `string` | - | 额外的 CSS 类 |
| `default slot` | `VNode` | - | 面板内容 |
| `as` | `string \| object` | `"div"` | 宿主元素。官方 `render` 的 Vue 对应 |

### Accordion.Indicator

| Prop | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `class` | `string` | - | 额外的 CSS 类 |
| `default slot` | `VNode` | chevron | 自定义指示图标。会带上 `data-expanded` 与官方旋转样式 |

### Accordion.Body

| Prop | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `class` | `string` | - | 额外的 CSS 类 |
| `default slot` | `VNode` | - | 正文内容 |
| `as` | `string \| object` | `"div"` | 宿主元素 |

### Accordion.Heading

| Prop | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `class` | `string` | - | 额外的 CSS 类 |
| `default slot` | `VNode` | - | 标题内容 |
| `as` | `string \| object` | `"h3"` | 宿主元素 |

## 相关组件

<RelatedComponents component="accordion" />
