---
title: Disclosure 折叠面板
description: 可折叠区块，包含标题、触发按钮与内容面板
---

## 用法

<Demo name="disclosure/BasicZh" />

::: info
本页对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/disclosure) 的章节结构（Apache License 2.0，Copyright HeroUI / heroui-inc），并改写为 Vue 写法。
:::

## Vue API 对照

| 官方 React | Hero UI Vue |
| --- | --- |
| `isExpanded` / `onExpandedChange` | `v-model:is-expanded` + `@expanded-change` |
| `defaultExpanded`（RAC） | 同名，非受控初值 |
| `onPress` | `@press` |
| `Disclosure.Heading` 内的 `Button slot="trigger"` | 同名；已在 `Button` 上声明 `slot` prop。也可以把 Button 放到标题的 `#trigger` 插槽 |
| `children` render prop | 默认作用域插槽（`#default="{ isExpanded, isDisabled }"`） |
| `render` | `as` 与额外 DOM 属性（官方 render 回调未移植） |
| `className` | `class` |

官方示例中的 `@gravity-ui/icons` / `@iconify/react` 已改为文档演示图标。结构示例与可复制代码只使用 `@hero-ui-vue/vue` 已导出的符号。

## 组件结构

```tsx
import { Disclosure } from "@hero-ui-vue/vue";

export default () => (
  <Disclosure>
    <Disclosure.Heading>
      <Disclosure.Trigger>
        <Disclosure.Indicator />
      </Disclosure.Trigger>
    </Disclosure.Heading>
    <Disclosure.Content>
      <Disclosure.Body />
    </Disclosure.Content>
  </Disclosure>
)
```

## 示例

### 渲染函数

官方 `render` 回调未移植。可通过额外属性或 `as` 更换宿主元素。

<Demo name="disclosure/RenderFunctionZh" />

## 自定义样式

### Tailwind CSS

<Demo name="disclosure/CustomStylesZh" />

### 全局 CSS

可使用 `@layer components` 指令自定义 Disclosure 组件类。
[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .disclosure {
    @apply relative;
  }

  .disclosure__trigger {
    @apply cursor-pointer;
  }

  .disclosure__indicator {
    @apply transition-transform duration-300;
  }

  .disclosure__content {
    @apply overflow-hidden transition-all;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

Disclosure 组件使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/disclosure.css)）：

#### 基础类

- `.disclosure` - 基础容器样式
- `.disclosure__heading` - 标题包裹层
- `.disclosure__trigger` - 触发按钮样式
- `.disclosure__indicator` - 箭头指示器样式
- `.disclosure__content` - 带动画的内容容器
- `.disclosure__body` - 内容区内边距包裹层

### 交互状态

组件同时支持 CSS 伪类与 data 属性：

- **Expanded**：指示器上 `[data-expanded="true"]` 用于旋转，内容上同样设置该属性
- **Focus**：触发器上 `:focus-visible` 或 `[data-focus-visible="true"]`
- **Disabled**：触发器上 `:disabled` 或 `[aria-disabled="true"]`
- **Hidden**：内容上 `[aria-hidden="false"]` 控制可见性

## API 参考

### Disclosure

| Prop | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `isExpanded` | `boolean` | `false` | 控制展开状态（`v-model:is-expanded`） |
| `defaultExpanded` | `boolean` | `false` | 非受控初始展开状态 |
| `isDisabled` | `boolean` | `false` | 是否禁用 |
| `id` | `string \| number` | - | 在 `DisclosureGroup` 中作为 item key |
| `class` | `string` | - | 附加 CSS 类 |
| `as` | `string \| object` | `"div"` | 宿主元素 |
| 默认插槽 | `VNode` | - | 要渲染的内容 |

事件：`update:isExpanded`、`expanded-change`。

### Disclosure.Heading

| Prop | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `as` | `string \| object` | `"h3"` | 宿主元素 |
| `class` | `string` | - | 附加 CSS 类 |

### Disclosure.Trigger

| Prop | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `isDisabled` | `boolean` | - | 是否禁用触发器 |
| `class` | `string` | - | 附加 CSS 类 |
| `@press` | `(e: PressEvent) => void` | - | 额外的按压处理 |
| 默认插槽 | `VNode` | - | 触发器内容 |

### Disclosure.Content

| Prop | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `class` | `string` | - | 附加 CSS 类 |
| `as` | `string \| object` | `"div"` | 宿主元素 |
| 默认插槽 | `VNode` | - | 显示/隐藏的内容 |

### Disclosure.Body

| Prop | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `class` | `string` | - | 附加 CSS 类 |
| `as` | `string \| object` | `"div"` | 宿主元素 |

### Disclosure.Indicator

| Prop | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `class` | `string` | - | 附加 CSS 类 |
| 默认插槽 | `VNode` | chevron | 自定义指示器图标。会带上 `data-expanded` 与官方旋转样式 |

### 插槽参数

| Prop | 类型 | 描述 |
| --- | --- | --- |
| `isExpanded` | `boolean` | 当前展开状态 |
| `isDisabled` | `boolean` | 是否禁用 |

## 相关组件

<RelatedComponents component="disclosure" />
