---
title: ComboBox
description: A combo box combines a text input with a listbox, allowing users to filter a list of options
---

## Usage

<Demo name="combo-box/Basic" />

## Anatomy

```tsx
import { ComboBox, Description, Input, Label, ListBox } from "@hero-ui-vue/vue";

export default () => (
  <ComboBox>
    <Label />
    <ComboBox.InputGroup>
      <Input />
      <ComboBox.Trigger />
    </ComboBox.InputGroup>
    <ComboBox.Value />
    <Description />
    <ComboBox.Popover>
      <ListBox>
        <ListBox.Item>
          <Label />
          <ListBox.ItemIndicator />
        </ListBox.Item>
      </ListBox>
    </ComboBox.Popover>
  </ComboBox>
)
```

## Examples

### Menu Trigger

Use the `menu-trigger` prop to control when the popover opens. `focus` (the default) opens it when the input is focused, `input` opens it while typing, and `manual` opens it from the trigger button or arrow keys.

<Demo name="combo-box/MenuTrigger" />

### In Surface

When used inside a [Surface](/vue/components/surface), use `variant="secondary"` to apply the lower emphasis variant suitable for surface backgrounds.

<Demo name="combo-box/InSurface" />

### Render Function

React `render={(props) => <div {...props} data-custom="foo" />}` on `ComboBox` maps to `as` plus fallthrough attributes. `as` replaces the root element (default `"div"`). Combo box classes and state stay on that host.

<Demo name="combo-box/RenderFunction" />

### Deferred official examples

Asynchronous loading, the RAC `items` collection render, and Gravity UI icons are omitted or rewritten with already-exported components. The render-function example above is the official DOM `render` prop, mapped to `as`.

## Customization

### Tailwind CSS

<Demo name="combo-box/CustomStyles" />

### Global CSS

To customize the ComboBox component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .combo-box {
    @apply flex flex-col gap-1;
  }

  .combo-box__input-group {
    @apply relative inline-flex items-center;
  }

  .combo-box__trigger {
    @apply absolute right-0 text-muted;
  }

  .combo-box__popover {
    @apply rounded-lg border border-border bg-surface p-2;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology. ([combo-box.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/combo-box.css))

- `.combo-box`, `.combo-box__input-group`, `.combo-box__value`, `.combo-box__trigger`, `.combo-box__popover`
- States: `[data-invalid]`, `[data-disabled]`, `[data-open]`, `[data-focus-visible]`

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/combo-box) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

Official ComboBox documents both `value` / `onChange` and the single-select alias `selectedKey` / `onSelectionChange`, plus a separate `inputValue` / `onInputChange`. Anatomy uses the already-exported `Input` inside `ComboBox.InputGroup`. `ComboBox.Value` is mainly for showing multiple selection.

| Official React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` | `v-model` + `@change` |
| `selectedKey` / `onSelectionChange` | `v-model:selected-key` + `@selection-change` |
| `inputValue` / `onInputChange` | `v-model:input-value` + `@input-change` |
| `isOpen` / `onOpenChange` | `v-model:is-open` + `@open-change` |
| `menuTrigger` | `menu-trigger` (`"focus" \| "input" \| "manual"`, default `"focus"`) |
| `defaultFilter` | `default-filter` (default case-insensitive contains) |
| `allowsCustomValue` / `formValue` | `allows-custom-value` / `form-value` |
| `allowsEmptyCollection` | `allows-empty-collection` (`false` by default) |
| `variant` | `variant` (`"primary" \| "secondary"`, default `"primary"`) |
| `fullWidth` | `full-width` (default `false`) |
| `render` | `as` (default `"div"`) plus fallthrough attributes such as `data-custom` |

The RAC `items` collection render API is not ported as a separate layer — compose `ListBox` children. Full native `validate` / `validationBehavior` is not fully ported; `isRequired` / `isInvalid` / `name` are supported.

## API Reference

See the mapping table above for the root. `ComboBox.InputGroup`, `ComboBox.Trigger`, and `ComboBox.Popover` accept `class` and the default slot. `ComboBox.Popover` `placement` defaults to `"bottom"`. `ComboBox.Value` render props include `defaultChildren`, `isPlaceholder`, `selectedItems`, and `inputValue`.

## Related Components

<RelatedComponents component="combo-box" />
