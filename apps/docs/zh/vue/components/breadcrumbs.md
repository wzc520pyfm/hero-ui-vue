---
title: Breadcrumbs 面包屑
description: 显示当前页面在层级结构中位置的导航面包屑
---

## 用法

<Demo name="breadcrumbs/BasicZh" />

::: info
本页对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/breadcrumbs) 的章节结构（Apache License 2.0，Copyright HeroUI / heroui-inc），并改写为 Vue 写法。
:::

## Vue API 对照

| 官方 React | Hero UI Vue |
| --- | --- |
| `separator` | 同名 prop；Vue 模板也可以使用 `#separator` 插槽 |
| `isDisabled` | `is-disabled` / `isDisabled` |
| `render` | `as` 加上透传属性，例如 `data-custom`（列表默认 `"ol"`，项默认 `"li"`） |
| `className` | `class` |

最后一项 `Breadcrumbs.Item` 会成为当前页（`data-current="true"`、`aria-current="page"`）。与官方示例一样，当前页通常省略 `href`。

## 组件结构

```tsx
import { Breadcrumbs } from "@hero-ui-vue/vue";

export default () => (
  <Breadcrumbs>
    <Breadcrumbs.Item href="#">Home</Breadcrumbs.Item>
    <Breadcrumbs.Item href="#">Category</Breadcrumbs.Item>
    <Breadcrumbs.Item>Current Page</Breadcrumbs.Item>
  </Breadcrumbs>
)
```

## 示例

### 导航层级

<Demo name="breadcrumbs/Level2Zh" />

<Demo name="breadcrumbs/Level3Zh" />

### 禁用状态

<Demo name="breadcrumbs/DisabledZh" />

### 自定义分隔符

<Demo name="breadcrumbs/CustomSeparatorZh" />

### 渲染函数

React 的 `render={(props) => <ol {...props} data-custom="foo" />}` 对应 `as` 加上透传属性。列表默认 `"ol"`，每一项默认 `"li"`。

<Demo name="breadcrumbs/RenderFunctionZh" />

## 自定义样式

### Tailwind CSS

<Demo name="breadcrumbs/CustomStylesZh" />

### 全局 CSS

可使用 `@layer components` 指令自定义 Breadcrumbs 组件类。
[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .breadcrumbs {
    @apply gap-4 text-lg;
  }

  .breadcrumbs__link {
    @apply font-semibold;
  }

  .breadcrumbs__separator {
    @apply text-blue-500;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

Breadcrumbs 组件使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/breadcrumbs.css)）：

#### 基础类 [!toc]

- `.breadcrumbs` - 面包屑根容器
- `.breadcrumbs__item` - 单个面包屑项包装器
- `.breadcrumbs__link` - 面包屑链接元素
- `.breadcrumbs__separator` - 项之间的分隔符图标

#### 状态类 [!toc]

- `.breadcrumbs__link[data-current="true"]` - 当前页指示（非链接）

### 交互状态

组件同时支持 CSS 伪类与 data 属性：

- **Current**：链接上的 `[data-current="true"]`（表示当前页）
- **Hover**：链接元素支持标准 hover 状态
- **Disabled**：`isDisabled` 属性禁用所有链接

## API 参考

### Breadcrumbs

| Prop | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `separator` | `string \| VNode` | 向右箭头图标 | 面包屑项之间的自定义分隔符 |
| `isDisabled` | `boolean` | `false` | 是否禁用所有面包屑链接 |
| `class` | `string` | - | 附加 CSS 类 |
| `default slot` | `VNode` | - | 面包屑项 |
| `as` | `string \| object` | `"ol"` | 宿主元素。官方 `render` 的 Vue 对应 |

`#separator` 插槽是 Vue 下传入自定义分隔符的另一种方式。

### Breadcrumbs.Item

| Prop | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `href` | `string` | - | 链接 URL（当前页可省略） |
| `class` | `string` | - | 附加 CSS 类 |
| `default slot` | `VNode` | - | 项内容或 render 函数。作用域插槽收到 `{ isCurrent }` |
| `as` | `string \| object` | `"li"` | 宿主元素。官方 `render` 的 Vue 对应 |

内部复用已实现的 [Link](/zh/vue/components/link) 组件。本批未重新样式化 Link。

## 无障碍

- 通过 `aria-current="page"` 标识当前页
- 最后一项会自动成为当前页指示
- `isDisabled` 会转发给每一个链接

## 相关组件

<RelatedComponents component="breadcrumbs" />
