---
title: Spinner 加载指示器
description: 用于展示等待或处理中状态的加载指示组件。
---

## 用法

<Demo name="spinner/Basic" />


## 示例

### 颜色

<Demo name="spinner/ColorsZh" />


### 尺寸

<Demo name="spinner/SizesZh" />


### 速度

为单个 Spinner 添加动画工具类即可调整其旋转速度。请同时加上 `motion-reduce:animate-none`，以便在用户开启“减少动态效果”时保持静止。

<Demo name="spinner/SpeedZh" />


## 自定义样式

### Tailwind CSS

<Demo name="spinner/CustomStyles" />


### 全局 CSS

若要自定义组件类，可使用 `@layer components` 指令。[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .spinner {
    @apply animate-spin;
  }

  .spinner--accent {
    color: var(--accent);
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

Spinner 使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/spinner.css)）：

#### 基础类与尺寸类
- `.spinner` - 基础样式与默认尺寸
- `.spinner--sm` - 小尺寸变体
- `.spinner--md` - 中等尺寸变体（默认）
- `.spinner--lg` - 大尺寸变体
- `.spinner--xl` - 特大尺寸变体

#### 颜色类
- `.spinner--current` - 继承当前文本颜色
- `.spinner--accent` - 强调色变体
- `.spinner--danger` - 危险色变体
- `.spinner--success` - 成功色变体
- `.spinner--warning` - 警告色变体

::: info
本页对照官方 [Hero UI React v3 文档](https://heroui.com/docs/react/components/spinner) 的章节结构（Apache License 2.0，Copyright HeroUI / heroui-inc），并改写为 Vue 写法。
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

### Spinner
| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `size` | `"sm" \| "md" \| "lg" \| "xl"` | `"md"` | Spinner 的尺寸 |
| `color` | `"current" \| "accent" \| "success" \| "warning" \| "danger"` | `"accent"` | Spinner 的颜色变体 |
| `class` | `string` | - | 额外的 CSS 类名 |

## 相关组件

<RelatedComponents component="spinner" />
