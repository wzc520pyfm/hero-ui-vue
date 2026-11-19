---
title: DisclosureGroup 折叠面板组
description: 统一管理多个 Disclosure 展开状态的容器
---

## 用法

<Demo name="disclosure-group/BasicZh" />

::: info
本页对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/disclosure-group) 的章节结构（Apache License 2.0，Copyright HeroUI / heroui-inc），并改写为 Vue 写法。
:::

## Vue API 对照

| 官方 React | Hero UI Vue |
| --- | --- |
| `expandedKeys` / `defaultExpandedKeys` / `onExpandedChange` | `v-model:expanded-keys` + `@expanded-change`（值为 `Set`，也接受 `Iterable`） |
| `allowsMultipleExpanded` | 同名，默认 `false`（互斥展开） |
| `useDisclosureGroupNavigation` | 同名 composable，返回 computed refs 以及 `onPrevious` / `onNext` |
| `onPress` | `@press` |
| `className` | `class` |

## 组件结构

```tsx
import { Disclosure, DisclosureGroup } from "@hero-ui-vue/vue";

export default () => (
  <DisclosureGroup>
    <Disclosure id="item1">
      <Disclosure.Heading>
        <Disclosure.Trigger>
          <Disclosure.Indicator />
        </Disclosure.Trigger>
      </Disclosure.Heading>
      <Disclosure.Content />
    </Disclosure>
  </DisclosureGroup>
)
```

## 示例

### 受控组件

可使用 `v-model:expanded-keys` 与 `useDisclosureGroupNavigation`，用外部导航控制当前展开项。

<Demo name="disclosure-group/ControlledZh" />

## 自定义样式

### Tailwind CSS

<Demo name="disclosure-group/CustomStylesZh" />

### 全局 CSS

可使用 `@layer components` 指令自定义 DisclosureGroup 组件类。
[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .disclosure-group {
    @apply w-full;

    /* Performance optimization */
    contain: layout style;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

DisclosureGroup 组件使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/disclosure-group.css)）：

#### 基础类 [!toc]

- `.disclosure-group` - 基础容器样式，含布局 containment

### 交互状态

组件同时支持 CSS 伪类与 data 属性：

- **Disabled**：整个分组上 `:disabled` 或 `[aria-disabled="true"]`
- **Expanded Management**：自动管理子 Disclosure 项上的 `[data-expanded]` 状态

## API 参考

### DisclosureGroup

| Prop | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `expandedKeys` | `Set \| Iterable` | - | 当前展开项（受控，`v-model:expanded-keys`） |
| `defaultExpandedKeys` | `Iterable` | - | 初始展开项（非受控） |
| `allowsMultipleExpanded` | `boolean` | `false` | 是否允许多项同时展开 |
| `isDisabled` | `boolean` | `false` | 是否禁用组内所有 Disclosure |
| `class` | `string` | - | 附加 CSS 类 |
| `default slot` | `VNode` | - | 要渲染的 Disclosure 项 |
| `as` | `string \| object` | `"div"` | 宿主元素 |
| `@expanded-change` | `(keys: Set) => void` | - | 展开项变化时的回调 |

官方 DisclosureGroup 没有 `render` 行。`as` 只替换宿主元素，不是官方 `render` 的对应。

事件：`update:expandedKeys`、`expanded-change`（`Set`）。

### Render Props

使用 render prop 模式时，提供以下值：

| Prop | 类型 | 描述 |
| --- | --- | --- |
| `expandedKeys` | `Set` | 当前展开项的 key |
| `isDisabled` | `boolean` | 分组是否禁用 |

### useDisclosureGroupNavigation

| 入参 | 类型 | 描述 |
| --- | --- | --- |
| `expandedKeys` | `MaybeRefOrGetter<Set>` | 当前展开的 keys |
| `itemIds` | `MaybeRefOrGetter<string[]>` | 按顺序的 item id |
| `onExpandedChange` | `(keys: Set) => void` | 导航改变集合时调用 |
| `allowsMultipleExpanded` | `MaybeRefOrGetter<boolean>` | 为 true 时，上一项/下一项会添加 key 而不是替换 |

| 返回 | 类型 | 描述 |
| --- | --- | --- |
| `currentIndex` | `ComputedRef<number>` | 当前项索引 |
| `isPrevDisabled` / `isNextDisabled` | `ComputedRef<boolean>` | 是否无法前进或后退 |
| `onPrevious` / `onNext` | `() => void` | 导航处理函数 |

## 相关组件

<RelatedComponents component="disclosure-group" />
