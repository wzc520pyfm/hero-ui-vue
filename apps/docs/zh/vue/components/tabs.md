---
title: Tabs 标签页
description: 将内容组织为多个区块，并允许用户在其间切换
---

## 用法

```tsx
import { Tabs } from "@hero-ui-vue/vue";
```

<Demo name="tabs/Basic" />

::: info
本页对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/tabs) 的章节结构（Apache License 2.0，Copyright HeroUI / heroui-inc），并改写为 Vue 写法。
:::

## Vue API 对照

| 官方 React | Hero UI Vue |
| --- | --- |
| `selectedKey` / `defaultSelectedKey` / `onSelectionChange` | `v-model:selected-key` + `@selection-change` |
| `variant` / `orientation` / `align` | 同名 |
| `onPress` | `@press` |
| `render` + Next.js `Link` | `Tabs.Tab` 上的 `href`（以及可选的 `as`）。Next.js `Link` 的 render 示例已推迟，本移植不依赖 Next.js |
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

### 垂直

<Demo name="tabs/Vertical" />

### 溢出

当标签列表超出可用空间时，`Tabs.ListContainer` 会自动渲染滚动箭头与渐隐边缘，水平和垂直方向都适用。

<Demo name="tabs/Overflow" />

### 禁用标签

<Demo name="tabs/Disabled" />

### 带分隔线

在每个 `<Tabs.Tab>`（第一项除外）内添加 `<Tabs.Separator />` 以显示分隔线。

<Demo name="tabs/WithSeparator" />

### Secondary 变体

<Demo name="tabs/Secondary" />

### Secondary 垂直变体

<Demo name="tabs/SecondaryVertical" />

### 对齐

标签内容默认居中。使用 `align` 可改为 `start` 或 `end`，这在垂直侧栏式导航中尤其有用。单个标签仍可通过 `Tabs.Tab` 的 `class` 覆盖。

<Demo name="tabs/VerticalAlignment" />

### 渲染函数

官方示例通过 `render` 回调使用 Next.js `Link`。该集成已推迟。Vue 演示保留同样的组合结构，改用 `Tabs.Tab` 的 `href`。根节点可直接设置额外 DOM 属性（例如 `data-custom`）。

<Demo name="tabs/RenderFunction" />

## 自定义样式

### Tailwind CSS

<Demo name="tabs/CustomStyles" />

### 全局 CSS

可使用 `@layer components` 指令自定义 Tabs 组件类。
[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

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
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

Tabs 组件使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/tabs.css)）：

#### 基础类

- `.tabs` - 基础标签容器
- `.tabs__list-container` - 列表容器包裹层
- `.tabs__list-container__scroller` - 可滚动包裹层
- `.tabs__list-container__scroll-prev` / `.tabs__list-container__scroll-next` - 溢出箭头
- `.tabs__list` - 标签列表
- `.tabs__tab` - 单个标签按钮
- `.tabs__separator` - 标签分隔线
- `.tabs__panel` - 面板内容
- `.tabs__indicator` - 选中指示器

#### 方向 / 变体 / 对齐

- `.tabs[data-orientation="horizontal"]` / `.tabs[data-orientation="vertical"]`
- `.tabs--secondary` - 下划线指示器
- `.tabs--align-start` / `.tabs--align-end`

### 交互状态

- Selected：`[aria-selected="true"]` 或 `[data-selected="true"]`
- Hover：`:hover` 或 `[data-hovered="true"]`
- Focus：`:focus-visible` 或 `[data-focus-visible="true"]`
- Disabled：`[aria-disabled="true"]`

## API 参考

### Tabs

| Prop | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `variant` | `"primary" \| "secondary"` | `"primary"` | 视觉变体 |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | 布局方向 |
| `align` | `"start" \| "center" \| "end"` | `"center"` | 标签内容对齐 |
| `selectedKey` | `string \| number` | - | 受控选中 key（`v-model:selected-key`） |
| `defaultSelectedKey` | `string \| number` | 第一个未禁用的标签 | 默认选中 key |
| `class` | `string` | - | 附加 CSS 类 |

事件：`update:selectedKey`、`selection-change`。

### Tabs.List / Tab / Panel / ListContainer

`List` 应提供 `aria-label`。`Tab` 的 `id` 必须与对应 `Panel` 的 `id` 一致，并可设置 `href` 渲染为锚点。`ListContainer` 启用溢出滚动（ScrollShadow + 箭头）；省略时 `Tabs.List` 只是普通标签列表。

键盘：水平方向用左右箭头，垂直方向用上下箭头，另支持 Home / End；会跳过禁用的标签。

## 相关组件

- [Breadcrumbs](/zh/vue/components/breadcrumbs)
- [ScrollShadow](/zh/vue/components/scroll-shadow)
- [Link](/zh/vue/components/link)
