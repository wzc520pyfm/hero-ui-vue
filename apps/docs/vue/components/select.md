---
title: Select
description: A select displays a collapsible list of options and allows a user to select one or more of them
---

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

`Select.Popover` reuses the already-shipped overlay positioning. Nested `ListBox` inherits the Select value, `selectionMode`, and `disabledKeys`. Official async-loading / `EmptyState` / `Virtualizer` examples are omitted.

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

### Multiple Select

<Demo name="select/Multiple" />

### With Clear Button

Because ARIA treats trigger children as presentational, `Select.ClearButton` is a pointer affordance (`span`, `aria-hidden`). When it is composed, Backspace / Delete on the closed trigger also clears.

<Demo name="select/ClearButton" />

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology. ([select.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/select.css))

- `.select`, `.select__trigger`, `.select__value`, `.select__clear-button`, `.select__indicator`, `.select__popover`
- Variants: `.select--primary`, `.select--secondary`
- States: `[data-invalid]`, `[data-placeholder]`, `[data-empty]`, `[data-open]`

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

`Select.Value` render props: `defaultChildren`, `isPlaceholder`, `selectedItems`. Default indicator uses `data-slot="select-default-indicator"`.

## Related Components

- [ListBox](/vue/components/list-box)
- [ComboBox](/vue/components/combo-box)
- [Autocomplete](/vue/components/autocomplete)
