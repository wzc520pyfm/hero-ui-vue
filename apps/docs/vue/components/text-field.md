---
title: TextField
description: Composition-friendly text fields with labels, descriptions, and inline validation
---

## Usage

```tsx
import { TextField } from "@hero-ui-vue/vue";
```

<Demo name="textfield/Basic" />

## Anatomy

```tsx
import {TextField, Label, Input, Description, FieldError} from "@hero-ui-vue/vue";

export default () => (
  <TextField>
    <Label />
    <Input />
    <Description />
    <FieldError />
  </TextField>
)
```

> **TextField** combines label, input, description, and error into a single accessible component.
> For standalone inputs, use **[Input](/vue/components/input)** or **[TextArea](/vue/components/text-area)**.

## Examples

### In Surface

When used inside a [Surface](/vue/components/surface) component, use `variant="secondary"` on Input or TextArea components to apply the lower emphasis variant suitable for surface backgrounds.

<Demo name="textfield/OnSurface" />

### With Description

<Demo name="textfield/WithDescription" />

### Required Field

<Demo name="textfield/Required" />

### Disabled State

<Demo name="textfield/Disabled" />

### Full Width

<Demo name="textfield/FullWidth" />

### Validation

Use `isInvalid` together with `FieldError` to surface validation messages.

<Demo name="textfield/Validation" />

### Controlled

Control the value to synchronize counters, previews, or formatting.

<Demo name="textfield/Controlled" />

### Error Message

<Demo name="textfield/WithError" />

### TextArea

Use [TextArea](/vue/components/text-area) instead of [Input](/vue/components/input) for multiline content.

<Demo name="textfield/TextArea" />

### Input Types

<Demo name="textfield/InputTypes" />

### Render Function

<Demo name="textfield/RenderFunction" />

## Customization

### Tailwind CSS

<Demo name="textfield/CustomStyles" />

### Global CSS

TextField has minimal default styling. Override the `.textfield` class to customize the container styling.

```css
@layer components {
  .textfield {
    @apply flex flex-col gap-1;
  }

  /* When invalid, the description is hidden automatically */
  .textfield[data-invalid="true"] [data-slot="description"],
  .textfield[aria-invalid="true"] [data-slot="description"] {
    @apply hidden;
  }

  /* Description has default padding */
  .textfield [data-slot="description"] {
    @apply px-1;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

- `.textfield` – Root container with minimal styling (`flex flex-col gap-1`)

> **Note:** Child components ([Label](/vue/components/label), [Input](/vue/components/input), [TextArea](/vue/components/text-area), [Description](/vue/components/description), [FieldError](/vue/components/field-error)) have their own CSS classes and styling. See their respective documentation for customization options.

### Interactive States

TextField automatically manages these data attributes based on its state:

- **Invalid**: `[data-invalid="true"]` or `[aria-invalid="true"]` - Automatically hides the description slot when invalid
- **Disabled**: `[data-disabled="true"]` - Applied when `isDisabled` is true
- **Focus Within**: `[data-focus-within="true"]` - Applied when any child input is focused
- **Focus Visible**: `[data-focus-visible="true"]` - Applied when focus is visible (keyboard navigation)

Additional attributes are available through scoped slots (see TextFieldRenderProps below).

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/text-field) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `value` / `onChange(value: string)` | `v-model` + `@change` |
| `type` / `minLength` / `maxLength` / `pattern` on `TextField` | forwarded onto `Input` (and `minLength` / `maxLength` onto `TextArea`) unless that control sets its own |
| `children` scoped slot | default scoped slot |
| `className` | `class` |
| `htmlFor` | `for` or `htmlFor` |
| `render` | `as` when implemented; extra DOM attrs allowed |

## API Reference

### TextField

TextField inherits all props from React Aria's [TextField](https://react-spectrum.adobe.com/react-aria/TextField.html) component.

#### Base Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `slot content / scoped slot (TextFieldRenderProps)` | - | Child components (Label, Input, etc.) or scoped slot / `as` prop. |
| `class` | `string` | - | Vue classes merged with the component styles. |
| `className` | `string \| (values: TextFieldRenderProps) => string` | - | Official `className`, including a render-prop function. Vue normalizes a function `class`. |
| `style` | `StyleValue` | - | Vue inline style. |
| `renderStyle` | `(values: TextFieldRenderProps) => StyleValue` | - | Official function `style`. Vue normalizes a function `style` attribute. |
| `fullWidth` | `boolean` | `false` | Whether the text field should take full width of its container |
| `id` | `string` | - | The element's unique identifier. |
| `render` | `as` prop (element or component) | - | Overrides the default rendered element via the `as` prop.|

#### Validation Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isRequired` | `boolean` | `false` | Whether user input is required before form submission. |
| `isInvalid` | `boolean` | - | Whether the value is invalid. |
| `validate` | `(value: string) => ValidationError \| true \| null \| undefined` | - | Custom validation function. |
| `validationBehavior` | `'native' \| 'aria'` | `'native'` | Whether to use native HTML form validation or ARIA attributes. |
| `validationErrors` | `string[]` | - | Server-side validation errors. |

