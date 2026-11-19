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

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The ComboBox component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/combo-box.css)):

#### Base Classes [!toc]
- `.combo-box` - Base ComboBox container
- `.combo-box__input-group` - Container for the input and trigger button
- `.combo-box__value` - The selected value display (used in multiple selection)
- `.combo-box__trigger` - The button that triggers the popover
- `.combo-box__popover` - The popover container

#### State Classes [!toc]
- `.combo-box[data-invalid="true"]` - Invalid state
- `.combo-box[data-disabled="true"]` - Disabled ComboBox state
- `.combo-box__trigger[data-focus-visible="true"]` - Focused trigger state
- `.combo-box__trigger[data-disabled="true"]` - Disabled trigger state
- `.combo-box__trigger[data-open="true"]` - Open trigger state

### Interactive States

The component supports both CSS pseudo-classes and data attributes for flexibility:

- **Hover**: `:hover` or `[data-hovered="true"]` on trigger
- **Focus**: `:focus-visible` or `[data-focus-visible="true"]` on trigger
- **Disabled**: `:disabled` or `[data-disabled="true"]` on ComboBox
- **Open**: `[data-open="true"]` on trigger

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

The RAC `items` render is `ListBox.Collection`, not a separate collection layer. `validate` and `validationBehavior` register the combo box with `Form` / `FieldError`. `isRequired` / `isInvalid` / `name` are supported. A closed input reads the selected label from the option collection (`textValue`, or the option text) without opening the popover. That collection stays off-document, so it is not a second listbox on the page. The collection is not built during SSR, so the label appears after hydration. A virtualized list only registers options in the mounted window, so a selected key outside that window still shows the key.

## API Reference

See the mapping table above for the root. `ComboBox.InputGroup`, `ComboBox.Trigger`, and `ComboBox.Popover` accept `class` and the default slot. `ComboBox.Popover` `placement` defaults to `"bottom"`. `ComboBox.Value` render props include `defaultChildren`, `isPlaceholder`, `selectedItems`, and `inputValue`.

### ComboBox

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `inputValue` | `string` | - | Current input value (controlled) |
| `defaultInputValue` | `string` | - | Default input value (uncontrolled) |
| `@input-change` | `(value: string) => void` | - | Handler called when the input value changes |
| `selectionMode` | `"single" \| "multiple"` | `"single"` | Whether single or multiple selection is enabled |
| `selectedKey` | `Key \| null` | - | Current selected key (controlled, single selection) |
| `defaultSelectedKey` | `Key \| null` | - | Default selected key (uncontrolled, single selection) |
| `@selection-change` | `(key: Key \| null) => void` | - | Handler called when the selection changes (single selection) |
| `value` | `Key \| null \| Key[]` | - | The currently selected keys (controlled). `Key[]` when `selectionMode="multiple"` |
| `defaultValue` | `Key \| null \| Key[]` | - | The initial selected keys (uncontrolled). `Key[]` when `selectionMode="multiple"` |
| `@change` | `(value: Key \| null \| Key[]) => void` | - | Handler called when the selection changes |
| `disabledKeys` | `Iterable<Key>` | - | Keys of disabled items |
| `defaultFilter` | `(text: string, inputValue: string) => boolean` | - | Custom filter function for filtering items |
| `isDisabled` | `boolean` | - | Whether the ComboBox is disabled |
| `isReadOnly` | `boolean` | - | Whether the input can be selected but not changed by the user |
| `isRequired` | `boolean` | - | Whether user input is required |
| `isInvalid` | `boolean` | - | Whether the ComboBox value is invalid |
| `validate` | `(value: ComboBoxValidationValue) => ValidationError \| true \| null \| undefined` | - | A function that returns an error message if a given value is invalid. Validation errors are displayed to the user when the form is submitted if `validationBehavior="native"`. For realtime validation, use the `isInvalid` prop instead |
| `validationBehavior` | `"native" \| "aria"` | `"native"` | Whether to use native HTML form validation to prevent form submission when the value is missing or invalid, or mark the field as required or invalid via ARIA |
| `formValue` | `"text" \| "key"` | `"key"` | Whether the text or key of the selected item is submitted as part of an HTML form. When `allowsCustomValue` is `true`, this option does not apply and the text is always submitted |
| `autoComplete` | `string` | - | Describes the type of autocomplete functionality |
| `allowsCustomValue` | `boolean` | - | Whether the ComboBox allows custom values not in the list |
| `allowsEmptyCollection` | `boolean` | - | Whether the ComboBox allows an empty collection |
| `menuTrigger` | `"focus" \| "input" \| "manual"` | `"focus"` | The interaction required to display the ComboBox menu |
| `fullWidth` | `boolean` | `false` | Whether the ComboBox should take full width of its container |
| `variant` | `"primary" \| "secondary"` | `"primary"` | Visual variant of the component. `primary` is the default style with shadow. `secondary` is a lower emphasis variant without shadow, suitable for use in surfaces. |
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `ReactNode \| RenderFunction` | - | ComboBox content or render function |
| `as` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, ComboBoxRenderProps>` | - | Overrides the default DOM element with a custom render function.|
| `name` | `string` | - | The name of the input, used when submitting an HTML form |

### ComboBox.InputGroup

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `ReactNode` | - | InputGroup content |

### ComboBox.Value

Renders the selected values of a ComboBox, or a placeholder if no value is selected. By default the selected items are rendered as a comma separated list. Use the render function to customize this (for example, to display tags).

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `placeholder` | `ReactNode` | - | A value to display when no items are selected |
| `class` | `string \| (values: ComboBoxValueRenderProps) => string` | - | Additional CSS classes |
| `default slot` | `ReactNode \| (values: ComboBoxValueRenderProps) => ReactNode` | - | Custom render function for the selected values |

### ComboBox.Trigger

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `ReactNode` | - | Custom trigger content |

### ComboBox.Popover

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `placement` | `"bottom" \| "bottom left" \| "bottom right" \| "bottom start" \| "bottom end" \| "top" \| "top left" \| "top right" \| "top start" \| "top end" \| "left" \| "left top" \| "left bottom" \| "start" \| "start top" \| "start bottom" \| "right" \| "right top" \| "right bottom" \| "end" \| "end top" \| "end bottom"` | `"bottom"` | Placement of the popover relative to the trigger |
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `ReactNode` | - | Content children |

### Render Props

`ComboBox.Value` passes these scoped-slot values:

| Prop | Type | Description |
|------|------|-------------|
| `defaultChildren` | `string` | The default rendered value. Placeholder when nothing is selected; otherwise selected `textValue`s joined with `", "` |
| `isPlaceholder` | `boolean` | Whether the value is a placeholder |
| `selectedItems` | `Node[]` | The currently selected items |
| `inputValue` | `string` | The current input value |

## Accessibility

The ComboBox component implements the ARIA comboBox pattern and provides:

- Full keyboard navigation support
- Screen reader announcements for selection changes and input changes
- Proper focus management
- Support for disabled states
- Typeahead search functionality
- HTML form integration
- Support for custom values

For more information, see the [React Aria ComboBox documentation](https://react-spectrum.adobe.com/react-aria/ComboBox.html).

These official rows are omitted because the Vue public API does not expose that prop, event, or part: `items`, `form`, `autoFocus`, `shouldFocusWrap`, `state`, `selectedItem`.

## Related Components

<RelatedComponents component="combo-box" />
