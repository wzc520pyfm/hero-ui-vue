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

### Full Width

<Demo name="combo-box/FullWidth" />

### With Description

<Demo name="combo-box/WithDescription" />

### Required

`is-required` sets the native `required` attribute and registers the combo box with `Form`. Submitting an empty value shows `FieldError`.

<Demo name="combo-box/Required" />

### Disabled

<Demo name="combo-box/Disabled" />

### With Disabled Options

<Demo name="combo-box/WithDisabledOptions" />

### With Sections

<Demo name="combo-box/WithSections" />

### Controlled

<Demo name="combo-box/Controlled" />

### Controlled Input Value

<Demo name="combo-box/ControlledInputValue" />

### Asynchronous Loading

`useAsyncList` is the Vue stand-in for React Stately `useAsyncList`. `ListBox.Collection` is the Vue stand-in for the RAC `items` render (`#default` receives `{ item, index }`). `ListBox` `#empty` renders `EmptyState`, and `ListBox.LoadMoreItem` listens with `@load-more`.

<Demo name="combo-box/AsynchronousLoading" />

### Default Selected Key

A closed popover unmounts its options, so the input cannot read the selected label until the menu mounts. This example also sets `default-input-value` to that label. After the options mount, an unedited single-select input is filled from the selected item.

<Demo name="combo-box/DefaultSelectedKey" />

### Allows Custom Value

<Demo name="combo-box/AllowsCustomValue" />

### Custom Indicator

The trigger icon is Gravity UI `chevrons-expand-vertical` (MIT), inlined in the docs. It is the same path the Select custom-indicator demo uses.

<Demo name="combo-box/CustomIndicator" />

### Custom Value

<Demo name="combo-box/CustomValue" />

### Custom Filtering

<Demo name="combo-box/CustomFiltering" />

### Render Function

React `render={(props) => <div {...props} data-custom="foo" />}` on `ComboBox` maps to `as` plus fallthrough attributes. `as` replaces the root element (default `"div"`). Combo box classes and state stay on that host.

<Demo name="combo-box/RenderFunction" />

### Menu Trigger

Use the `menu-trigger` prop to control when the popover opens. `focus` (the default) opens it when the input is focused, `input` opens it while typing, and `manual` opens it from the trigger button or arrow keys.

<Demo name="combo-box/MenuTrigger" />

### Form Value

`form-value` chooses whether the hidden input submits the selected key (`"key"`, the default) or the input text (`"text"`). When `allows-custom-value` is set, the text is submitted.

<Demo name="combo-box/FormValue" />

### Validation Behavior

`validation-behavior` controls how validation is displayed:

- `native` (default): blocks form submission when the value is missing or invalid
- `aria`: shows errors in realtime and does not block submission

<Demo name="combo-box/ValidationBehavior" />

### Custom Validation

`validate` receives `{ inputValue, selectedKey, selectedKeys }`. Return an error message when the value is invalid, or `true` when it is valid.

<Demo name="combo-box/CustomValidation" />

### Read Only

<Demo name="combo-box/ReadOnly" />

### Multiple Selection

`selection-mode="multiple"` keeps the popover open as options are chosen. `ComboBox.Value` lists the selected labels. The same mode is passed to `ListBox`. The value is `Key[]` through `v-model`.

<Demo name="combo-box/MultipleSelection" />

### In Surface

When used inside a [Surface](/vue/components/surface), use `variant="secondary"` to apply the lower emphasis variant suitable for surface backgrounds.

<Demo name="combo-box/InSurface" />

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
| `validate` | `validate` (`{ inputValue, selectedKey, selectedKeys }`) |
| `validationBehavior` | `validation-behavior` (`"native" \| "aria"`, default `"native"`) |

The RAC `items` render is `ListBox.Collection`, not a separate collection layer. `validate` and `validationBehavior` register the combo box with `Form` / `FieldError`. `isRequired` / `isInvalid` / `name` are supported. A closed popover unmounts its options; `default-input-value` shows a selected label before that menu mounts.

## API Reference

See the mapping table above for the root. `ComboBox.InputGroup`, `ComboBox.Trigger`, and `ComboBox.Popover` accept `class` and the default slot. `ComboBox.Popover` `placement` defaults to `"bottom"`. `ComboBox.Value` render props include `defaultChildren`, `isPlaceholder`, `selectedItems`, and `inputValue`.

## Related Components

<RelatedComponents component="combo-box" />
