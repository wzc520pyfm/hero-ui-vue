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

The usage demo follows the official multiple-selection example (tags in the value, secondary search field, empty message). There is still no public `EmptyState` component; the demo uses the official `.empty-state` / `data-slot="empty-state"` classes. These official pieces are not in this wave:

- Example pages beyond the usage demo: Variants, Full Width, With Description, Required, Disabled, With Disabled Options, Allows Empty Collection, With Sections, Controlled, Controlled Multiple, Controlled Open State, Asynchronous Filtering, Custom Indicator, Custom Value, In Surface, Virtualization, and the user / location / tag / email showcases
- A public `EmptyState` component and collection virtualization
- Asynchronous filtering
- `allowsEmptyCollection`

## API Reference

Root props match Select's value / open / field-state model (`v-model`, `v-model:is-open`, `selectionMode`, `disabledKeys`, `fullWidth`, `variant`). `useFilter({ sensitivity: "base" })` returns `{ contains, startsWith, endsWith }` for `Autocomplete.Filter`.

## Related Components

- [Select](/vue/components/select)
- [ComboBox](/vue/components/combo-box)
- [SearchField](/vue/components/search-field)
- [ListBox](/vue/components/list-box)
