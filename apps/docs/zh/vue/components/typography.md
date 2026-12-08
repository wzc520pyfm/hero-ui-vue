---
title: Typography 排版
description: 面向标题、正文与行内代码的语义化排版原语，基于 React Aria Components 的 Text 构建。
---

## 用法

<Demo name="typography/DefaultZh" />


## 组件结构

默认情况下，`Typography` 会将视觉上的 `type` 映射到对应的语义化元素。

```tsx
import { Typography } from "@hero-ui-vue/vue";

export default () => (
  <Typography type="h1">Heading</Typography>
);
```

## 示例

### 层级

<Demo name="typography/TypographyScaleZh" />


### 原语

<Demo name="typography/PrimitivesZh" />


- `Typography.Heading` 将 `level={1..6}` 映射为 `type="h1"` 至 `type="h6"`。
- `Typography.Paragraph` 将 `size="base" | "sm" | "xs"` 映射为正文样式。
- `Typography.Code` 映射为行内代码样式。
- `Typography.Prose` 为以常规 HTML 子节点传入的富文本内容提供排版样式。

### 富文本排版

<Demo name="typography/ProseZh" />


### 渲染属性

<Demo name="typography/RenderPropsZh" />


需要自定义实际渲染的元素时，可使用 `as` prop。

## 自定义样式

### Tailwind CSS

<Demo name="typography/CustomStylesZh" />


### 全局 CSS

若要自定义 Typography 组件类，可使用 `@layer components` 指令。[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .typography--h1 {
    @apply font-extrabold tracking-tight;
  }

  .typography--code {
    @apply rounded-md bg-default-100 font-mono dark:bg-default-50/20;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

Typography 组件使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/typography.css)）：

#### 基础类 [!toc]

- `.typography` - 排版基础原语
- `.typography-prose` - 富文本文章体容器

#### 类型类 [!toc]

- `.typography--h1` 至 `.typography--h6`
- `.typography--body`、`.typography--body-sm`、`.typography--body-xs`
- `.typography--code`

#### 修饰类 [!toc]

- `.typography--align-start`、`.typography--align-center`、`.typography--align-end`、`.typography--align-justify`
- `.typography--color-default`、`.typography--color-muted`
- `.typography--truncate`
- `.typography--weight-normal`、`.typography--weight-medium`、`.typography--weight-semibold`、`.typography--weight-bold`

::: info
本页对照官方 [Hero UI React v3 文档](https://heroui.com/docs/react/components/typography) 的章节结构（Apache License 2.0，Copyright HeroUI / heroui-inc），并改写为 Vue 写法。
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

### Typography

| 属性       | 类型                                                                                           | 默认值     | 说明                                    |
| ---------- | ---------------------------------------------------------------------------------------------- | ----------- | ---------------------------------------------- |
| `type`     | `'h1' \| 'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6' \| 'body' \| 'body-sm' \| 'body-xs' \| 'code'` | `'body'`    | 语义化排版样式。                     |
| `align`    | `'start' \| 'center' \| 'end' \| 'justify'`                                                 | `'start'`   | 文本对齐。                                |
| `color`    | `'default' \| 'muted'`                                                                        | `'default'` | 文本颜色。                                    |
| `weight`   | `'normal' \| 'medium' \| 'semibold' \| 'bold'`                                              | -           | 字重覆盖。                          |
| `truncate` | `boolean`                                                                                      | -           | 将文本截断为单行并显示省略号。  |
| `render`   | `as` prop                                                                            | -           | 通过 `as` prop 自定义渲染的元素。        |
| `children` | `slot content`                                                                                    | -           | 文本内容。                                  |

## 相关组件

<RelatedComponents component="typography" />
