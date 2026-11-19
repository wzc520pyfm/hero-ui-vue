---
title: TagGroup
description: A tag group is a focusable list of labels, categories, keywords, or filters
---

## Usage

<Demo name="tag-group/Basic" />

## Anatomy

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

## Examples

### Selection

<Demo name="tag-group/Selection" />

### Removable

<Demo name="tag-group/Removable" />

### Sizes

<Demo name="tag-group/Sizes" />

### Variants

<Demo name="tag-group/Variants" />

### Disabled

<Demo name="tag-group/Disabled" />

### Selection Modes

<Demo name="tag-group/SelectionModes" />

### Controlled

<Demo name="tag-group/Controlled" />

### With Error Message

<Demo name="tag-group/WithErrorMessage" />

### With List Data

`useListData` is not a public Vue export. This example keeps the same list, selection, and remove behavior in component state, and still uses `TagGroup.List` `items` plus `EmptyState`.

<Demo name="tag-group/WithListData" />

### With Prefix

<Demo name="tag-group/WithPrefix" />

### With Remove Button

<Demo name="tag-group/WithRemoveButton" />

### Render Function

Official `render` keeps the default `div` and adds `data-custom`. TagGroup has no `as` prop, so the attribute falls through.

<Demo name="tag-group/RenderFunction" />

## Customization

### Tailwind CSS

<Demo name="tag-group/CustomStyles" />

### Global CSS

To customize the TagGroup component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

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

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology.

### CSS Classes

([tag-group.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/tag-group.css), [tag.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/tag.css))

- `.tag-group`, `.tag-group__list`, `.tag`, `.tag__remove-button`
- Size: `.tag--sm`, `.tag--md`, `.tag--lg`
- Variant: `.tag--default`, `.tag--surface`
- States: `[data-selected]`, `[data-disabled]`, `[data-hovered]`, `[data-pressed]`, `[data-focus-visible]`

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/tag-group) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

Official TagGroup is **key-based**. `Tag` is a separate export, not `TagGroup.Tag`.

| Official React | Hero UI Vue |
| --- | --- |
| `selectedKeys` / `onSelectionChange` | `v-model:selected-keys` + `@selection-change` |
| `onRemove` | `onRemove` prop + `@remove` (needed so the group can detect `allowsRemoving`) |
| `selectionMode` | `selection-mode` (default `"none"`) |
| `size` / `variant` | `size` (`sm \| md \| lg`, default `md`) / `variant` (`default \| surface`) |

Providing `onRemove` / `@remove` auto-renders `Tag.RemoveButton` when a custom one is not composed. `EmptyState` is exported. Removable demos on this page still keep the list in component state.

## API Reference

### TagGroup

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `selectionMode` | `"none" \| "single" \| "multiple"` | `"none"` | Selection behavior |
| `selectedKeys` / `defaultSelectedKeys` | `"all" \| Set<Key>` | - | `v-model:selected-keys` |
| `disabledKeys` | `Iterable<Key>` | - | Disabled tag keys |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Inherited by tags |
| `variant` | `"default" \| "surface"` | `"default"` | Inherited by tags |

### Tag / Tag.RemoveButton

`Tag` accepts `id`, `textValue`, and `isDisabled`. `Tag.RemoveButton` is `CloseButton` with `slot="remove"` and inherits size/variant from the group.

## Related Components

<RelatedComponents component="tag-group" />
