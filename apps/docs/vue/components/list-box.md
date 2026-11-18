---
title: ListBox
description: A listbox displays a list of options and allows a user to select one or more of them
---

## Usage

```tsx
import { ListBox } from "@hero-ui-vue/vue";
```

<Demo name="list-box/Basic" />

## Anatomy

```tsx
import { Description, Header, Label, ListBox } from "@hero-ui-vue/vue";

export default () => (
  <ListBox>
    <ListBox.Item>
      <Label />
      <Description />
      <ListBox.ItemIndicator />
    </ListBox.Item>
    <ListBox.Section>
      <Header />
      <ListBox.Item>
        <Label />
      </ListBox.Item>
    </ListBox.Section>
  </ListBox>
)
```

## Examples

### Multi Select

<Demo name="list-box/Multiple" />

### With Sections

<Demo name="list-box/Sections" />

### With Disabled Items

<Demo name="list-box/Disabled" />

### Deferred official examples

- **Virtualization** (`Virtualizer` / `ListLayout`) is exported. The same composition is demonstrated on [Select](/vue/components/select) (collection virtualization) and [Autocomplete](/vue/components/autocomplete). This page does not repeat that demo.
- Official Gravity UI / Iconify icons in some React demos are replaced with `Label` / `Description` / text.

## Customization

### Global CSS

```css
@layer components {
  .list-box {
    @apply rounded-xl;
  }
  .list-box-item {
    @apply font-medium;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology.

### CSS Classes

The ListBox component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/list-box.css)):

#### Base Classes

- `.list-box` - Base listbox container
- `.list-box-item` - Individual listbox item
- `.list-box-item__indicator` - Selection indicator icon
- `.list-box-section` - Section container for grouping items

#### Variant Classes

- `.list-box--default` / `.list-box--danger`
- `.list-box-item--default` / `.list-box-item--danger`

#### State Classes

- `.list-box-item[data-selected="true"]`
- `.list-box-item[data-focus-visible="true"]`
- `.list-box-item[data-disabled="true"]`
- `.list-box-item__indicator[data-visible="true"]`

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/list-box) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

Official ListBox is **key-based** (`selectedKeys` / `onSelectionChange`). This port does not invent a `value` model.

| Official React | Hero UI Vue |
| --- | --- |
| `selectedKeys` / `onSelectionChange` | `v-model:selected-keys` + `@selection-change` (also emits `selectionChange`) |
| `defaultSelectedKeys` | `default-selected-keys` |
| `disabledKeys` | `disabled-keys` |
| `onAction` | `@action` |
| `selectionMode` | `selection-mode` (default `"single"`) |
| `className` | `class` |

`ListBox.Section` anatomy uses the official standalone `Header` (`data-slot="header"`), which is exported from `@hero-ui-vue/vue`. `Virtualizer`, `ListLayout`, and `EmptyState` are exported. `ListLayout` windows `ListBox` `items` and `ListBox.Collection`.

## API Reference

### ListBox

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `selectionMode` | `"none" \| "single" \| "multiple"` | `"single"` | Selection behavior |
| `selectedKeys` / `defaultSelectedKeys` | `"all" \| Set<Key>` | - | Selection (`v-model:selected-keys`) |
| `disabledKeys` | `Iterable<Key>` | - | Keys that cannot be selected |
| `variant` | `"default" \| "danger"` | `"default"` | Visual variant |
| `class` | `string` | - | CSS classes |

### ListBox.Item

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `Key` | - | Item key |
| `textValue` | `string` | - | Typeahead text |
| `isDisabled` | `boolean` | `false` | Disabled item |
| `variant` | `"default" \| "danger"` | inherits | Item variant |

Render props: `isSelected`, `isFocused`, `isDisabled`, `isPressed`.

### ListBox.ItemIndicator / ListBox.Section

`ItemIndicator` shows a checkmark when the item is selected (`data-visible`). `Section` groups items (`role="group"`) and is typically headed by `Header`.

## Related Components

- [Select](/vue/components/select)
- [ComboBox](/vue/components/combo-box)
- [TagGroup](/vue/components/tag-group)
