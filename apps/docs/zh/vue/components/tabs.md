---
title: Tabs 标签页
description: 将内容组织为多个区块，并允许用户在其间切换
---

## 用法

<Demo name="tabs/BasicZh" />

::: info
本页对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/tabs) 的章节结构（Apache License 2.0，Copyright HeroUI / heroui-inc），并改写为 Vue 写法。
:::

## Vue API 对照

| 官方 React | Hero UI Vue |
| --- | --- |
| `selectedKey` / `defaultSelectedKey` / `onSelectionChange` | `v-model:selected-key` + `@selection-change` |
| `variant` / `orientation` / `align` | 同名 |
| `onPress` | `@press` |
| `render` | `Tabs`（默认 `"div"`）、`Tabs.Tab`（默认 `"button"`，设置 `href` 时为 `"a"`）和 `Tabs.Panel`（默认 `"div"`）上的 `as`。`Tabs.List` 不声明 `as`。Next.js `Link` 的 render 示例已推迟，本移植不依赖 Next.js |
| `className` | `class` |

## 组件结构

```tsx
import { Tabs } from "@hero-ui-vue/vue";

export default () => (
  <Tabs>
    <Tabs.ListContainer>
      <Tabs.List aria-label="Options">
        <Tabs.Tab>
          <Tabs.Separator />
          <Tabs.Indicator />
        </Tabs.Tab>
      </Tabs.List>
    </Tabs.ListContainer>
    <Tabs.Panel />
  </Tabs>
)
```

`Tabs.Separator` 是可选的。除第一项外，可在每个 `Tabs.Tab` 内加入分隔线。

## 示例

### 垂直布局

<Demo name="tabs/VerticalZh" />

### 溢出

当标签列表超出可用空间时，`Tabs.ListContainer` 会自动渲染滚动箭头与渐隐边缘，水平和垂直方向都适用。

<Demo name="tabs/OverflowZh" />

### 禁用 Tab

<Demo name="tabs/DisabledZh" />

### 带分隔线

在每个 `<Tabs.Tab>`（第一项除外）内添加 `<Tabs.Separator />` 以显示分隔线。

<Demo name="tabs/WithSeparatorZh" />

### 次要类型

<Demo name="tabs/SecondaryZh" />

### 次要类型（垂直）

<Demo name="tabs/SecondaryVerticalZh" />

### 对齐方式

标签内容默认居中。使用 `align` 可改为 `start` 或 `end`，这在垂直侧栏式导航中尤其有用。单个标签仍可通过 `Tabs.Tab` 的 `class` 覆盖。

<Demo name="tabs/VerticalAlignmentZh" />

### 渲染函数

官方示例通过 `render` 回调使用 Next.js `Link`。该集成已推迟。Vue 演示保留同样的组合结构，改用 `Tabs.Tab` 的 `href`。根节点可直接设置额外 DOM 属性（例如 `data-custom`）。

<Demo name="tabs/RenderFunctionZh" />

## 自定义样式

### Tailwind CSS

<Demo name="tabs/CustomStylesZh" />

### 全局 CSS

若要自定义组件类，可使用 `@layer components` 指令。[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .tabs__list {
    @apply rounded-xl border border-border bg-surface p-1;
  }

  .tabs__tab {
    @apply rounded-lg font-medium;
  }

  .tabs__indicator {
    @apply rounded-lg bg-foreground shadow-sm;
  }

  .tabs--secondary > .tabs__list-container > .tabs__list {
    @apply border-b border-border bg-transparent p-0;
  }

  .tabs--secondary > .tabs__list-container .tabs__indicator {
    @apply rounded-none bg-accent;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

Tabs 组件使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/tabs.css)）：

#### 基础类 [!toc]

- `.tabs` - Tabs 根容器
- `.tabs__list-container` - 标签列表容器外层包裹
- `.tabs__list-container__scroller` - 标签列表的可滚动容器（处理溢出与渐隐边缘）
- `.tabs__list-container__scroll-prev` - 向前（左 / 上）滚动的箭头按钮
- `.tabs__list-container__scroll-next` - 向后（右 / 下）滚动的箭头按钮
- `.tabs__list` - 标签列表容器
- `.tabs__tab` - 单个标签按钮
- `.tabs__separator` - 标签之间的分隔线
- `.tabs__panel` - 标签面板内容
- `.tabs__indicator` - 标签指示器

#### 方向属性 [!toc]

- `.tabs[data-orientation="horizontal"]` - 水平标签布局（默认）
- `.tabs[data-orientation="vertical"]` - 垂直标签布局

#### 变体类 [!toc]

- `.tabs--secondary` - 次要类型变体，使用下划线指示器

#### 对齐类 [!toc]

- `.tabs--align-start` - 标签内容对齐到起始侧
- `.tabs--align-end` - 标签内容对齐到结束侧

### 交互状态

组件同时支持 CSS 伪类与 data 属性：

- **Selected**：`[aria-selected="true"]` 或 `[data-selected="true"]`
- **Hover**：`:hover` 或 `[data-hovered="true"]`
- **Focus**：`:focus-visible` 或 `[data-focus-visible="true"]`
- **Disabled**：`[aria-disabled="true"]`

## API 参考

### Tabs

| Prop | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `variant` | `"primary" \| "secondary"` | `"primary"` | 视觉样式变体。Primary 使用填充指示器，Secondary 使用下划线指示器 |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | 标签布局方向 |
| `align` | `"start" \| "center" \| "end"` | `"center"` | 每个标签内部内容的对齐方式 |
| `selectedKey` | `string \| number` | - | 受控选中标签的 key（`v-model:selected-key`） |
| `defaultSelectedKey` | `string \| number` | 第一个未禁用的标签 | 默认选中标签的 key |
| `class` | `string` | - | 附加 CSS 类 |
| `as` | `string \| object` | `"div"` | 宿主元素。官方 `render` 的 Vue 对应 |

事件：`update:selectedKey`、`selection-change`。

### Tabs.List

| Prop | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `aria-label` | `string` | - | 标签列表的无障碍标签 |
| `class` | `string` | - | 附加 CSS 类 |

### Tabs.Tab

| Prop | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `id` | `string \| number` | 必填 | 标签唯一标识，必须与对应面板的 `id` 一致 |
| `isDisabled` | `boolean` | `false` | 是否禁用该标签 |
| `href` | `string` | - | 设置后，标签渲染为锚点 |
| `class` | `string` | - | 附加 CSS 类 |
| `as` | `string \| object` | `"button"` | 宿主元素。设置 `href` 时默认为 `"a"`。官方 `render` 的 Vue 对应 |

### Tabs.Separator

| Prop | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `class` | `string` | - | 附加 CSS 类 |

### Tabs.Panel

| Prop | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `id` | `string \| number` | - | 与对应 Tab id 匹配的面板标识 |
| `class` | `string` | - | 附加 CSS 类 |
| `default slot` | `VNode` | - | 面板内容 |
| `as` | `string \| object` | `"div"` | 宿主元素。官方 `render` 的 Vue 对应 |

### Tabs.Indicator / Tabs.ListContainer

`Indicator` 接受 `class`。`ListContainer` 启用溢出滚动（ScrollShadow + 箭头）；省略时 `Tabs.List` 只是普通标签列表。官方 `Tabs.List` 的 `render` 仍不写入：`Tabs.List` 不声明 `as`。

键盘：水平方向用左右箭头，垂直方向用上下箭头，另支持 Home / End；会跳过禁用的标签。

## 相关组件

<RelatedComponents component="tabs" />
