---
title: Link 链接
description: 用于导航的样式化锚点组件，内置图标支持。
---

## 用法

<Demo name="link/BasicZh" />


## 组件结构

导入 Link 组件后，可通过点语法访问所有子部分。

```vue
<template>
  <Link href="#">
    Call to action
    <Link.Icon />
  </Link>
</template>
```

## 示例

### 图标位置

<Demo name="link/IconPlacementZh" />


### 配合 Tailwind CSS 的文本装饰

Link 默认在悬浮时显示下划线。可使用 Tailwind CSS 的 text-decoration 工具类让下划线始终可见、完全移除，或自定义其颜色、样式、粗细与偏移。

<Demo name="link/UnderlineAndOffsetZh" />


**文本装饰线：**
- `underline` — 始终显示下划线
- `no-underline` — 移除下划线
- 默认 `Link` 样式 — 下划线在悬浮时显示

**文本装饰色：**
- `decoration-accent`、`decoration-muted` 等 — 使用主题色设置下划线颜色
- `decoration-muted/50` — 使用透明度修饰符实现半透明下划线

**文本装饰样式：**
- `decoration-solid` — 实线（默认）
- `decoration-double` — 双线
- `decoration-dotted` — 点线
- `decoration-dashed` — 虚线
- `decoration-wavy` — 波浪线

**文本装饰粗细：**
- `decoration-1`、`decoration-2`、`decoration-4` 等 — 控制下划线粗细

**下划线偏移：**
- `underline-offset-1`、`underline-offset-2`、`underline-offset-4` 等 — 调整文本与下划线间距

更多说明见 Tailwind CSS 文档：
- [text-decoration-line](https://tailwindcss.com/docs/text-decoration-line)
- [text-decoration-color](https://tailwindcss.com/docs/text-decoration-color)
- [text-decoration-style](https://tailwindcss.com/docs/text-decoration-style)
- [text-decoration-thickness](https://tailwindcss.com/docs/text-decoration-thickness)
- [text-underline-offset](https://tailwindcss.com/docs/text-underline-offset)

可用的 BEM 类：
- 基础：`link`
- 图标：`link__icon`

### 自定义图标

<Demo name="link/CustomIconZh" />


### 渲染函数

<Demo name="link/RenderFunctionZh" />


## 自定义样式

### Tailwind CSS

<Demo name="link/CustomStylesZh" />


### 全局 CSS

若要自定义组件类，可使用 `@layer components` 指令。[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .link {
    @apply font-semibold no-underline hover:underline;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

Link 使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/link.css)）：

#### 基础类
- `.link` — 链接基础样式
- `.link__icon` — 链接图标样式

### 交互状态

组件同时支持 CSS 伪类与 data 属性，以获得更大灵活性：

- **焦点**：`:focus-visible` 或 `[data-focus-visible="true"]`
- **悬浮**：`:hover` 或 `[data-hovered="true"]`
- **按下**：`:active` 或 `[data-pressed="true"]`
- **禁用**：`:disabled` 或 `[aria-disabled="true"]`

::: info
本页对照官方 [Hero UI React v3 文档](https://heroui.com/docs/react/components/link) 的章节结构（Apache License 2.0，Copyright HeroUI / heroui-inc），并改写为 Vue 写法。
:::

## Vue API 对照

| 官方 React | Hero UI Vue |
| --- | --- |
| `onPress` | `@press` |
| `onChange`（ToggleButton） | `v-model:is-selected` / `@change` |
| `onSelectionChange` | `v-model:selected-keys` / `@selection-change`（发出 `Set`） |
| `onVisibilityChange` | `@visibility-change` |
| `children` 渲染函数 | 默认作用域插槽（`#default="{ isPending, isPressed, ... }"`） |
| `render` | 若组件实现了则用 `as`（Button、Typography、Separator、Link）。 |
| Avatar.Image `asChild` | `Avatar.Image` 的默认插槽 |
| `className` | `class` |
| 官方 API 表中的 `Kbd.Key` | 官方源码与示例均为 `Kbd.Content`，本移植只实现 `Kbd.Content`。 |

## API 参考

### Link
| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `href` | `string` | - | 锚点的目标 URL |
| `target` | `string` | `"_self"` | 在何处打开链接文档 |
| `rel` | `string` | - | 当前文档与链接文档的关系 |
| `download` | `boolean \| string` | - | 触发下载而非导航 |
| `isDisabled` | `boolean` | `false` | 禁用指针与键盘交互 |
| `class` | `string` | - | 与默认样式合并的自定义类 |
| `default slot` | `slot content / scoped slot（LinkSlotState）` | - | 渲染在链接内部的内容 |
| `@press` | `(e: PressEvent) => void` | - | 链接被激活时触发 |
| `autoFocus` | `boolean` | - | 元素挂载时是否应获得焦点 |
| `as` | `元素或组件` | `"a"` | 覆盖默认渲染元素。对应官方 React 的 `render`。 |

### Link.Icon
| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `default slot` | `slot content` | - | 自定义图标元素；省略时使用内置箭头图标 |
| `class` | `string` | - | 附加的 CSS 类 |



### 与路由库配合使用

把 Vue Router 的 `RouterLink` 传给 `as`，并用 `to` 而不是 `href`。变体类仍然来自 `linkVariants()`。

```vue
<script setup lang="ts">
import { Link, linkVariants } from "@hero-ui-vue/vue";
import { RouterLink } from "vue-router";

const slots = linkVariants();
</script>

<template>
  <Link :as="RouterLink" :class="slots.base()" to="/about">
    About Page
    <Link.Icon :class="slots.icon()" />
  </Link>
</template>
```

### 直接应用类

由于 HeroUI 使用 [BEM](https://bem.info/en/methodology/) 类，你可以将 Link 样式直接应用到路由链接或原生锚点：

```vue
<script setup lang="ts">
import { Link } from "@hero-ui-vue/vue";
import { RouterLink } from "vue-router";
</script>

<template>
  <RouterLink to="/about" class="link hover:underline underline-offset-2">
    About Page
  </RouterLink>

  <a href="/about" class="link underline decoration-accent underline-offset-4">
    About Page
    <Link.Icon class="link__icon" />
  </a>
</template>
```

## 相关组件

<RelatedComponents component="link" />
