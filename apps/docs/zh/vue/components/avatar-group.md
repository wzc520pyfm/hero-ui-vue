---
title: AvatarGroup 头像组
description: 以叠放或网格展示多个头像，并支持溢出计数
---

## 用法

<Demo name="avatar-group/BasicZh" />


::: info
本页对照官方 [Hero UI React v3 文档](https://heroui.com/docs/react/components/avatar-group) 的章节结构（Apache License 2.0，Copyright HeroUI / heroui-inc），并改写为 Vue 写法。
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

## 组件结构

```tsx

export default () => (
  <AvatarGroup>
    <Avatar>
      <Avatar.Image />
      <Avatar.Fallback />
    </Avatar>
    <AvatarGroup.Count /> {/* 可选的显式子组件 */}
  </AvatarGroup>
);
```
## 示例

### 最大数量

<Demo name="avatar-group/MaxZh" />


### 自定义计数

<Demo name="avatar-group/CountZh" />


### 尺寸

<Demo name="avatar-group/SizesZh" />


### 网格

<Demo name="avatar-group/GridZh" />


### 叠放样式（Overlap）

<Demo name="avatar-group/Overlap" />


## 自定义样式

### Tailwind CSS

<Demo name="avatar-group/CustomStylesZh" />


### 全局 CSS

可使用 `@layer components` 指令自定义 AvatarGroup 组件类。
[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .avatar-group {
    --avatar-group-overlap: 0.75rem;
    --avatar-group-seam: 2px;
  }

  .avatar-group__count {
    @apply font-semibold;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

AvatarGroup 组件使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/avatar-group.css)）：

#### 基础类
- `.avatar-group` - 头像组基础容器
- `.avatar-group--grid` - 网格布局修饰符（无叠放）
- `.avatar-group--clip` - 沿相邻头像轮廓裁切出的透明缝（默认叠放）
- `.avatar-group--ring` - 通过 `--background` 的实线 box-shadow 描边
- `.avatar-group__count` - 溢出计数头像

叠放布局在兄弟元素之间使用负外边距（`--avatar-group-overlap`，默认 `0.5rem`）。clip 模式对非末子头像做遮罩，并光学微调 fallback 字形；ring 模式使用 `--background` 细线 box-shadow 描边。

## API 参考

### AvatarGroup

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 当子 Avatar 未指定 `size` 时应用到子头像（及溢出计数）；默认与 Avatar 一致 |
| `color` | `'default' \| 'accent' \| 'success' \| 'warning' \| 'danger'` | - | 当子 Avatar 未指定 `color` 时，应用到子头像（及溢出计数）的颜色 |
| `variant` | `'default' \| 'soft'` | - | 当子 Avatar 未指定 `variant` 时，应用到子头像（及溢出计数）的变体 |
| `max` | `number` | - | 最多渲染的头像子项数量；省略则显示全部 |
| `isGrid` | `boolean` | `false` | 是否使用无叠放的换行网格布局 |
| `overlap` | `'clip' \| 'ring'` | `'clip'` | 叠放样式：透明缝裁切（默认）或 box-shadow 描边；`isGrid` 时忽略 |
| `class` | `string` | - | 附加 CSS 类 |
| `default slot` | `slot content` | - | 要组合的 Avatar 组件（以及可选的 `AvatarGroup.Count`） |

### AvatarGroup.Count

由 `Avatar` + `Avatar.Fallback` 组合而成，用于溢出指示。不受 `max` 截断。

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `default slot` | `slot content` | - | 计数内容（例如 `+3`） |
| `size` | `'sm' \| 'md' \| 'lg'` | - | 覆盖组的尺寸 |
| `color` | `'default' \| 'accent' \| 'success' \| 'warning' \| 'danger'` | - | 覆盖组的颜色 |
| `variant` | `'default' \| 'soft'` | - | 覆盖组的变体 |
| `class` | `string` | - | 附加 CSS 类 |

## 注意事项

- AvatarGroup 通过 React Context 仅向**直接 Avatar 子组件**传递 `size`、`color` 与 `variant`
- 设置 `max` 会截断可见头像并根据剩余子项自动计数；省略则显示全部
- 已知总量（例如来自服务端）时，渲染显式的 `AvatarGroup.Count` — 它不受 `max` 截断，并会抑制自动计数。请用 `Count` 替代已移除的 v2 `total`
- `isGrid` 会禁用叠放，改为换行网格布局
- `overlap` 默认为 `"clip"`（透明缝裁切）；使用 `"ring"` 可改为实线描边；与 `isGrid` 同时使用时无效
- 默认不加 `role="group"` — 当叠放有语义（指派人、在看的人）时，自行加上 `role="group"`，并配合 `aria-label` 或 `aria-labelledby`

## 相关组件

<RelatedComponents component="avatar-group" />
