---
title: Separator 分隔符
description: 在内容区块之间进行视觉分隔。
---

::: info
本页对照官方 [Hero UI React v3 文档](https://heroui.com/docs/react/components/separator) 的章节结构（Apache License 2.0，Copyright HeroUI / heroui-inc），并改写为 Vue 写法。
:::

## Vue API 对照

| 官方 React | Hero UI Vue |
| --- | --- |
| `onPress` | `@press` |
| `onChange`（ToggleButton） | `v-model:is-selected` / `@change` |
| `onSelectionChange` | `v-model:selected-keys` / `@selection-change`（发出 `Set`） |
| `onVisibilityChange` | `@visibility-change` |
| `children` 渲染函数 | 默认作用域插槽（`#default="{ isPending, isPressed, ... }"`） |
| `render` | 若组件实现了则用 `as`（Button、Typography、Separator）。本批未实现 Link 的 `render`。 |
| Avatar.Image `asChild` | `Avatar.Image` 的默认插槽 |
| `className` | `class` |
| 官方 API 表中的 `Kbd.Key` | 官方源码与示例均为 `Kbd.Content`，本移植只实现 `Kbd.Content`。 |


## 用法

```tsx
```

<Demo name="separator/Basic" />


## 示例

### 变体

<Demo name="separator/Variants" />


### 与 Surface 组合

Separator 组件会根据不同的表面背景自动适配，以获得更好的可见性。

<Demo name="separator/WithSurface" />


### 垂直方向

<Demo name="separator/Vertical" />


### 带内容

<Demo name="separator/WithContent" />


### 装饰性分隔线

当分隔线仅用于视觉装饰（例如列表框分区之间的分隔线）时，使用 `isDecorative`。默认渲染带有 `aria-hidden` 和呈现性语义的 `div`，同时保留视觉样式。自定义渲染函数会接收装饰性属性和 ref。

```tsx
<Separator isDecorative />
```

### 渲染函数

<Demo name="separator/RenderFunction" />


## 自定义样式

### Tailwind CSS

<Demo name="separator/CustomStyles" />


### 全局 CSS

若要自定义组件类，可使用 `@layer components` 指令。[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .separator {
    @apply bg-accent h-[2px];
  }

  .separator--vertical {
    @apply bg-accent w-[2px];
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

Separator 使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/separator.css)）：

#### 基础类与方向类
- `.separator` - 基础 Separator 样式，默认水平方向
- `.separator--horizontal` - 水平方向（全宽，高度 1px）
- `.separator--vertical` - 垂直方向（全高，宽度 1px）

#### 变体类
- `.separator--default` - 默认变体，标准对比度
- `.separator--secondary` - 次要变体，中等对比度
- `.separator--tertiary` - 第三级变体，较弱对比度

## API 参考

### Separator
| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `isDecorative` | `boolean` | `false` | 对辅助技术隐藏纯装饰性分隔线，并移除分隔符语义 |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Separator 的方向 |
| `variant` | `'default' \| 'secondary' \| 'tertiary'` | `'default'` | Separator 的视觉变体 |
| `className` | `string` | - | 额外的 CSS 类名 |
| `render` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, undefined>` | - | 通过自定义渲染函数覆盖默认的 DOM 元素。 |

## 相关组件