#### Value Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | - | Current value (controlled). |
| `defaultValue` | `string` | - | Default value (uncontrolled). |
| `onChange` | `(value: string) => void` | - | Handler called when the value changes. |

#### State Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isDisabled` | `boolean` | - | Whether the input is disabled. |
| `isReadOnly` | `boolean` | - | Whether the input can be selected but not changed. |

#### Form Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | - | Name of the input element, for HTML form submission. |
| `autoFocus` | `boolean` | - | Whether the element should receive focus on render. |
| `type` | `string` | - | Forwarded to `Input` when `Input` does not set `type`. |
| `minLength` | `number` | - | Forwarded to `Input` / `TextArea` when the control does not set it. |
| `maxLength` | `number` | - | Forwarded to `Input` / `TextArea` when the control does not set it. |
| `pattern` | `string` | - | Forwarded to `Input` when `Input` does not set it. |

#### Accessibility Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `aria-label` | `string` | - | Accessibility label when no visible label is present. |
| `aria-labelledby` | `string` | - | ID of elements that label this field. |
| `aria-describedby` | `string` | - | ID of elements that describe this field. |
| `aria-details` | `string` | - | ID of elements with additional details. |

### Composition Components

TextField works with these separate components that should be imported and used directly:

- **Label** - Field label component from `@hero-ui-vue/vue`
- **Input** - Single-line text input from `@hero-ui-vue/vue`
- **TextArea** - Multi-line text input from `@hero-ui-vue/vue`
- **Description** - Helper text component from `@hero-ui-vue/vue`
- **FieldError** - Validation error message from `@hero-ui-vue/vue`

Each of these components has its own props API. Use them directly within TextField for composition:

```vue
<TextField is-required :is-invalid="hasError">
  <Label>Email Address</Label>
  <Input v-model="email" type="email" />
  <Description>We'll never share your email.</Description>
  <FieldError>Please enter a valid email address.</FieldError>
</TextField>
```

### Render Props

When using scoped slots with `className`, `style`, or `children`, these values are available:

| Prop | Type | Description |
|------|------|-------------|
| `isDisabled` | `boolean` | Whether the field is disabled. |
| `isInvalid` | `boolean` | Whether the field is currently invalid. |
| `isReadOnly` | `boolean` | Whether the field is read-only. |
| `isRequired` | `boolean` | Whether the field is required. |
| `isFocused` | `boolean` | Whether the field is currently focused (DEPRECATED - use `isFocusWithin`). |
| `isFocusWithin` | `boolean` | Whether any child element is focused. |
| `isFocusVisible` | `boolean` | Whether focus is visible (keyboard navigation). |

`className` and `renderStyle` may be functions of `TextFieldRenderProps`. The default scoped slot receives the same object. Vue normalizes function values passed as `class` or `style`, so those render props use `className` and `renderStyle`.

The live TextField page does not include an `I18nProvider` example, so this port does not add one.

## Related Showcases

## Related Components


- [Input](/vue/components/input)
- [TextArea](/vue/components/text-area)
- [InputGroup](/vue/components/input-group)
- [Label](/vue/components/label)
- [Description](/vue/components/description)
- [FieldError](/vue/components/field-error)
