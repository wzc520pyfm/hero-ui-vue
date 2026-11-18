---
title: Select
description: A select displays a collapsible list of options and allows a user to select one of them
---

## Usage

```tsx
import { ListBox, Select } from "@hero-ui-vue/vue";
```

<Demo name="select/Basic" />

## Anatomy

```tsx
import { Description, Header, Label, ListBox, Select } from "@hero-ui-vue/vue";

export default () => (
  <Select>
    <Label />
    <Select.Trigger>
      <Select.Value />
      <Select.ClearButton />
      <Select.Indicator />
    </Select.Trigger>
    <Description />
    <Select.Popover>
      <ListBox>
        <ListBox.Item>
          <Label />
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Section>
          <Header />
          <ListBox.Item />
        </ListBox.Section>
      </ListBox>
    </Select.Popover>
  </Select>
)
```

## Examples

### Variants

The Select component supports two visual variants:

- **`primary`** (default) - Standard styling with shadow, suitable for most use cases
- **`secondary`** - Lower emphasis variant without shadow, suitable for use in Surface components

<Demo name="select/Variants" />

### Full Width

<Demo name="select/FullWidth" />

### With Description

<Demo name="select/WithDescription" />

### Required

<Demo name="select/Required" />

### Disabled

<Demo name="select/Disabled" />

### With Disabled Options

<Demo name="select/DisabledOptions" />

### Multiple Select

<Demo name="select/Multiple" />

### With Sections

<Demo name="select/Sections" />

### Controlled

<Demo name="select/Controlled" />

### Controlled Multiple

<Demo name="select/ControlledMultiple" />

### Controlled Open State

<Demo name="select/ControlledOpen" />

### With Clear Button

Because ARIA treats trigger children as presentational, `Select.ClearButton` is a pointer affordance (`span`, `aria-hidden`). When it is composed, Backspace / Delete on the closed trigger also clears.

<Demo name="select/ClearButton" />

### Asynchronous Loading

`useAsyncList` is the Vue stand-in for React Stately `useAsyncList`. `ListBox.Collection` maps React Aria `Collection` (default slot `{ item, index }`). `ListBox.LoadMoreItem` maps `ListBoxLoadMoreItem`; listen with `@load-more`.

<Demo name="select/AsynchronousLoading" />

### Collection virtualization

The live Select page does not publish a virtualization section, and it does not combine virtualization with asynchronous loading. `ListBox.Collection` inside `Virtualizer` and `ListLayout` mounts only the rows in the scroll window (`rowHeight` 50). That is the same fixed-row window as Autocomplete and Table, not the React Aria absolute `Virtualizer`. The list is the scrollport because the Select popover in the pinned styles does not set a max height.

<Demo name="select/Virtualization" />

### Custom Indicator

<Demo name="select/CustomIndicator" />

### Custom Value

`Select.Value`'s scoped slot includes `state.selectedItems`, each with `key` and `textValue`.

<Demo name="select/CustomValue" />

### Render Function

React `render={(props) => <div {...props} data-custom="foo" />}` maps to the `as` prop plus fallthrough attributes. `as` replaces the root element (default `"div"`).

<Demo name="select/RenderFunction" />

### In Surface

When used inside a [Surface](/vue/components/surface) component, use `variant="secondary"` to apply the lower emphasis variant suitable for surface backgrounds.

<Demo name="select/OnSurface" />

## Customization

### Tailwind CSS

<Demo name="select/CustomStyles" />

### Global CSS

```css
@layer components {
  .select {
    @apply flex flex-col gap-1;
  }

  .select__trigger {
    @apply rounded-lg border border-border bg-surface p-2;
  }

  .select__value {
    @apply text-current;
  }

  .select__indicator {
    @apply text-muted;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology. ([select.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/select.css))

- `.select`, `.select__trigger`, `.select__value`, `.select__clear-button`, `.select__indicator`, `.select__popover`
- Variants: `.select--primary`, `.select--secondary`
- States: `[data-invalid]`, `[data-placeholder]`, `[data-empty]`, `[data-open]`

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/select) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

Official Select uses a **value** model (`value` / `onChange`, `Key | Key[] | null`), not `selectedKeys`.

| Official React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` | `v-model` (`modelValue`, also accepts official `value`) + `@change` |
| `defaultValue` | `default-value` |
| `isOpen` / `onOpenChange` | `v-model:is-open` + `@open-change` |
| `onClear` | `onClear` + `@clear` |
| `selectionMode` | `selection-mode` (default `"single"`) |
| `placeholder` | default `"Select an item"` |
| `render` | `as` (default `"div"`) plus fallthrough attributes |

`Select.Popover` reuses the already-shipped overlay positioning. Nested `ListBox` inherits the Select value, `selectionMode`, and `disabledKeys`.

`Select.Value` slot props: `defaultChildren`, `isPlaceholder`, `selectedItems`, `selectedText`, and `state.selectedItems` (`{ key, textValue }`).

### Not yet ported

Asynchronous loading, custom indicator, custom value, render function (`as`), in-surface, Tailwind, and collection virtualization follow the live HeroUI page where that page has an example. The live Select page does not ship a separate EmptyState example, and it does not ship a virtualization example of its own. Collection virtualization above places `ListBox.Collection` inside `Virtualizer` and `ListLayout`. The live ListBox and Autocomplete examples use that same `Virtualizer` / `ListLayout` pair with `items` rather than `Collection`. Nothing from the live Select page remains in this leftover list.

## API Reference

### Select

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `Key \| Key[] \| null` | - | `v-model` |
| `selectionMode` | `"single" \| "multiple"` | `"single"` | Single or multiple |
| `placeholder` | `string` | `"Select an item"` | Empty trigger text |
| `isOpen` / `defaultOpen` | `boolean` | - | `v-model:is-open` |
| `isDisabled` / `isInvalid` / `isRequired` | `boolean` | `false` | Field states |
| `disabledKeys` | `Iterable<Key>` | - | Disabled option keys |
| `fullWidth` | `boolean` | `false` | Stretch to container |
| `variant` | `"primary" \| "secondary"` | `"primary"` | Visual variant |
| `name` | `string` | - | Hidden input name |
| `as` | `string \| Component` | `"div"` | Root element. Vue stand-in for React `render` |

`Select.Value` render props: `defaultChildren`, `isPlaceholder`, `selectedItems`, `selectedText`, `state.selectedItems`. Default indicator uses `data-slot="select-default-indicator"`. A custom indicator wraps its children in `data-slot="select-indicator"`.

`Virtualizer` accepts `layout` (`ListLayout` or `TableLayout`) and `layout-options` (`rowHeight`, `estimatedRowHeight`, `gap`, `padding`). `ListBox.Collection` and `ListBox`'s `items` prop render only the visible window when `ListLayout` is active.

## Related Components

- [ListBox](/vue/components/list-box)
- [ComboBox](/vue/components/combo-box)
- [Autocomplete](/vue/components/autocomplete)
