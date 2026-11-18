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

`allowsEmptyCollection` keeps the field usable when the list is empty. There is no public `EmptyState` component; the empty message uses `.empty-state`.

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

### Not yet ported

Variants through controlled open state, plus `allowsEmptyCollection`, follow the live HeroUI page. Empty collections use `.empty-state` (`data-slot="empty-state"`). Still out of this wave:

- Asynchronous filtering, Custom Indicator, Custom Value, In Surface, Virtualization
- User, location, tag, and email showcases
- A public `EmptyState` component

## API Reference

Root props match Select's value / open / field-state model (`v-model`, `v-model:is-open`, `selectionMode`, `disabledKeys`, `fullWidth`, `variant`, `isRequired`, `isDisabled`, `name`). `allowsEmptyCollection` is accepted so an empty list can stay open; Vue already opens whatever `ListBox` renders. `useFilter({ sensitivity: "base" })` returns `{ contains, startsWith, endsWith }` for `Autocomplete.Filter`.

## Related Components

- [Select](/vue/components/select)
- [ComboBox](/vue/components/combo-box)
- [SearchField](/vue/components/search-field)
- [ListBox](/vue/components/list-box)
