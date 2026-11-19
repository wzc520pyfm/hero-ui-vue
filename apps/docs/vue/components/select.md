---
title: Select
description: A select displays a collapsible list of options and allows a user to select one of them
---

## Usage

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

### Asynchronous Loading

`useAsyncList` is the Vue stand-in for React Stately `useAsyncList`. `ListBox.Collection` maps React Aria `Collection` (default slot `{ item, index }`). `ListBox.LoadMoreItem` maps `ListBoxLoadMoreItem`; listen with `@load-more`.

<Demo name="select/AsynchronousLoading" />

### Custom Indicator

<Demo name="select/CustomIndicator" />

### With Clear Button

Because ARIA treats trigger children as presentational, `Select.ClearButton` is a pointer affordance (`span`, `aria-hidden`). When it is composed, Backspace / Delete on the closed trigger also clears.

<Demo name="select/ClearButton" />

### Custom Value

`Select.Value`'s scoped slot includes `state.selectedItems`, each with `key` and `textValue`.

<Demo name="select/CustomValue" />

### Render Function

React `render={(props) => <div {...props} data-custom="foo" />}` maps to the `as` prop plus fallthrough attributes. `as` replaces the root element (default `"div"`).

<Demo name="select/RenderFunction" />

### In Surface

When used inside a [Surface](/vue/components/surface) component, use `variant="secondary"` to apply the lower emphasis variant suitable for surface backgrounds.

<Demo name="select/OnSurface" />

### Collection virtualization

The live Select page does not publish a virtualization section, and it does not combine virtualization with asynchronous loading. `ListBox.Collection` inside `Virtualizer` and `ListLayout` mounts only the rows in the scroll window (`rowHeight` 50). That is the same fixed-row window as Autocomplete and Table, not the React Aria absolute `Virtualizer`. The list is the scrollport because the Select popover in the pinned styles does not set a max height.

<Demo name="select/Virtualization" />

## Customization

### Tailwind CSS

<Demo name="select/CustomStyles" />

### Global CSS

To customize the Select component classes, you can use the `@layer components` directive.

[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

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

  .select__popover {
    @apply rounded-lg border border-border bg-surface p-2;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The Select component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/select.css)):

#### Base Classes [!toc]

- `.select` - Base select container
- `.select__trigger` - The button that triggers the select
- `.select__value` - The displayed value or placeholder
- `.select__clear-button` - The optional clear control inside the trigger
- `.select__indicator` - The dropdown indicator icon
- `.select__popover` - The popover container

#### Variant Classes [!toc]

- `.select--primary` - Primary variant with shadow (default)
- `.select--secondary` - Secondary variant without shadow, suitable for use in surfaces

#### State Classes [!toc]

- `.select[data-invalid="true"]` - Invalid state
- `.select__trigger[data-focus-visible="true"]` - Focused trigger state
- `.select__trigger[data-disabled="true"]` - Disabled trigger state
- `.select__value[data-placeholder="true"]` - Placeholder state
- `.select__clear-button[data-empty="true"]` - Clear button hidden when no selection
- `.select__indicator[data-open="true"]` - Open indicator state

### Interactive States

The component supports both CSS pseudo-classes and data attributes for flexibility:

- **Hover**: `:hover` or `[data-hovered="true"]` on trigger
- **Focus**: `:focus-visible` or `[data-focus-visible="true"]` on trigger
- **Disabled**: `:disabled` or `[data-disabled="true"]` on select
- **Open**: `[data-open="true"]` on indicator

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

