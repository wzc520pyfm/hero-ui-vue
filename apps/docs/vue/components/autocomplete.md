---
title: Autocomplete
description: An autocomplete is a searchable select that filters options from a list
---

## Usage

```tsx
import { Autocomplete, ListBox, SearchField, useFilter } from "@hero-ui-vue/vue";
```

<Demo name="autocomplete/Basic" />

## Anatomy

```tsx
import { Autocomplete, Label, ListBox, SearchField } from "@hero-ui-vue/vue";

export default () => (
  <Autocomplete>
    <Label />
    <Autocomplete.Trigger>
      <Autocomplete.Value />
      <Autocomplete.ClearButton />
      <Autocomplete.Indicator />
    </Autocomplete.Trigger>
    <Autocomplete.Popover>
      <Autocomplete.Filter>
        <SearchField>
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input />
          </SearchField.Group>
        </SearchField>
        <ListBox>
          <ListBox.Item>
            <Label />
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Autocomplete.Filter>
    </Autocomplete.Popover>
  </Autocomplete>
)
```

## Examples

### Variants

Autocomplete supports `primary` (default, with shadow) and `secondary` (lower emphasis, for surfaces). Multiple values render as tags.

<Demo name="autocomplete/Variants" />

### Full Width

<Demo name="autocomplete/FullWidth" />

### With Description

<Demo name="autocomplete/WithDescription" />

### Required

<Demo name="autocomplete/Required" />

### Disabled

<Demo name="autocomplete/Disabled" />

### With Disabled Options

<Demo name="autocomplete/DisabledOptions" />

### Allows Empty Collection

`allowsEmptyCollection` keeps the field usable when the list is empty. Render the public `EmptyState` from `ListBox`'s `#empty` slot (React `renderEmptyState`).

<Demo name="autocomplete/AllowsEmpty" />

### With Sections

<Demo name="autocomplete/Sections" />

### Multiple Select

<Demo name="autocomplete/Multiple" />

In multiple mode, a bare `Autocomplete.Value` joins each selected item's `textValue`. The scoped slot also receives `selectedText` (that joined string), `defaultChildren`, `isPlaceholder`, and `selectedItems`.

```vue
<Autocomplete.Value>
  <template #default="{ isPlaceholder, defaultChildren, selectedText }">
    {{ isPlaceholder ? defaultChildren : selectedText }}
  </template>
</Autocomplete.Value>
```

For removable tags, render `selectedItems` yourself, as in the example above.

### Controlled

<Demo name="autocomplete/Controlled" />

### Controlled Multiple

<Demo name="autocomplete/ControlledMultiple" />

### Controlled Open State

<Demo name="autocomplete/ControlledOpen" />

### Asynchronous Filtering

Bind `Autocomplete.Filter` with `:input-value="list.filterText"` and `@input-change="list.setFilterText"`. `useAsyncList` aborts the previous request when the filter text changes. `#empty` maps React `renderEmptyState`.

<Demo name="autocomplete/AsynchronousFiltering" />

### Custom Indicator

<Demo name="autocomplete/CustomIndicator" />

### Custom Value

You can customize the displayed value with the scoped slot. `state.selectedItems` matches the React render prop.

<Demo name="autocomplete/CustomValue" />

### In Surface

When used inside a [Surface](/vue/components/surface) component, use `variant="secondary"` to apply the lower emphasis variant suitable for surface backgrounds.

<Demo name="autocomplete/OnSurface" />

## Customization

### Tailwind CSS

<Demo name="autocomplete/CustomStyles" />

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology. ([autocomplete.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/autocomplete.css))

- `.autocomplete`, `.autocomplete__trigger`, `.autocomplete__value`, `.autocomplete__clear-button`, `.autocomplete__indicator`, `.autocomplete__popover`, `.autocomplete__filter`
- Variants: `.autocomplete--primary`, `.autocomplete--secondary`

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/autocomplete) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

Autocomplete is closer to Select on the trigger (`Trigger` / `Value` / `ClearButton` / `Indicator`). Filtering happens inside `Autocomplete.Filter`, typically with the already-exported `SearchField` and `ListBox`.

| Official React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` | `v-model` + `@change` |
| `isOpen` / `onOpenChange` | `v-model:is-open` + `@open-change` |
| `placeholder` | default `"Select an item"` |
| `Autocomplete.Filter` `filter` / `inputValue` / `onInputChange` | `filter` + `v-model:input-value` + `@input-change` |
| `useFilter` from `@heroui/react` | `useFilter` from `@hero-ui-vue/vue` (`contains` / `startsWith` / `endsWith`, `sensitivity` default `"base"`). Implemented with `Intl.Collator({ usage: "search" })` so `"base"` vs `"accent"` differ (accents are ignored only for `"base"`). |
| `onClear` | `@clear` |

`Autocomplete.Trigger` renders a `div` (official Group) so `ClearButton` and tag remove buttons can be real `button`s. A press that starts on `[data-slot="autocomplete-clear-button"]` or `[data-slot="tag-remove-button"]` does not toggle the menu.

`EmptyState` is the public component (`emptyStateVariants`, `data-slot="empty-state"`). Live docs export it from `@heroui/react`; the styles pin already includes `.empty-state`.

### Not yet ported

Asynchronous filtering, custom indicator, custom value, in-surface, Tailwind, and `EmptyState` follow the live HeroUI page. Still out of this wave:

- Virtualization
- User, location, tag, and email showcases (the Tailwind example covers removable assignee tags)

## API Reference

Root props match Select's value / open / field-state model (`v-model`, `v-model:is-open`, `selectionMode`, `disabledKeys`, `fullWidth`, `variant`, `isRequired`, `isDisabled`, `name`). `allowsEmptyCollection` is accepted so an empty list can stay open. `useFilter({ sensitivity: "base" })` returns `{ contains, startsWith, endsWith }` for `Autocomplete.Filter`.

`Autocomplete.Value` also receives `state.selectedItems`. `useAsyncList()` returns `{ items, filterText, loadingState, isLoading, error, loadMore, setFilterText, reload }`. `ListBox` accepts `items` plus an `#empty` slot (or `renderEmptyState`).

## Related Components

- [Select](/vue/components/select)
- [ComboBox](/vue/components/combo-box)
- [SearchField](/vue/components/search-field)
- [ListBox](/vue/components/list-box)
