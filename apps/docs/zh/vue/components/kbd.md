---
title: Kbd 键盘按键
description: 展示键盘快捷键与按键组合
---

## 用法

<Demo name="kbd/Basic" />


## 组件结构

```tsx
import { Kbd } from "@hero-ui-vue/vue";

export default () => (
  <Kbd>
    <Kbd.Abbr title="Command">⌘</Kbd.Abbr>
    <Kbd.Content>K</Kbd.Content>
  </Kbd>
);
```

## 示例

### 变体

<Demo name="kbd/VariantsZh" />


### 导航按键

<Demo name="kbd/NavigationZh" />


### 行内用法

<Demo name="kbd/InlineZh" />


### 说明文字

<Demo name="kbd/InstructionalZh" />


### 特殊按键

<Demo name="kbd/SpecialZh" />


## 自定义样式

### Tailwind CSS

<Demo name="kbd/CustomStyles" />


### 全局 CSS

可使用 `@layer components` 指令自定义 Kbd 组件类。
[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .kbd {
    @apply bg-gray-100 dark:bg-gray-800 border-gray-300;
  }

  .kbd__abbr {
    @apply font-bold;
  }

  .kbd__content {
    @apply text-sm;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

Kbd 组件使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/kbd.css)）：

#### 基础类 [!toc]

- `.kbd` - 基础按键样式，含背景、边框与间距
- `.kbd__abbr` - 修饰键的缩写元素
- `.kbd__content` - 按键文本的内容包裹层

::: info
本页对照官方 [Hero UI React v3 文档](https://heroui.com/docs/react/components/kbd) 的章节结构（Apache License 2.0，Copyright HeroUI / heroui-inc），并改写为 Vue 写法。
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

### Kbd

| Prop        | 类型              | 默认值 | 描述            |
| ----------- | ----------------- | ------- | ---------------------- |
| `children`  | `slot content` | -       | 按键内容     |
| `variant`   | `"default" | "light"` | `default`       | 按键视觉变体 |
| `class` | `string`          | -       | 自定义 CSS 类     |

### Kbd.Abbr

| Prop        | 类型     | 默认值 | 描述                                                                                                                               |
| ----------- | -------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `title`     | `string` | -       | 无障碍 title 属性（如 ⌘ 对应 "Command"）                                                                               |
| `children`  | `slot content` | -       | 要显示的符号或文本（如 ⌘、⌥、⇧）                                                                                          |
| `class` | `string` | -       | 自定义 CSS 类                                                                                                                       |

### Kbd.Content

本移植只实现 `Kbd.Content`（官方源码与示例亦为 `Content`），没有 `Kbd.Key` 导出。

| Prop        | 类型              | 默认值 | 描述                        |
| ----------- | ----------------- | ------- | ---------------------------------- |
| `children`  | `slot content` | -       | 按键文本内容            |
| `class` | `string`          | -       | 自定义 CSS 类                 |

### Kbd.Content Type

`keyValue` prop 可用的按键值：

| Modifier Keys | Special Keys | Navigation Keys | Function Keys |
| ------------- | ------------ | --------------- | ------------- |
| `command`     | `enter`      | `up`            | `fn`          |
| `shift`       | `delete`     | `down`          |               |
| `ctrl`        | `escape`     | `left`          |               |
| `option`      | `tab`        | `right`         |               |
| `alt`         | `space`      | `pageup`        |               |
| `win`         | `capslock`   | `pagedown`      |               |
|               | `help`       | `home`          |               |
|               |              | `end`           |               |

## 相关组件

<RelatedComponents component="kbd" />