`Select.Value` slot props: `defaultChildren`, `isPlaceholder`, `selectedItems`, `selectedText`, and `state.selectedItems` (`{ key, textValue }`). A closed trigger reads that text from the option collection (`textValue`, or the option's text) without opening the popover. A virtualized list only registers options in the mounted window, so a selected key outside that window still shows the key.

### Not yet ported

Asynchronous loading, custom indicator, custom value, render function (`as`), in-surface, Tailwind, and collection virtualization follow the live HeroUI page where that page has an example. The live Select page does not ship a separate EmptyState example, and it does not ship a virtualization example of its own. Collection virtualization above places `ListBox.Collection` inside `Virtualizer` and `ListLayout`. The live ListBox and Autocomplete examples use that same `Virtualizer` / `ListLayout` pair with `items` rather than `Collection`. Nothing from the live Select page remains in this leftover list.

## API Reference

`Select.Value` render props: `defaultChildren`, `isPlaceholder`, `selectedItems`, `selectedText`, `state.selectedItems`. Default indicator uses `data-slot="select-default-indicator"`. A custom indicator wraps its children in `data-slot="select-indicator"`.
`Virtualizer` accepts `layout` (`ListLayout` or `TableLayout`) and `layout-options` (`rowHeight`, `estimatedRowHeight`, `headingHeight`, `estimatedHeadingHeight`, `loaderHeight`, `gap`, `padding`). `ListBox.Collection` and `ListBox`'s `items` prop render only the visible window when `ListLayout` is active. `dropIndicatorThickness` is a `TableLayout` option.

### Select

| Prop            | Type                                    | Default            | Description                                              |
| --------------- | --------------------------------------- | ------------------ | -------------------------------------------------------- |
| `placeholder` | `string`                                | `'Select an item'` | Temporary text that occupies the select when it is empty |
| `selectionMode` | `"single" \| "multiple"`                | `"single"`         | Whether single or multiple selection is enabled          |
| `isOpen` | `boolean`                               | -                  | Sets the open state of the menu (controlled)             |
| `defaultOpen` | `boolean`                               | -                  | Sets the default open state of the menu (uncontrolled)   |
| `@open-change` | `(isOpen: boolean) => void`             | -                  | Handler called when the open state changes               |
| `disabledKeys` | `Iterable<Key>`                         | -                  | Keys of disabled items                                   |
| `isDisabled` | `boolean`                               | -                  | Whether the select is disabled                           |
| `value` | `Key \| Key[] \| null`                  | -                  | Current value (controlled)                               |
| `defaultValue` | `Key \| Key[] \| null`                  | -                  | Default value (uncontrolled)                             |
| `@change` | `(value: Key \| Key[] \| null) => void` | -                  | Handler called when the value changes                    |
| `@clear` | `() => void`                            | -                  | Handler called when the selection is cleared             |
| `isRequired` | `boolean`                               | -                  | Whether user input is required                           |
| `isInvalid` | `boolean`                               | -                  | Whether the select value is invalid                      |
| `autoComplete` | `string`                                | -                  | Describes the type of autocomplete functionality         |
| `fullWidth` | `boolean`                               | `false`             | Whether the select should take full width of its container |
| `name` | `string` | - | The name of the input, used when submitting an HTML form |
| `variant` | `"primary" \| "secondary"`             | `"primary"`         | Visual variant of the component. `primary` is the default style with shadow. `secondary` is a lower emphasis variant without shadow, suitable for use in surfaces. |
| `class` | `string`                                | -                  | Additional CSS classes                                   |
| `default slot` | `ReactNode \| RenderFunction`           | -                  | Select content or render function                        |
| `as` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, SelectRenderProps>` | - | Overrides the default DOM element with a custom render function.|

### Select.Trigger

| Prop        | Type                          | Default | Description                        |
| ----------- | ----------------------------- | ------- | ---------------------------------- |
| `class` | `string`                      | -       | Additional CSS classes             |
| `default slot` | `ReactNode \| RenderFunction` | -       | Trigger content or render function |

### Select.Value

| Prop        | Type                          | Default | Description                      |
| ----------- | ----------------------------- | ------- | -------------------------------- |
| `class` | `string`                      | -       | Additional CSS classes           |
| `default slot` | `ReactNode \| RenderFunction` | -       | Value content or render function |
| `as` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, SelectValueRenderProps>` | - | Overrides the default DOM element with a custom render function.|

### Select.Indicator

| Prop        | Type        | Default | Description              |
| ----------- | ----------- | ------- | ------------------------ |
| `class` | `string`    | -       | Additional CSS classes   |
| `default slot` | `ReactNode` | -       | Custom indicator content |

### Select.ClearButton

| Prop        | Type                      | Default | Description                                |
| ----------- | ------------------------- | ------- | ------------------------------------------ |
| `class` | `string`                  | -       | Additional CSS classes                     |
| `default slot` | `ReactNode`               | -       | Custom content, replacing the default icon |
| `@click` | `(event: MouseEvent) => void` | -       | Handler called when the control is clicked |

`Select.ClearButton` renders as a `span` so it can live inside `Select.Trigger` (a button) without nesting buttons. It is visually hidden when the selection is empty.

### Select.Popover

| Prop        | Type                                                                                                                                                                                                                                                                                                                     | Default    | Description                                      |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------- | ------------------------------------------------ |
| `placement` | `"bottom" \| "bottom left" \| "bottom right" \| "bottom start" \| "bottom end" \| "top" \| "top left" \| "top right" \| "top start" \| "top end" \| "left" \| "left top" \| "left bottom" \| "start" \| "start top" \| "start bottom" \| "right" \| "right top" \| "right bottom" \| "end" \| "end top" \| "end bottom"` | `"bottom"` | Placement of the popover relative to the trigger |
| `class` | `string`                                                                                                                                                                                                                                                                                                                 | -          | Additional CSS classes                           |
| `default slot` | `ReactNode`                                                                                                                                                                                                                                                                                                              | -          | Content children                                 |

### Render Props

When using render functions with Select.Value, these values are provided:

| Prop              | Type          | Description                        |
| ----------------- | ------------- | ---------------------------------- |
| `defaultChildren` | `string` | The default rendered value |
| `isPlaceholder` | `boolean` | Whether the value is a placeholder |
| `state` | `SelectState` | The state of the select            |
| `selectedItems` | `Node[]`      | The currently selected items       |
| `selectedText` | `string` | The `textValue` of the selected items joined with `", "`. Empty when the value is a placeholder |

## Accessibility

The Select component implements the ARIA listbox pattern and provides:

- Full keyboard navigation support
- Screen reader announcements for selection changes
- Proper focus management
- Support for disabled states
- Typeahead search functionality
- HTML form integration

For more information, see the [React Aria Select documentation](https://react-spectrum.adobe.com/react-aria/Select.html).

`defaultChildren` and `selectedText` join each selected item's `textValue` with `", "`.

## Related Components

<RelatedComponents component="select" />
