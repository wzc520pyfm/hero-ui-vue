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

Official `render` maps to `as` on TagGroup (default `div`) plus `data-custom`.

<Demo name="tag-group/RenderFunction" />

### Selection

The live TagGroup page does not include this heading. Selection modes on that page are under Selection Modes.

<Demo name="tag-group/Selection" />

### Removable

The live TagGroup page does not include this heading. Removal on that page is under With Remove Button.

<Demo name="tag-group/Removable" />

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

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The TagGroup component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/tag-group.css) and [tag.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/tag.css)):

#### Base Classes [!toc]
- `.tag-group` - Base tag group container
- `.tag-group__list` - Container for the list of tags
- `.tag` - Base tag styles
- `.tag__remove-button` - Remove button trigger

#### Slot Classes [!toc]
- `.tag-group [slot="description"]` - Description slot styles
- `.tag-group [slot="errorMessage"]` - ErrorMessage slot styles

#### Size Classes [!toc]
- `.tag--sm` - Small size tag
- `.tag--md` - Medium size tag (default)
- `.tag--lg` - Large size tag

#### Variant Classes [!toc]
- `.tag--default` - Default variant
- `.tag--surface` - Surface variant with surface background

#### State Classes [!toc]
- `.tag[data-selected="true"]` - Selected tag state
- `.tag[data-disabled="true"]` - Disabled tag state
- `.tag[data-hovered="true"]` - Hovered tag state
- `.tag[data-pressed="true"]` - Pressed tag state
- `.tag[data-focus-visible="true"]` - Focused tag state (keyboard focus)

### Interactive States

The component supports both CSS pseudo-classes and data attributes for flexibility:

- **Hover**: `:hover` or `[data-hovered="true"]` on tag
- **Focus**: `:focus-visible` or `[data-focus-visible="true"]` on tag
- **Pressed**: `:active` or `[data-pressed="true"]` on tag
- **Selected**: `[data-selected="true"]` or `[aria-selected="true"]` on tag
- **Disabled**: `:disabled` or `[data-disabled="true"]` on tag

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

`Tag` accepts `id`, `textValue`, and `isDisabled`. `Tag.RemoveButton` is `CloseButton` with `slot="remove"` and inherits size/variant from the group.

### TagGroup

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `selectionMode` | `"none" \| "single" \| "multiple"` | `"none"` | The type of selection that is allowed |
| `selectedKeys` | `Selection` | - | The currently selected keys (controlled) |
| `defaultSelectedKeys` | `Selection` | - | The initial selected keys (uncontrolled) |
| `@selection-change` | `(keys: Selection) => void` | - | Handler called when the selection changes |
| `disabledKeys` | `Iterable<Key>` | - | Keys of disabled tags |
| `isDisabled` | `boolean` | - | Whether the tag group is disabled |
| `@remove` | `(keys: Set<Key>) => void` | - | Handler called when tags are removed |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Size of the tags in the group |
| `variant` | `"default" \| "surface"` | `"default"` | Visual variant of the tags |
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `ReactNode \| RenderFunction` | - | TagGroup content or render function |
| `as` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, undefined>` | - | Overrides the default DOM element with a custom render function.|

### TagGroup.List

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | `Iterable<T>` | - | The items to display in the tag list |
| `renderEmptyState` | `() => ReactNode` | - | Function to render when the list is empty |
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `ReactNode \| RenderFunction` | - | TagList content or render function |
| `as` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, TagListRenderProps>` | - | Overrides the default DOM element with a custom render function.|

### Tag

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `id` | `Key` | - | The unique identifier for the tag |
| `textValue` | `string` | - | A string representation of the tag's content, used for accessibility |
| `isDisabled` | `boolean` | - | Whether the tag is disabled |
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `ReactNode \| RenderFunction` | - | Tag content or render function |
| `as` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, TagRenderProps>` | - | Overrides the default DOM element with a custom render function.|

**Note**: `size`, `variant` are inherited from the parent `TagGroup` component and cannot be set directly on individual `Tag` components.

### Tag.RemoveButton

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `ReactNode` | - | Custom remove button content (defaults to close icon) |

**Note**: The `Tag.RemoveButton` component supports customization similar to `SearchField.ClearButton`. When `onRemove` is provided to `TagGroup`:

- **Auto-rendering**: If no custom `Tag.RemoveButton` is included in the `Tag` children, a default remove button is automatically rendered.
- **Custom button**: If a custom `Tag.RemoveButton` is provided as a child of `Tag`, it will be used instead of the auto-rendered button.
- **Custom icon**: You can pass custom content (like icons) to `Tag.RemoveButton` children to customize the appearance.

**Example - Auto-rendered (default)**:
```tsx
<TagGroup onRemove={handleRemove}>
  <TagGroup.List>
    <Tag id="news">News</Tag>
    {/* Remove button is automatically rendered */}
  </TagGroup.List>
</TagGroup>
```

**Example - Custom RemoveButton with icon**:
```tsx
<TagGroup onRemove={handleRemove}>
  <TagGroup.List>
    <Tag id="news">
      News
      <Tag.RemoveButton>
        <CustomIcon />
      </Tag.RemoveButton>
    </Tag>
  </TagGroup.List>
</TagGroup>
```

**Example - Custom RemoveButton in render props**:
```tsx
<Tag id="news">
  {(renderProps) => (
    <>
      News
      {!!renderProps.allowsRemoving && (
        <Tag.RemoveButton>
          <CustomIcon />
        </Tag.RemoveButton>
      )}
    </>
  )}
</Tag>
```

### Render Props

When using render functions with TagGroup.List, these values are provided:

| Prop | Type | Description |
|------|------|-------------|
| `isSelected` | `boolean` | Whether the tag is selected |
| `isDisabled` | `boolean` | Whether the tag is disabled |
| `isHovered` | `boolean` | Whether the tag is hovered |
| `isPressed` | `boolean` | Whether the tag is pressed |
| `isFocused` | `boolean` | Whether the tag is focused |
| `isFocusVisible` | `boolean` | Whether the tag has keyboard focus |

## Related Components

<RelatedComponents component="tag-group" />
