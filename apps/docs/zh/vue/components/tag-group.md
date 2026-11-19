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
