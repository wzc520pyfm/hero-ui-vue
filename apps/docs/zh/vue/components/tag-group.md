---
title: TagGroup
description: 标签组是一组可聚焦的标签、分类、关键词或过滤器
---

## 用法

<Demo name="tag-group/BasicZh" />

## 解剖结构

```tsx
import { Description, Label, Tag, TagGroup } from "@hero-ui-vue/vue";

export default () => (
  <TagGroup>
    <Label />
    <Description />
    <TagGroup.List>
      <Tag>
        <Tag.RemoveButton />
      </Tag>
    </TagGroup.List>
  </TagGroup>
)
```

## 示例

### 选择

<Demo name="tag-group/Selection" />

### 可删除

<Demo name="tag-group/Removable" />

### 尺寸

<Demo name="tag-group/SizesZh" />

### 变体

<Demo name="tag-group/VariantsZh" />

### 禁用

<Demo name="tag-group/DisabledZh" />

### 选择模式

<Demo name="tag-group/SelectionModesZh" />

### 受控组件

<Demo name="tag-group/ControlledZh" />

### 带错误信息

<Demo name="tag-group/WithErrorMessageZh" />

### 带列表数据

`useListData` 不是公开的 Vue 导出。这个示例用组件状态保存同样的列表、选中项和移除行为，并仍然使用 `TagGroup.List` 的 `items` 与 `EmptyState`。

<Demo name="tag-group/WithListDataZh" />

### 带前缀

<Demo name="tag-group/WithPrefixZh" />

### 带移除按钮

<Demo name="tag-group/WithRemoveButtonZh" />

### 渲染函数

官方 `render` 保持默认 `div` 并加上 `data-custom`。TagGroup 没有 `as`，该属性会透传。

<Demo name="tag-group/RenderFunctionZh" />

## 自定义样式

### Tailwind CSS

<Demo name="tag-group/CustomStylesZh" />

### 全局 CSS

若要自定义组件类，可使用 `@layer components` 指令。[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .tag-group {
    @apply flex flex-col gap-2;
  }

  .tag-group__list {
    @apply flex flex-wrap gap-2;
  }

  .tag {
    @apply rounded-full px-3 py-1;
  }

  .tag__remove-button {
    @apply ml-1;
  }
}
```

## 样式参考

样式源文件：[tag-group.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/tag-group.css)、[tag.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/tag.css)。

- `.tag-group`、`.tag-group__list`、`.tag`、`.tag__remove-button`
- 尺寸：`.tag--sm`、`.tag--md`、`.tag--lg`；变体：`.tag--default`、`.tag--surface`

::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/tag-group)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。
:::

## Vue API 映射

官方 TagGroup 是 **key-based**。`Tag` 是独立导出，不是 `TagGroup.Tag`。

| 官方 React | Hero UI Vue |
| --- | --- |
| `selectedKeys` / `onSelectionChange` | `v-model:selected-keys` + `@selection-change` |
| `onRemove` | `onRemove` 属性 + `@remove`（用于检测 `allowsRemoving`） |
| `selectionMode` | `selection-mode`（默认 `"none"`） |
| `size` / `variant` | `size`（`sm \| md \| lg`，默认 `md`） / `variant`（`default \| surface`） |

提供 `onRemove` / `@remove` 且没有自定义 `Tag.RemoveButton` 时会自动渲染删除按钮。`EmptyState` 已导出。本页可移除示例仍在组件状态中维护列表。

## API 参考

`TagGroup` 支持 `selectionMode`、`selectedKeys`、`disabledKeys`、`size`、`variant`。`Tag` 接受 `id`、`textValue`、`isDisabled`。`Tag.RemoveButton` 基于 `CloseButton`，`slot="remove"`，尺寸和变体继承自分组。

## 相关组件

<RelatedComponents component="tag-group" />
